import { Loader2, Sparkles } from 'lucide-react';
import { Progress } from './ui/progress';

interface ProgressBarProps {
  progress: number;
  isUploading: boolean;
  isProcessing: boolean;
}

export const ProgressBar = ({ progress, isUploading, isProcessing }: ProgressBarProps) => {
  const getStatusText = () => {
    if (isUploading) {
      return 'Uploading your video...';
    }
    if (isProcessing) {
      if (progress < 30) {
        return 'Analyzing video content...';
      } else if (progress < 60) {
        return 'Applying cinematic effects...';
      } else if (progress < 90) {
        return 'Rendering final video...';
      } else {
        return 'Almost there...';
      }
    }
    return '';
  };

  if (!isUploading && !isProcessing) {
    return null;
  }

  return (
    <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl border border-purple-200 p-8">
      <div className="flex items-center gap-4 mb-4">
        {isProcessing ? (
          <div className="bg-purple-100 p-3 rounded-full animate-pulse">
            <Sparkles className="w-6 h-6 text-purple-600" />
          </div>
        ) : (
          <Loader2 className="w-9 h-9 text-purple-600 animate-spin" />
        )}
        <div className="flex-1">
          <h3 className="text-gray-900">{getStatusText()}</h3>
          <p className="text-sm text-gray-600">
            {isProcessing ? 'Creating your cinematic masterpiece' : 'Please wait...'}
          </p>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">Progress</span>
          <span className="text-purple-600">{Math.round(progress)}%</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
        <div className="flex gap-1">
          <div className="w-1.5 h-1.5 bg-purple-600 rounded-full animate-bounce [animation-delay:0ms]"></div>
          <div className="w-1.5 h-1.5 bg-purple-600 rounded-full animate-bounce [animation-delay:150ms]"></div>
          <div className="w-1.5 h-1.5 bg-purple-600 rounded-full animate-bounce [animation-delay:300ms]"></div>
        </div>
        <span>This may take a few moments</span>
      </div>
    </div>
  );
};
