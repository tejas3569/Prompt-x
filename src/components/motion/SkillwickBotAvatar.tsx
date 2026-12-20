"use client";

import React from "react";
import dynamic from "next/dynamic";
import type {
  BotAvatarFace,
  BotAvatarGlasses,
  BotAvatarHat,
  BotAvatarShading,
  BotAvatarState,
  BotAvatarType,
} from "bot-avatars";
import { cn } from "@/lib/utils/cn";

const DynamicBotAvatar = dynamic(
  () => import("bot-avatars").then((m) => m.BotAvatar),
  { ssr: false }
);

/**
 * Client-safe wrapper around libraries.dev's `bot-avatars` (`BotAvatar`).
 * Renders on a lightweight 2D canvas with shared RAF loop, offscreen auto-pause,
 * pointer eye-tracking, and click-to-hop animations (zero WebGL overhead).
 */
export function SkillwickBotAvatar({
  type = "clover",
  state = "default",
  size = 28,
  color = "#EA580C",
  shading = "plastic",
  face,
  hat = "none",
  glasses = "none",
  headphones = false,
  interactive = true,
  paused = false,
  label,
  className,
}: {
  type?: BotAvatarType;
  state?: BotAvatarState;
  size?: number;
  color?: string;
  shading?: BotAvatarShading;
  face?: BotAvatarFace;
  hat?: BotAvatarHat;
  glasses?: BotAvatarGlasses;
  headphones?: boolean;
  interactive?: boolean;
  paused?: boolean;
  label?: string;
  className?: string;
}) {
  return (
    <span
      data-bot-avatar={type}
      data-bot-state={state}
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center align-middle select-none",
        className
      )}
      style={{ width: size, height: size }}
    >
      <DynamicBotAvatar
        type={type}
        state={state}
        size={size}
        color={color}
        shading={shading}
        face={face}
        hat={hat}
        glasses={glasses}
        headphones={headphones}
        interactive={interactive}
        paused={paused}
        theme="dark"
        aria-label={label ?? `Skillwick ${type} agent, ${state}`}
      />
    </span>
  );
}

const ROSTER_BOTS: Array<{
  type: BotAvatarType;
  name: string;
  color: string;
  hat?: BotAvatarHat;
  headphones?: boolean;
  glasses?: BotAvatarGlasses;
}> = [
  { type: "clover", name: "Architect", color: "#EA580C", glasses: "round" },
  { type: "droid", name: "Builder", color: "#F59E0B", headphones: true },
  { type: "mech", name: "Auditor", color: "#38BDF8" },
  { type: "star", name: "Scout", color: "#34D399" },
];

/**
 * Interactive 4-bot AI agent roster built on `bot-avatars`.
 * Click any avatar to make it hop and spin; all share one RAF loop.
 */
export function SkillwickBotRoster({
  busy = false,
  size = 26,
  className,
}: {
  busy?: boolean;
  size?: number;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-[#07090B]/90 px-2.5 py-1.5",
        className
      )}
      title="Click any AI agent bot to play"
    >
      <div className="flex items-center -space-x-0.5">
        {ROSTER_BOTS.map((bot) => (
          <SkillwickBotAvatar
            key={bot.type}
            type={bot.type}
            color={bot.color}
            size={size}
            state={busy ? "working" : "default"}
            hat={bot.hat}
            headphones={bot.headphones}
            glasses={bot.glasses}
            label={`${bot.name} AI agent`}
            className="cursor-pointer transition-transform hover:scale-110 hover:z-10"
          />
        ))}
      </div>
      <span className="text-[11px] font-mono text-ink-muted whitespace-nowrap pr-0.5">
        4 Live Agents
      </span>
    </div>
  );
}
