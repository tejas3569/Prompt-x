"use client";

import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { MetalFx, useMetalBend, type MetalFxPreset } from "metal-fx";
import { cn } from "@/lib/utils/cn";

/**
 * Interactive Liquid Metal wrapper (`metal-fx`) for send / enhance / generate action buttons.
 * Uses `preset="chromatic"`, `strength={0.9}`, `innerShadow`, and `useMetalBend` cursor bending
 * on both mobile and desktop viewports while keeping SSR HTML crisp and shift-free.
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
  const metalRef = useRef<HTMLDivElement | null>(null);

  useMetalBend(metalRef);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const layoutClass = cn(fullWidth ? "block w-full" : "inline-flex", className);

  if (reduced || !mounted) {
    return <span className={layoutClass}>{children}</span>;
  }

  return (
    <MetalFx
      ref={metalRef}
      preset={preset}
      variant="button"
      theme="dark"
      strength={strength}
      glowGain={0.95}
      innerShadow
      borderRadius={borderRadius}
      className={layoutClass}
    >
      {children}
    </MetalFx>
  );
}

export const LiquidMetalCta = LiquidMetalButton;
