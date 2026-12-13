"use client";

import React, { useEffect, useState } from "react";
import { BorderBeam } from "border-beam";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils/cn";

/**
 * Wrapper around libraries.dev's `border-beam` for the Hero Quick Prompt Helper.
 * Clearly visible subtle glow at rest, stronger and faster on focus or typing,
 * active on both mobile and desktop viewports.
 */
export function SkillwickBorderBeam({
  children,
  energized = false,
  borderRadius = 16,
  className,
}: {
  children: React.ReactNode;
  energized?: boolean;
  borderRadius?: number;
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

  const restStrength = compact ? 0.56 : 0.64;
  const activeStrength = compact ? 0.92 : 1;

  return (
    <BorderBeam
      size="md"
      colorVariant="sunset"
      theme="dark"
      active={!reduced}
      borderRadius={borderRadius}
      strength={energized ? activeStrength : restStrength}
      brightness={energized ? 1.85 : 1.45}
      duration={energized ? 1.8 : 3.2}
      glowSize={compact ? 0.95 : energized ? 1.4 : 1.1}
      className={cn("w-full", className)}
    >
      {children}
    </BorderBeam>
  );
}
