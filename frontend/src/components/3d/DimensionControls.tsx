import React, { useState } from 'react';

export default function DimensionControls() {
  const [scale, setScale] = useState(1);
  const [proportional, setProportional] = useState(true);

  return (
    <div className="glass p-6 rounded-2xl border border-white/10 space-y-5">
      <div className="flex items-center justify-between border-b border-white/5 pb-4">
        <h3 className="font-bold text-lg text-white">Scale Controls</h3>
        <label className="flex items-center gap-2 text-sm font-medium cursor-pointer">
          <input 
            type="checkbox" 
            checked={proportional} 
            onChange={(e) => setProportional(e.target.checked)}
            className="accent-primary w-4 h-4 rounded"
          />
          <span className="text-white/70 hover:text-white transition-colors">Lock Ratio</span>
        </label>
      </div>

      <div className="space-y-4 pt-2">
        <div className="flex items-center gap-3">
          <span className="w-8 flex justify-center py-1 rounded bg-red-500/20 text-red-400 font-bold font-mono text-sm border border-red-500/30">X</span>
          <input 
            type="number" 
            value={scale} 
            onChange={e => setScale(Number(e.target.value))}
            className="bg-black/40 border border-white/10 rounded-lg px-4 py-2 flex-1 outline-none focus:border-primary/50 focus:bg-black/60 transition-all font-mono text-white" 
          />
          <span className="text-sm font-medium text-white/40">mm</span>
        </div>
        {!proportional && (
          <>
            <div className="flex items-center gap-3">
              <span className="w-8 flex justify-center py-1 rounded bg-green-500/20 text-green-400 font-bold font-mono text-sm border border-green-500/30">Y</span>
              <input 
                type="number" 
                defaultValue={scale}
                className="bg-black/40 border border-white/10 rounded-lg px-4 py-2 flex-1 outline-none focus:border-primary/50 focus:bg-black/60 transition-all font-mono text-white" 
              />
              <span className="text-sm font-medium text-white/40">mm</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-8 flex justify-center py-1 rounded bg-blue-500/20 text-blue-400 font-bold font-mono text-sm border border-blue-500/30">Z</span>
              <input 
                type="number" 
                defaultValue={scale}
                className="bg-black/40 border border-white/10 rounded-lg px-4 py-2 flex-1 outline-none focus:border-primary/50 focus:bg-black/60 transition-all font-mono text-white" 
              />
              <span className="text-sm font-medium text-white/40">mm</span>
            </div>
          </>
        )}
      </div>

      <div className="pt-4 grid grid-cols-2 gap-3">
        <button className="col-span-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:opacity-90 text-white py-3 rounded-xl font-semibold shadow-lg shadow-purple-500/20 transition-all active:scale-95">
          Apply Transforms
        </button>
        <button className="bg-white/5 hover:bg-white/10 border border-white/10 text-white py-2 rounded-lg font-medium transition-colors text-sm">
          Reset
        </button>
        <button className="bg-white/5 hover:bg-white/10 border border-white/10 text-white py-2 rounded-lg font-medium transition-colors text-sm">
          Auto Scale
        </button>
      </div>
    </div>
  );
}
