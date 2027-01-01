"use client";

import React from "react";
import type { OrbSize, OrbState } from "thinking-orbs";
import { cn } from "@/lib/utils/cn";

/**
 * Quiet ink-dot progress indicator — replaces glowing sci-fi plasma orbs with a
 * calm, classic editorial writing cadence matching the stationery theme.
 */
export function SkillwickOrb({
  size = 20,
  color = "#B83C0E",
  className,
  label,
}: {
  state?: OrbState;
  size?: OrbSize;
  color?: string;
  speed?: number;
  className?: string;
  label?: string;
}) {
  const dotSize = size >= 48 ? 7 : size >= 24 ? 5 : 4;

  return (
    <span
      role="status"
      aria-label={label ?? "Working"}
      className={cn("inline-flex items-center justify-center gap-1 shrink-0", className)}
      style={{ minWidth: Math.min(size, 28), height: Math.min(size, 28) }}
    >
      <span
        className="rounded-full paper-dot-1"
        style={{ width: dotSize, height: dotSize, backgroundColor: color }}
      />
      <span
        className="rounded-full paper-dot-2"
        style={{ width: dotSize, height: dotSize, backgroundColor: color }}
      />
      <span
        className="rounded-full paper-dot-3"
        style={{ width: dotSize, height: dotSize, backgroundColor: color }}
      />
    </span>
  );
}
