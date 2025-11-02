import { Film } from 'lucide-react';

export const Navbar = () => {
  return (
    <nav className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-purple-600 to-blue-600 p-2 rounded-lg">
              <Film className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-gray-900">Cinematic Video Creator</h1>
              <p className="text-sm text-gray-500">Transform your videos into cinematic masterpieces</p>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};
