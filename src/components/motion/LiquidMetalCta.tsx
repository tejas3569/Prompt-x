"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  GLOW_DEFAULTS,
  MetalFx,
  pauseShared,
  PRESETS,
  resumeShared,
  setGlowConfig,
  setSharedPresetMode,
  type MetalFxPreset,
} from "metal-fx";
import {
  isPageVisible,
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

const FINE_POINTER_MEDIA = "(hover: hover) and (pointer: fine)";
let sharedPresetTuned = false;
let sharedScrollHookBound = false;
let sharedResumeTimer = 0;
let cachedMetalSupport: boolean | null = null;

function ensureDesktopScrollPacer() {
  if (sharedScrollHookBound || typeof window === "undefined") return;
  sharedScrollHookBound = true;
  subscribeScroll(({ scrolling }) => {
    if (window.innerWidth < 1024) return;
    window.clearTimeout(sharedResumeTimer);
    if (scrolling) {
      pauseShared();
    } else {
      sharedResumeTimer = window.setTimeout(() => {
        resumeShared();
      }, 120);
    }
  });
}

/**
 * Probes runtime WebGL2 + OffscreenCanvas support cleanly without leaking contexts.
 * On fine-pointer desktops/laptops, avoids spinning up extra throwaway WebGL2 contexts
 * at startup (MetalErrorBoundary catches any unexpected WebGL failure safely).
 */
function canRunMetalFxWebGL(isFinePointer: boolean): boolean {
  if (cachedMetalSupport !== null) return cachedMetalSupport;
  if (typeof window === "undefined") return true;
  if (typeof WebGL2RenderingContext === "undefined") {
    cachedMetalSupport = false;
    return false;
  }
  if (isFinePointer) {
    cachedMetalSupport = true;
    return true;
  }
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
 * wrapper for send / enhance / generate / CTA buttons across mobile & desktop.
 * - Runs the smooth rotating Paper `liquidMetal` shader + glow (`preset="chromatic"`,
 *   `strength=0.9`, `innerShadow`) identically on both mobile and desktop/laptop
 *   (no jarring edge-shake deformation on mobile, and no crash-prone SVG/deform
 *   canvas reallocations on laptop).
 * - Pauses offscreen (`IntersectionObserver`), tab-hidden, and during active
 *   laptop scrolling, with automatic GPU CSS fallback if WebGL2 is unavailable.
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
  const [inView, setInView] = useState(false);
  const [hasEnteredView, setHasEnteredView] = useState(false);
  const [finePointer, setFinePointer] = useState(true);
  const [isDesktop, setIsDesktop] = useState(true);
  const [webglReady, setWebglReady] = useState(true);
  const hostRef = useRef<HTMLDivElement | null>(null);
  const pageVisible = useSyncExternalStore(
    (cb) => subscribeVisibility(() => cb()),
    () => isPageVisible(),
    () => true
  );

  useEffect(() => {
    const mq = window.matchMedia(FINE_POINTER_MEDIA);
    const mqDesk = window.matchMedia("(min-width: 1024px)");
    const sync = () => {
      setFinePointer(mq.matches);
      setIsDesktop(mqDesk.matches);
    };
    sync();
    mq.addEventListener("change", sync);
    mqDesk.addEventListener("change", sync);
    return () => {
      mq.removeEventListener("change", sync);
      mqDesk.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    const mountMetal = () => {
      if (cancelled) return;
      if (window.innerWidth >= 1024) {
        setIsDesktop(true);
        setMounted(true);
        return;
      }
      const isFine = window.matchMedia(FINE_POINTER_MEDIA).matches;
      setWebglReady(canRunMetalFxWebGL(isFine));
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
    if (!mounted || !webglReady || isDesktop || sharedPresetTuned) return;
    sharedPresetTuned = true;
    ensureDesktopScrollPacer();
    const base = PRESETS[preset]?.modes.dark ?? PRESETS.chromatic.modes.dark;
    setSharedPresetMode({
      ...base,
      speed: 2.25,
      repetition: 2.8,
      distortion: 0.28,
      contour: 0.78,
      shiftRed: 1.0,
      shiftBlue: 1.0,
    });
    setGlowConfig({
      ...GLOW_DEFAULTS,
      baseOp: 0.68,
      peakOp: 1.0,
      haloOpMul: 2.55,
      minDwellMs: 700,
    });
  }, [isDesktop, mounted, preset, webglReady]);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setInView(entry.isIntersecting);
          if (entry.isIntersecting) setHasEnteredView(true);
        }
      },
      { rootMargin: "20px", threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [isDesktop, mounted, webglReady]);

  const layoutClass = cn(fullWidth ? "block w-full" : "inline-flex", className);

  const fallbackButton = (
    <div
      ref={hostRef}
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
      <span
        aria-hidden="true"
        className={cn(
          "mfx-fallback-ring",
          (!pageVisible || !inView) && "[animation-play-state:paused]"
        )}
      />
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

  // On desktop/laptop (>= 1024px), use the smooth pure-CSS GPU liquid-metal ring instead of
  // mounting a shared WebGL2 OffscreenCanvas with synchronous gl.readPixels() GPU stalls and
  // 3 extra 2D canvases per button (preventing desktop freezes & WebGL context crashes).
  const shouldMountMetal = mounted && !isDesktop && hasEnteredView && webglReady;

  if (isDesktop || (mounted && !webglReady)) {
    return fallbackButton;
  }

  return (
    <div
      ref={hostRef}
      className={cn(
        layoutClass,
        "active:scale-[0.98] transition-transform duration-150"
      )}
    >
      {shouldMountMetal ? (
        <MetalErrorBoundary fallback={fallbackButton}>
          <MetalFx
            preset={preset}
            variant="button"
            theme="dark"
            strength={strength}
            glowGain={1.6}
            ringCssPx={3.2}
            innerShadow
            paused={!inView || !pageVisible}
            borderRadius={borderRadius}
            style={METAL_SURFACE_STYLE}
            className={cn(fullWidth ? "w-full" : "inline-flex")}
          >
            {children}
          </MetalFx>
        </MetalErrorBoundary>
      ) : mounted && finePointer ? (
        fallbackButton
      ) : (
        children
      )}
    </div>
  );
}

export const LiquidMetalCta = LiquidMetalButton;
