"use client";

import React, { useEffect, useRef, useState } from "react";
import { BorderBeam, type BorderBeamColorVariant } from "border-beam";
import { useReducedMotion } from "framer-motion";
import { useIntroAndView } from "@/components/motion/useIntroAndView";
import { cn } from "@/lib/utils/cn";

/**
 * Wrapper around libraries.dev's `border-beam` scoped to main panels and active main tabs.
 * Automatically pauses when offscreen and defers GPU blur layers until LogoRevealIntro finishes,
 * preventing home-page opening lag on mobile and desktop.
 */
export function SkillwickBorderBeam({
  children,
  energized = false,
  fullWidth = true,
  borderRadius = 16,
  colorVariant = "sunset",
  staticColors = true,
  className,
}: {
  children: React.ReactNode;
  energized?: boolean;
  fullWidth?: boolean;
  borderRadius?: number;
  colorVariant?: BorderBeamColorVariant;
  staticColors?: boolean;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const hostRef = useRef<HTMLDivElement | null>(null);
  const { introReady, inView } = useIntroAndView(hostRef, "80px");
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const sync = () => setCompact(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const layoutClass = cn(fullWidth ? "w-full" : "inline-flex w-fit", className);
  const canMountBeam = !reduced && introReady;
  const restStrength = compact ? 0.5 : 0.6;
  const activeStrength = compact ? 0.85 : 0.92;

  return (
    <div ref={hostRef} className={layoutClass}>
      {canMountBeam ? (
        <BorderBeam
          size="md"
          colorVariant={colorVariant}
          staticColors={staticColors}
          theme="dark"
          active={inView}
          borderRadius={borderRadius}
          strength={energized ? activeStrength : restStrength}
          brightness={energized ? 1.65 : 1.35}
          duration={energized ? 2.2 : 3.4}
          glowSize={compact ? 0.55 : energized ? 0.92 : 0.68}
          className="w-full h-full"
        >
          {children}
        </BorderBeam>
      ) : (
        <div className="w-full h-full">{children}</div>
      )}
    </div>
  );
}
