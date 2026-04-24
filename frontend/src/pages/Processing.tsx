import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ProgressLoader from '@/components/ui/ProgressLoader';
import { useAppStore } from '@/store/useAppStore';

export default function Processing() {
  const { modelId } = useParams();
  const navigate = useNavigate();
  const { setProgress } = useAppStore();

  useEffect(() => {
    // Mock simulation of the backend status polling
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += Math.random() * 5;
      
      if (currentProgress < 30) {
        setProgress(Math.floor(currentProgress), "Running COLMAP feature extraction...");
      } else if (currentProgress < 70) {
        setProgress(Math.floor(currentProgress), "Generating dense point cloud...");
      } else if (currentProgress < 95) {
        setProgress(Math.floor(currentProgress), "Applying Poisson mesh generation...");
      } else if (currentProgress < 100) {
        setProgress(100, "Finalizing model...");
      } else {
        clearInterval(interval);
        setTimeout(() => {
          navigate(`/editor/${modelId}`);
        }, 1200);
      }
    }, 500);

    return () => clearInterval(interval);
  }, [modelId, navigate, setProgress]);

  return (
    <div className="flex-1 flex items-center justify-center p-8 overflow-hidden relative">
      <div className="absolute top-1/4 left-1/4 w-[40rem] h-[40rem] bg-blue-500/10 rounded-full blur-[120px] mix-blend-screen pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[40rem] h-[40rem] bg-purple-500/10 rounded-full blur-[120px] mix-blend-screen pointer-events-none"></div>
      
      <div className="relative z-10 text-center w-full transform -translate-y-12">
        <h2 className="text-4xl font-extrabold mb-12 text-white/90 drop-shadow-md">Reconstructing Space & Time...</h2>
        <ProgressLoader />
      </div>
    </div>
  );
}
