"use client";

import React, { useEffect, useRef, useState } from "react";
import { BorderBeam, type BorderBeamColorVariant } from "border-beam";
import { useReducedMotion } from "framer-motion";
import { useIntroAndView } from "@/components/motion/useIntroAndView";
import { cn } from "@/lib/utils/cn";

/**
 * Wrapper around libraries.dev's `border-beam` scoped to main panels and active main tabs.
 * Renders BorderBeam inside an isolated `pointer-events-none` sibling overlay wrapping an empty node
 * so `@property` animations (`inherits: true`) never recalculate styles on child DOM elements.
 * On narrow mobile screens (`<640px`), omits the heavy `[data-beam-bloom]` CSS blur layer
 * while keeping the rotating perimeter beam crisp at 60fps during touch scrolling.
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
  const { introReady, inView } = useIntroAndView(hostRef, "120px");
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const sync = () => setCompact(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const layoutClass = cn(
    "relative",
    fullWidth ? "w-full" : "inline-flex w-fit",
    className
  );
  const canMountBeam = !reduced && introReady;
  const restStrength = compact ? 0.65 : 0.6;
  const activeStrength = compact ? 0.92 : 0.92;
  const mobileLightCss = compact
    ? `[data-beam="{id}"] [data-beam-bloom],[data-beam="{id}"]::before{display:none!important}`
    : undefined;

  return (
    <div ref={hostRef} className={layoutClass} style={{ borderRadius }}>
      <div className="relative z-10 h-full w-full">{children}</div>
      {canMountBeam && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20"
          style={{ borderRadius }}
        >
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
            glowSize={compact ? 0.25 : energized ? 0.85 : 0.62}
            css={mobileLightCss}
            className="h-full w-full"
          >
            <div className="h-full w-full" style={{ borderRadius }} />
          </BorderBeam>
        </div>
      )}
    </div>
  );
}
