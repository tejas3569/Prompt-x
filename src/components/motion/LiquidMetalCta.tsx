"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  BEND_DEFAULTS,
  MetalFx,
  PRESETS,
  setSharedPresetMode,
  useMetalBend,
  type MetalFxPreset,
} from "metal-fx";
import { cn } from "@/lib/utils/cn";

const METAL_SURFACE_STYLE: React.CSSProperties = {
  background:
    "linear-gradient(180deg, rgba(31, 38, 48, 0.98) 0%, rgba(15, 19, 25, 0.99) 100%)",
  boxShadow:
    "0 6px 22px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.14)",
};

const FINE_POINTER_MEDIA = "(hover: hover) and (pointer: fine)";
let sharedPresetTuned = false;

/**
 * Genuine `metal-fx` (`https://libraries.dev/metal`, React equivalent of SwiftUI `MetalFxKit`)
 * wrapper for send / enhance / generate action buttons across both mobile and desktop.
 * - Continuously runs the WebGL2 Paper `liquidMetal` shader (`paused={false}`, tuned speed &
 *   repetition via `setSharedPresetMode` so molten chrome flows vividly even on touch devices
 *   with no hover pointer).
 * - Keeps `innerShadow`, `glowGain`, and `preset="chromatic"` active on both mobile & desktop,
 *   plus cursor liquid dent (`useMetalBend`) when hovered on fine-pointer desktops.
 */
export function LiquidMetalButton({
  children,
  fullWidth = false,
  preset = "chromatic",
  strength = 0.92,
  borderRadius = 12,
  className,
}: {
  children: React.ReactElement;
  fullWidth?: boolean;
  preset?: MetalFxPreset;
  strength?: number;
  borderRadius?: number;
  className?: string;
}) {
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState(false);
  const [finePointer, setFinePointer] = useState(false);
  const metalRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const rafId = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    if (!mounted || sharedPresetTuned) return;
    sharedPresetTuned = true;
    const base = PRESETS[preset]?.modes.dark ?? PRESETS.chromatic.modes.dark;
    setSharedPresetMode({
      ...base,
      speed: 1.5,
      repetition: 2.2,
      contour: 0.6,
    });
  }, [mounted, preset]);

  useEffect(() => {
    const mq = window.matchMedia(FINE_POINTER_MEDIA);
    const sync = () => setFinePointer(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useMetalBend(metalRef, () => ({
    ...BEND_DEFAULTS,
    applyTo: "ring",
    enabled: Boolean(finePointer && active),
  }));

  const layoutClass = cn(fullWidth ? "block w-full" : "inline-flex", className);

  return (
    <div
      onPointerEnter={() => setActive(true)}
      onPointerLeave={() => setActive(false)}
      onFocus={() => setActive(true)}
      onBlur={() => setActive(false)}
      className={cn(
        layoutClass,
        "active:scale-[0.98] transition-transform duration-150"
      )}
    >
      {mounted ? (
        <MetalFx
          ref={metalRef}
          preset={preset}
          variant="button"
          theme="dark"
          strength={strength}
          glowGain={1.45}
          ringCssPx={3}
          innerShadow
          paused={false}
          borderRadius={borderRadius}
          style={METAL_SURFACE_STYLE}
          className={cn(fullWidth ? "w-full" : "inline-flex")}
        >
          {children}
        </MetalFx>
      ) : (
        children
      )}
    </div>
  );
}

export const LiquidMetalCta = LiquidMetalButton;
