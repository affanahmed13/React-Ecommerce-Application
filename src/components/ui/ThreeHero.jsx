import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sparkles, Environment } from '@react-three/drei';
import { useRef } from 'react';

function FloatingSphere({ position, color, speed = 1, distort = 0.4 }) {
  const ref = useRef();
  useFrame((state) => {
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * speed * 0.3) * 0.2;
    ref.current.rotation.y += 0.003 * speed;
  });
  return (
    <Float speed={speed} rotationIntensity={0.5} floatIntensity={1.5}>
      <mesh ref={ref} position={position}>
        <sphereGeometry args={[1, 64, 64]} />
        <MeshDistortMaterial color={color} metalness={0.9} roughness={0.1} transparent opacity={0.6} distort={distort} speed={2} />
      </mesh>
    </Float>
  );
}

function FloatingTorus({ position, color, speed = 1 }) {
  const ref = useRef();
  useFrame((state) => {
    ref.current.rotation.x = state.clock.elapsedTime * speed * 0.2;
    ref.current.rotation.z = Math.sin(state.clock.elapsedTime * speed * 0.4) * 0.3;
  });
  return (
    <Float speed={speed} rotationIntensity={0.8} floatIntensity={1.2}>
      <mesh ref={ref} position={position}>
        <torusGeometry args={[1, 0.35, 32, 64]} />
        <MeshDistortMaterial color={color} metalness={0.95} roughness={0.05} transparent opacity={0.55} distort={0.3} speed={1.5} />
      </mesh>
    </Float>
  );
}

function FloatingIco({ position, color, speed = 1 }) {
  const ref = useRef();
  useFrame((state) => {
    ref.current.rotation.y = state.clock.elapsedTime * speed * 0.25;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * speed * 0.3) * 0.15;
  });
  return (
    <Float speed={speed} rotationIntensity={0.6} floatIntensity={1.8}>
      <mesh ref={ref} position={position}>
        <icosahedronGeometry args={[1, 0]} />
        <MeshDistortMaterial color={color} metalness={0.9} roughness={0.05} transparent opacity={0.5} distort={0.4} speed={2.5} />
      </mesh>
    </Float>
  );
}

function FloatingOctahedron({ position, color, speed = 1 }) {
  const ref = useRef();
  useFrame((state) => {
    ref.current.rotation.y = state.clock.elapsedTime * speed * 0.3;
    ref.current.rotation.z = Math.cos(state.clock.elapsedTime * speed * 0.2) * 0.2;
  });
  return (
    <Float speed={speed} rotationIntensity={0.7} floatIntensity={1.4}>
      <mesh ref={ref} position={position}>
        <octahedronGeometry args={[0.8, 0]} />
        <MeshDistortMaterial color={color} metalness={0.85} roughness={0.1} transparent opacity={0.45} distort={0.35} speed={2} />
      </mesh>
    </Float>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} color="#06b6d4" />
      <directionalLight position={[-5, 3, -5]} intensity={0.6} color="#8b5cf6" />
      <pointLight position={[0, 5, 0]} intensity={0.8} color="#3b82f6" />
      <pointLight position={[-3, -3, 2]} intensity={0.4} color="#06b6d4" />

      <FloatingSphere position={[-3.5, 1.5, -2]} color="#06b6d4" speed={0.8} distort={0.45} />
      <FloatingSphere position={[4, -1, -3]} color="#3b82f6" speed={1.2} distort={0.35} />
      <FloatingSphere position={[0, 3, -4]} color="#8b5cf6" speed={0.6} distort={0.5} />

      <FloatingTorus position={[-2, -2, -1.5]} color="#06b6d4" speed={0.7} />
      <FloatingTorus position={[3, 2.5, -2.5]} color="#8b5cf6" speed={1} />

      <FloatingIco position={[2, -2.5, -2]} color="#3b82f6" speed={0.9} />
      <FloatingIco position={[-4, 0.5, -3]} color="#06b6d4" speed={0.5} />

      <FloatingOctahedron position={[1.5, 1, -1]} color="#8b5cf6" speed={0.6} />
      <FloatingOctahedron position={[-1, -3, -2.5]} color="#3b82f6" speed={0.8} />

      <Sparkles count={150} scale={14} size={2.5} speed={0.4} color="#22d3ee" opacity={0.5} />
      <Sparkles count={80} scale={10} size={1.8} speed={0.3} color="#818cf8" opacity={0.4} />
      <Sparkles count={50} scale={8} size={1.2} speed={0.5} color="#60a5fa" opacity={0.3} />

      <Environment preset="night" />
    </>
  );
}

export default function ThreeHero() {
  return (
    <div className="absolute inset-0 z-0" style={{ background: 'linear-gradient(135deg, #0c1222 0%, #0f172a 30%, #1e1b4b 60%, #0c1222 100%)' }}>
      <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 8], fov: 55 }} gl={{ antialias: true, alpha: true }} style={{ width: '100%', height: '100%' }}>
        <Scene />
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/5 pointer-events-none" />
    </div>
  );
}
