"use client";

import React from "react";
import type { BorderBeamColorVariant } from "border-beam";
import { cn } from "@/lib/utils/cn";

/**
 * Quiet stacked-paper folio wrapper — replaces spinning glowing border beams with an
 * authentic offset cotton sheet resting beneath the active card. When energized (focused
 * or hovered), the backing sheet subtly fans out like a physical desk stack.
 */
export function SkillwickBeamOverlay() {
  return null;
}

export function SkillwickBorderBeam({
  children,
  energized = false,
  fullWidth = true,
  borderRadius = 12,
  className,
}: {
  children: React.ReactNode;
  energized?: boolean;
  fullWidth?: boolean;
  borderRadius?: number;
  colorVariant?: BorderBeamColorVariant;
  staticColors?: boolean;
  waitForTypingKey?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative min-w-0",
        fullWidth ? "w-full" : "inline-flex w-fit",
        className
      )}
      style={{ borderRadius }}
    >
      {fullWidth && (
        <>
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0 rounded-[inherit] border border-[#CBB69C] bg-[#EAE0CE] transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)]",
              energized
                ? "translate-x-[5px] translate-y-[7px] rotate-[0.7deg]"
                : "translate-x-[3px] translate-y-[4px] rotate-[0.35deg]"
            )}
          />
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0 rounded-[inherit] border border-[#D4C2AA] bg-[#EFE5D5] transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)]",
              energized
                ? "-translate-x-[4px] translate-y-[6px] -rotate-[0.65deg]"
                : "-translate-x-[2px] translate-y-[3px] -rotate-[0.25deg]"
            )}
          />
        </>
      )}
      <div className="relative z-10 min-w-0 h-full w-full">{children}</div>
    </div>
  );
}
