import { Suspense, useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

function Shapes() {
  const group = useRef();
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, mouse.current.x * 0.25, 0.05);
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -mouse.current.y * 0.18, 0.05);
    group.current.position.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.15;
    group.current.children.forEach((c, i) => {
      c.rotation.x += delta * (0.1 + i * 0.05);
      c.rotation.y += delta * (0.08 + i * 0.03);
    });
  });

  return (
    <group ref={group} position={[0.6, 0, 0]}>
      <Float speed={1.4} rotationIntensity={0.4} floatIntensity={1.2}>
        <mesh>
          <icosahedronGeometry args={[1.5, 0]} />
          <meshStandardMaterial color="#c9a24b" wireframe transparent opacity={0.55} />
        </mesh>
      </Float>
      <Float speed={1.8} rotationIntensity={0.6} floatIntensity={1.6}>
        <mesh position={[-2.4, 0.6, -1]}>
          <torusKnotGeometry args={[0.7, 0.22, 128, 16]} />
          <meshStandardMaterial color="#e8cf9a" metalness={0.9} roughness={0.15} />
        </mesh>
      </Float>
      <Float speed={1.2} rotationIntensity={0.5} floatIntensity={1.4}>
        <mesh position={[2.4, -0.4, -0.8]}>
          <octahedronGeometry args={[0.9, 0]} />
          <meshStandardMaterial color="#0d1428" emissive="#c9a24b" emissiveIntensity={0.25} metalness={0.6} roughness={0.3} />
        </mesh>
      </Float>
      <Float speed={1.6} rotationIntensity={0.3} floatIntensity={1.8}>
        <mesh position={[-1.6, -1.8, 0.5]} rotation={[0.6, 0.4, 0]}>
          <boxGeometry args={[0.8, 2.6, 0.8]} />
          <meshStandardMaterial color="#1b2748" metalness={0.7} roughness={0.25} />
        </mesh>
        <mesh position={[-0.6, -1.4, 0.5]} rotation={[0.6, 0.4, 0]}>
          <boxGeometry args={[0.8, 1.8, 0.8]} />
          <meshStandardMaterial color="#243356" metalness={0.7} roughness={0.25} />
        </mesh>
      </Float>
      <Float speed={2} rotationIntensity={0.8} floatIntensity={2}>
        <mesh position={[1.8, 1.4, -1.2]}>
          <sphereGeometry args={[0.35, 32, 32]} />
          <MeshDistortMaterial color="#e8cf9a" distort={0.35} speed={2} metalness={0.8} roughness={0.2} />
        </mesh>
      </Float>
    </group>
  );
}

export default function Hero3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
      style={{ background: 'transparent' }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} color="#fff4d6" />
      <pointLight position={[-5, -2, 2]} intensity={0.6} color="#c9a24b" />
      <Suspense fallback={null}>
        <Shapes />
      </Suspense>
    </Canvas>
  );
}
