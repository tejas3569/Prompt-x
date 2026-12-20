"use client";

import React, {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";

/**
 * Generates an instant synchronous equirectangular studio reflection map
 * (warm key softbox, amber rim light, cool fill strip) without triggering heavy
 * runtime PMREM cubemap shader passes that stall software/laptop GPUs.
 */
function StudioReflectionRig() {
  const envTex = useMemo(() => {
    const w = 64;
    const h = 32;
    const data = new Uint8Array(w * h * 4);

    for (let y = 0; y < h; y++) {
      const v = y / (h - 1);
      for (let x = 0; x < w; x++) {
        const u = x / (w - 1);
        const keyGlow = Math.exp(-(((u - 0.28) * 3.8) ** 2 + ((v - 0.72) * 3.2) ** 2));
        const amberRim = Math.exp(-(((u - 0.76) * 3.4) ** 2 + ((v - 0.38) * 2.8) ** 2));
        const coolFill = Math.exp(-(((u - 0.56) * 4.2) ** 2 + ((v - 0.8) * 3.5) ** 2));
        const overhead = Math.exp(-(((v - 0.88) * 5.0) ** 2)) * 0.65;

        const r = Math.min(255, Math.round(14 + keyGlow * 235 + amberRim * 230 + coolFill * 110 + overhead * 180));
        const g = Math.min(255, Math.round(17 + keyGlow * 210 + amberRim * 115 + coolFill * 165 + overhead * 170));
        const b = Math.min(255, Math.round(22 + keyGlow * 185 + amberRim * 35 + coolFill * 240 + overhead * 175));

        const idx = (y * w + x) * 4;
        data[idx] = r;
        data[idx + 1] = g;
        data[idx + 2] = b;
        data[idx + 3] = 255;
      }
    }

    const tex = new THREE.DataTexture(data, w, h, THREE.RGBAFormat);
    tex.mapping = THREE.EquirectangularReflectionMapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }, []);

  useEffect(() => {
    return () => {
      envTex.dispose();
    };
  }, [envTex]);

  return <primitive object={envTex} attach="environment" />;
}

/**
 * Throttles R3F demand-mode rendering to ~30fps when active and halts
 * completely during page scroll or offscreen intervals for 60fps UI smoothness.
 */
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

/**
 * Extrudes the signature Skillwick curved spark mark with multi-segment bevels
 * centered symmetrically on the origin for precision studio lighting.
 */
function createSkillwickEmblemGeometry(): THREE.ExtrudeGeometry {
  const tx = (x: number) => (x - 257) / 132;
  const ty = (y: number) => -(y - 228) / 132;

  const shape = new THREE.Shape();
  shape.moveTo(tx(312), ty(80));
  shape.bezierCurveTo(
    tx(250),
    ty(112),
    tx(208),
    ty(176),
    tx(160),
    ty(264)
  );
  shape.lineTo(tx(248), ty(264));
  shape.lineTo(tx(246), ty(376));
  shape.bezierCurveTo(
    tx(294),
    ty(330),
    tx(332),
    ty(276),
    tx(354),
    ty(220)
  );
  shape.lineTo(tx(268), ty(220));
  shape.bezierCurveTo(
    tx(272),
    ty(170),
    tx(288),
    ty(122),
    tx(312),
    ty(80)
  );
  shape.closePath();

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.22,
    bevelEnabled: true,
    bevelThickness: 0.085,
    bevelSize: 0.048,
    bevelSegments: 3,
    curveSegments: 16,
  });
  geometry.center();
  geometry.computeVertexNormals();
  return geometry;
}

interface PrismMeshProps {
  pointerOffset: React.MutableRefObject<{ x: number; y: number }>;
  paused: boolean;
  compact: boolean;
}

function KineticSkillEmblem({
  pointerOffset,
  paused,
  compact,
}: PrismMeshProps) {
  const groupRef = useRef<THREE.Group | null>(null);
  const sparkGroupRef = useRef<THREE.Group | null>(null);
  const bezelRef = useRef<THREE.Group | null>(null);
  const goldRingRef = useRef<THREE.Group | null>(null);
  const chromeRingRef = useRef<THREE.Group | null>(null);

  const emblemGeometry = useMemo(() => createSkillwickEmblemGeometry(), []);
  const emblemMaterials = useMemo(() => {
    const face = new THREE.MeshStandardMaterial({
      color: "#FF8424",
      emissive: "#C84208",
      emissiveIntensity: 0.45,
      metalness: 0.72,
      roughness: 0.16,
      envMapIntensity: 1.5,
    });
    const chamfer = new THREE.MeshStandardMaterial({
      color: "#FFC857",
      emissive: "#D97706",
      emissiveIntensity: 0.35,
      metalness: 0.94,
      roughness: 0.12,
      envMapIntensity: 1.85,
    });
    return [face, chamfer];
  }, []);

  useEffect(() => {
    return () => {
      emblemGeometry.dispose();
      emblemMaterials.forEach((m) => m.dispose());
    };
  }, [emblemGeometry, emblemMaterials]);

  useFrame(({ clock }, delta) => {
    if (paused) return;
    const dt = Math.min(delta, 0.05);
    const t = clock.elapsedTime;

    if (groupRef.current) {
      const targetX = pointerOffset.current.y * 0.36;
      const targetY = pointerOffset.current.x * 0.52;
      groupRef.current.rotation.x +=
        (targetX - groupRef.current.rotation.x) * Math.min(1, dt * 5);
      groupRef.current.rotation.y +=
        (targetY - groupRef.current.rotation.y) * Math.min(1, dt * 5);
    }
    if (sparkGroupRef.current) {
      sparkGroupRef.current.rotation.y = Math.sin(t * 0.85) * 0.42;
      sparkGroupRef.current.rotation.z = Math.cos(t * 0.6) * 0.06;
    }
    if (bezelRef.current) {
      bezelRef.current.rotation.y += dt * 0.34;
      bezelRef.current.rotation.x = Math.sin(t * 0.5) * 0.14;
    }
    if (goldRingRef.current) {
      goldRingRef.current.rotation.z -= dt * 0.58;
      goldRingRef.current.rotation.x += dt * 0.22;
    }
    if (chromeRingRef.current) {
      chromeRingRef.current.rotation.y -= dt * 0.44;
      chromeRingRef.current.rotation.z += dt * 0.19;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.55} rotationIntensity={0.22} floatIntensity={0.38}>
        {/* Two-tone precision-machined beveled Skillwick Spark centerpiece */}
        <group ref={sparkGroupRef}>
          <mesh geometry={emblemGeometry} material={emblemMaterials} scale={0.94} />

          {/* Brushed dark obsidian backplate giving sculpted luxury medal depth */}
          <mesh geometry={emblemGeometry} position={[0, 0, -0.055]} scale={[1.06, 1.06, 0.7]}>
            <meshStandardMaterial
              color="#1A2029"
              metalness={0.94}
              roughness={0.22}
              envMapIntensity={1.65}
            />
          </mesh>
        </group>

        {/* Inner brushed obsidian-titanium bezel ring + cardinal studs */}
        <group ref={bezelRef} rotation={[0.2, 0.15, 0]}>
          <mesh>
            <torusGeometry args={[1.26, 0.042, 12, 48]} />
            <meshStandardMaterial
              color="#222B38"
              metalness={0.95}
              roughness={0.18}
              envMapIntensity={1.7}
            />
          </mesh>
          {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((angle, i) => (
            <mesh
              key={i}
              position={[Math.cos(angle) * 1.26, Math.sin(angle) * 1.26, 0]}
              scale={0.055}
            >
              <octahedronGeometry args={[1, 0]} />
              <meshStandardMaterial
                color="#FFD29A"
                emissive="#EA580C"
                emissiveIntensity={0.85}
                metalness={0.9}
                roughness={0.14}
              />
            </mesh>
          ))}
        </group>

        {/* Precision champagne-gold inner gyroscopic gimbal ring */}
        <group ref={goldRingRef} rotation={[Math.PI / 3.2, 0.32, 0]}>
          <mesh>
            <torusGeometry args={[1.52, 0.025, 10, 48]} />
            <meshStandardMaterial
              color="#FBBF24"
              emissive="#B45309"
              emissiveIntensity={0.34}
              metalness={0.95}
              roughness={0.14}
              envMapIntensity={1.8}
            />
          </mesh>
          <mesh position={[1.52, 0, 0]} scale={0.085}>
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial
              color="#FFF7ED"
              emissive="#FF8C32"
              emissiveIntensity={1.2}
              metalness={0.75}
              roughness={0.12}
            />
          </mesh>
          <mesh position={[-1.52, 0, 0]} scale={0.07}>
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial
              color="#FFD29A"
              emissive="#EA580C"
              emissiveIntensity={0.95}
              metalness={0.85}
              roughness={0.15}
            />
          </mesh>
        </group>

        {/* Outer brushed titanium-chrome gyroscope + sapphire/ember calibration nodes */}
        <group ref={chromeRingRef} rotation={[-Math.PI / 3.5, -0.42, 0.48]}>
          <mesh>
            <torusGeometry args={[1.78, 0.018, 10, 52]} />
            <meshStandardMaterial
              color="#CBD5E1"
              metalness={0.96}
              roughness={0.16}
              envMapIntensity={1.75}
            />
          </mesh>
          <mesh position={[0, 1.78, 0]} scale={0.068}>
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial
              color="#E0F2FE"
              emissive="#60A5FA"
              emissiveIntensity={0.9}
              metalness={0.8}
              roughness={0.14}
            />
          </mesh>
          <mesh position={[0, -1.78, 0]} scale={0.068}>
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial
              color="#FFEDD5"
              emissive="#EA580C"
              emissiveIntensity={0.9}
              metalness={0.8}
              roughness={0.14}
            />
          </mesh>
        </group>

        <Sparkles
          count={compact ? 10 : 14}
          scale={3.7}
          size={1.6}
          speed={0.38}
          opacity={0.7}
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
 * Interactive Three.js Skillwick 3D logo stage rendered across both laptop and
 * mobile viewports with synchronous studio HDRI DataTexture reflections and
 * demand-throttled animation that pauses offscreen or during active scroll.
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
    () => hasWebglSupport(),
    () => false
  );

  const isCompact = useSyncExternalStore(
    subscribeResize,
    () => window.innerWidth < 640,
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
          dpr={[1, 1.35]}
          frameloop="demand"
          camera={{ position: [0, 0, isCompact ? 5.25 : 4.9], fov: 38 }}
          gl={{
            alpha: true,
            antialias: true,
            powerPreference: "default",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.18,
          }}
          style={{ width: "100%", height: "100%" }}
        >
          <StudioReflectionRig />
          <DemandLoopPacer active={activeLoop} />

          <ambientLight intensity={0.48} />
          <directionalLight
            position={[4, 5, 5]}
            intensity={2.4}
            color="#FFF3E0"
          />
          <pointLight position={[-3.5, -2.5, 3]} intensity={1.9} color="#EA580C" />
          <pointLight position={[3, -2, -3.5]} intensity={1.2} color="#60A5FA" />

          <KineticSkillEmblem
            pointerOffset={pointerOffset}
            paused={!activeLoop}
            compact={isCompact}
          />
        </Canvas>
      ) : (
        <div className="flex h-full w-full items-center justify-center px-4 text-center">
          <div className="space-y-1.5">
            <div className="mx-auto h-16 w-16 rounded-2xl border border-[#EA580C]/30 bg-[radial-gradient(circle_at_35%_35%,rgba(255,210,154,0.28),rgba(234,88,12,0.12)_65%,transparent)] shadow-[0_0_28px_rgba(234,88,12,0.16)]" />
            <p className="font-mono text-[11px] text-ink-muted">
              Skillwick 3D Core
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default SkillwickPrismStage;
