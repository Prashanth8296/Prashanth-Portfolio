"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function Particles() {
  const pointsRef = useRef<THREE.Points>(null!);

  // Create particle positions
  const positions = useMemo(() => {
    const count = 8000;
    const pos = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 30;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }

    return pos;
  }, []);

  // Modern Three.js geometry
  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();

    geo.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );

    return geo;
  }, [positions]);

  useFrame(({ clock, mouse }) => {
    if (!pointsRef.current) return;

    pointsRef.current.rotation.y = clock.elapsedTime * 0.03;

    pointsRef.current.rotation.x =
      Math.sin(clock.elapsedTime * 0.2) * 0.05;

    pointsRef.current.position.x = mouse.x * 0.5;

    pointsRef.current.position.y = mouse.y * 0.5;
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        color="#ff8a00"
        size={0.08}
        transparent
        opacity={0.75}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function CinematicLayer() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas
        camera={{
          position: [0, 0, 10],
          fov: 60,
        }}
      >
        {/* Lights */}

        <ambientLight intensity={0.5} />

        <pointLight
          position={[5, 5, 5]}
          intensity={10}
          color="#ff8a00"
        />

        <pointLight
          position={[-5, -5, 5]}
          intensity={8}
          color="#4da3ff"
        />

        <Float
          speed={1}
          rotationIntensity={0.3}
          floatIntensity={0.8}
        >
          <Particles />
        </Float>
      </Canvas>
    </div>
  );
}