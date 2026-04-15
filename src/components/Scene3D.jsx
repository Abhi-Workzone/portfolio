import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars, MeshDistortMaterial, Environment } from '@react-three/drei';
import * as THREE from 'three';

function CityGrid() {
  const groupRef = useRef();

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.getElapsedTime() * 0.015;
    }
  });

  const buildings = useMemo(() => {
    const items = [];
    for (let i = 0; i < 60; i++) {
      const x = (Math.random() - 0.5) * 35;
      const z = (Math.random() - 0.5) * 35;
      const height = Math.random() * 4 + 1;
      const width = Math.random() * 0.5 + 0.2;
      items.push({ x, z, height, width, key: i });
    }
    return items;
  }, []);

  return (
    <group ref={groupRef} position={[0, -4, 0]}>
      {buildings.map(({ x, z, height, width, key }) => (
        <mesh key={key} position={[x, height / 2, z]}>
          <boxGeometry args={[width, height, width]} />
          <meshStandardMaterial
            color="#050510"
            emissive="#ff9d00"
            emissiveIntensity={0.1}
            transparent
            opacity={0.8}
          />
        </mesh>
      ))}
      <gridHelper args={[50, 50, '#ff9d00', '#0a0a20']} position={[0, 0, 0]} />
    </group>
  );
}

function CinematicOrbs() {
  return (
    <group>
      <Float speed={1.5} rotationIntensity={1} floatIntensity={2}>
        <mesh position={[4, 2, -5]}>
          <sphereGeometry args={[1, 32, 32]} />
          <MeshDistortMaterial
            color="#ff9d00"
            emissive="#ff9d00"
            emissiveIntensity={0.5}
            distort={0.4}
            speed={2}
          />
        </mesh>
      </Float>
      <Float speed={2} rotationIntensity={1} floatIntensity={2}>
        <mesh position={[-4, 1, -8]}>
          <sphereGeometry args={[1.5, 32, 32]} />
          <MeshDistortMaterial
            color="#0066ff"
            emissive="#0066ff"
            emissiveIntensity={0.5}
            distort={0.3}
            speed={1.5}
          />
        </mesh>
      </Float>
    </group>
  );
}

function DataStream() {
  const points = useMemo(() => {
    const pts = [];
    for (let i = 0; i < 300; i++) {
      pts.push(
        (Math.random() - 0.5) * 25,
        (Math.random() - 0.5) * 25,
        (Math.random() - 0.5) * 25
      );
    }
    return new Float32Array(pts);
  }, []);

  const particleRef = useRef();

  useFrame(({ clock }) => {
    if (particleRef.current) {
      particleRef.current.rotation.y = clock.getElapsedTime() * 0.04;
      particleRef.current.position.y = Math.sin(clock.getElapsedTime() * 0.1) * 2;
    }
  });

  return (
    <points ref={particleRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={points.length / 3}
          array={points}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        color="#ff9d00"
        transparent
        opacity={0.4}
        sizeAttenuation
      />
    </points>
  );
}

function CameraRig() {
  useFrame(({ camera, clock }) => {
    const t = clock.getElapsedTime();
    // Heavy cinematic sway
    camera.position.x = Math.sin(t * 0.12) * 5;
    camera.position.z = 10 + Math.cos(t * 0.08) * 3;
    camera.position.y = 3 + Math.sin(t * 0.1) * 1;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function Scene3D({ className = '' }) {
  return (
    <div className={`absolute inset-0 ${className}`} style={{ zIndex: 0 }}>
      <Canvas
        camera={{ position: [0, 2, 10], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 1.5]}
        style={{ background: 'transparent' }}
      >
        <fog attach="fog" args={['#050508', 5, 30]} />

        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#ff9d00" />
        <pointLight position={[-10, 5, -10]} intensity={0.5} color="#0066ff" />
        <spotLight position={[0, 10, 0]} angle={0.3} penumbra={1} intensity={2} color="#ff9d00" />

        <CameraRig />
        <CityGrid />
        <DataStream />
        <CinematicOrbs />

        <Stars
          radius={100}
          depth={50}
          count={2000}
          factor={4}
          saturation={0}
          fade
          speed={1}
        />
      </Canvas>
    </div>
  );
}
