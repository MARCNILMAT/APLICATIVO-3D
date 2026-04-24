import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ThreeDCanvas from '@/components/3d/3DCanvas';
import DimensionControls from '@/components/3d/DimensionControls';
import { Download, Share2, Layers, Cpu } from 'lucide-react';

export default function Editor() {
  const { modelId } = useParams();
  const navigate = useNavigate();

  return (
    <div className="flex flex-1 w-full overflow-hidden absolute inset-0 pt-[73px]">
      {/* 3D Viewport Area */}
      <div className="flex-1 h-full p-6 relative">
        <div className="h-full w-full relative">
          <ThreeDCanvas modelUrl={`mock_url_for_${modelId}`} />
          
          <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 bg-black/60 backdrop-blur-xl border border-white/10 px-8 py-3 rounded-2xl flex gap-6 text-sm font-medium shadow-2xl">
            <button className="text-white/60 hover:text-primary transition-colors flex items-center gap-2"><Layers className="w-4 h-4"/> Nodes</button>
            <div className="w-px h-5 bg-white/10 self-center"></div>
            <button className="text-white/60 hover:text-primary transition-colors">Isolate</button>
            <div className="w-px h-5 bg-white/10 self-center"></div>
            <button className="text-white/60 hover:text-primary transition-colors">Reset Camera</button>
          </div>
        </div>
      </div>

      {/* Editor Sidebar */}
      <div className="w-[420px] border-l border-white/5 bg-black/40 backdrop-blur-3xl p-8 overflow-y-auto flex flex-col gap-8 relative z-10 shadow-[-20px_0_40px_rgba(0,0,0,0.5)]">
        <div>
          <h2 className="text-2xl font-bold text-white mb-1 tracking-tight">Model Configurator</h2>
          <p className="text-sm font-mono text-white/30 truncate">ID: {modelId}</p>
        </div>

        <DimensionControls />

        <div className="glass p-6 rounded-2xl border border-white/10 space-y-4 shadow-lg shadow-black/50">
           <h3 className="font-bold text-lg text-white flex items-center gap-2"><Cpu className="w-5 h-5 text-purple-400"/> Mesh Operations</h3>
           <button className="w-full bg-white/5 hover:bg-white/10 border border-white/10 text-white py-3 rounded-xl transition-colors flex justify-center items-center gap-2 text-sm font-medium">
             Fix Non-Manifold Edges
           </button>
           <button className="w-full bg-white/5 hover:bg-white/10 border border-white/10 text-white py-3 rounded-xl transition-colors flex justify-center items-center gap-2 text-sm font-medium">
             Decimate (Reduce Poly)
           </button>
        </div>

        <div className="mt-auto space-y-4 pt-8 border-t border-white/5">
           <button 
             onClick={() => navigate(`/export/${modelId}`)}
             className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:opacity-90 text-white font-bold py-4 rounded-xl shadow-[0_0_20px_rgba(20,184,166,0.3)] hover:shadow-[0_0_30px_rgba(20,184,166,0.5)] active:scale-95 transition-all flex justify-center items-center gap-3"
           >
             <Download className="w-5 h-5" /> Export Mesh (.STL)
           </button>
           <button className="w-full bg-transparent hover:bg-white/5 text-white/60 hover:text-white py-3 rounded-xl transition-all border border-white/5 flex justify-center items-center gap-3 text-sm font-medium">
             <Share2 className="w-4 h-4" /> Share Link
           </button>
        </div>
      </div>
    </div>
  );
}
