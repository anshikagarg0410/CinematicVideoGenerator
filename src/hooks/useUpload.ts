import { useState, useCallback } from 'react';
import { api, JobStatus } from '../services/api';

export interface UploadState {
  isUploading: boolean;
  isProcessing: boolean;
  progress: number;
  error: string | null;
  jobId: string | null;
  resultUrl: string | null;
  uploadedFile: File | null;
}

export const useUpload = () => {
  const [state, setState] = useState<UploadState>({
    isUploading: false,
    isProcessing: false,
    progress: 0,
    error: null,
    jobId: null,
    resultUrl: null,
    uploadedFile: null,
  });

  const uploadVideo = useCallback(async (file: File) => {
    setState(prev => ({
      ...prev,
      isUploading: true,
      error: null,
      uploadedFile: file,
      progress: 0,
    }));

    try {
      const response = await api.uploadVideo(file);
      
      if (response.success) {
        setState(prev => ({
          ...prev,
          isUploading: false,
          isProcessing: true,
          jobId: response.jobId,
        }));

        // Start polling for status
        pollJobStatus(response.jobId);
      } else {
        throw new Error('Upload failed');
      }
    } catch (error) {
      setState(prev => ({
        ...prev,
        isUploading: false,
        isProcessing: false,
        error: error instanceof Error ? error.message : 'Upload failed',
      }));
    }
  }, []);

  const pollJobStatus = useCallback(async (jobId: string) => {
    let attempts = 0;
    const maxAttempts = 60; // 5 minutes with 5 second intervals

    const poll = async () => {
      try {
        const status: JobStatus = await api.getJobStatus(jobId);
        
        setState(prev => ({
          ...prev,
          progress: status.progress,
        }));

        if (status.status === 'completed' && status.resultUrl) {
          setState(prev => ({
            ...prev,
            isProcessing: false,
            resultUrl: status.resultUrl!,
            progress: 100,
          }));
        } else if (status.status === 'failed') {
          setState(prev => ({
            ...prev,
            isProcessing: false,
            error: status.error || 'Processing failed',
          }));
        } else if (attempts < maxAttempts) {
          attempts++;
          setTimeout(poll, 2000); // Poll every 2 seconds
        } else {
          setState(prev => ({
            ...prev,
            isProcessing: false,
            error: 'Processing timeout',
          }));
        }
      } catch (error) {
        setState(prev => ({
          ...prev,
          isProcessing: false,
          error: error instanceof Error ? error.message : 'Status check failed',
        }));
      }
    };

    poll();
  }, []);

  const reset = useCallback(() => {
    setState({
      isUploading: false,
      isProcessing: false,
      progress: 0,
      error: null,
      jobId: null,
      resultUrl: null,
      uploadedFile: null,
    });
  }, []);

  return {
    ...state,
    uploadVideo,
    reset,
  };
};
