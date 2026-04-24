import React from 'react';
import { useNavigate } from 'react-router-dom';
import ImageUploader from '@/components/ui/ImageUploader';
import { useAppStore } from '@/store/useAppStore';
import { Box, Wand2 } from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();
  const { uploadedImages, setModelId, setProgress } = useAppStore();

  const handleGenerate = async () => {
    // Basic mock logic before axios integration natively
    const mockModelId = "mod_" + Math.random().toString(36).substring(7);
    setModelId(mockModelId);
    setProgress(0, "Uploading images to Gateway...");
    navigate(`/processing/${mockModelId}`);
  };

  return (
    <div className="h-full w-full flex flex-col items-center justify-center p-8 overflow-y-auto pt-20 relative">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] -z-10 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[100px] -z-10 pointer-events-none"></div>

      <div className="max-w-3xl w-full text-center space-y-4 mb-14 drop-shadow-lg">
        <Box className="w-16 h-16 mx-auto text-primary mb-6 animate-bounce" style={{animationDuration: '3s'}} />
        <h1 className="text-4xl md:text-5xl font-black tracking-tight" style={{ background: 'linear-gradient(to right, #ffffff, #9ca3af)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Create 3D Models from Images
        </h1>
        <p className="text-lg text-foreground/60 w-3/4 mx-auto leading-relaxed">
          Upload a series of photos moving around your object. Our AI pipeline will construct a highly detailed, watertight 3D mesh automatically via structure-from-motion.
        </p>
      </div>

      <ImageUploader />

      <div className="mt-12 mb-20 w-full max-w-4xl flex justify-end">
        <button 
          onClick={handleGenerate}
          disabled={uploadedImages.length === 0}
          className="group relative inline-flex items-center gap-3 px-8 py-4 bg-primary/20 border border-primary/50 text-white font-bold rounded-2xl overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-[0_0_40px_rgba(59,130,246,0.3)] transition-all active:scale-95 duration-300 backdrop-blur-sm"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <span className="relative z-10 flex items-center gap-3 group-hover:text-white text-blue-100">
            <Wand2 className="w-5 h-5" />
            Generate 3D Model
          </span>
        </button>
      </div>
    </div>
  );
}
