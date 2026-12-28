
"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  RoundedBox,
  ContactShadows,
} from "@react-three/drei";
import { useTheme } from "next-themes";
import { useReducedMotion } from "motion/react";
import * as THREE from "three";

function CodeSymbol({ reduceMotion }) {
  const group = useRef(null);

  const material = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#8A9D72",
        metalness: 0.35,
        roughness: 0.28,
        clearcoat: 0.85,
        clearcoatRoughness: 0.2,
      }),
    []
  );

  useFrame((state, delta) => {
    if (!group.current || reduceMotion) return;

    const time = state.clock.elapsedTime;

    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      Math.sin(time * 0.6) * 0.4 +
        state.pointer.x * 0.35,
      3,
      delta
    );

    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      Math.sin(time * 0.4) * 0.12 -
        state.pointer.y * 0.2,
      3,
      delta
    );
  });

  return (
    <Float
      speed={reduceMotion ? 0 : 1.5}
      rotationIntensity={reduceMotion ? 0 : 0.15}
      floatIntensity={reduceMotion ? 0 : 0.5}
    >
      <group
        ref={group}
        rotation={[0.1, -0.15, -0.08]}
      >
        {/* Left bracket */}
        <group position={[-1.25, 0, 0]}>
          <RoundedBox
            args={[1.3, 0.32, 0.42]}
            radius={0.15}
            smoothness={6}
            position={[0, 0.43, 0]}
            rotation={[0, 0, Math.PI / 4]}
            material={material}
          />

          <RoundedBox
            args={[1.3, 0.32, 0.42]}
            radius={0.15}
            smoothness={6}
            position={[0, -0.43, 0]}
            rotation={[0, 0, -Math.PI / 4]}
            material={material}
          />
        </group>

        {/* Forward slash */}
        <RoundedBox
          args={[0.34, 2.65, 0.44]}
          radius={0.16}
          smoothness={6}
          rotation={[0, 0, -0.25]}
          material={material}
        />

        {/* Right bracket */}
        <group position={[1.25, 0, 0]}>
          <RoundedBox
            args={[1.3, 0.32, 0.42]}
            radius={0.15}
            smoothness={6}
            position={[0, 0.43, 0]}
            rotation={[0, 0, -Math.PI / 4]}
            material={material}
          />

          <RoundedBox
            args={[1.3, 0.32, 0.42]}
            radius={0.15}
            smoothness={6}
            position={[0, -0.43, 0]}
            rotation={[0, 0, Math.PI / 4]}
            material={material}
          />
        </group>
      </group>
    </Float>
  );
}

function OrbitalRings({ reduceMotion }) {
  const orbit = useRef(null);

  useFrame((state, delta) => {
    if (!orbit.current || reduceMotion) return;

    orbit.current.rotation.z += delta * 0.12;
  });

  return (
    <>
      <mesh rotation={[0.65, 0.35, 0.4]}>
        <torusGeometry args={[2.25, 0.009, 8, 160]} />
        <meshBasicMaterial
          color="#BFAE83"
          transparent
          opacity={0.65}
        />
      </mesh>

      <mesh rotation={[-0.35, 0.7, -0.4]}>
        <torusGeometry args={[2.05, 0.007, 8, 160]} />
        <meshBasicMaterial
          color="#7E8F6A"
          transparent
          opacity={0.45}
        />
      </mesh>

      <group
        ref={orbit}
        rotation={[0.65, 0.35, 0]}
      >
        <mesh position={[2.25, 0, 0]}>
          <sphereGeometry args={[0.045, 24, 24]} />
          <meshStandardMaterial
            color="#BFAE83"
            emissive="#BFAE83"
            emissiveIntensity={0.4}
          />
        </mesh>

        <mesh position={[-2.25, 0, 0]}>
          <sphereGeometry args={[0.025, 16, 16]} />
          <meshBasicMaterial color="#CAD8C5" />
        </mesh>
      </group>
    </>
  );
}

export default function CodeSculpture() {
  const { resolvedTheme } = useTheme();
  const reduceMotion = useReducedMotion();

  const isDark = resolvedTheme === "dark";

  return (
    <div
      className="relative h-full w-full"
      aria-hidden="true"
    >
      <Canvas
        camera={{
          position: [0, 0, 7.8],
          fov: 40,
        }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        frameloop={reduceMotion ? "demand" : "always"}
        fallback={
          <div className="flex h-full items-center justify-center font-display text-8xl text-muted">
            {"</>"}
          </div>
        }
      >
        <ambientLight intensity={isDark ? 1.3 : 1.8} />

        <directionalLight
          position={[4, 5, 5]}
          intensity={3}
          color="#F5F3E9"
        />

        <directionalLight
          position={[-4, -2, 3]}
          intensity={1.2}
          color="#CAD8C5"
        />

        <directionalLight
          position={[0, 3, -5]}
          intensity={2.5}
          color="#BFAE83"
        />

        <CodeSymbol reduceMotion={reduceMotion} />

        <OrbitalRings reduceMotion={reduceMotion} />

        <ContactShadows
          position={[0, -2.1, 0]}
          opacity={0.25}
          scale={8}
          blur={3}
          far={4}
          resolution={256}
        />
      </Canvas>
    </div>
  );
}
