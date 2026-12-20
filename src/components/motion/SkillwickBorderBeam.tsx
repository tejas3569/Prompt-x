"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { type BorderBeamColorVariant } from "border-beam";
import {
  isPageVisible,
  isTypingComplete,
  subscribeScroll,
  subscribeTypingComplete,
  subscribeVisibility,
} from "@/lib/motion/runtime";
import { cn } from "@/lib/utils/cn";

/**
 * Pure-GPU compositor Border Beam overlay using `transform: rotate()` inside an
 * isolated `border` cutout shell (zero per-frame `mask-composite` or `blur` repaints).
 * Keeps giant laptop panels (`AI Skill Generator`, `AI Skill Tools`, `Studio`, `/`)
 * locked at a silky 60 FPS with a razor-sharp rotating sunset arc.
 */
export function SkillwickBeamOverlay({
  borderRadius = 16,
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
  const strokeWidth = energized ? 2 : compact ? 1.25 : 1.5;

  return (
    <div
      aria-hidden="true"
      className={cn(
        "skillwick-beam-layer pointer-events-none absolute inset-0 overflow-hidden",
        className
      )}
      style={{ borderRadius }}
    >
      <div
        className="skillwick-beam-spinner"
        data-energized={energized ? "true" : "false"}
        data-active={active ? "true" : "false"}
      />
      <div
        className="pointer-events-none absolute bg-[#0E1216]"
        style={{
          inset: strokeWidth,
          borderRadius: Math.max(0, borderRadius - strokeWidth),
        }}
      />
    </div>
  );
}

/**
 * Panel wrapper with a silky 60 FPS rotating border beam on both desktop/laptop
 * and mobile viewports. Uses IntersectionObserver + visibility gating and optional
 * `waitForTypingKey` so heading typing completes smoothly before the beam appears.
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
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(true);
  const [scrolling, setScrolling] = useState(false);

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

  const pageVisible = useSyncExternalStore(
    (cb) => subscribeVisibility(() => cb()),
    () => isPageVisible(),
    () => true
  );

  useEffect(() => {
    return subscribeScroll(({ scrolling: active }) => {
      setScrolling((prev) => (prev === active ? prev : active));
    });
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

  const glowAllowed = typingReady || fallbackReady;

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
      {/* Keep the crisp rotating conic ring underneath the panel content (z-0 -> z-10) */}
      {glowAllowed && (
        <SkillwickBeamOverlay
          borderRadius={borderRadius}
          colorVariant={colorVariant}
          staticColors={staticColors}
          energized={energized}
          active={inView && pageVisible && !scrolling}
          className="z-0"
        />
      )}
      <div className="relative z-10 h-full w-full p-[1.5px]">{children}</div>
    </div>
  );
}
