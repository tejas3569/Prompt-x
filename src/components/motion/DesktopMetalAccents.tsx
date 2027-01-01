"use client";

import React from "react";

/**
 * Quiet letterpress index label — replaces WebGL metallic badges with understated
 * printed cardstock labels.
 */
export function DesktopMetalBadge({
  label,
  className = "",
}: {
  label: string;
  scale?: number;
  className?: string;
}) {
  return (
    <span
      className={`hidden lg:inline-flex items-center rounded border border-[#C7B298] bg-[#EFE5D5] px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[#4B3B2E] shrink-0 ${className}`}
    >
      {label}
    </span>
  );
}

export function DesktopMetalText({
  label,
  className = "",
}: {
  label: string;
  font?: string;
  color?: string;
  className?: string;
}) {
  return (
    <span className={`hidden lg:inline-flex items-center font-semibold text-ink shrink-0 ${className}`}>
      {label}
    </span>
  );
}
