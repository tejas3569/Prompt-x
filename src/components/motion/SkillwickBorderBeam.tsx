"use client";

import React, { useEffect, useState } from "react";
import { BorderBeam } from "border-beam";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils/cn";

/**
 * Wrapper around libraries.dev's `border-beam` using warm Skillwick orange (`sunset` + `staticColors`)
 * so the glowing beam rotates continuously around both Hero primary CTA and Quick Prompt Helper.
 */
export function SkillwickBorderBeam({
  children,
  energized = false,
  fullWidth = true,
  borderRadius = 16,
  className,
}: {
  children: React.ReactNode;
  energized?: boolean;
  fullWidth?: boolean;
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

  const restStrength = compact ? 0.58 : 0.68;
  const activeStrength = compact ? 0.94 : 1;

  return (
    <BorderBeam
      size="md"
      colorVariant="sunset"
      staticColors
      theme="dark"
      active={!reduced}
      borderRadius={borderRadius}
      strength={energized ? activeStrength : restStrength}
      brightness={energized ? 1.85 : 1.45}
      duration={energized ? 2.1 : 3.2}
      glowSize={compact ? 0.95 : energized ? 1.3 : 1.08}
      className={cn(fullWidth ? "w-full" : "inline-flex w-fit", className)}
    >
      {children}
    </BorderBeam>
  );
}
