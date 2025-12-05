import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';

const GeometricShape = ({ position, color, geometryType, speed }: { position: [number, number, number], color: string, geometryType: 'box' | 'octahedron' | 'torus', speed: number }) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * speed;
      meshRef.current.rotation.y += delta * speed * 0.5;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1}>
      <mesh ref={meshRef} position={position}>
        {geometryType === 'box' && <boxGeometry args={[1, 1, 1]} />}
        {geometryType === 'octahedron' && <octahedronGeometry args={[1, 0]} />}
        {geometryType === 'torus' && <torusGeometry args={[0.8, 0.2, 16, 32]} />}
        <meshStandardMaterial
          color={color}
          roughness={0.1}
          metalness={0.8}
        />
      </mesh>
    </Float>
  );
};

const Hero3DScene: React.FC<{ isDark: boolean }> = ({ isDark }) => {
  const primaryColor = isDark ? "#D4AF37" : "#1a1a1a"; // Gold in dark, Black in light
  const secondaryColor = isDark ? "#ffffff" : "#D4AF37"; // White in dark, Gold in light

  return (
    <div className="absolute inset-0 z-0 h-screen w-full pointer-events-none">
      <Canvas dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 0, 8]} />
        <Environment preset={isDark ? "city" : "studio"} />
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
        
        {/* Decorative Floating Elements */}
        <GeometricShape position={[-3, 1, -2]} color={primaryColor} geometryType="octahedron" speed={0.2} />
        <GeometricShape position={[3.5, -1, -1]} color={secondaryColor} geometryType="torus" speed={0.3} />
        <GeometricShape position={[-2, -2.5, 0]} color="#555" geometryType="box" speed={0.1} />
        <GeometricShape position={[4, 2, -3]} color={primaryColor} geometryType="box" speed={0.15} />

        {/* Particles or Stars for depth */}
        {isDark && (
           <points>
             <bufferGeometry>
               <bufferAttribute
                 attach="attributes-position"
                 count={100}
                 array={new Float32Array(300).map(() => (Math.random() - 0.5) * 20)}
                 itemSize={3}
               />
             </bufferGeometry>
             <pointsMaterial size={0.05} color="#D4AF37" transparent opacity={0.6} />
           </points>
        )}
      </Canvas>
    </div>
  );
};

export default Hero3DScene;