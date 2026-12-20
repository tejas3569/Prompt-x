"use client";

import React, { useEffect, useRef, useState } from "react";
import { BEND_DEFAULTS, MetalFx, useMetalBend, type MetalFxPreset } from "metal-fx";
import { subscribeScroll } from "@/lib/motion/runtime";
import { cn } from "@/lib/utils/cn";

const METAL_SURFACE_STYLE: React.CSSProperties = {
  background:
    "linear-gradient(180deg, rgba(31, 38, 48, 0.98) 0%, rgba(15, 19, 25, 0.99) 100%)",
  boxShadow:
    "0 6px 22px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.14)",
};

/**
 * Interactive Liquid Metal wrapper (`metal-fx`) for send / enhance / generate action buttons.
 * - Defers shader initialization slightly past initial paint so page startup & typing are 60fps.
 * - Paints the full chromatic liquid metal silhouette + rim + glow once, then pauses the heavy
 *   background shader loop when idle so laptop CPUs/GPUs stay silky smooth (zero 65ms/frame stalls).
 * - Immediately resumes live animated shimmer + cursor liquid bend whenever hovered or focused.
 */
export function LiquidMetalButton({
  children,
  fullWidth = false,
  preset = "chromatic",
  strength = 1,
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
  const [settled, setSettled] = useState(false);
  const [inView, setInView] = useState(true);
  const [scrolling, setScrolling] = useState(false);
  const [active, setActive] = useState(false);
  const [finePointer, setFinePointer] = useState(false);
  const hostRef = useRef<HTMLDivElement | null>(null);
  const metalRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (typeof window.requestIdleCallback === "function") {
        window.requestIdleCallback(() => setMounted(true), { timeout: 1400 });
      } else {
        setMounted(true);
      }
    }, 950);
    return () => window.clearTimeout(timer);
  }, []);

  // Let MetalFx paint its crisp initial chromatic frame, then idle-pause until hovered/focused
  useEffect(() => {
    if (!mounted) return;
    const t = window.setTimeout(() => setSettled(true), 240);
    return () => window.clearTimeout(t);
  }, [mounted]);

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
    return subscribeScroll(({ scrolling: isScrolling }) => {
      setScrolling((prev) => (prev === isScrolling ? prev : isScrolling));
    });
  }, []);

  useMetalBend(metalRef, () => ({
    ...BEND_DEFAULTS,
    applyTo: "ring",
    enabled: Boolean(finePointer && active && inView && !scrolling),
  }));

  const layoutClass = cn(fullWidth ? "block w-full" : "inline-flex", className);
  const shouldPause = !inView || scrolling || (settled && !active);

  return (
    <div
      ref={hostRef}
      onPointerEnter={() => {
        setActive(true);
        if (!mounted) setMounted(true);
      }}
      onPointerLeave={() => setActive(false)}
      onFocus={() => {
        setActive(true);
        if (!mounted) setMounted(true);
      }}
      onBlur={() => setActive(false)}
      className={layoutClass}
    >
      {mounted ? (
        <MetalFx
          ref={metalRef}
          preset={preset}
          variant="button"
          theme="dark"
          strength={strength}
          glowGain={1.25}
          ringCssPx={3}
          innerShadow
          paused={shouldPause}
          borderRadius={borderRadius}
          style={METAL_SURFACE_STYLE}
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
