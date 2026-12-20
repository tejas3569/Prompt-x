"use client";

import React, { useEffect, useRef, useState } from "react";
import { BorderBeam, type BorderBeamColorVariant } from "border-beam";
import { cn } from "@/lib/utils/cn";

const BEAM_DESKTOP_CSS = `
[data-beam="{id}"] {
  contain: layout paint style;
}
[data-beam="{id}"] [data-beam-bloom] {
  filter: blur(5px) brightness(1.35) saturate(1.25);
  will-change: opacity;
}
`;

/**
 * Isolated overlay rendering the genuine `border-beam` component from libraries.dev.
 * Kept as a sibling `pointer-events-none` layer over an empty box so `@property --beam-angle`
 * (`inherits: true`) never recalculates styles on descendant DOM nodes, and automatically
 * pauses when scrolled offscreen or during active page scrolling for smooth 60fps UX.
 */
export function SkillwickBeamOverlay({
  borderRadius = 16,
  colorVariant = "sunset",
  staticColors = true,
  energized = false,
  compact = false,
  active = true,
  className,
}: {
  borderRadius?: number;
  colorVariant?: BorderBeamColorVariant;
  staticColors?: boolean;
  energized?: boolean;
  compact?: boolean;
  active?: boolean;
  className?: string;
}) {
  const restStrength = compact ? 0.56 : 0.72;
  const activeStrength = compact ? 0.9 : 0.98;
  const durationSec = energized ? 2.2 : 3.2;

  return (
    <div
      aria-hidden="true"
      className={cn(
        "skillwick-beam-layer pointer-events-none absolute inset-0 z-20 [contain:layout_style]",
        className
      )}
      style={{ borderRadius }}
    >
      <BorderBeam
        size="md"
        colorVariant={colorVariant}
        staticColors={staticColors}
        theme="dark"
        active={active}
        borderRadius={borderRadius}
        strength={energized ? activeStrength : restStrength}
        brightness={energized ? 1.6 : 1.38}
        duration={durationSec}
        glowSize={compact ? 0.88 : energized ? 1.05 : 0.92}
        css={compact ? undefined : BEAM_DESKTOP_CSS}
        className="h-full w-full"
      >
        <div className="h-full w-full" style={{ borderRadius }} />
      </BorderBeam>
    </div>
  );
}

/**
 * Panel wrapper powered directly by libraries.dev's `BorderBeam` on both desktop/laptop
 * and mobile viewports. Uses IntersectionObserver + scroll-idle gating so panels stay
 * ultra-smooth without sacrificing the real BorderBeam glow and bloom.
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
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [compact, setCompact] = useState(false);
  const [inView, setInView] = useState(true);
  const [scrolling, setScrolling] = useState(false);

  useEffect(() => {
    const mqCompact = window.matchMedia("(max-width: 639px)");
    const sync = () => setCompact(mqCompact.matches);
    sync();
    mqCompact.addEventListener("change", sync);
    return () => mqCompact.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInView(entry.isIntersecting);
      },
      { rootMargin: "160px", threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let timer = 0;
    const onScroll = () => {
      setScrolling((prev) => (prev ? prev : true));
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setScrolling(false), 140);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div
      ref={hostRef}
      className={cn(
        "relative",
        fullWidth ? "w-full" : "inline-flex w-fit",
        className
      )}
      style={{ borderRadius }}
    >
      <div className="relative z-10 h-full w-full">{children}</div>
      <SkillwickBeamOverlay
        borderRadius={borderRadius}
        colorVariant={colorVariant}
        staticColors={staticColors}
        energized={energized}
        compact={compact}
        active={inView && !scrolling}
      />
    </div>
  );
}
