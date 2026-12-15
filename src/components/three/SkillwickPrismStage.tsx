"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import { useReducedMotion } from "framer-motion";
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
  const ringARef = useRef<THREE.Mesh | null>(null);
  const ringBRef = useRef<THREE.Mesh | null>(null);
  const invalidate = useThree((s) => s.invalidate);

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
    void invalidate;
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.4} rotationIntensity={0.22} floatIntensity={0.42}>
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
          <torusGeometry args={[1.55, 0.018, 10, 48]} />
          <meshStandardMaterial
            color="#FFB36B"
            emissive="#EA580C"
            emissiveIntensity={0.55}
            metalness={0.75}
            roughness={0.25}
          />
        </mesh>

        <mesh ref={ringBRef} rotation={[-Math.PI / 4, -0.35, 0.4]}>
          <torusGeometry args={[1.82, 0.012, 10, 48]} />
          <meshBasicMaterial color="#94A3B8" transparent opacity={0.38} />
        </mesh>

        <Sparkles
          count={12}
          scale={3.5}
          size={1.6}
          speed={0.32}
          opacity={0.6}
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
  const reduced = useReducedMotion();
  const [inView, setInView] = useState(true);
  const [scrolling, setScrolling] = useState(false);

  const webglReady = useSyncExternalStore(
    subscribeResize,
    () => {
      if (reduced) return false;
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

  const activeLoop = inView && !scrolling && !reduced;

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
          <ambientLight intensity={0.75} />
          <directionalLight position={[4, 5, 5]} intensity={2.2} color="#FFD29A" />
          <pointLight position={[-4, -3, 3]} intensity={1.6} color="#EA580C" />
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
