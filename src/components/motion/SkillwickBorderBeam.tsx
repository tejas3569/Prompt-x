"use client";

import React, { useEffect, useRef, useState } from "react";
import { BorderBeam, type BorderBeamColorVariant } from "border-beam";
import { cn } from "@/lib/utils/cn";

const SPECULAR_COMET_CORE =
  "conic-gradient(from 0deg, transparent 0deg 264deg, rgba(255, 255, 255, 0.14) 280deg, rgba(255, 255, 255, 0.48) 304deg, rgba(255, 255, 255, 0.94) 326deg, rgba(255, 255, 255, 0.96) 334deg, rgba(255, 255, 255, 0.42) 346deg, transparent 358deg)";

const SPECULAR_BLOOM_CORE =
  "conic-gradient(from 0deg, transparent 0deg 272deg, rgba(255, 255, 255, 0.12) 292deg, rgba(255, 255, 255, 0.65) 326deg, rgba(255, 255, 255, 0.72) 334deg, rgba(255, 255, 255, 0.16) 348deg, transparent 358deg)";

const BEAM_CONIC_GRADIENT: Record<BorderBeamColorVariant, string> = {
  sunset:
    "conic-gradient(from 0deg, transparent 0deg 198deg, rgba(255, 80, 60, 0.32) 232deg, rgba(255, 120, 50, 0.78) 268deg, rgba(255, 150, 80, 0.96) 304deg, rgba(255, 200, 130, 1) 332deg, rgba(255, 100, 80, 0.52) 348deg, transparent 360deg)",
  colorful:
    "conic-gradient(from 0deg, transparent 0deg 198deg, rgba(56, 189, 248, 0.55) 236deg, rgba(255, 120, 50, 0.92) 286deg, rgba(255, 210, 154, 1) 332deg, rgba(192, 132, 252, 0.58) 348deg, transparent 360deg)",
  ocean:
    "conic-gradient(from 0deg, transparent 0deg 205deg, rgba(56, 189, 248, 0.38) 245deg, rgba(96, 165, 250, 0.95) 308deg, rgba(224, 242, 254, 0.98) 334deg, transparent 360deg)",
  mono:
    "conic-gradient(from 0deg, transparent 0deg 205deg, rgba(148, 163, 184, 0.28) 248deg, rgba(226, 232, 240, 0.85) 312deg, rgba(255, 255, 255, 0.96) 334deg, transparent 360deg)",
  gold:
    "conic-gradient(from 0deg, transparent 0deg 205deg, rgba(217, 119, 6, 0.35) 248deg, rgba(245, 158, 11, 0.96) 310deg, rgba(254, 243, 199, 1) 334deg, transparent 360deg)",
  forest:
    "conic-gradient(from 0deg, transparent 0deg 205deg, rgba(16, 185, 129, 0.32) 248deg, rgba(52, 211, 153, 0.92) 310deg, rgba(209, 250, 229, 0.98) 334deg, transparent 360deg)",
  candy:
    "conic-gradient(from 0deg, transparent 0deg 205deg, rgba(236, 72, 153, 0.38) 248deg, rgba(244, 114, 182, 0.92) 310deg, rgba(251, 207, 232, 0.98) 334deg, transparent 360deg)",
  ice:
    "conic-gradient(from 0deg, transparent 0deg 205deg, rgba(103, 232, 249, 0.32) 248deg, rgba(165, 243, 252, 0.94) 310deg, rgba(236, 254, 255, 1) 334deg, transparent 360deg)",
};

/**
 * Shared 3-layer volumetric rotating border glow driven exclusively by GPU-composited
 * `transform: rotate(...)` on an isolated compositor layer:
 * 1) Real `filter: blur(...)` outer/edge Gaussian bloom halo
 * 2) Soft inner edge light wash inside the glass perimeter
 * 3) Crisp 1.5px white-hot specular comet head layered over the vibrant brand spectrum
 */
export function VolumetricGpuBeam({
  colorVariant = "sunset",
  durationSec = 3.4,
  active = true,
  energized = false,
  insetMode = false,
  borderRadius = 16,
  className,
}: {
  colorVariant?: BorderBeamColorVariant;
  durationSec?: number;
  active?: boolean;
  energized?: boolean;
  insetMode?: boolean;
  borderRadius?: number;
  className?: string;
}) {
  const paletteGradient = BEAM_CONIC_GRADIENT[colorVariant] ?? BEAM_CONIC_GRADIENT.sunset;
  const coreBackground = `${SPECULAR_COMET_CORE}, ${paletteGradient}`;
  const bloomBackground = `${SPECULAR_BLOOM_CORE}, ${paletteGradient}`;
  const playState = active ? "running" : "paused";

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 z-20", className)}
      style={
        {
          borderRadius,
          "--beam-radius": `${borderRadius}px`,
        } as React.CSSProperties
      }
    >
      {/* Layer 1: Volumetric blurred halo bloom */}
      <div
        className={cn(
          "skillwick-gpu-beam-bloom-wrap",
          insetMode && "skillwick-gpu-beam-bloom-wrap--inset"
        )}
        style={{ opacity: energized ? 0.94 : 0.76 }}
      >
        <div className="skillwick-gpu-beam-bloom-ring">
          <div
            className="skillwick-gpu-beam-spinner"
            style={{
              background: bloomBackground,
              animationDuration: `${durationSec}s`,
              animationPlayState: playState,
            }}
          />
        </div>
      </div>

      {/* Layer 2: Crisp white-hot specular comet + sunset core border + subtle inner rim */}
      <div
        className="skillwick-gpu-beam"
        style={{
          opacity: energized ? 1 : 0.92,
          boxShadow: energized
            ? "inset 0 0 18px rgba(255, 120, 50, 0.14)"
            : "inset 0 0 14px rgba(255, 120, 50, 0.08)",
        }}
      >
        <div
          className="skillwick-gpu-beam-spinner"
          style={{
            background: coreBackground,
            animationDuration: `${durationSec}s`,
            animationPlayState: playState,
          }}
        />
      </div>
    </div>
  );
}

/**
 * Animated volumetric glow border wrapper for featured panels.
 * Uses GPU-composited `<VolumetricGpuBeam />` on desktop/laptop (>= 768px) to preserve
 * real Gaussian bloom, specular comet glint, and inner edge bleed at 60fps without CPU
 * `@property` gradient re-rasterization, while keeping `libraries.dev` `BorderBeam` on mobile.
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
      {isDesktop ? (
        <VolumetricGpuBeam
          colorVariant={colorVariant}
          durationSec={durationSec}
          active={inView}
          energized={energized}
          borderRadius={borderRadius}
          className="skillwick-beam-layer"
        />
      ) : (
        <div
          aria-hidden="true"
          className="skillwick-beam-layer pointer-events-none absolute inset-0 z-20"
          style={{ borderRadius }}
        >
          <VolumetricGpuBeam
            colorVariant={colorVariant}
            durationSec={durationSec}
            active={inView}
            energized={energized}
            borderRadius={borderRadius}
            className="skillwick-reduced-beam"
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
            duration={durationSec}
            glowSize={compact ? 0.85 : energized ? 1.08 : 0.92}
            className="h-full w-full"
          >
            <div className="h-full w-full" style={{ borderRadius }} />
          </BorderBeam>
        </div>
      )}
    </div>
  );
}
