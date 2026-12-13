"use client";

import React from "react";
import dynamic from "next/dynamic";
import { useReducedMotion } from "framer-motion";
import type { OrbSize, OrbState } from "thinking-orbs";
import { cn } from "@/lib/utils/cn";

const DynamicThinkingOrb = dynamic(
  () => import("thinking-orbs").then((m) => m.ThinkingOrb),
  { ssr: false }
);

/**
 * Client-safe wrapper around libraries.dev's `thinking-orbs` (`ThinkingOrb`).
 * Supports size=20 (inline button scale) and size=64 (Studio workspace scale).
 */
export function SkillwickOrb({
  state = "working",
  size = 64,
  color = "#EA580C",
  speed = 1,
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
  const reduced = useReducedMotion();

  return (
    <span
      className={cn("relative inline-flex items-center justify-center shrink-0", className)}
      style={{ width: size, height: size }}
    >
      <DynamicThinkingOrb
        state={state}
        size={size}
        theme="dark"
        color={color}
        speed={speed}
        paused={Boolean(reduced)}
        aria-label={label ?? "AI thinking indicator"}
      />
    </span>
  );
}
