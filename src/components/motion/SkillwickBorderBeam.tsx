"use client";

import React, { useEffect, useState } from "react";
import { BorderBeam } from "border-beam";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils/cn";

/**
 * Wrapper around libraries.dev's `border-beam` for the Hero Quick Prompt Helper.
 * Subtle at rest, stronger on focus or active typing, and simplified on small screens / reduced motion.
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

  const restStrength = compact ? 0.28 : 0.38;
  const activeStrength = compact ? 0.62 : 0.85;

  return (
    <BorderBeam
      size="md"
      colorVariant="sunset"
      theme="dark"
      active={!reduced}
      borderRadius={borderRadius}
      strength={energized ? activeStrength : restStrength}
      duration={energized ? 1.9 : 3.4}
      glowSize={compact ? 0.72 : energized ? 1.15 : 0.85}
      className={cn("w-full", className)}
    >
      {children}
    </BorderBeam>
  );
}
