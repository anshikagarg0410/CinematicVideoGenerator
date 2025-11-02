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

// Mock API service for demonstration
// Replace these with actual API calls to your backend
export const api = {
  /**
   * Upload video file to backend
   */
  uploadVideo: async (file: File): Promise<UploadResponse> => {
    // Simulate upload delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Mock response
    return {
      success: true,
      jobId: `job_${Date.now()}`,
      message: 'Video uploaded successfully',
    };
    
    /* 
    // Actual implementation would be:
    const formData = new FormData();
    formData.append('video', file);
    
    const response = await fetch(`${config.apiUrl}/upload`, {
      method: 'POST',
      body: formData,
    });
    
    return response.json();
    */
  },

  /**
   * Check processing status
   */
  getJobStatus: async (jobId: string): Promise<JobStatus> => {
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Mock progressive status
    const elapsed = Date.now() - parseInt(jobId.split('_')[1]);
    const seconds = elapsed / 1000;
    
    if (seconds < 3) {
      return {
        jobId,
        status: 'pending',
        progress: 10,
      };
    } else if (seconds < 8) {
      return {
        jobId,
        status: 'processing',
        progress: Math.min(90, 10 + (seconds - 3) * 16),
      };
    } else {
      // Mock result video URL - replace with actual URL from backend
      return {
        jobId,
        status: 'completed',
        progress: 100,
        resultUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      };
    }
    
    /*
    // Actual implementation would be:
    const response = await fetch(`${config.apiUrl}/status/${jobId}`);
    return response.json();
    */
  },

  /**
   * Download result video
   */
  downloadVideo: (url: string, filename: string = 'cinematic-video.mp4') => {
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  },
};
