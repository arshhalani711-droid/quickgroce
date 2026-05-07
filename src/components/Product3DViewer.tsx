import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { 
  OrbitControls, 
  PerspectiveCamera, 
  Environment, 
  ContactShadows, 
  Float, 
  RoundedBox,
  Cylinder,
  Sphere,
  Torus
} from '@react-three/drei';
import * as THREE from 'three';
import { Product } from '../constants';

function FruitModel({ color }: { color: string }) {
  return (
    <group>
      <mesh castShadow>
        <sphereGeometry args={[1, 64, 64]} />
        <meshStandardMaterial color={color} roughness={0.1} metalness={0.2} />
      </mesh>
      <mesh position={[0, 1, 0]} castShadow>
        <cylinderGeometry args={[0.05, 0.05, 0.4, 8]} />
        <meshStandardMaterial color="#3f2305" />
      </mesh>
      <mesh position={[0.2, 1.1, 0]} rotation={[0, 0, 0.8]} castShadow>
        <sphereGeometry args={[0.1, 8, 8]} />
        <meshStandardMaterial color="#22c55e" />
      </mesh>
    </group>
  );
}

function BottleModel({ color, labelColor }: { color: string; labelColor: string }) {
  return (
    <group>
      {/* Body */}
      <mesh castShadow>
        <cylinderGeometry args={[0.6, 0.6, 2, 32]} />
        <meshStandardMaterial color={color} roughness={0.05} metalness={0.5} transparent opacity={0.9} />
      </mesh>
      {/* Neck */}
      <mesh position={[0, 1.2, 0]} castShadow>
        <cylinderGeometry args={[0.3, 0.5, 0.6, 32]} />
        <meshStandardMaterial color={color} roughness={0.05} metalness={0.5} transparent opacity={0.9} />
      </mesh>
      {/* Cap */}
      <mesh position={[0, 1.6, 0]} castShadow>
        <cylinderGeometry args={[0.32, 0.32, 0.2, 32]} />
        <meshStandardMaterial color="#ffffff" roughness={0.2} />
      </mesh>
      {/* Label */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.61, 0.61, 0.8, 32]} />
        <meshStandardMaterial color={labelColor} roughness={0.5} />
      </mesh>
    </group>
  );
}

function BoxModel({ color }: { color: string }) {
  return (
    <RoundedBox args={[1.2, 1.8, 0.6]} radius={0.05} smoothness={4} castShadow>
      <meshStandardMaterial color={color} roughness={0.3} metalness={0.1} />
    </RoundedBox>
  );
}

function BreadModel() {
  return (
    <group>
      <mesh castShadow>
        <boxGeometry args={[1.5, 0.8, 0.8]} />
        <meshStandardMaterial color="#d97706" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.4, 0]} castShadow>
        <sphereGeometry args={[0.7, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#fcd34d" roughness={0.8} />
      </mesh>
    </group>
  );
}

function FallingItems() {
  return (
    <group position={[0, 0, -2]}>
      {Array.from({ length: 20 }).map((_, i) => (
        <Float key={i} speed={2} rotationIntensity={2} floatIntensity={2}>
          <mesh position={[(Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10]}>
            <sphereGeometry args={[0.05, 8, 8]} />
            <meshBasicMaterial color="#22c55e" transparent opacity={0.2} />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

export default function Product3DViewer({ product }: { product: Product }) {
  const renderModel = () => {
    switch (product.category) {
      case 'fruits-veg':
        return <FruitModel color={product.name.toLowerCase().includes('mango') ? '#fbbf24' : '#ef4444'} />;
      case 'beverages':
        return <BottleModel color="#3b82f6" labelColor="#ffffff" />;
      case 'dairy-bread':
        if (product.name.toLowerCase().includes('bread')) return <BreadModel />;
        return <BottleModel color="#ffffff" labelColor="#3b82f6" />;
      case 'snacks':
        return <BoxModel color="#eab308" />;
      case 'personal-care':
        return <BottleModel color="#f43f5e" labelColor="#ffffff" />;
      case 'household':
        return <BoxModel color="#a855f7" />;
      case 'frozen':
        return <BoxModel color="#06b6d4" />;
      default:
        return <BoxModel color="#22c55e" />;
    }
  };

  return (
    <div className="w-full h-full min-h-[400px] relative bg-black/20 rounded-[32px] overflow-hidden cursor-move">
      <Canvas shadows dpr={[1, 2]} gl={{ alpha: true }}>
        <PerspectiveCamera makeDefault position={[0, 1, 5]} fov={40} />
        <ambientLight intensity={0.7} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />
        
        <Suspense fallback={null}>
          <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
            {renderModel()}
          </Float>
          
          <ContactShadows 
            position={[0, -1.5, 0]} 
            opacity={0.5} 
            scale={10} 
            blur={2} 
            far={4} 
          />
          
          <Environment preset="city" />
          <FallingItems />
        </Suspense>

        <OrbitControls 
          enablePan={false} 
          enableZoom={true}
          minDistance={2.5} 
          maxDistance={8}
          maxPolarAngle={Math.PI - 0.5}
          minPolarAngle={0.5}
          autoRotate={true}
          autoRotateSpeed={1}
          enableDamping={true}
          dampingFactor={0.05}
        />
      </Canvas>
      
      <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between pointer-events-none">
        <div className="flex gap-2">
          <div className="px-4 py-2 bg-black/40 backdrop-blur-md rounded-full border border-white/10">
            <p className="text-[10px] font-black text-white/60 uppercase tracking-widest">Drag to Rotate</p>
          </div>
          <div className="px-4 py-2 bg-black/40 backdrop-blur-md rounded-full border border-white/10">
            <p className="text-[10px] font-black text-white/60 uppercase tracking-widest">Scroll to Zoom</p>
          </div>
        </div>
        <div className="px-4 py-2 bg-black/40 backdrop-blur-md rounded-full border border-white/10">
          <p className="text-[10px] font-black text-green-400 uppercase tracking-widest">3D Preview Mode</p>
        </div>
      </div>
    </div>
  );
}
