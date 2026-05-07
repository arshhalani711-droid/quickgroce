import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, PerspectiveCamera, Environment, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

function GroceryBasket() {
  const group = useRef<THREE.Group>(null);
  const appleRef = useRef<THREE.Mesh>(null);
  const boxRef = useRef<THREE.Mesh>(null);
  const bottleRef = useRef<THREE.Mesh>(null);
  const eggRef = useRef<THREE.Mesh>(null);
  const lightRef = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const { x, y } = state.mouse;

    if (group.current) {
      // Main group parallax
      const targetRotationX = (y * 0.2) + Math.cos(t / 3) / 12;
      const targetRotationY = (x * 0.2) + Math.sin(t / 2) / 8;
      
      group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, targetRotationX, 0.05);
      group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, targetRotationY, 0.05);
      group.current.position.y = THREE.MathUtils.lerp(group.current.position.y, (Math.sin(t / 1.5)) / 8, 0.05);
    }

    // Individual item parallax offsets for depth
    if (appleRef.current) appleRef.current.position.x = -1.2 + (x * 0.1);
    if (boxRef.current) boxRef.current.position.x = 1 + (x * -0.15);
    if (bottleRef.current) bottleRef.current.position.z = -0.5 + (y * 0.2);
    if (eggRef.current) eggRef.current.position.y = -0.2 + (y * -0.1);

    // Dynamic light tracking cursor
    if (lightRef.current) {
      lightRef.current.position.set(x * 5, y * 5, 2);
    }
  });

  return (
    <group ref={group}>
      <pointLight ref={lightRef} intensity={2} color="#22c55e" distance={10} />
      
      {/* Abstract Fruit: Apple */}
      <Float speed={2} rotationIntensity={1} floatIntensity={2}>
        <mesh ref={appleRef} position={[-1.2, 0.5, 0]}>
          <sphereGeometry args={[0.6, 32, 32]} />
          <meshStandardMaterial color="#22c55e" roughness={0.1} metalness={0.6} />
        </mesh>
      </Float>

      {/* Abstract Packaged: Box */}
      <Float speed={1.5} rotationIntensity={2} floatIntensity={1.5}>
        <mesh ref={boxRef} position={[1, 0, 0.5]} rotation={[0.4, 0.2, 0.1]}>
          <boxGeometry args={[0.8, 0.8, 0.8]} />
          <meshStandardMaterial color="#eab308" roughness={0.3} metalness={0.2} />
        </mesh>
      </Float>

      {/* Abstract Beverage: Bottle */}
      <Float speed={2.5} rotationIntensity={0.5} floatIntensity={1}>
        <mesh ref={bottleRef} position={[0, -0.6, -0.5]}>
          <cylinderGeometry args={[0.35, 0.35, 1, 32]} />
          <meshStandardMaterial color="#3b82f6" roughness={0.1} metalness={0.8} />
        </mesh>
      </Float>

      {/* Abstract Dairy: Egg shape */}
      <Float speed={3} rotationIntensity={1} floatIntensity={1}>
        <mesh ref={eggRef} position={[-0.4, -0.2, 0.8]}>
          <sphereGeometry args={[0.3, 32, 32]} />
          <meshStandardMaterial color="#ffffff" roughness={0.4} />
        </mesh>
      </Float>

      {/* Decorative rings */}
      <mesh position={[0, -1.2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2, 0.02, 16, 100]} />
        <meshBasicMaterial color="#22c55e" transparent opacity={0.15} />
      </mesh>
      <mesh position={[0, -1.2, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={0.8}>
        <torusGeometry args={[2, 0.01, 16, 100]} />
        <meshBasicMaterial color="#22c55e" transparent opacity={0.1} />
      </mesh>
    </group>
  );
}

export default function ThreeHero() {
  return (
    <div className="w-full h-[500px] lg:h-[700px] relative pointer-events-auto">
      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 0, 5]} />
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />
        
        <GroceryBasket />
        
        <ContactShadows 
          position={[0, -1.5, 0]} 
          opacity={0.4} 
          scale={10} 
          blur={2} 
          far={4} 
        />
        
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
