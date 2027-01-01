"use client";

import React from "react";
import dynamic from "next/dynamic";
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
  color = "#C2410C",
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
  return (
    <span
      className={cn("relative inline-flex items-center justify-center shrink-0", className)}
      style={{ width: size, height: size }}
    >
      <DynamicThinkingOrb
        state={state}
        size={size}
        theme="light"
        color={color}
        speed={speed}
        aria-label={label ?? "AI thinking indicator"}
      />
    </span>
  );
}
