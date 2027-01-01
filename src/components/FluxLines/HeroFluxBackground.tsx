"use client";

import React from "react";

/**
 * Calm letterpress specimen-sheet hero backdrop — replaces WebGL FluxLines swirls with
 * warm overhead reading light, faint archival margins, and print-proof corner crop marks.
 * Instant first paint, zero GPU churn, genuinely human editorial character.
 */
export function HeroFluxBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* Natural overhead desk daylight washing gently across the parchment */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_78%_54%_at_50%_10%,rgba(255,253,246,0.78)_0%,rgba(243,234,217,0.18)_52%,rgba(224,209,186,0.32)_100%)]" />

      {/* Subtle architectural sheet border + print-proof registration crop marks (desktop) */}
      <div className="hidden sm:block absolute inset-x-6 lg:inset-x-10 inset-y-6 rounded-sm border border-[#D4C0A6]/45">
        {/* Top-left crop mark */}
        <span className="absolute -left-2 -top-2 h-4 w-4 border-l border-t border-[#9B8268]/55" />
        {/* Top-right crop mark */}
        <span className="absolute -right-2 -top-2 h-4 w-4 border-r border-t border-[#9B8268]/55" />
        {/* Bottom-left crop mark */}
        <span className="absolute -left-2 -bottom-2 h-4 w-4 border-l border-b border-[#9B8268]/55" />
        {/* Bottom-right crop mark */}
        <span className="absolute -right-2 -bottom-2 h-4 w-4 border-r border-b border-[#9B8268]/55" />
      </div>

      {/* Faint center-top archival margin hairline */}
      <div className="hidden lg:block absolute left-10 right-10 top-12 h-px bg-[#D4C0A6]/35" />

      {/* Delicate bottom fade into canvas */}
      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#F3EAD9] to-transparent" />
    </div>
  );
}
