// Backend API configuration
export const API_BASE_URL = (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_URL) || 'http://localhost:5000/api';

export const config = {
  apiUrl: API_BASE_URL,
  maxFileSize: 1 * 1024 * 1024 * 1024, // 1GB
  allowedVideoTypes: ['video/mp4', 'video/quicktime', 'video/x-msvideo', 'video/webm'],
};
