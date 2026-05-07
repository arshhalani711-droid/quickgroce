import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

function Particles() {
  const ref = useRef<THREE.Points>(null);
  
  const stride = 3;
  const count = 2000;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * stride);
    for (let i = 0; i < count; i++) {
      pos[i * stride] = (Math.random() - 0.5) * 50;
      pos[i * stride + 1] = (Math.random() - 0.5) * 50;
      pos[i * stride + 2] = (Math.random() - 0.5) * 50;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x += 0.0002;
      ref.current.rotation.y += 0.0001;
    }
  });

  return (
    <Points ref={ref} positions={positions} stride={stride} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#22c55e"
        size={0.15}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.3}
      />
    </Points>
  );
}

export default function Background3D() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {/* Soft gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-tr from-green-500/5 via-transparent to-purple-500/5" />
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-green-500/10 rounded-full blur-[150px]" />
      <div className="absolute bottom-[10%] right-[-10%] w-[30%] h-[30%] bg-emerald-500/10 rounded-full blur-[120px]" />
      
      <Canvas camera={{ position: [0, 0, 10], fov: 75 }}>
        <Particles />
      </Canvas>
    </div>
  );
}
