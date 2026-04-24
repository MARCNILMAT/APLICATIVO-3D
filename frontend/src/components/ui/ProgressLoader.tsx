import React from 'react';
import { useAppStore } from '@/store/useAppStore';

export default function ProgressLoader() {
  const { progressPercent, statusText } = useAppStore();

  return (
    <div className="w-full max-w-lg mx-auto glass p-10 rounded-3xl border border-white/10 shadow-2xl space-y-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 z-0"></div>
      
      <div className="relative z-10 space-y-6">
        <div className="flex justify-between items-end">
          <h3 className="text-xl font-medium tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">{statusText}</h3>
          <span className="text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">{progressPercent}%</span>
        </div>
        
        <div className="w-full h-4 bg-black/40 rounded-full overflow-hidden shadow-inner border border-white/5">
          <div 
            className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 transition-all duration-700 ease-out relative"
            style={{ width: `${progressPercent}%` }}
          >
            <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
          </div>
        </div>
        
        <p className="text-sm text-foreground/50 text-center animate-pulse pt-2">
          Generating depth maps and solving point clouds...
        </p>
      </div>
    </div>
  );
}
