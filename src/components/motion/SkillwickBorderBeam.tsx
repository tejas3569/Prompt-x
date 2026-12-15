"use client";

import React, { useEffect, useRef, useState } from "react";
import { BorderBeam, type BorderBeamColorVariant } from "border-beam";
import { cn } from "@/lib/utils/cn";

const BEAM_CONIC_GRADIENT: Record<BorderBeamColorVariant, string> = {
  sunset:
    "conic-gradient(from 0deg, transparent 0deg 225deg, rgba(234, 88, 12, 0.28) 262deg, rgba(249, 115, 22, 0.96) 308deg, rgba(255, 210, 154, 1) 340deg, transparent 360deg)",
  colorful:
    "conic-gradient(from 0deg, transparent 0deg 220deg, rgba(56, 189, 248, 0.55) 260deg, rgba(249, 115, 22, 0.95) 305deg, rgba(255, 210, 154, 0.98) 340deg, transparent 360deg)",
  ocean:
    "conic-gradient(from 0deg, transparent 0deg 225deg, rgba(56, 189, 248, 0.35) 265deg, rgba(96, 165, 250, 0.95) 312deg, rgba(224, 242, 254, 0.98) 342deg, transparent 360deg)",
  mono:
    "conic-gradient(from 0deg, transparent 0deg 225deg, rgba(148, 163, 184, 0.25) 265deg, rgba(226, 232, 240, 0.85) 315deg, rgba(255, 255, 255, 0.95) 342deg, transparent 360deg)",
  gold:
    "conic-gradient(from 0deg, transparent 0deg 225deg, rgba(217, 119, 6, 0.3) 265deg, rgba(245, 158, 11, 0.95) 312deg, rgba(254, 243, 199, 0.98) 342deg, transparent 360deg)",
  forest:
    "conic-gradient(from 0deg, transparent 0deg 225deg, rgba(16, 185, 129, 0.3) 265deg, rgba(52, 211, 153, 0.92) 312deg, rgba(209, 250, 229, 0.98) 342deg, transparent 360deg)",
  candy:
    "conic-gradient(from 0deg, transparent 0deg 225deg, rgba(236, 72, 153, 0.35) 265deg, rgba(244, 114, 182, 0.92) 312deg, rgba(251, 207, 232, 0.98) 342deg, transparent 360deg)",
  ice:
    "conic-gradient(from 0deg, transparent 0deg 225deg, rgba(103, 232, 249, 0.3) 265deg, rgba(165, 243, 252, 0.92) 312deg, rgba(236, 254, 255, 0.98) 342deg, transparent 360deg)",
};

/**
 * Animated rotating border glow wrapper.
 * Uses GPU-composited `transform: rotate(...)` on desktop/laptop (>= 768px) for locked 60fps
 * without CPU mask re-rasterization on large Studio/Skills panels, while keeping `libraries.dev`
 * `BorderBeam` intact on mobile (< 768px).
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
  const [isDesktop, setIsDesktop] = useState(true);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const mqCompact = window.matchMedia("(max-width: 639px)");
    const mqDesktop = window.matchMedia("(min-width: 768px)");
    const sync = () => {
      setCompact(mqCompact.matches);
      setIsDesktop(mqDesktop.matches);
    };
    sync();
    mqCompact.addEventListener("change", sync);
    mqDesktop.addEventListener("change", sync);
    return () => {
      mqCompact.removeEventListener("change", sync);
      mqDesktop.removeEventListener("change", sync);
    };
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
  const spinGradient = BEAM_CONIC_GRADIENT[colorVariant] ?? BEAM_CONIC_GRADIENT.sunset;
  const durationSec = energized ? 2.2 : 3.4;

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
        {isDesktop ? (
          <div
            className="skillwick-gpu-beam"
            style={{
              boxShadow: energized
                ? "0 0 24px rgba(234, 88, 12, 0.24)"
                : "0 0 16px rgba(234, 88, 12, 0.12)",
            }}
          >
            <div
              className="skillwick-gpu-beam-spinner"
              style={
                {
                  background: spinGradient,
                  animationDuration: `${durationSec}s`,
                  animationPlayState: inView ? "running" : "paused",
                } as React.CSSProperties
              }
            />
          </div>
        ) : (
          <>
            <div className="skillwick-reduced-beam skillwick-gpu-beam">
              <div
                className="skillwick-gpu-beam-spinner"
                style={{
                  background: spinGradient,
                  animationDuration: `${durationSec}s`,
                  animationPlayState: inView ? "running" : "paused",
                }}
              />
            </div>
            <BorderBeam
              size="md"
              colorVariant={colorVariant}
              staticColors={staticColors}
              theme="dark"
              active={inView}
              borderRadius={borderRadius}
              strength={energized ? activeStrength : restStrength}
              brightness={energized ? 1.65 : 1.35}
              duration={durationSec}
              glowSize={compact ? 0.85 : energized ? 1.08 : 0.92}
              className="h-full w-full"
            >
              <div className="h-full w-full" style={{ borderRadius }} />
            </BorderBeam>
          </>
        )}
      </div>
    </div>
  );
}
