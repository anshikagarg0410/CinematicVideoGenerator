// src/config.ts

// Backend API configuration
// We've changed 'localhost' to '127.0.0.1' to fix the DNS error
export const API_BASE_URL =
  'http://127.0.0.1:5000/api';

export const config = {
  apiUrl: API_BASE_URL,
  maxFileSize: 1 * 1024 * 1024 * 1024, // 1GB
  allowedVideoTypes: [
    'video/mp4',
    'video/quicktime',
    'video/x-msvideo',
    'video/webm',
  ],
};