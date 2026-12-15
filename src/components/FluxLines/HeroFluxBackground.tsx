"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const FluxLines = dynamic(() => import("./FluxLines"), {
  ssr: false,
});

/**
 * Hero animated WebGL2 background powered by FluxLines with a CSS gradient fallback
 * when WebGL2 is unavailable, `dpr={1}` for crisp 60fps laptop/mobile performance,
 * and automatic pause during active wheel scrolling so frames stay locked smooth.
 */
export function HeroFluxBackground() {
  const [scrolling, setScrolling] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    let timer = 0;
    const onScroll = () => {
      setScrolling((prev) => (prev ? prev : true));
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setScrolling(false), 120);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* Static CSS fallback gradient when WebGL2 is unavailable or before mount */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_18%,rgba(234,88,12,0.18),rgba(217,119,6,0.08)_42%,rgba(7,9,11,0)_76%)]" />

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
        paused={scrolling}
        maxFps={isDesktop ? 28 : 60}
        dpr={isDesktop ? 0.5 : 1}
      />

      {/* Editorial obsidian edge & center contrast scrim keeping hero typography crisp */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_58%_at_50%_38%,rgba(7,9,11,0.52)_0%,rgba(7,9,11,0.22)_58%,rgba(7,9,11,0.94)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#07090B] to-transparent" />
    </div>
  );
}
