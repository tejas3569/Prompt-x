"use client";

import React from "react";
import type { BotAvatarGlasses, BotAvatarType } from "bot-avatars";
import { SkillwickBotAvatar } from "@/components/motion/SkillwickBotAvatar";
import { cn } from "@/lib/utils/cn";

export function BotEmptyPanel({
  botType = "clover",
  botColor = "#EA580C",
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
      ? "border-[#38BDF8]/35"
      : botColor === "#F59E0B"
        ? "border-[#F59E0B]/35"
        : botColor === "#F43F5E"
          ? "border-[#F43F5E]/35"
          : botColor === "#34D399"
            ? "border-[#34D399]/35"
            : "border-[#EA580C]/35";

  return (
    <div
      className={cn(
        "flex flex-col justify-between gap-5 rounded-xl border border-dashed border-white/[0.12] bg-[#07090B]/55",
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
            "flex flex-col items-center justify-center gap-2.5 rounded-2xl border bg-[#0E1216]",
            borderAccent,
            compact ? "px-7 py-4" : "px-10 py-6 sm:px-14 sm:py-8"
          )}
        >
          <SkillwickBotAvatar
            type={botType}
            color={botColor}
            size={compact ? 38 : 44}
            state="default"
            glasses={glasses}
            headphones={headphones}
            label={botLabel}
          />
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
                "grid gap-4 border-y border-white/[0.08] py-3 text-left",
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
