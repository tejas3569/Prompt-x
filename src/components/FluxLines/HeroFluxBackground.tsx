"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { subscribeResize } from "@/lib/motion/runtime";

const FluxLines = dynamic(() => import("./FluxLines"), {
  ssr: false,
});

/**
 * Hero animated WebGL2 background powered by crisp high-resolution FluxLines.
 * Renders delicate, light warm ivory-gold fluid strands over deep obsidian so
 * the background glows subtly and cleanly without darkening or crowding the hero.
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
        window.requestIdleCallback(() => setReadyToMount(true), { timeout: 600 });
      } else {
        setReadyToMount(true);
      }
    }, 280);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* Subtle warm CSS glow fallback when WebGL2 is unavailable or before mount */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_78%_56%_at_50%_22%,rgba(255,204,138,0.18),rgba(249,138,60,0.08)_44%,rgba(7,9,11,0)_78%)]" />

      {readyToMount && (
        <FluxLines
          colors={["#fff6e5", "#ffd9a8", "#ffab6b"]}
          speed={0.36}
          scale={1.72}
          turbulence={0.95}
          fluidity={0.12}
          rimWidth={0.18}
          sharpness={2.4}
          shimmer={1.0}
          glow={2.0}
          lineWidth={1.0}
          flowDirection="down"
          opacity={0.78}
          mouseInteraction
          mouseStrength={0.95}
          mouseRadius={0.36}
          clickSwirl
          intro
          transparent
          maxFps={isDesktop ? 40 : 45}
          dpr={isDesktop ? 0.75 : 0.9}
        />
      )}

      {/* Refined obsidian vignette keeping hero text sharp and strands airy */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_72%_58%_at_50%_38%,rgba(7,9,11,0.32)_0%,rgba(7,9,11,0.12)_58%,rgba(7,9,11,0.72)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#07090B] to-transparent" />
    </div>
  );
}
