"use client";

import React, { useEffect, useRef, useState } from "react";
import { BEND_DEFAULTS, MetalFx, useMetalBend, type MetalFxPreset } from "metal-fx";
import { cn } from "@/lib/utils/cn";

const METAL_SURFACE_STYLE: React.CSSProperties = {
  background:
    "linear-gradient(180deg, rgba(31, 38, 48, 0.98) 0%, rgba(15, 19, 25, 0.99) 100%)",
  boxShadow:
    "0 6px 22px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.14)",
};

/**
 * Interactive Liquid Metal wrapper (`metal-fx`) for send / enhance / generate action buttons.
 * - Continuously animates its chromatic liquid metal ring, innerShadow rim, and glow on both
 *   mobile and laptop viewports (`MetalFx` already manages offscreen & tab-hidden auto-pause
 *   internally via its own `IntersectionObserver` + `visibilitychange` listener).
 * - Avoids toggling `paused` during touch scrolling so mobile momentum scrolls never freeze
 *   or leave the button stuck in `data-paused="true"`.
 * - Enables the interactive liquid cursor bend (`useMetalBend`) when hovered or focused on fine pointers.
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
  const [active, setActive] = useState(false);
  const [finePointer, setFinePointer] = useState(false);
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

  useMetalBend(metalRef, () => ({
    ...BEND_DEFAULTS,
    applyTo: "ring",
    enabled: Boolean(finePointer && active),
  }));

  const layoutClass = cn(fullWidth ? "block w-full" : "inline-flex", className);

  return (
    <div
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
          glowGain={1.35}
          ringCssPx={3}
          innerShadow
          paused={false}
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
