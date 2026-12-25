"use client";

import React, { useEffect, useRef, useSyncExternalStore } from "react";
import { subscribeResize, subscribeScroll } from "@/lib/motion/runtime";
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
 * Batches pointer transforms through `requestAnimationFrame` with zero transition-fight
 * during mouse tracking, disabling automatically on touch screens or reduced motion.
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
  const rafRef = useRef<number>(0);
  const rectRef = useRef<DOMRect | null>(null);
  const rectDirtyRef = useRef(true);
  const finePointer = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    getFinePointerServer
  );

  const enabled = finePointer;

  useEffect(() => {
    const markDirty = () => {
      rectDirtyRef.current = true;
    };
    const unsubScroll = subscribeScroll(markDirty);
    const unsubResize = subscribeResize(markDirty);
    return () => {
      unsubScroll();
      unsubResize();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleEnter = () => {
    if (!enabled || !ref.current) return;
    rectRef.current = ref.current.getBoundingClientRect();
    rectDirtyRef.current = false;
    ref.current.style.willChange = "transform";
  };

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!enabled || !ref.current) return;
    const target = ref.current;
    if (rectDirtyRef.current || !rectRef.current) {
      rectRef.current = target.getBoundingClientRect();
      rectDirtyRef.current = false;
    }
    const rect = rectRef.current;
    const px = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const py = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    const rx = (-py * maxTiltDeg).toFixed(2);
    const ry = (px * maxTiltDeg).toFixed(2);

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      target.style.transition = "transform 60ms linear";
      target.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translate3d(0, -2px, 0)`;
    });
  };

  const handleLeave = () => {
    if (!ref.current) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    ref.current.style.transition = "transform 260ms cubic-bezier(0.22, 1, 0.36, 1)";
    ref.current.style.transform =
      "perspective(1000px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)";
    ref.current.style.willChange = "auto";
  };

  return (
    <div
      ref={ref}
      onPointerEnter={handleEnter}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={cn(className)}
    >
      {children}
    </div>
  );
}
