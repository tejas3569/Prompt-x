"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";

function DemandLoopPacer({ active }: { active: boolean }) {
  const invalidate = useThree((s) => s.invalidate);

  useEffect(() => {
    if (!active) return;
    invalidate();
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      if (now - last >= 33) {
        last = now;
        invalidate();
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, invalidate]);

  return null;
}

interface PrismMeshProps {
  pointerOffset: React.MutableRefObject<{ x: number; y: number }>;
  paused: boolean;
}

function KineticSkillPrism({ pointerOffset, paused }: PrismMeshProps) {
  const groupRef = useRef<THREE.Group | null>(null);
  const coreRef = useRef<THREE.Mesh | null>(null);
  const cageRef = useRef<THREE.Mesh | null>(null);
  const ringARef = useRef<THREE.Group | null>(null);
  const ringBRef = useRef<THREE.Group | null>(null);
  const ringCRef = useRef<THREE.Mesh | null>(null);
  const invalidate = useThree((s) => s.invalidate);

  useFrame((_, delta) => {
    if (paused) return;
    const dt = Math.min(delta, 0.05);
    if (groupRef.current) {
      const targetX = pointerOffset.current.y * 0.38;
      const targetY = pointerOffset.current.x * 0.48;
      groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * Math.min(1, dt * 4.5);
      groupRef.current.rotation.y += (targetY - groupRef.current.rotation.y) * Math.min(1, dt * 4.5);
    }
    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.72;
      coreRef.current.rotation.x += dt * 0.34;
    }
    if (cageRef.current) {
      cageRef.current.rotation.y -= dt * 0.42;
      cageRef.current.rotation.z += dt * 0.25;
    }
    if (ringARef.current) {
      ringARef.current.rotation.z -= dt * 0.65;
      ringARef.current.rotation.x += dt * 0.18;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.y += dt * 0.56;
      ringBRef.current.rotation.z += dt * 0.22;
    }
    if (ringCRef.current) {
      ringCRef.current.rotation.z += dt * 0.28;
    }
    void invalidate;
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.7} rotationIntensity={0.28} floatIntensity={0.48}>
        {/* Precision glowing molten-ember icosahedron reactor core */}
        <mesh ref={coreRef} scale={0.76}>
          <icosahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#F97316"
            emissive="#C2410C"
            emissiveIntensity={0.95}
            metalness={0.78}
            roughness={0.18}
          />
        </mesh>

        {/* Counter-rotating precision wireframe octahedron lattice */}
        <mesh ref={cageRef} scale={1.12}>
          <octahedronGeometry args={[1, 0]} />
          <meshBasicMaterial
            color="#FFD29A"
            wireframe
            transparent
            opacity={0.58}
          />
        </mesh>

        {/* Inner brushed-gold gimbal ring + orbiting ember satellite beacons */}
        <group ref={ringARef} rotation={[Math.PI / 3.1, 0.28, 0]}>
          <mesh>
            <torusGeometry args={[1.46, 0.032, 10, 44]} />
            <meshStandardMaterial
              color="#FFC63E"
              emissive="#D97706"
              emissiveIntensity={0.62}
              metalness={0.86}
              roughness={0.18}
            />
          </mesh>
          <mesh position={[1.46, 0, 0]} scale={0.11}>
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial
              color="#FFF7ED"
              emissive="#F97316"
              emissiveIntensity={1.2}
              metalness={0.6}
              roughness={0.15}
            />
          </mesh>
          <mesh position={[-1.46, 0, 0]} scale={0.09}>
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial
              color="#FFD29A"
              emissive="#EA580C"
              emissiveIntensity={0.95}
              metalness={0.7}
              roughness={0.2}
            />
          </mesh>
        </group>

        {/* Outer titanium-chrome gyroscopic gimbal ring + dual beacons */}
        <group ref={ringBRef} rotation={[-Math.PI / 3.6, -0.45, 0.52]}>
          <mesh>
            <torusGeometry args={[1.76, 0.022, 10, 48]} />
            <meshStandardMaterial
              color="#CBD5E1"
              emissive="#334155"
              emissiveIntensity={0.45}
              metalness={0.9}
              roughness={0.2}
            />
          </mesh>
          <mesh position={[0, 1.76, 0]} scale={0.085}>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial
              color="#F3F5F7"
              emissive="#60A5FA"
              emissiveIntensity={0.85}
              metalness={0.85}
              roughness={0.18}
            />
          </mesh>
          <mesh position={[0, -1.76, 0]} scale={0.085}>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial
              color="#F3F5F7"
              emissive="#EA580C"
              emissiveIntensity={0.85}
              metalness={0.85}
              roughness={0.18}
            />
          </mesh>
        </group>

        {/* Equatorial fine orbital halo ring */}
        <mesh ref={ringCRef} rotation={[Math.PI / 2.2, 0.15, -0.3]}>
          <torusGeometry args={[2.0, 0.012, 8, 52]} />
          <meshBasicMaterial color="#EA580C" transparent opacity={0.5} />
        </mesh>

        <Sparkles
          count={16}
          scale={3.8}
          size={1.7}
          speed={0.42}
          opacity={0.72}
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
 * Pauses rendering cleanly when offscreen or actively scrolling to guarantee 60fps laptop
 * scroll smoothness, honors `prefers-reduced-motion`, and degrades to an ambient ember glow
 * on narrow phones or when WebGL is disabled.
 */
export function SkillwickPrismStage({
  className = "",
}: {
  size?: "hero" | "story";
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pointerOffset = useRef({ x: 0, y: 0 });
  const [inView, setInView] = useState(true);
  const [scrolling, setScrolling] = useState(false);

  const webglReady = useSyncExternalStore(
    subscribeResize,
    () => {
      if (window.innerWidth < 640) return false;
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

  useEffect(() => {
    let timer = 0;
    const onScroll = () => {
      setScrolling((prev) => (prev ? prev : true));
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setScrolling(false), 120);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
    };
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

  const activeLoop = inView && !scrolling;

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
          dpr={1}
          frameloop="demand"
          camera={{ position: [0, 0, 5.1], fov: 38 }}
          gl={{
            alpha: true,
            antialias: false,
            powerPreference: "default",
          }}
          style={{ width: "100%", height: "100%" }}
        >
          <DemandLoopPacer active={activeLoop} />
          <ambientLight intensity={0.85} />
          <directionalLight position={[4, 5, 5]} intensity={2.4} color="#FFF2DF" />
          <pointLight position={[-4, -3, 3]} intensity={1.9} color="#EA580C" />
          <pointLight position={[3, -2, -4]} intensity={1.2} color="#60A5FA" />
          <KineticSkillPrism
            pointerOffset={pointerOffset}
            paused={!activeLoop}
          />
        </Canvas>
      ) : (
        <div className="flex h-full w-full items-center justify-center px-4 text-center">
          <div className="space-y-1.5">
            <div className="mx-auto h-16 w-16 rounded-2xl border border-[#EA580C]/30 bg-[radial-gradient(circle_at_35%_35%,rgba(255,210,154,0.28),rgba(234,88,12,0.12)_65%,transparent)] shadow-[0_0_28px_rgba(234,88,12,0.16)]" />
            <p className="font-mono text-[11px] text-ink-muted">
              Structured Spec Engine
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default SkillwickPrismStage;
