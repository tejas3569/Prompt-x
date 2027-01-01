"use client";

import React from "react";
import type { BotAvatarGlasses, BotAvatarType } from "bot-avatars";
import type { OrbState } from "thinking-orbs";
import { SkillwickBotAvatar } from "@/components/motion/SkillwickBotAvatar";
import { SkillwickOrb } from "@/components/motion/SkillwickOrbs";
import { cn } from "@/lib/utils/cn";

export function BotEmptyPanel({
  botType = "clover",
  botColor = "#EA580C",
  orbState = "searching",
  glasses = "none",
  headphones = false,
  botLabel,
  frameCaption,
  title,
  description,
  meta,
  tip,
  actions,
  compact = false,
  className,
}: {
  botType?: BotAvatarType;
  botColor?: string;
  orbState?: OrbState;
  glasses?: BotAvatarGlasses;
  headphones?: boolean;
  botLabel: string;
  frameCaption?: string;
  title: React.ReactNode;
  description: React.ReactNode;
  meta?: Array<{ label: string; value: string }>;
  tip?: React.ReactNode;
  actions?: React.ReactNode;
  compact?: boolean;
  className?: string;
}) {
  const borderAccent =
    botColor === "#38BDF8"
      ? "border-[#0369A1]/30"
      : botColor === "#F59E0B"
        ? "border-[#925107]/30"
        : botColor === "#F43F5E"
          ? "border-[#BE123C]/30"
          : botColor === "#34D399"
            ? "border-[#166534]/30"
            : "border-[#C2410C]/30";

  const orbColor =
    botColor === "#38BDF8"
      ? "#0369A1"
      : botColor === "#F59E0B"
        ? "#925107"
        : botColor === "#F43F5E"
          ? "#9F1239"
          : botColor === "#34D399"
            ? "#166534"
            : "#B83C0E";

  return (
    <div
      className={cn(
        "flex flex-col justify-between gap-5 rounded-xl border border-dashed border-[#C5AB92] bg-[#EFE2D3]/60",
        compact ? "p-5" : "p-6 sm:p-8",
        className
      )}
    >
      <div
        className={cn(
          "flex flex-col items-center justify-center text-center",
          compact ? "gap-3.5 py-2" : "gap-5 py-4 sm:py-8"
        )}
      >
        <div
          className={cn(
            "flex flex-col items-center justify-center gap-2.5 rounded-2xl border bg-[#FBF5EC] shadow-[0_6px_18px_-10px_rgba(66,41,24,0.16)]",
            borderAccent,
            compact ? "px-7 py-4" : "px-10 py-6 sm:px-14 sm:py-8"
          )}
        >
          <div className="flex items-center gap-3">
            <SkillwickBotAvatar
              type={botType}
              color={botColor}
              size={compact ? 38 : 44}
              state="default"
              glasses={glasses}
              headphones={headphones}
              label={botLabel}
            />
            <SkillwickOrb
              state={orbState}
              size={32}
              color={orbColor}
              label={`${botLabel} thinking orb`}
            />
          </div>
          {frameCaption && (
            <span className="font-mono text-[11px] font-medium text-ink-secondary">
              {frameCaption}
            </span>
          )}
        </div>

        <div className="space-y-1.5 max-w-md">
          <h3 className={cn("font-semibold text-ink tracking-tight", compact ? "text-sm sm:text-base" : "text-base sm:text-lg")}>
            {title}
          </h3>
          <p className={cn("text-ink-secondary leading-relaxed", compact ? "text-xs" : "text-xs sm:text-sm")}>
            {description}
          </p>
        </div>

        {actions && (
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
            {actions}
          </div>
        )}
      </div>

      {(meta && meta.length > 0) || tip ? (
        <div className="space-y-3">
          {meta && meta.length > 0 && (
            <div
              className={cn(
                "grid gap-4 border-y border-border-subtle py-3 text-left",
                meta.length === 2 ? "grid-cols-2" : "grid-cols-3"
              )}
            >
              {meta.map((item) => (
                <div key={item.label} className="min-w-0 space-y-0.5">
                  <div className="text-[11px] text-ink-muted">{item.label}</div>
                  <div className="text-xs font-medium text-ink truncate">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          )}
          {tip && (
            <p className="text-xs text-ink-secondary leading-relaxed">{tip}</p>
          )}
        </div>
      ) : null}
    </div>
  );
}
