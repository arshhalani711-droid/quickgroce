import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment, PerspectiveCamera, MeshDistortMaterial, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { cn } from '../lib/utils';

function IconFruits() {
  return (
    <group>
      <mesh>
        <sphereGeometry args={[0.8, 32, 32]} />
        <meshStandardMaterial color="#22c55e" roughness={0.1} metalness={0.5} />
      </mesh>
      <mesh position={[0, 0.8, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 0.3, 8]} />
        <meshStandardMaterial color="#3f2305" />
      </mesh>
    </group>
  );
}

function IconDairy() {
  return (
    <group>
      <mesh rotation={[0, 0, 0]}>
        <cylinderGeometry args={[0.5, 0.5, 1.4, 32]} />
        <meshStandardMaterial color="#ffffff" roughness={0.2} />
      </mesh>
    </group>
  );
}

function IconBeverages() {
  return (
    <group>
      <mesh>
        <cylinderGeometry args={[0.5, 0.4, 1.2, 32]} />
        <meshStandardMaterial color="#3b82f6" roughness={0.1} metalness={0.6} />
      </mesh>
      <mesh position={[0.2, 0.6, 0]} rotation={[0, 0, -0.4]}>
        <cylinderGeometry args={[0.02, 0.02, 0.5, 8]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
    </group>
  );
}

function IconSnacks() {
  return (
    <mesh rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.7, 0.7, 0.1, 32]} />
      <meshStandardMaterial color="#eab308" roughness={0.5} />
    </mesh>
  );
}

function IconPersonal() {
  return (
    <mesh>
      <capsuleGeometry args={[0.4, 0.8, 4, 16]} />
      <meshStandardMaterial color="#f43f5e" roughness={0.2} metalness={0.3} />
    </mesh>
  );
}

function IconHousehold() {
  return (
    <group>
      <RoundedBox args={[1, 1, 1]} radius={0.1} smoothness={4}>
        <meshStandardMaterial color="#a855f7" roughness={0.3} />
      </RoundedBox>
    </group>
  );
}

function IconFrozen() {
  return (
    <mesh rotation={[Math.PI / 4, Math.PI / 4, 0]}>
      <octahedronGeometry args={[0.8, 0]} />
      <meshStandardMaterial color="#06b6d4" roughness={0} metalness={0.8} transparent opacity={0.8} />
    </mesh>
  );
}

export default function Category3DIcon({ categoryId, active, hovered }: { categoryId: string, active: boolean, hovered?: boolean }) {
  const isElevated = active || hovered;
  
  const renderIcon = () => {
    switch (categoryId) {
      case 'fruits-veg': return <IconFruits />;
      case 'dairy-bread': return <IconDairy />;
      case 'beverages': return <IconBeverages />;
      case 'snacks': return <IconSnacks />;
      case 'personal-care': return <IconPersonal />;
      case 'household': return <IconHousehold />;
      case 'frozen': return <IconFrozen />;
      default: return <IconFruits />;
    }
  };

  return (
    <div className="w-20 h-20 relative pointer-events-none">
      <Canvas dpr={[1, 2]} gl={{ alpha: true }}>
        <PerspectiveCamera makeDefault position={[0, 0, 4]} fov={50} />
        <ambientLight intensity={0.5} />
        <pointLight 
          position={[10, 10, 10]} 
          intensity={isElevated ? 2 : 1} 
          color="#22c55e" 
        />
        <pointLight 
          position={[-10, -10, -10]} 
          intensity={0.5} 
          color="#3b82f6" 
        />
        
        <Float 
          speed={isElevated ? 5 : 2} 
          rotationIntensity={isElevated ? 2 : 1} 
          floatIntensity={isElevated ? 2 : 1}
          floatingRange={[-0.2, 0.2]}
        >
          {renderIcon()}
        </Float>
        <Environment preset="city" />
      </Canvas>
      
      {/* Background Glow */}
      <div className={cn(
        "absolute inset-0 bg-green-500/0 rounded-full blur-2xl transition-all duration-500 -z-10",
        isElevated ? "bg-green-500/20 scale-150" : "scale-100"
      )} />
    </div>
  );
}
