import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CheckCircle2, Download, ExternalLink, Printer } from 'lucide-react';

export default function Export() {
  const { modelId } = useParams();
  const navigate = useNavigate();

  const handleDownload = () => {
    alert(`Downloading ${modelId}.stl...`);
  };

  return (
    <div className="flex-1 flex items-center justify-center p-8 bg-black/40 pt-20">
      <div className="max-w-2xl w-full glass p-12 rounded-3xl border border-white/10 text-center shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none"></div>
        
        <CheckCircle2 className="w-24 h-24 mx-auto text-emerald-400 mb-8 drop-shadow-lg" />
        
        <h2 className="text-3xl font-bold mb-4 text-white tracking-tight">Model Ready for Export!</h2>
        <p className="text-foreground/60 mb-12 w-4/5 mx-auto leading-relaxed">
          Your model <span className="font-mono text-primary bg-primary/10 px-2 py-0.5 rounded text-sm">{modelId}</span> has been processed, scaled, and optimized for watertight 3D printing.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <button 
            onClick={handleDownload}
            className="flex items-center justify-center gap-3 bg-gradient-to-r from-emerald-500 to-teal-500 hover:opacity-90 text-white font-bold py-5 px-6 rounded-2xl transition-all shadow-[0_0_30px_rgba(20,184,166,0.3)] active:scale-95"
          >
            <Download className="w-5 h-5" /> Download .STL
          </button>
          
          <button 
            onClick={() => alert('Opening printer software integrations...')}
            className="flex items-center justify-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold py-5 px-6 rounded-2xl transition-all active:scale-95"
          >
            <Printer className="w-5 h-5 opacity-70" /> Send to Slicer
          </button>
        </div>

        <div className="mt-10 pt-10 border-t border-white/5">
          <button 
            onClick={() => navigate('/')}
            className="text-primary hover:text-blue-400 transition-colors font-medium flex items-center justify-center gap-2 mx-auto hover:bg-primary/10 px-6 py-3 rounded-full"
          >
            Create New Model <ExternalLink className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
