"use client";

import React, { useEffect, useRef, useState } from "react";
import { BorderBeam, type BorderBeamColorVariant } from "border-beam";
import { cn } from "@/lib/utils/cn";

/**
 * Wrapper around libraries.dev's `border-beam` preserving 100% of its glow, bloom, and motion.
 * Isolates `<BorderBeam>` inside a sibling `pointer-events-none` overlay over an empty box so
 * `@property --beam-angle` (`inherits: true`) never recalculates CSS styles on descendant form/card
 * DOM nodes 60 times a second, and pauses offscreen beams via IntersectionObserver.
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

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const sync = () => setCompact(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInView(entry.isIntersecting);
      },
      { rootMargin: "180px", threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const restStrength = compact ? 0.52 : 0.62;
  const activeStrength = compact ? 0.88 : 0.95;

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
      <div
        aria-hidden="true"
        className="skillwick-beam-layer pointer-events-none absolute inset-0 z-20"
        style={{ borderRadius }}
      >
        <span
          className={cn(
            "skillwick-reduced-beam panel-glow-beam",
            energized && "panel-glow-beam--fast"
          )}
        />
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
          glowSize={compact ? 0.85 : energized ? 1.08 : 0.92}
          className="h-full w-full"
        >
          <div className="h-full w-full" style={{ borderRadius }} />
        </BorderBeam>
      </div>
    </div>
  );
}
