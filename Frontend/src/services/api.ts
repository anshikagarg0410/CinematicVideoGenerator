// src/services/api.ts

import { config } from '../config';

export interface UploadResponse {
  success: boolean;
  jobId: string;
  message: string;
}

export interface JobStatus {
  jobId: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  progress: number;
  resultUrl?: string;
  error?: string;
}

export const api = {
  /**
   * Upload video file to backend
   */
  uploadVideo: async (file: File): Promise<UploadResponse> => {
    // This is the actual implementation
    const formData = new FormData();
    formData.append('video', file);

    const response = await fetch(`${config.apiUrl}/upload`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Upload failed');
    }
    
    return response.json();
  },

  /**
   * Check processing status
   */
  getJobStatus: async (jobId: string): Promise<JobStatus> => {
    // This is the actual implementation
    const response = await fetch(`${config.apiUrl}/status/${jobId}`);
    
    if (!response.ok) {
      throw new Error('Failed to get job status');
    }
    
    return response.json();
  },

  /**
   * Download result video
   */
  downloadVideo: (url: string, filename: string = 'cinematic-video.mp4') => {
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  },
};