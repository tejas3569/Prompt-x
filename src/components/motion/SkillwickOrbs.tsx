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
 * Web equivalent of SwiftUI's `ThinkingOrbsKit` (`ThinkingOrb(state: .searching, size: .px64)`).
 * Supports size=64, 32, and 20 with light-paper ink tinting and `paused` control.
 */
export function SkillwickOrb({
  state = "searching",
  size = 64,
  color = "#B83C0E",
  speed = 1,
  paused = false,
  className,
  label,
}: {
  state?: OrbState;
  size?: OrbSize;
  color?: string;
  speed?: number;
  paused?: boolean;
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
        paused={paused}
        aria-label={label ?? "AI thinking orb"}
      />
    </span>
  );
}
