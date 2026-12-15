"use client";

import React, { useRef, useSyncExternalStore } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils/cn";

function subscribeFinePointer(cb: () => void) {
  const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getFinePointerSnapshot(): boolean {
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

function getFinePointerServer(): boolean {
  return false;
}

/**
 * Tactile 3D perspective tilt wrapper for interactive cards and key surfaces.
 * Uses pure GPU `transform`, disables itself automatically on touch screens
 * or when `prefers-reduced-motion` is active.
 */
export function TiltSurface({
  children,
  className,
  maxTiltDeg = 4.5,
}: {
  children: React.ReactNode;
  className?: string;
  maxTiltDeg?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();
  const finePointer = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    getFinePointerServer
  );

  const enabled = finePointer && !reduced;

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const py = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    const rx = (-py * maxTiltDeg).toFixed(2);
    const ry = (px * maxTiltDeg).toFixed(2);
    ref.current.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translate3d(0, -2px, 0)`;
  };

  const handleLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform =
      "perspective(1000px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)";
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={cn(
        "transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform",
        className
      )}
    >
      {children}
    </div>
  );
}
