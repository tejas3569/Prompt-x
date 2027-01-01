"use client";

import React, { useSyncExternalStore } from "react";
import type { MetalFxPreset } from "metal-fx";
import { isPageVisible, subscribeVisibility } from "@/lib/motion/runtime";
import { cn } from "@/lib/utils/cn";

const PAPER_SURFACE_STYLE: React.CSSProperties = {
  background: "linear-gradient(180deg, #FFFBF5 0%, #F4E6D6 100%)",
  color: "#231812",
};

const TERRACOTTA_SURFACE_STYLE: React.CSSProperties = {
  background: "linear-gradient(180deg, #D14A0F 0%, #AE3908 100%)",
  color: "#FFFBF5",
};

function isPaperChild(children: React.ReactElement): boolean {
  const props = children.props as { className?: string; variant?: string } | undefined;
  const cls = props?.className ?? "";
  if (props?.variant === "outline" || props?.variant === "ghost") return true;
  if (cls.includes("bg-[#FBF5EC]") || cls.includes("bg-surface") || cls.includes("text-[#231812]")) {
    return true;
  }
  return false;
}

/**
 * Tactile warm-brass metallic CTA frame tuned for Skillwick's cotton paper & terracotta
 * palette. Renders synchronously on first paint with a GPU-composited rotating brass/copper
 * rim — zero WebGL shader-compile `visibility: hidden` flash and guaranteed ink contrast
 * across every primary and secondary button on desktop and mobile.
 */
export function LiquidMetalButton({
  children,
  fullWidth = false,
  borderRadius = 12,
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
  const pageVisible = useSyncExternalStore(
    (cb) => subscribeVisibility(() => cb()),
    () => isPageVisible(),
    () => true
  );

  const paperTone = tone ? tone === "paper" : isPaperChild(children);
  const surfaceStyle = paperTone ? PAPER_SURFACE_STYLE : TERRACOTTA_SURFACE_STYLE;
  const layoutClass = cn(fullWidth ? "block w-full" : "inline-flex", className);

  return (
    <div
      className={cn(
        layoutClass,
        "relative p-[2px] overflow-hidden active:scale-[0.98] transition-transform duration-150 lg:[contain:layout_style_paint] lg:[transform:translateZ(0)]"
      )}
      style={{
        borderRadius,
        boxShadow: paperTone
          ? "0 4px 12px -6px rgba(66, 41, 24, 0.2), 0 0 0 1px rgba(186, 158, 132, 0.35)"
          : "0 6px 18px -6px rgba(154, 52, 18, 0.38)",
      }}
    >
      <span
        aria-hidden="true"
        className={cn(
          "mfx-fallback-ring",
          paperTone ? "opacity-55" : "opacity-85",
          !pageVisible && "[animation-play-state:paused]"
        )}
      />
      <div
        className={cn(
          "relative z-10 w-full overflow-hidden transition-[filter] duration-150 [&_button]:!bg-transparent [&_button]:!border-transparent [&_button]:!shadow-none [&_button]:hover:!bg-transparent [&_a]:!bg-transparent [&_a]:!border-transparent [&_a]:!shadow-none [&_a]:hover:!bg-transparent",
          paperTone
            ? "hover:brightness-[0.97] [&_button]:!text-[#231812] [&_a]:!text-[#231812]"
            : "hover:brightness-[1.06] [&_button]:!text-[#FFFBF5] [&_a]:!text-[#FFFBF5]"
        )}
        style={{
          borderRadius: Math.max(2, borderRadius - 2),
          background: surfaceStyle.background,
        }}
      >
        {children}
      </div>
    </div>
  );
}

export const LiquidMetalCta = LiquidMetalButton;
