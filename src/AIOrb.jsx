
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  Sparkles,
  Torus,
  MeshDistortMaterial,
} from "@react-three/drei";
import { useRef } from "react";

function Core() {
  const coreRef = useRef();
  const ringRef = useRef();
  const secondRingRef = useRef();

  useFrame((state) => {
    const time = state.clock.elapsedTime;

    if (coreRef.current) {
      coreRef.current.rotation.y = time * 0.35;
      coreRef.current.rotation.x = state.pointer.y * 0.2;
    }

    if (ringRef.current) {
      ringRef.current.rotation.x = time * 0.25;
      ringRef.current.rotation.y = time * 0.4;
    }

    if (secondRingRef.current) {
      secondRingRef.current.rotation.x = time * -0.3;
      secondRingRef.current.rotation.y = time * 0.2;
    }
  });

  return (
    <group>
      <Float speed={2} rotationIntensity={0.4} floatIntensity={0.7}>
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[1, 2]} />
          <meshStandardMaterial
            color="#8b5cf6"
            emissive="#6d28d9"
            emissiveIntensity={2}
            metalness={0.8}
            roughness={0.2}
            wireframe
          />
        </mesh>

        <mesh scale={0.65}>
          <sphereGeometry args={[1, 48, 48]} />
          <MeshDistortMaterial
            color="#2563eb"
            emissive="#1d4ed8"
            emissiveIntensity={1.5}
            distort={0.35}
            speed={2}
            roughness={0.1}
            metalness={0.8}
            transparent
            opacity={0.65}
          />
        </mesh>

        <mesh scale={0.2}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshBasicMaterial color="white" />
        </mesh>
      </Float>

      <Torus ref={ringRef} args={[1.55, 0.012, 16, 120]}>
        <meshStandardMaterial
          color="#a78bfa"
          emissive="#8b5cf6"
          emissiveIntensity={3}
        />
      </Torus>

      <Torus
        ref={secondRingRef}
        args={[1.8, 0.008, 16, 120]}
        rotation={[Math.PI / 2.5, 0, 0]}
      >
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#0ea5e9"
          emissiveIntensity={3}
        />
      </Torus>
    </group>
  );
}

export default function AIOrb() {
  return (
    <div className="w-full h-[350px] md:h-[450px]">
      <Canvas camera={{ position: [0, 0, 4.8], fov: 45 }}>
        <ambientLight intensity={0.7} />

        <pointLight
          position={[3, 3, 3]}
          intensity={4}
          color="#8b5cf6"
        />

        <pointLight
          position={[-3, -2, 2]}
          intensity={3}
          color="#38bdf8"
        />

        <Core />

        <Sparkles
          count={160}
          scale={5}
          size={2.5}
          speed={0.5}
          color="#a78bfa"
        />

        <Sparkles
          count={80}
          scale={3}
          size={3}
          speed={0.8}
          color="#38bdf8"
        />
      </Canvas>
    </div>
  );
}
