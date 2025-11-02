import { useCallback } from 'react';
import { Upload, Video } from 'lucide-react';
import { config } from '../config';
import { toast } from 'sonner@2.0.3';

interface UploadBoxProps {
  onFileSelect: (file: File) => void;
  disabled?: boolean;
}

export const UploadBox = ({ onFileSelect, disabled }: UploadBoxProps) => {
  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      if (disabled) return;

      const files = Array.from(e.dataTransfer.files);
      const videoFile = files.find(file => 
        config.allowedVideoTypes.includes(file.type)
      );

      if (videoFile) {
        if (videoFile.size > config.maxFileSize) {
          toast.error(`File size exceeds ${config.maxFileSize / (1024 * 1024)}MB limit`);
          return;
        }
        onFileSelect(videoFile);
      } else {
        toast.error('Please upload a valid video file (MP4, MOV, AVI, WebM)');
      }
    },
    [onFileSelect, disabled]
  );

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  }, []);

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (disabled) return;
      
      const file = e.target.files?.[0];
      if (file) {
        if (file.size > config.maxFileSize) {
          toast.error(`File size exceeds ${config.maxFileSize / (1024 * 1024)}MB limit`);
          return;
        }
        if (!config.allowedVideoTypes.includes(file.type)) {
          toast.error('Please upload a valid video file (MP4, MOV, AVI, WebM)');
          return;
        }
        onFileSelect(file);
      }
    },
    [onFileSelect, disabled]
  );

  return (
    <div
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      className={`border-2 border-dashed rounded-xl p-12 text-center transition-all ${
        disabled
          ? 'border-gray-200 bg-gray-50 cursor-not-allowed'
          : 'border-gray-300 hover:border-purple-400 hover:bg-purple-50/50 cursor-pointer'
      }`}
    >
      <input
        type="file"
        id="video-upload"
        accept={config.allowedVideoTypes.join(',')}
        onChange={handleFileInput}
        disabled={disabled}
        className="hidden"
      />
      <label
        htmlFor="video-upload"
        className={`flex flex-col items-center gap-4 ${
          disabled ? 'cursor-not-allowed' : 'cursor-pointer'
        }`}
      >
        <div className="bg-gradient-to-br from-purple-100 to-blue-100 p-6 rounded-full">
          <Upload className="w-12 h-12 text-purple-600" />
        </div>
        <div className="space-y-2">
          <p className="text-gray-900">
            <span className="text-purple-600">Click to upload</span> or drag and drop
          </p>
          <p className="text-sm text-gray-500">
            MP4, MOV, AVI or WebM (max. {config.maxFileSize / (1024 * 1024)}MB)
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <Video className="w-4 h-4" />
          <span>Upload your video to get started</span>
        </div>
      </label>
    </div>
  );
};
