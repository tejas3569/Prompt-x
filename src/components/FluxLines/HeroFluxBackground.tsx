"use client";

import React from "react";
import { VantaBirdsBackdrop } from "@/components/motion/VantaBirdsBackdrop";

/**
 * Signature Skillwick AI hero backdrop featuring a native Three.js Vanta-style
 * 3D Birds flocking simulation (CSP-safe, zero external CDN scripts, zero extra
 * dependencies, Canvas 2D fallback, respects `prefers-reduced-motion`).
 *
 * Harmonized with the Archival Cotton Paper palette: origami swallows in
 * espresso ink (`#2A1E16`), vermilion seal (`#B83C0E`), and aged brass
 * (`#9E661A`) soaring gracefully through warm `#F3EAD9` atmospheric depth fog
 * with mouse/touch flock evasion and click scatter impulses.
 */
export function HeroFluxBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* Overhead warm sunlit cotton reading light */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_78%_56%_at_50%_10%,rgba(255,253,246,0.74)_0%,rgba(243,234,217,0.12)_58%,rgba(222,205,181,0.28)_100%)]" />

      <VantaBirdsBackdrop
        mouseControls
        touchControls
        scale={1.0}
        scaleMobile={1.0}
        color1="#B83C0E"
        color2="#2A1E16"
        color3="#9E661A"
        backgroundColor="#F3EAD9"
        className="z-0"
      />

      {/* Quiet sunlit reading veil behind the headline so flying birds never reduce text legibility */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_48%_34%_at_50%_29%,rgba(243,234,217,0.84)_0%,rgba(243,234,217,0.52)_52%,rgba(243,234,217,0.0)_100%)]" />

      {/* Quiet architectural drafting border + corner crop marks (desktop) */}
      <div className="hidden sm:block absolute inset-x-6 lg:inset-x-10 inset-y-6 rounded-sm border border-[#BFA88E]/38">
        <span className="absolute -left-2 -top-2 h-4 w-4 border-l border-t border-[#9B8268]/55" />
        <span className="absolute -right-2 -top-2 h-4 w-4 border-r border-t border-[#9B8268]/55" />
        <span className="absolute -left-2 -bottom-2 h-4 w-4 border-l border-b border-[#9B8268]/55" />
        <span className="absolute -right-2 -bottom-2 h-4 w-4 border-r border-b border-[#9B8268]/55" />
      </div>

      {/* Seamless dissolve into parchment canvas below */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#F3EAD9] via-[#F3EAD9]/60 to-transparent" />
    </div>
  );
}
