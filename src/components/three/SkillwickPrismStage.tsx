"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";

interface PrismMeshProps {
  pointerOffset: React.MutableRefObject<{ x: number; y: number }>;
  paused: boolean;
}

function KineticSkillPrism({ pointerOffset, paused }: PrismMeshProps) {
  const groupRef = useRef<THREE.Group | null>(null);
  const coreRef = useRef<THREE.Mesh | null>(null);
  const ringARef = useRef<THREE.Mesh | null>(null);
  const ringBRef = useRef<THREE.Mesh | null>(null);

  useFrame((_, delta) => {
    if (paused) return;
    const dt = Math.min(delta, 0.05);
    if (groupRef.current) {
      const targetX = pointerOffset.current.y * 0.34;
      const targetY = pointerOffset.current.x * 0.42;
      groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * Math.min(1, dt * 4);
      groupRef.current.rotation.y += (targetY - groupRef.current.rotation.y) * Math.min(1, dt * 4);
    }
    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.45;
      coreRef.current.rotation.z += dt * 0.22;
    }
    if (ringARef.current) {
      ringARef.current.rotation.z -= dt * 0.35;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.x += dt * 0.28;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.5} rotationIntensity={0.22} floatIntensity={0.45}>
        {/* Faceted obsidian-ember core octahedron */}
        <mesh ref={coreRef} scale={0.95}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#EA580C"
            emissive="#9A3412"
            emissiveIntensity={0.65}
            metalness={0.84}
            roughness={0.22}
          />
        </mesh>

        {/* Precision wireframe cage echoing prompt framing */}
        <mesh scale={1.18}>
          <icosahedronGeometry args={[1, 0]} />
          <meshBasicMaterial
            color="#FFD29A"
            wireframe
            transparent
            opacity={0.34}
          />
        </mesh>

        {/* Orbital precision rings */}
        <mesh ref={ringARef} rotation={[Math.PI / 3, 0.2, 0]}>
          <torusGeometry args={[1.55, 0.018, 12, 64]} />
          <meshStandardMaterial
            color="#FFB36B"
            emissive="#EA580C"
            emissiveIntensity={0.55}
            metalness={0.75}
            roughness={0.25}
          />
        </mesh>

        <mesh ref={ringBRef} rotation={[-Math.PI / 4, -0.35, 0.4]}>
          <torusGeometry args={[1.82, 0.012, 12, 64]} />
          <meshBasicMaterial color="#94A3B8" transparent opacity={0.38} />
        </mesh>

        <Sparkles
          count={16}
          scale={3.6}
          size={1.6}
          speed={0.35}
          opacity={0.65}
          color="#FFD29A"
        />
      </Float>
    </group>
  );
}

function subscribeResize(cb: () => void) {
  window.addEventListener("resize", cb, { passive: true });
  return () => window.removeEventListener("resize", cb);
}

let cachedWebglSupport: boolean | null = null;
function hasWebglSupport(): boolean {
  if (cachedWebglSupport !== null) return cachedWebglSupport;
  try {
    const probe = document.createElement("canvas");
    cachedWebglSupport = !!(
      probe.getContext("webgl2") || probe.getContext("webgl")
    );
  } catch {
    cachedWebglSupport = false;
  }
  return cachedWebglSupport;
}

/**
 * Interactive transparent Three.js stage featuring a cursor-reactive faceted ember prism.
 * Automatically pauses rendering when scrolled offscreen, honors `prefers-reduced-motion`,
 * and falls back cleanly to a minimalist geometric SVG mark when WebGL is disabled or on compact phones.
 */
export function SkillwickPrismStage({
  size = "hero",
  className = "",
}: {
  size?: "hero" | "story";
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pointerOffset = useRef({ x: 0, y: 0 });
  const reduced = useReducedMotion();
  const [inView, setInView] = useState(true);
  const webglReady = useSyncExternalStore(
    subscribeResize,
    () => {
      if (reduced) return false;
      const minWidth = size === "story" ? 640 : 1024;
      if (window.innerWidth < minWidth) return false;
      return hasWebglSupport();
    },
    () => false
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        setInView(entries.some((e) => e.isIntersecting));
      },
      { rootMargin: "120px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    const ny = -(((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1);
    pointerOffset.current = { x: nx, y: ny };
  };

  const handlePointerLeave = () => {
    pointerOffset.current = { x: 0, y: 0 };
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-hidden="true"
      className={`relative select-none ${className}`}
    >
      {webglReady ? (
        <Canvas
          dpr={[1, 1.75]}
          frameloop={inView && !reduced ? "always" : "demand"}
          camera={{ position: [0, 0, 5.1], fov: 38 }}
          gl={{
            alpha: true,
            antialias: true,
            powerPreference: "high-performance",
          }}
          style={{ width: "100%", height: "100%" }}
        >
          <ambientLight intensity={0.75} />
          <directionalLight position={[4, 5, 5]} intensity={2.2} color="#FFD29A" />
          <pointLight position={[-4, -3, 3]} intensity={1.6} color="#EA580C" />
          <KineticSkillPrism
            pointerOffset={pointerOffset}
            paused={!inView || Boolean(reduced)}
          />
        </Canvas>
      ) : (
        <div className="flex h-full w-full items-center justify-center">
          <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-[#EA580C]/35 bg-[#0E1216]/85 shadow-[0_0_40px_rgba(234,88,12,0.18)]">
            <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
              <path
                d="M32 6L54 32L32 58L10 32L32 6Z"
                stroke="#EA580C"
                strokeWidth="2"
                fill="rgba(234,88,12,0.14)"
              />
              <path
                d="M32 6V58M10 32H54"
                stroke="#FFD29A"
                strokeOpacity="0.45"
                strokeWidth="1.2"
              />
              <circle cx="32" cy="32" r="4.5" fill="#F3F5F7" />
            </svg>
          </div>
        </div>
      )}
    </div>
  );
}

export default SkillwickPrismStage;
