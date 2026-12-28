"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { BorderBeam, type BorderBeamColorVariant } from "border-beam";
import {
  isPageVisible,
  isTypingComplete,
  subscribeResize,
  subscribeScroll,
  subscribeTypingComplete,
  subscribeVisibility,
} from "@/lib/motion/runtime";
import { cn } from "@/lib/utils/cn";

const BEAM_DESKTOP_CSS = `
[data-beam="{id}"] {
  contain: strict;
  transform: translateZ(0);
}
[data-beam="{id}"] [data-beam-bloom] {
  filter: brightness(1.38) saturate(1.25);
  will-change: opacity;
}
`;

class BeamErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/**
 * Isolated overlay rendering the genuine `border-beam` component from libraries.dev.
 * Kept as a sibling `pointer-events-none` layer over an empty box so `@property --beam-angle`
 * (`inherits: true`) never recalculates styles on descendant DOM nodes, and automatically
 * pauses when scrolled offscreen or during active page scrolling for smooth UX.
 */
export function SkillwickBeamOverlay({
  borderRadius = 16,
  colorVariant = "sunset",
  staticColors = true,
  energized = false,
  compact = false,
  active,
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
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(true);
  const [scrolling, setScrolling] = useState(false);

  const pageVisible = useSyncExternalStore(
    (cb) => subscribeVisibility(() => cb()),
    () => isPageVisible(),
    () => true
  );

  const isDesktop = useSyncExternalStore(
    (cb) => subscribeResize(() => cb()),
    () => window.innerWidth >= 1024,
    () => false
  );

  useEffect(() => {
    if (active !== undefined) return;
    return subscribeScroll(({ scrolling: isAct }) => {
      setScrolling((prev) => (prev === isAct ? prev : isAct));
    });
  }, [active]);

  useEffect(() => {
    if (active !== undefined) return;
    const el = overlayRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInView(entry.isIntersecting);
      },
      { rootMargin: "120px", threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [active]);

  const restStrength = compact ? 0.56 : 0.72;
  const activeStrength = compact ? 0.9 : 0.98;
  const durationSec = energized ? 2.2 : 3.2;
  const isBeamActive = active !== undefined ? active : inView && pageVisible && !scrolling;

  if (isDesktop) {
    return (
      <div
        ref={overlayRef}
        aria-hidden="true"
        className={cn(
          "skillwick-beam-layer pointer-events-none absolute inset-0 z-20",
          !isBeamActive && "skillwick-gpu-beam-paused",
          className
        )}
        style={
          {
            borderRadius,
            "--sw-beam-dur": `${durationSec}s`,
            "--sw-beam-glow-op": energized ? "0.62" : "0.4",
          } as React.CSSProperties
        }
      >
        <div className="skillwick-gpu-beam-ring">
          <div className="skillwick-gpu-beam-spinner" />
        </div>
        <div className="skillwick-gpu-beam-glow" />
      </div>
    );
  }

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className={cn(
        "skillwick-beam-layer pointer-events-none absolute inset-0 z-20 [contain:layout_style]",
        className
      )}
      style={{ borderRadius }}
    >
      <BeamErrorBoundary>
        <BorderBeam
          size="md"
          colorVariant={colorVariant}
          staticColors={staticColors}
          theme="dark"
          active={isBeamActive}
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
      </BeamErrorBoundary>
    </div>
  );
}

/**
 * Panel wrapper powered directly by libraries.dev's genuine `BorderBeam` on both
 * desktop/laptop and mobile viewports (all layers, bloom, and transitions untouched).
 * Scroll/visibility pausing lives strictly inside `SkillwickBeamOverlay` so scrolling
 * never re-renders wrapped card content.
 */
export function SkillwickBorderBeam({
  children,
  energized = false,
  fullWidth = true,
  borderRadius = 16,
  colorVariant = "sunset",
  staticColors = true,
  waitForTypingKey,
  className,
}: {
  children: React.ReactNode;
  energized?: boolean;
  fullWidth?: boolean;
  borderRadius?: number;
  colorVariant?: BorderBeamColorVariant;
  staticColors?: boolean;
  /** Defers BorderBeam activation until the matching `TypewriterSplitText` finishes typing. */
  waitForTypingKey?: string;
  className?: string;
}) {
  const typingReady = useSyncExternalStore(
    (cb) => (waitForTypingKey ? subscribeTypingComplete(waitForTypingKey, cb) : () => {}),
    () => (waitForTypingKey ? isTypingComplete(waitForTypingKey) : true),
    () => !waitForTypingKey
  );

  const [fallbackReady, setFallbackReady] = useState(!waitForTypingKey);

  useEffect(() => {
    if (!waitForTypingKey || typingReady) return;
    const t = window.setTimeout(() => setFallbackReady(true), 3800);
    return () => window.clearTimeout(t);
  }, [waitForTypingKey, typingReady]);

  const compact = useSyncExternalStore(
    (cb) => subscribeResize(() => cb()),
    () => window.innerWidth < 640,
    () => false
  );

  const glowAllowed = typingReady || fallbackReady;

  return (
    <div
      className={cn(
        "relative min-w-0",
        fullWidth ? "w-full" : "inline-flex w-fit",
        className
      )}
      style={{ borderRadius }}
    >
      <div className="relative z-10 min-w-0 h-full w-full lg:[isolation:isolate] lg:[transform:translateZ(0)]">
        {children}
      </div>
      {glowAllowed && (
        <SkillwickBeamOverlay
          borderRadius={borderRadius}
          colorVariant={colorVariant}
          staticColors={staticColors}
          energized={energized}
          compact={compact}
        />
      )}
    </div>
  );
}
