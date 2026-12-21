"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { BEND_DEFAULTS, MetalFx, useMetalBend, type MetalFxPreset } from "metal-fx";
import { cn } from "@/lib/utils/cn";

const METAL_SURFACE_STYLE: React.CSSProperties = {
  background:
    "linear-gradient(180deg, rgba(31, 38, 48, 0.98) 0%, rgba(15, 19, 25, 0.99) 100%)",
  boxShadow:
    "0 6px 22px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.14)",
};

const DESKTOP_MEDIA = "(min-width: 768px)";
const FINE_POINTER_MEDIA = "(hover: hover) and (pointer: fine)";

function subscribeDesktopInteractive(cb: () => void) {
  const mq = window.matchMedia(DESKTOP_MEDIA);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getDesktopInteractiveSnapshot(): boolean {
  return window.matchMedia(DESKTOP_MEDIA).matches;
}

/**
 * Interactive Liquid Metal wrapper for send / enhance / generate action buttons.
 * - Desktop (`>= 768px` with fine hover pointer): Runs `<MetalFx>` + `useMetalBend`
 *   unchanged for authentic real-time WebGL2 chromatic chrome + cursor liquid dent.
 * - Mobile / Touch (`< 768px` or coarse pointer): Renders a 60 FPS GPU-composited
 *   chromatic liquid metal ring + sweeping molten sheen (`mfx-mobile-ring`) so mobile
 *   browsers never stall or freeze on `OffscreenCanvas.transferToImageBitmap()`.
 */
export function LiquidMetalButton({
  children,
  fullWidth = false,
  preset = "chromatic",
  strength = 1,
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

  const isDesktopInteractive = useSyncExternalStore(
    subscribeDesktopInteractive,
    getDesktopInteractiveSnapshot,
    () => true
  );

  useEffect(() => {
    const mq = window.matchMedia(FINE_POINTER_MEDIA);
    const sync = () => setFinePointer(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const delay = getDesktopInteractiveSnapshot() ? 220 : 16;
    const timer = window.setTimeout(() => setMounted(true), delay);
    return () => window.clearTimeout(timer);
  }, []);

  useMetalBend(metalRef, () => ({
    ...BEND_DEFAULTS,
    applyTo: "ring",
    enabled: Boolean(isDesktopInteractive && finePointer && active),
  }));

  const layoutClass = cn(fullWidth ? "block w-full" : "inline-flex", className);

  // Mobile / touch layout (post-hydration): pure-GPU 60 FPS liquid metal border + sweeping sheen
  if (mounted && !isDesktopInteractive) {
    return (
      <div
        data-liquid-metal-mobile="true"
        className={cn(
          layoutClass,
          "relative p-[2.5px] overflow-hidden active:scale-[0.98] transition-transform duration-150"
        )}
        style={{
          borderRadius,
          boxShadow:
            "0 0 18px rgba(248, 250, 252, 0.16), 0 6px 20px rgba(0, 0, 0, 0.55)",
        }}
      >
        <span aria-hidden="true" className="mfx-mobile-ring" />
        <div
          className="relative z-10 w-full overflow-hidden [&_button]:!bg-transparent [&_button]:!border-transparent [&_button]:!shadow-none [&_button]:hover:!bg-transparent [&_button]:active:!bg-transparent [&_button]:!text-[#F3F5F7]"
          style={{
            borderRadius: Math.max(2, borderRadius - 2.5),
            background:
              "linear-gradient(180deg, rgba(31, 38, 48, 0.98) 0%, rgba(15, 19, 25, 0.99) 100%)",
            boxShadow:
              "inset 0 1px 0 rgba(255, 255, 255, 0.18), inset 0 -1px 0 rgba(0, 0, 0, 0.5)",
          }}
        >
          <span aria-hidden="true" className="mfx-mobile-sheen" />
          <div className="relative z-10">{children}</div>
        </div>
      </div>
    );
  }

  return (
    <div
      onPointerEnter={() => {
        setActive(true);
        if (!mounted) setMounted(true);
      }}
      onPointerLeave={() => setActive(false)}
      onFocus={() => {
        setActive(true);
        if (!mounted) setMounted(true);
      }}
      onBlur={() => setActive(false)}
      className={layoutClass}
    >
      {mounted ? (
        <MetalFx
          ref={metalRef}
          preset={preset}
          variant="button"
          theme="dark"
          strength={strength}
          glowGain={1.35}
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
