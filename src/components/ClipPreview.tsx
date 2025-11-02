import { useEffect, useState } from 'react';
import { Play, X } from 'lucide-react';
import { Button } from './ui/button';

interface ClipPreviewProps {
  file: File;
  onRemove: () => void;
}

export const ClipPreview = ({ file, onRemove }: ClipPreviewProps) => {
  const [videoUrl, setVideoUrl] = useState<string>('');
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const url = URL.createObjectURL(file);
    setVideoUrl(url);

    return () => {
      URL.revokeObjectURL(url);
    };
  }, [file]);

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    }
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        <div>
          <h3 className="text-gray-900">Original Video</h3>
          <p className="text-sm text-gray-500">
            {file.name} • {formatFileSize(file.size)}
          </p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={onRemove}
          className="text-gray-400 hover:text-gray-600"
        >
          <X className="w-5 h-5" />
        </Button>
      </div>
      
      <div className="relative aspect-video bg-black">
        <video
          src={videoUrl}
          className="w-full h-full object-contain"
          controls
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />
        {!isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 pointer-events-none">
            <div className="bg-white/90 p-4 rounded-full">
              <Play className="w-8 h-8 text-purple-600" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
