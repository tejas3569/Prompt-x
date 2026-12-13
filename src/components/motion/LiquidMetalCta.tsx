"use client";

import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { BEND_DEFAULTS, MetalFx, useMetalBend, type MetalFxPreset } from "metal-fx";
import { useIntroAndView } from "@/components/motion/useIntroAndView";
import { cn } from "@/lib/utils/cn";

/**
 * Interactive Liquid Metal wrapper (`metal-fx`) for send / enhance / generate action buttons.
 * Defers WebGL initialization until after LogoRevealIntro, pauses when scrolled offscreen,
 * and disables pointer-displacement bend on coarse/touch screens so mobile stays 60fps.
 */
export function LiquidMetalButton({
  children,
  fullWidth = false,
  preset = "chromatic",
  strength = 0.9,
  borderRadius = 12,
  className,
}: {
  children: React.ReactElement;
  fullWidth?: boolean;
  preset?: MetalFxPreset;
  strength?: number;
  borderRadius?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const hostRef = useRef<HTMLDivElement | null>(null);
  const metalRef = useRef<HTMLDivElement | null>(null);
  const { introReady, inView } = useIntroAndView(hostRef, "60px");
  const [finePointer, setFinePointer] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const sync = () => setFinePointer(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useMetalBend(metalRef, () => ({
    ...BEND_DEFAULTS,
    enabled: Boolean(finePointer && introReady && inView && !reduced),
  }));

  const layoutClass = cn(fullWidth ? "block w-full" : "inline-flex", className);
  const shouldMountWebGL = !reduced && introReady;

  return (
    <div ref={hostRef} className={layoutClass}>
      {shouldMountWebGL ? (
        <MetalFx
          ref={metalRef}
          preset={preset}
          variant="button"
          theme="dark"
          strength={strength}
          glowGain={0.9}
          innerShadow
          paused={!inView}
          borderRadius={borderRadius}
          className={cn(fullWidth ? "w-full" : "inline-flex")}
        >
          {children}
        </MetalFx>
      ) : (
        children
      )}
    </div>
  );
}

export const LiquidMetalCta = LiquidMetalButton;
