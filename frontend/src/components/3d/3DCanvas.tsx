import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage, Center } from '@react-three/drei';

export default function ThreeDCanvas({ modelUrl }: { modelUrl?: string }) {
  return (
    <div className="w-full h-full bg-gradient-to-b from-black/40 to-black/80 rounded-2xl overflow-hidden glass border border-white/10 shadow-2xl relative">
      <Canvas shadows camera={{ position: [0, 2, 6], fov: 45 }}>
        <Suspense fallback={null}>
          <Stage environment="city" intensity={0.6}>
            <Center>
              {modelUrl ? (
                // In a real scenario we'd use useGLTF or STLLoader here
                <mesh>
                  <boxGeometry args={[1.5, 1.5, 1.5]} />
                  <meshStandardMaterial color="#8b5cf6" wireframe />
                </mesh>
              ) : (
                <group>
                  <mesh>
                    <torusGeometry args={[1, 0.4, 32, 100]} />
                    <meshStandardMaterial color="#3b82f6" wireframe={false} metalness={0.8} roughness={0.2} />
                  </mesh>
                </group>
              )}
            </Center>
          </Stage>
          <OrbitControls 
            makeDefault 
            minDistance={2} 
            maxDistance={20} 
            autoRotate 
            autoRotateSpeed={0.5} 
            enableDamping 
            dampingFactor={0.05} 
          />
        </Suspense>
      </Canvas>
      
      {/* Canvas UI overlay */}
      <div className="absolute top-4 left-4 flex gap-2">
        <div className="bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-lg text-xs font-medium border border-white/10 text-white/80">
          Left Click: Rotate
        </div>
        <div className="bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-lg text-xs font-medium border border-white/10 text-white/80">
          Scroll: Zoom
        </div>
      </div>
    </div>
  );
}
