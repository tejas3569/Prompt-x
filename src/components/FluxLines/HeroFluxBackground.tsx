"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { subscribeResize } from "@/lib/motion/runtime";

const FluxLines = dynamic(() => import("./FluxLines"), {
  ssr: false,
});

/**
 * Hero animated WebGL2 background powered by FluxLines with an instant CSS gradient
 * backdrop at t=0. Staggers WebGL2 shader compilation past first paint so hero text
 * typing starts silky-smooth with zero startup hitch, then stays alive during scroll.
 */
export function HeroFluxBackground() {
  const [isDesktop, setIsDesktop] = useState(true);
  const [readyToMount, setReadyToMount] = useState(false);

  useEffect(() => {
    const sync = (w: number) => setIsDesktop(w >= 768);
    sync(window.innerWidth);
    return subscribeResize(({ width }) => sync(width));
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (typeof window.requestIdleCallback === "function") {
        window.requestIdleCallback(() => setReadyToMount(true), { timeout: 900 });
      } else {
        setReadyToMount(true);
      }
    }, 450);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* Static CSS fallback gradient when WebGL2 is unavailable or before mount */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_18%,rgba(234,88,12,0.18),rgba(217,119,6,0.08)_42%,rgba(7,9,11,0)_76%)]" />

      {readyToMount && (
        <FluxLines
          colors={["#ffd29a", "#ea580c", "#d97706"]}
          speed={0.34}
          scale={1.85}
          turbulence={0.85}
          fluidity={0.14}
          rimWidth={0.18}
          sharpness={2.7}
          shimmer={1.25}
          glow={1.28}
          lineWidth={0.9}
          flowDirection="down"
          opacity={0.72}
          mouseInteraction
          mouseStrength={0.9}
          mouseRadius={0.36}
          clickSwirl
          intro
          transparent
          maxFps={isDesktop ? 30 : 45}
          dpr={isDesktop ? 0.25 : 0.6}
        />
      )}

      {/* Editorial obsidian edge & center contrast scrim keeping hero typography crisp */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_58%_at_50%_38%,rgba(7,9,11,0.52)_0%,rgba(7,9,11,0.22)_58%,rgba(7,9,11,0.94)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#07090B] to-transparent" />
    </div>
  );
}
