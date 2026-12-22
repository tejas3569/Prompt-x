"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  BEND_DEFAULTS,
  GLOW_DEFAULTS,
  MetalFx,
  PRESETS,
  redrawInstance,
  setGlowConfig,
  setInstanceDeform,
  setSharedPresetMode,
  useMetalBend,
  type DeformFn,
  type MetalFxPreset,
} from "metal-fx";
import {
  isPageVisible,
  subscribeRaf,
  subscribeScroll,
  subscribeVisibility,
} from "@/lib/motion/runtime";
import { cn } from "@/lib/utils/cn";

const METAL_SURFACE_STYLE: React.CSSProperties = {
  background:
    "linear-gradient(180deg, rgba(31, 38, 48, 0.98) 0%, rgba(15, 19, 25, 0.99) 100%)",
  boxShadow:
    "0 6px 22px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.14)",
};

const METAL_DEFORM_STYLE: React.CSSProperties = {
  background: "transparent",
  boxShadow: "none",
};

const FINE_POINTER_MEDIA = "(hover: hover) and (pointer: fine)";
let sharedPresetTuned = false;
let cachedMetalSupport: boolean | null = null;

/**
 * Probes real runtime WebGL2 + OffscreenCanvas support (guards against iOS Safari / Android
 * WebView builds where HTMLCanvasElement supports WebGL2 but OffscreenCanvas returns null).
 */
function canRunMetalFxWebGL(): boolean {
  if (cachedMetalSupport !== null) return cachedMetalSupport;
  if (typeof window === "undefined") return true;
  try {
    const domCanvas = document.createElement("canvas");
    const domGl = domCanvas.getContext("webgl2");
    if (!domGl) {
      cachedMetalSupport = false;
      return false;
    }
    domGl.getExtension("WEBGL_lose_context")?.loseContext();

    if (typeof OffscreenCanvas !== "undefined") {
      const off = new OffscreenCanvas(4, 4);
      const offGl = off.getContext("webgl2", {
        alpha: true,
        premultipliedAlpha: true,
        antialias: false,
      });
      if (!offGl) {
        cachedMetalSupport = false;
        return false;
      }
      const bmp = off.transferToImageBitmap();
      bmp.close();
      offGl.getExtension("WEBGL_lose_context")?.loseContext();
    }
    cachedMetalSupport = true;
  } catch {
    cachedMetalSupport = false;
  }
  return cachedMetalSupport;
}

class MetalErrorBoundary extends React.Component<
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
 * Genuine `metal-fx` (`https://libraries.dev/metal`, React port of `MetalFxKit`)
 * wrapper for send / enhance / generate buttons across mobile & desktop.
 * - Tunes the shared Paper `liquidMetal` shader + glow (`speed: 2.0`, vibrant chromatic
 *   shift, bright traveling halo) so molten chrome flows vividly on every screen.
 * - Desktop (`(hover: hover) and (pointer: fine)`): uses cursor-driven `useMetalBend`.
 * - Mobile / Touch (`!(hover: hover) and (pointer: fine)`): drives real `metal-fx` vector
 *   liquid-mercury wave deformation (`setInstanceDeform` + `redrawInstance`) + phone tilt
 *   (`deviceorientation`) + touch-tap ripple so the ring visibly ripples & flows on phones.
 * - Includes an automatic GPU fallback ring if a mobile browser rejects OffscreenCanvas WebGL2.
 */
export function LiquidMetalButton({
  children,
  fullWidth = false,
  preset = "chromatic",
  strength = 0.9,
  borderRadius = 12,
  className,
}: {
  children: React.ReactElement;
  fullWidth?: boolean;
  preset?: MetalFxPreset;
  strength?: number;
  borderRadius?: number;
  className?: string;
}) {
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState(false);
  const [inView, setInView] = useState(true);
  const [scrolling, setScrolling] = useState(false);
  const [finePointer, setFinePointer] = useState(true);
  const [webglReady, setWebglReady] = useState(true);
  const hostRef = useRef<HTMLDivElement | null>(null);
  const metalRef = useRef<HTMLDivElement | null>(null);
  const tapPulseRef = useRef<{ x: number; y: number; power: number }>({
    x: 0.5,
    y: 0.5,
    power: 0,
  });
  const tiltRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const pageVisible = useSyncExternalStore(
    (cb) => subscribeVisibility(() => cb()),
    () => isPageVisible(),
    () => true
  );

  useEffect(() => {
    let cancelled = false;
    const mountMetal = () => {
      if (cancelled) return;
      setWebglReady(canRunMetalFxWebGL());
      setMounted(true);
    };
    const timer = window.setTimeout(() => {
      if (typeof window.requestIdleCallback === "function") {
        window.requestIdleCallback(mountMetal, { timeout: 550 });
      } else {
        mountMetal();
      }
    }, 240);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInView(entry.isIntersecting);
      },
      { rootMargin: "140px", threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mounted || !webglReady || sharedPresetTuned) return;
    sharedPresetTuned = true;
    const base = PRESETS[preset]?.modes.dark ?? PRESETS.chromatic.modes.dark;
    setSharedPresetMode({
      ...base,
      speed: 2.0,
      repetition: 2.5,
      distortion: 0.24,
      contour: 0.72,
      shiftRed: 0.95,
      shiftBlue: 0.95,
    });
    setGlowConfig({
      ...GLOW_DEFAULTS,
      baseOp: 0.62,
      peakOp: 0.95,
      haloOpMul: 2.35,
      minDwellMs: 750,
    });
  }, [mounted, preset, webglReady]);

  useEffect(() => {
    const mq = window.matchMedia(FINE_POINTER_MEDIA);
    const sync = () => setFinePointer(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!finePointer) return;
    return subscribeScroll(({ scrolling: activeScroll }) => {
      setScrolling((prev) => (prev === activeScroll ? prev : activeScroll));
    });
  }, [finePointer]);

  // Desktop hover cursor bend
  useMetalBend(metalRef, () => ({
    ...BEND_DEFAULTS,
    applyTo: "ring",
    enabled: Boolean(webglReady && finePointer && active && !scrolling),
  }));

  // Mobile continuous liquid-mercury wave + tilt/tap deformation via public setInstanceDeform
  useEffect(() => {
    if (!mounted || !webglReady || finePointer) return;
    const rootEl = metalRef.current;
    const hostEl = hostRef.current;
    if (!rootEl || !hostEl) return;

    let canvas = rootEl.querySelector<HTMLCanvasElement>(".metal-fx-canvas");
    if (!canvas) return;

    let inView = true;
    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              inView = entries.some((e) => e.isIntersecting);
            },
            { rootMargin: "120px", threshold: 0.01 }
          )
        : null;
    observer?.observe(hostEl);

    const onOrientation = (ev: DeviceOrientationEvent) => {
      if (typeof ev.gamma === "number" && typeof ev.beta === "number") {
        tiltRef.current.x = Math.max(-1, Math.min(1, ev.gamma / 30));
        tiltRef.current.y = Math.max(-1, Math.min(1, (ev.beta - 40) / 30));
      }
    };
    window.addEventListener("deviceorientation", onOrientation, { passive: true });

    let phase = 0;
    let attached = false;
    let stepAccum = 0;

    const layers = {
      fill: "#171C24",
      rim: { inset: 0, width: 1.5, color: "rgba(255, 255, 255, 0.16)" },
      hairline: { inset: 3, width: 1, color: "rgba(255, 255, 255, 0.08)" },
    };

    const deformFn: DeformFn = (x, y, out) => {
      const w = Math.max(1, rootEl.clientWidth);
      const h = Math.max(1, rootEl.clientHeight);
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rx = x - cx;
      const ry = y - cy;
      const len = Math.max(1, Math.hypot(rx, ry));
      const nx = rx / len;
      const ny = ry / len;

      const angle = Math.atan2(ry, rx);
      // Organic continuous liquid mercury traveling wave + gentle phone tilt offset
      const wave =
        Math.sin(angle * 2 - phase * 2.2) * 1.45 +
        Math.cos(angle * 3 + phase * 1.5) * 0.75;

      // Touch-press elastic liquid bulge
      let tapDisp = 0;
      const pulse = tapPulseRef.current;
      if (pulse.power > 0.01) {
        const px = pulse.x * w;
        const py = pulse.y * h;
        const d = Math.hypot(x - px, y - py);
        const reach = Math.max(36, w * 0.28);
        tapDisp = pulse.power * 3.8 * Math.exp(-(d * d) / (reach * reach));
      }

      const disp = wave + tapDisp;
      out.x = x + nx * disp + tiltRef.current.x * 1.6;
      out.y = y + ny * disp + tiltRef.current.y * 1.6;
    };

    const attachDeform = () => {
      canvas = rootEl.querySelector<HTMLCanvasElement>(".metal-fx-canvas");
      if (canvas) {
        attached = setInstanceDeform(canvas, deformFn, layers, 6);
      }
    };
    attachDeform();

    const unsubRaf = subscribeRaf((_now, dt) => {
      if (!inView || !isPageVisible()) return;
      stepAccum += dt;
      if (stepAccum < 0.028) return;
      const elapsed = Math.min(0.05, stepAccum);
      stepAccum = 0;
      phase += elapsed * 1.35;
      if (tapPulseRef.current.power > 0.005) {
        tapPulseRef.current.power *= Math.pow(0.06, elapsed);
      } else {
        tapPulseRef.current.power = 0;
      }
      if (!attached) attachDeform();
      if (attached && canvas) redrawInstance(canvas);
    });

    return () => {
      unsubRaf();
      observer?.disconnect();
      window.removeEventListener("deviceorientation", onOrientation);
      if (canvas) setInstanceDeform(canvas, null, null, 0);
    };
  }, [finePointer, mounted, webglReady]);

  const layoutClass = cn(fullWidth ? "block w-full" : "inline-flex", className);

  const fallbackButton = (
    <div
      data-liquid-metal-fallback="true"
      className={cn(
        layoutClass,
        "relative p-[2.5px] overflow-hidden active:scale-[0.98] transition-transform duration-150"
      )}
      style={{
        borderRadius,
        boxShadow:
          "0 0 18px rgba(248, 250, 252, 0.16), 0 6px 20px rgba(0, 0, 0, 0.55)",
      }}
    >
      <span aria-hidden="true" className="mfx-fallback-ring" />
      <div
        className="relative z-10 w-full overflow-hidden [&_button]:!bg-transparent [&_button]:!border-transparent [&_button]:!shadow-none [&_button]:hover:!bg-transparent [&_button]:!text-[#F3F5F7] [&_a]:!bg-transparent [&_a]:!border-transparent [&_a]:!shadow-none [&_a]:hover:!bg-transparent [&_a]:!text-[#F3F5F7]"
        style={{
          borderRadius: Math.max(2, borderRadius - 2.5),
          background:
            "linear-gradient(180deg, rgba(31, 38, 48, 0.98) 0%, rgba(15, 19, 25, 0.99) 100%)",
        }}
      >
        {children}
      </div>
    </div>
  );

  if (mounted && !webglReady) {
    return fallbackButton;
  }

  return (
    <div
      ref={hostRef}
      onPointerEnter={() => setActive(true)}
      onPointerLeave={() => setActive(false)}
      onPointerDown={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        tapPulseRef.current = {
          x: (e.clientX - rect.left) / Math.max(1, rect.width),
          y: (e.clientY - rect.top) / Math.max(1, rect.height),
          power: 1,
        };
      }}
      onFocus={() => setActive(true)}
      onBlur={() => setActive(false)}
      className={cn(
        layoutClass,
        "active:scale-[0.98] transition-transform duration-150"
      )}
    >
      {mounted ? (
        <MetalErrorBoundary fallback={fallbackButton}>
          <MetalFx
            ref={metalRef}
            preset={preset}
            variant="button"
            theme="dark"
            strength={strength}
            glowGain={1.45}
            ringCssPx={3}
            innerShadow
            paused={!inView || !pageVisible || (finePointer && scrolling)}
            borderRadius={borderRadius}
            style={finePointer ? METAL_SURFACE_STYLE : METAL_DEFORM_STYLE}
            className={cn(fullWidth ? "w-full" : "inline-flex")}
          >
            {children}
          </MetalFx>
        </MetalErrorBoundary>
      ) : (
        children
      )}
    </div>
  );
}

export const LiquidMetalCta = LiquidMetalButton;
