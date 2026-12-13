"use client";

import React, { useEffect, useState } from "react";
import { BorderBeam, type BorderBeamColorVariant } from "border-beam";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils/cn";

/**
 * Wrapper around libraries.dev's `border-beam` scoped to main panels and active main tabs
 * on both mobile and desktop viewports. Uses warm Skillwick orange (`sunset` + `staticColors`).
 */
export function SkillwickBorderBeam({
  children,
  energized = false,
  fullWidth = true,
  borderRadius = 16,
  colorVariant = "sunset",
  staticColors = true,
  className,
}: {
  children: React.ReactNode;
  energized?: boolean;
  fullWidth?: boolean;
  borderRadius?: number;
  colorVariant?: BorderBeamColorVariant;
  staticColors?: boolean;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const sync = () => setCompact(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const restStrength = compact ? 0.52 : 0.62;
  const activeStrength = compact ? 0.88 : 0.95;

  return (
    <BorderBeam
      size="md"
      colorVariant={colorVariant}
      staticColors={staticColors}
      theme="dark"
      active={!reduced}
      borderRadius={borderRadius}
      strength={energized ? activeStrength : restStrength}
      brightness={energized ? 1.75 : 1.4}
      duration={energized ? 2.1 : 3.2}
      glowSize={compact ? 0.9 : energized ? 1.25 : 1.02}
      className={cn(fullWidth ? "w-full" : "inline-flex w-fit", className)}
    >
      {children}
    </BorderBeam>
  );
}
