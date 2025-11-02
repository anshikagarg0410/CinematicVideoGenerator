import { Navbar } from '../components/Navbar';
import { UploadBox } from '../components/UploadBox';
import { ClipPreview } from '../components/ClipPreview';
import { ProgressBar } from '../components/ProgressBar';
import { ResultVideo } from '../components/ResultVideo';
import { useUpload } from '../hooks/useUpload';
import { Sparkles, Zap, Film, Wand2 } from 'lucide-react';

export const Home = () => {
  const {
    uploadedFile,
    isUploading,
    isProcessing,
    progress,
    resultUrl,
    error,
    uploadVideo,
    reset,
  } = useUpload();

  const features = [
    {
      icon: Sparkles,
      title: 'AI-Powered Enhancement',
      description: 'Advanced algorithms create stunning cinematic effects',
    },
    {
      icon: Zap,
      title: 'Fast Processing',
      description: 'Get your cinematic video in minutes, not hours',
    },
    {
      icon: Film,
      title: 'Professional Quality',
      description: 'Hollywood-grade color grading and effects',
    },
    {
      icon: Wand2,
      title: 'Auto-Optimization',
      description: 'Smart cropping and framing for perfect composition',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Hero Section */}
          <div className="text-center space-y-4">
            <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm">
              <Sparkles className="w-4 h-4" />
              <span>Transform Videos with AI</span>
            </div>
            <h1 className="text-gray-900">
              Create Cinematic Videos in Seconds
            </h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Upload your video and let our AI transform it into a stunning cinematic masterpiece
              with professional color grading, effects, and optimized framing.
            </p>
          </div>

          {/* Main Content */}
          <div className="space-y-8">
            {!uploadedFile && !resultUrl && (
              <UploadBox
                onFileSelect={uploadVideo}
                disabled={isUploading || isProcessing}
              />
            )}

            {uploadedFile && !resultUrl && (
              <ClipPreview file={uploadedFile} onRemove={reset} />
            )}

            <ProgressBar
              progress={progress}
              isUploading={isUploading}
              isProcessing={isProcessing}
            />

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <p className="text-red-900">
                  <strong>Error:</strong> {error}
                </p>
              </div>
            )}

            {resultUrl && (
              <ResultVideo videoUrl={resultUrl} onCreateAnother={reset} />
            )}
          </div>

          {/* Features Section */}
          {!uploadedFile && !resultUrl && (
            <div className="grid md:grid-cols-2 gap-6 pt-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="bg-gradient-to-br from-purple-100 to-blue-100 p-3 rounded-lg w-fit mb-4">
                    <feature.icon className="w-6 h-6 text-purple-600" />
                  </div>
                  <h3 className="text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                </div>
              ))}
            </div>
          )}

          {/* How it works */}
          {!uploadedFile && !resultUrl && (
            <div className="bg-white rounded-xl border border-gray-200 p-8">
              <h2 className="text-gray-900 text-center mb-8">How It Works</h2>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center space-y-3">
                  <div className="bg-purple-100 text-purple-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto">
                    1
                  </div>
                  <h3 className="text-gray-900">Upload</h3>
                  <p className="text-sm text-gray-600">
                    Upload your video file in MP4, MOV, or other supported formats
                  </p>
                </div>
                <div className="text-center space-y-3">
                  <div className="bg-purple-100 text-purple-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto">
                    2
                  </div>
                  <h3 className="text-gray-900">Process</h3>
                  <p className="text-sm text-gray-600">
                    Our AI applies cinematic effects, color grading, and optimization
                  </p>
                </div>
                <div className="text-center space-y-3">
                  <div className="bg-purple-100 text-purple-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto">
                    3
                  </div>
                  <h3 className="text-gray-900">Download</h3>
                  <p className="text-sm text-gray-600">
                    Download your enhanced cinematic video and share it anywhere
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <footer className="border-t border-gray-200 bg-white py-8 mt-16">
        <div className="container mx-auto px-4 text-center text-sm text-gray-500">
          <p>© 2025 Cinematic Video Creator. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};
