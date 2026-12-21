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
 * - Continuously animates its chromatic liquid metal ring, innerShadow rim, and glow while in view.
 * - Pauses only while offscreen or actively scrolling to stay smooth on laptop & mobile.
 * - Enables the interactive liquid cursor bend (`useMetalBend`) when hovered or focused.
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
  const [inView, setInView] = useState(true);
  const [scrolling, setScrolling] = useState(false);
  const [active, setActive] = useState(false);
  const [finePointer, setFinePointer] = useState(false);
  const hostRef = useRef<HTMLDivElement | null>(null);
  const metalRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setMounted(true), 350);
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
          glowGain={1.3}
          ringCssPx={3}
          innerShadow
          paused={!inView || scrolling}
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
