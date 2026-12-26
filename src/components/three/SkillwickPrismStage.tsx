"use client";

import React, {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Image from "next/image";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import {
  isPageVisible,
  subscribeResize,
  subscribeScroll,
  subscribeVisibility,
} from "@/lib/motion/runtime";

/**
 * Generates an instant local equirectangular studio reflection map
 * (warm key softbox, amber rim light, cool fill strip) with zero external CDN fetch.
 */
function createStudioEnvTexture(): THREE.DataTexture {
  const w = 64;
  const h = 32;
  const data = new Uint8Array(w * h * 4);

  for (let y = 0; y < h; y++) {
    const v = y / (h - 1);
    for (let x = 0; x < w; x++) {
      const u = x / (w - 1);
      const keyGlow = Math.exp(-(((u - 0.26) * 4.2) ** 2 + ((v - 0.74) * 3.4) ** 2));
      const warmRim = Math.exp(-(((u - 0.78) * 3.8) ** 2 + ((v - 0.36) * 3.0) ** 2));
      const coolFill = Math.exp(-(((u - 0.56) * 4.6) ** 2 + ((v - 0.82) * 3.8) ** 2));
      const overhead = Math.exp(-(((v - 0.9) * 6.0) ** 2)) * 0.7;

      const r = Math.min(255, Math.round(12 + keyGlow * 242 + warmRim * 228 + coolFill * 108 + overhead * 185));
      const g = Math.min(255, Math.round(15 + keyGlow * 218 + warmRim * 112 + coolFill * 162 + overhead * 176));
      const b = Math.min(255, Math.round(20 + keyGlow * 195 + warmRim * 38 + coolFill * 238 + overhead * 180));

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
}

/**
 * Generates a fine procedural brushed-metal roughness/bump texture once in memory.
 */
function createBrushedMetalTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#c8c8c8";
    ctx.fillRect(0, 0, size, size);
    for (let y = 0; y < size; y++) {
      const shade = 158 + Math.round(Math.sin(y * 1.9) * 20 + Math.cos(y * 4.7) * 18 + ((y * 37) % 24) - 12);
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.fillRect(0, y, size, 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates a soft contact shadow radial texture placed beneath the floating emblem.
 */
function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(64, 64, 8, 64, 64, 60);
    grad.addColorStop(0, "rgba(0, 0, 0, 0.58)");
    grad.addColorStop(0.45, "rgba(0, 0, 0, 0.24)");
    grad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function StudioReflectionRig() {
  const envTex = useMemo(() => createStudioEnvTexture(), []);
  useEffect(() => {
    return () => {
      envTex.dispose();
    };
  }, [envTex]);
  return <primitive object={envTex} attach="environment" />;
}

function DemandLoopPacer({ active, minIntervalMs = 16 }: { active: boolean; minIntervalMs?: number }) {
  const invalidate = useThree((s) => s.invalidate);

  useEffect(() => {
    if (!active) return;
    invalidate();
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      if (now - last >= minIntervalMs) {
        last = now;
        invalidate();
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, invalidate, minIntervalMs]);

  return null;
}

/**
 * Extrudes the Skillwick emblem mark with precision chamfer bevels centered at origin.
 */
function createSkillwickEmblemGeometry(): THREE.ExtrudeGeometry {
  const tx = (x: number) => (x - 257) / 132;
  const ty = (y: number) => -(y - 228) / 132;

  const shape = new THREE.Shape();
  shape.moveTo(tx(312), ty(80));
  shape.bezierCurveTo(tx(250), ty(112), tx(208), ty(176), tx(160), ty(264));
  shape.lineTo(tx(248), ty(264));
  shape.lineTo(tx(246), ty(376));
  shape.bezierCurveTo(tx(294), ty(330), tx(332), ty(276), tx(354), ty(220));
  shape.lineTo(tx(268), ty(220));
  shape.bezierCurveTo(tx(272), ty(170), tx(288), ty(122), tx(312), ty(80));
  shape.closePath();

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.22,
    bevelEnabled: true,
    bevelThickness: 0.088,
    bevelSize: 0.048,
    bevelSegments: 2,
    curveSegments: 14,
  });
  geometry.center();
  geometry.computeVertexNormals();
  return geometry;
}

interface EmblemProps {
  pointerOffset: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgress: React.MutableRefObject<number>;
  paused: boolean;
  onFirstFrame: () => void;
}

function KineticSkillEmblem({
  pointerOffset,
  scrollProgress,
  paused,
  onFirstFrame,
}: EmblemProps) {
  const groupRef = useRef<THREE.Group | null>(null);
  const sparkGroupRef = useRef<THREE.Group | null>(null);
  const bezelRef = useRef<THREE.Group | null>(null);
  const goldRingRef = useRef<THREE.Group | null>(null);
  const chromeRingRef = useRef<THREE.Group | null>(null);
  const shadowRef = useRef<THREE.Mesh | null>(null);
  const enteredRef = useRef(0);
  const firstFrameFired = useRef(false);

  const assets = useMemo(() => {
    const emblemGeo = createSkillwickEmblemGeometry();
    const brushedTex = createBrushedMetalTexture();
    const shadowTex = createContactShadowTexture();

    const bezelGeo = new THREE.TorusGeometry(1.26, 0.042, 10, 44);
    const goldRingGeo = new THREE.TorusGeometry(1.52, 0.025, 8, 44);
    const chromeRingGeo = new THREE.TorusGeometry(1.78, 0.018, 8, 48);
    const nodeGeo = new THREE.OctahedronGeometry(1, 0);
    const shadowGeo = new THREE.PlaneGeometry(3.2, 0.9);

    const faceMat = new THREE.MeshPhysicalMaterial({
      color: "#F07A22",
      emissive: "#8A2B05",
      emissiveIntensity: 0.22,
      metalness: 0.86,
      roughness: 0.24,
      roughnessMap: brushedTex,
      bumpMap: brushedTex,
      bumpScale: 0.005,
      clearcoat: 0.82,
      clearcoatRoughness: 0.14,
      envMapIntensity: 1.45,
    });

    const chamferMat = new THREE.MeshStandardMaterial({
      color: "#E8B968",
      metalness: 0.96,
      roughness: 0.18,
      envMapIntensity: 1.75,
    });

    const obsidianMat = new THREE.MeshStandardMaterial({
      color: "#1B212A",
      metalness: 0.92,
      roughness: 0.28,
      roughnessMap: brushedTex,
      envMapIntensity: 1.55,
    });

    const chromeMat = new THREE.MeshStandardMaterial({
      color: "#CBD5E1",
      metalness: 0.96,
      roughness: 0.2,
      envMapIntensity: 1.7,
    });

    const brassMat = new THREE.MeshStandardMaterial({
      color: "#D8A44D",
      metalness: 0.95,
      roughness: 0.22,
      envMapIntensity: 1.65,
    });

    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    });

    return {
      emblemGeo,
      bezelGeo,
      goldRingGeo,
      chromeRingGeo,
      nodeGeo,
      shadowGeo,
      brushedTex,
      shadowTex,
      faceMat,
      chamferMat,
      obsidianMat,
      chromeMat,
      brassMat,
      shadowMat,
    };
  }, []);

  useEffect(() => {
    return () => {
      assets.emblemGeo.dispose();
      assets.bezelGeo.dispose();
      assets.goldRingGeo.dispose();
      assets.chromeRingGeo.dispose();
      assets.nodeGeo.dispose();
      assets.shadowGeo.dispose();
      assets.brushedTex.dispose();
      assets.shadowTex.dispose();
      assets.faceMat.dispose();
      assets.chamferMat.dispose();
      assets.obsidianMat.dispose();
      assets.chromeMat.dispose();
      assets.brassMat.dispose();
      assets.shadowMat.dispose();
    };
  }, [assets]);

  useFrame(({ clock }, delta) => {
    if (!firstFrameFired.current) {
      firstFrameFired.current = true;
      onFirstFrame();
    }
    if (paused) return;

    const dt = Math.min(delta, 0.05);
    const t = clock.elapsedTime;
    enteredRef.current = Math.min(1, enteredRef.current + dt * 2.2);
    const ease = 1 - (1 - enteredRef.current) ** 3;

    // Gentle idle float + scroll-linked yaw + damped pointer parallax
    const floatY = Math.sin(t * 1.15) * 0.09;
    if (groupRef.current) {
      const targetX = pointerOffset.current.y * 0.34;
      const targetY =
        pointerOffset.current.x * 0.48 + scrollProgress.current * 0.55;
      groupRef.current.rotation.x +=
        (targetX - groupRef.current.rotation.x) * Math.min(1, dt * 5);
      groupRef.current.rotation.y +=
        (targetY - groupRef.current.rotation.y) * Math.min(1, dt * 5);
      groupRef.current.position.y = floatY;
      const s = 0.88 + 0.12 * ease;
      groupRef.current.scale.set(s, s, s);
    }

    if (sparkGroupRef.current) {
      sparkGroupRef.current.rotation.y = Math.sin(t * 0.72) * 0.34;
      sparkGroupRef.current.rotation.z = Math.cos(t * 0.48) * 0.05;
    }
    if (bezelRef.current) {
      bezelRef.current.rotation.y += dt * 0.28;
      bezelRef.current.rotation.x = Math.sin(t * 0.42) * 0.12;
    }
    if (goldRingRef.current) {
      goldRingRef.current.rotation.z -= dt * 0.46;
      goldRingRef.current.rotation.x += dt * 0.18;
    }
    if (chromeRingRef.current) {
      chromeRingRef.current.rotation.y -= dt * 0.36;
      chromeRingRef.current.rotation.z += dt * 0.14;
    }
    if (shadowRef.current) {
      const s = 1 - floatY * 0.7;
      shadowRef.current.scale.set(s, s, 1);
    }
  });

  const emblemMaterials = useMemo(
    () => [assets.faceMat, assets.chamferMat],
    [assets.faceMat, assets.chamferMat]
  );

  return (
    <group>
      <group ref={groupRef}>
        <group ref={sparkGroupRef}>
          <mesh geometry={assets.emblemGeo} material={emblemMaterials} scale={0.94} />
          <mesh
            geometry={assets.emblemGeo}
            material={assets.obsidianMat}
            position={[0, 0, -0.058]}
            scale={[1.05, 1.05, 0.7]}
          />
        </group>

        <group ref={bezelRef} rotation={[0.2, 0.15, 0]}>
          <mesh geometry={assets.bezelGeo} material={assets.obsidianMat} />
          {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((angle, i) => (
            <mesh
              key={i}
              geometry={assets.nodeGeo}
              material={assets.chamferMat}
              position={[Math.cos(angle) * 1.26, Math.sin(angle) * 1.26, 0]}
              scale={0.052}
            />
          ))}
        </group>

        <group ref={goldRingRef} rotation={[Math.PI / 3.2, 0.32, 0]}>
          <mesh geometry={assets.goldRingGeo} material={assets.brassMat} />
          <mesh
            geometry={assets.nodeGeo}
            material={assets.chamferMat}
            position={[1.52, 0, 0]}
            scale={0.078}
          />
          <mesh
            geometry={assets.nodeGeo}
            material={assets.faceMat}
            position={[-1.52, 0, 0]}
            scale={0.064}
          />
        </group>

        <group ref={chromeRingRef} rotation={[-Math.PI / 3.5, -0.42, 0.48]}>
          <mesh geometry={assets.chromeRingGeo} material={assets.chromeMat} />
          <mesh
            geometry={assets.nodeGeo}
            material={assets.chromeMat}
            position={[0, 1.78, 0]}
            scale={0.062}
          />
          <mesh
            geometry={assets.nodeGeo}
            material={assets.faceMat}
            position={[0, -1.78, 0]}
            scale={0.062}
          />
        </group>
      </group>

      {/* Soft contact shadow plane underneath */}
      <mesh
        ref={shadowRef}
        geometry={assets.shadowGeo}
        material={assets.shadowMat}
        position={[0, -1.86, -0.4]}
        rotation={[-Math.PI / 2.2, 0, 0]}
      />
    </group>
  );
}

let cachedWebglSupport: boolean | null = null;
function hasWebglSupport(): boolean {
  if (cachedWebglSupport !== null) return cachedWebglSupport;
  try {
    const probe = document.createElement("canvas");
    const gl = probe.getContext("webgl2") || probe.getContext("webgl");
    cachedWebglSupport = !!gl;
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  } catch {
    cachedWebglSupport = false;
  }
  return cachedWebglSupport;
}

class PrismErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

/**
 * Photorealistic brushed-metal Skillwick 3D emblem built with raw Three.js + React Three Fiber
 * (zero `@react-three/drei` bundle overhead). Lazy-mounts near viewport, pauses offscreen /
 * scrolling / tab-hidden, handles WebGL context loss, disposes all GPU resources, and shows
 * an optimized static poster WebP fallback while loading or without WebGL.
 */
export function SkillwickPrismStage({
  className = "",
}: {
  size?: "hero" | "story";
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pointerOffset = useRef({ x: 0, y: 0 });
  const scrollProgress = useRef(0);
  const [nearViewport, setNearViewport] = useState(false);
  const [urgentViewport, setUrgentViewport] = useState(false);
  const [prewarmReady, setPrewarmReady] = useState(false);
  const [inView, setInView] = useState(false);
  const [scrolling, setScrolling] = useState(false);
  const [hasMountedCanvas, setHasMountedCanvas] = useState(false);
  const inViewRef = useRef(false);
  const [contextLost, setContextLost] = useState(false);
  const [ready, setReady] = useState(false);

  const pageVisible = useSyncExternalStore(
    (cb) => subscribeVisibility(() => cb()),
    () => isPageVisible(),
    () => true
  );

  const webglSupported = useSyncExternalStore(
    (cb) => subscribeResize(() => cb()),
    () => hasWebglSupport(),
    () => false
  );

  const isCompact = useSyncExternalStore(
    (cb) => subscribeResize(() => cb()),
    () => window.innerWidth < 640,
    () => false
  );

  useEffect(() => {
    const t = window.setTimeout(() => setPrewarmReady(true), 1100);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      return;
    }
    const ioNear = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNearViewport(true);
          ioNear.disconnect();
        }
      },
      { rootMargin: "750px" }
    );
    const ioUrgent = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setUrgentViewport(true);
          ioUrgent.disconnect();
        }
      },
      { rootMargin: "280px" }
    );
    const ioVisible = new IntersectionObserver(
      (entries) => {
        const visibleNow = entries.some((e) => e.isIntersecting);
        inViewRef.current = visibleNow;
        setInView(visibleNow);
      },
      { rootMargin: "220px" }
    );
    ioNear.observe(el);
    ioUrgent.observe(el);
    ioVisible.observe(el);
    return () => {
      ioNear.disconnect();
      ioUrgent.disconnect();
      ioVisible.disconnect();
    };
  }, []);

  useEffect(() => {
    return subscribeScroll(({ scrollY, scrolling: activeScroll }) => {
      setScrolling((prev) => (prev === activeScroll ? prev : activeScroll));
      if (!inViewRef.current) return;
      const el = containerRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight || 900;
        scrollProgress.current = Math.max(-1, Math.min(1, (vh * 0.5 - rect.top) / vh));
      } else {
        scrollProgress.current = Math.min(1, scrollY / 1400);
      }
    });
  }, []);

  const wantCanvas =
    webglSupported &&
    !contextLost &&
    (urgentViewport || (nearViewport && prewarmReady));

  // Defer initial Three.js WebGL shader compilation until the user pauses scrolling
  // so scrolling past the 3-step section never stalls mid-scroll.
  useEffect(() => {
    if (!wantCanvas || hasMountedCanvas || scrolling) return;
    const t = window.setTimeout(() => setHasMountedCanvas(true), 60);
    return () => window.clearTimeout(t);
  }, [wantCanvas, hasMountedCanvas, scrolling]);

  const showCanvas = webglSupported && !contextLost && hasMountedCanvas;
  const activeLoop = inView && pageVisible && !scrolling;

  return (
    <div
      ref={containerRef}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
        const ny = -(((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1);
        pointerOffset.current = { x: nx, y: ny };
      }}
      onPointerLeave={() => {
        pointerOffset.current = { x: 0, y: 0 };
      }}
      aria-hidden="true"
      className={`relative select-none overflow-hidden ${className}`}
    >
      {/* Instant WebP poster fallback while WebGL loads or on unsupported devices */}
      {!(ready && showCanvas) && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <Image
            src="/images/skillwick-3d-poster.webp"
            alt=""
            fill
            sizes="(max-width: 640px) 100vw, 440px"
            className="object-cover"
            priority={false}
          />
        </div>
      )}

      {showCanvas && (
        <PrismErrorBoundary
          fallback={
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <Image
                src="/images/skillwick-3d-poster.webp"
                alt=""
                fill
                sizes="(max-width: 640px) 100vw, 440px"
                className="object-cover"
                priority={false}
              />
            </div>
          }
        >
          <Canvas
            dpr={isCompact ? [1, 1.25] : 1}
            frameloop="demand"
            camera={{ position: [0, 0, isCompact ? 5.3 : 4.95], fov: 38 }}
            gl={{
              alpha: true,
              antialias: true,
              stencil: false,
              preserveDrawingBuffer: false,
              powerPreference: "high-performance",
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.12,
            }}
            onCreated={({ gl }) => {
              const canvas = gl.domElement;
              const onLost = (e: Event) => {
                e.preventDefault();
                setContextLost(true);
                setReady(false);
              };
              const onRestored = () => {
                setContextLost(false);
              };
              canvas.addEventListener("webglcontextlost", onLost, false);
              canvas.addEventListener("webglcontextrestored", onRestored, false);
            }}
            style={{ width: "100%", height: "100%" }}
          >
            <StudioReflectionRig />
            <DemandLoopPacer active={activeLoop} minIntervalMs={isCompact ? 33 : 24} />

            <ambientLight intensity={0.42} />
            <directionalLight position={[4.5, 5.5, 5]} intensity={2.7} color="#FFF4E4" />
            <pointLight position={[-4, -2.5, 3]} intensity={1.9} color="#EA580C" />

            <KineticSkillEmblem
              pointerOffset={pointerOffset}
              scrollProgress={scrollProgress}
              paused={!activeLoop}
              onFirstFrame={() => setReady(true)}
            />
          </Canvas>
        </PrismErrorBoundary>
      )}
    </div>
  );
}

export default SkillwickPrismStage;
