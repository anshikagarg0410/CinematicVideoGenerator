import { Download, Play, RefreshCw, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { api } from '../services/api';
import { useState } from 'react';

interface ResultVideoProps {
  videoUrl: string;
  onCreateAnother: () => void;
}

export const ResultVideo = ({ videoUrl, onCreateAnother }: ResultVideoProps) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const handleDownload = () => {
    api.downloadVideo(videoUrl);
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border border-green-200 p-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-green-100 p-2 rounded-full">
            <Sparkles className="w-5 h-5 text-green-600" />
          </div>
          <h3 className="text-green-900">Video Ready!</h3>
        </div>
        <p className="text-green-700 text-sm">
          Your cinematic video has been created successfully
        </p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-lg">
        <div className="p-4 border-b border-gray-200">
          <h3 className="text-gray-900">Cinematic Result</h3>
          <p className="text-sm text-gray-500">
            Your enhanced video with cinematic effects
          </p>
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

        <div className="p-4 bg-gray-50 flex items-center justify-between gap-4">
          <div className="flex gap-3">
            <Button
              onClick={handleDownload}
              className="bg-purple-600 hover:bg-purple-700 text-white gap-2"
            >
              <Download className="w-4 h-4" />
              Download Video
            </Button>
            <Button
              onClick={onCreateAnother}
              variant="outline"
              className="gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              Create Another
            </Button>
          </div>
        </div>
      </div>

      <div className="bg-blue-50 rounded-lg border border-blue-200 p-4">
        <p className="text-sm text-blue-900">
          <strong>Tip:</strong> Share your cinematic video on social media or use it in your projects!
        </p>
      </div>
    </div>
  );
};
