import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import React, { Suspense } from 'react';

const Home = React.lazy(() => import('./pages/Home'));
const Processing = React.lazy(() => import('./pages/Processing'));
const Editor = React.lazy(() => import('./pages/Editor'));
const Export = React.lazy(() => import('./pages/Export'));

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background flex flex-col">
        <header className="px-6 py-4 border-b border-white/10 glass flex justify-between items-center z-50">
          <h1 className="text-2xl font-black tracking-tight" style={{ background: 'linear-gradient(to right, #60a5fa, #c084fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            3D MeshGen
          </h1>
        </header>

        <main className="flex-1 relative flex flex-col">
          <Suspense fallback={<div className="flex h-full w-full items-center justify-center">Loading Module...</div>}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/processing/:modelId" element={<Processing />} />
              <Route path="/editor/:modelId" element={<Editor />} />
              <Route path="/export/:modelId" element={<Export />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </main>
      </div>
    </BrowserRouter>
  );
}
