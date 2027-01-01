"use client";

import React from "react";
import type { MetalFxPreset } from "metal-fx";
import { cn } from "@/lib/utils/cn";

function isPaperChild(children: React.ReactElement): boolean {
  const props = children.props as { className?: string; variant?: string } | undefined;
  const cls = props?.className ?? "";
  if (props?.variant === "outline" || props?.variant === "ghost") return true;
  if (
    cls.includes("bg-[#FBF5EC]") ||
    cls.includes("bg-[#FCFAF4]") ||
    cls.includes("bg-surface") ||
    cls.includes("text-[#231812]") ||
    cls.includes("text-[#1F1711]")
  ) {
    return true;
  }
  return false;
}

/**
 * Tactile letterpress button frame — replaces spinning liquid-metal rings with a calm,
 * grounded cardstock/stamp press feel: crisp hairline rim, subtle bottom edge, gentle
 * hover lift, and physical depression on click. Zero WebGL, zero glow, zero spinning rings.
 */
export function LiquidMetalButton({
  children,
  fullWidth = false,
  borderRadius = 10,
  tone,
  className,
}: {
  children: React.ReactElement;
  fullWidth?: boolean;
  preset?: MetalFxPreset;
  strength?: number;
  borderRadius?: number;
  tone?: "primary" | "paper";
  className?: string;
}) {
  const paperTone = tone ? tone === "paper" : isPaperChild(children);
  const layoutClass = cn(fullWidth ? "block w-full" : "inline-flex", className);
  const radius = Math.min(borderRadius, 10);

  return (
    <div
      className={cn(
        layoutClass,
        "relative overflow-hidden transition-[transform,box-shadow,background-color,border-color] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[1.5px] active:translate-y-[1.5px]",
        paperTone
          ? "border border-[#BBA489] bg-[#FCFAF4] text-[#1F1711] shadow-[0_2px_0_#C9B69E,0_6px_14px_-8px_rgba(46,30,16,0.2),inset_0_1px_0_rgba(255,254,250,0.95)] hover:border-[#9E8466] hover:bg-[#F7F0E4] active:shadow-[0_0_0_#C9B69E] [&_button]:!bg-transparent [&_button]:!border-transparent [&_button]:!shadow-none [&_button]:hover:!bg-transparent [&_button]:!text-[#1F1711] [&_a]:!bg-transparent [&_a]:!border-transparent [&_a]:!shadow-none [&_a]:hover:!bg-transparent [&_a]:!text-[#1F1711]"
          : "border border-[#8F2C09] bg-[#B83C0E] text-[#FFFCF6] shadow-[0_2px_0_#7A2507,0_8px_18px_-10px_rgba(46,30,16,0.42),inset_0_1px_0_rgba(255,244,230,0.24)] hover:bg-[#A1330A] active:shadow-[0_0_0_#7A2507] [&_button]:!bg-transparent [&_button]:!border-transparent [&_button]:!shadow-none [&_button]:hover:!bg-transparent [&_button]:!text-[#FFFCF6] [&_a]:!bg-transparent [&_a]:!border-transparent [&_a]:!shadow-none [&_a]:hover:!bg-transparent [&_a]:!text-[#FFFCF6]"
      )}
      style={{ borderRadius: radius }}
    >
      {children}
    </div>
  );
}

export const LiquidMetalCta = LiquidMetalButton;
