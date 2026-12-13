"use client";

import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { BEND_DEFAULTS, MetalFx, useMetalBend, type MetalFxPreset } from "metal-fx";
import { cn } from "@/lib/utils/cn";

/**
 * Interactive Liquid Metal wrapper (`metal-fx`) for send / enhance / generate action buttons.
 * Preserves full chromatic shader ring, innerShadow rim, and cursor bend while skipping
 * synchronous `gl.readPixels` stalls and pausing shader draws during active scroll / offscreen.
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
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [inView, setInView] = useState(true);
  const [scrolling, setScrolling] = useState(false);
  const [finePointer, setFinePointer] = useState(false);
  const hostRef = useRef<HTMLDivElement | null>(null);
  const metalRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setMounted(true), 220);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const sync = () => setFinePointer(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInView(entry.isIntersecting);
      },
      { rootMargin: "120px", threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let timer = 0;
    const onScroll = () => {
      setScrolling((prev) => (prev ? prev : true));
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setScrolling(false), 140);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
    };
  }, []);

  useMetalBend(metalRef, () => ({
    ...BEND_DEFAULTS,
    enabled: Boolean(finePointer && inView && !scrolling && !reduced),
  }));

  const layoutClass = cn(fullWidth ? "block w-full" : "inline-flex", className);

  return (
    <div ref={hostRef} className={layoutClass}>
      {!reduced && mounted ? (
        <MetalFx
          ref={metalRef}
          preset={preset}
          variant="button"
          theme="dark"
          strength={strength}
          glowGain={0.95}
          disableGlow
          innerShadow
          paused={!inView || scrolling}
          borderRadius={borderRadius}
          className={cn(fullWidth ? "w-full" : "inline-flex")}
        >
          {children}
        </MetalFx>
      ) : (
        children
      )}
    </div>
  );
}

export const LiquidMetalCta = LiquidMetalButton;
