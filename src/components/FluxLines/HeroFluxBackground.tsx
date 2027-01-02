"use client";

import React, { useEffect, useRef } from "react";
import { isPageVisible, subscribeVisibility } from "@/lib/motion/runtime";

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  strength: number;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpAngle(a: number, b: number, t: number): number {
  let diff = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return a + diff * t;
}

/**
 * Interactive Swiss drafting-needle / magnetic letterpress field tailored to
 * Skillwick's warm cotton-parchment palette.
 * - Calm ambient breeze sweeps fine sepia hairlines at rest.
 * - Moving the mouse smoothly aligns, bends, lengthens, and illuminates nearby
 *   needles from sepia -> aged brass -> vermilion with subtle cursor-velocity
 *   wake and a soft sunlit radial glow.
 * - Clicking or tapping anywhere sends a crisp expanding ink-wave ripple across
 *   the entire field.
 * Pure Canvas 2D (< 1ms/frame, zero WebGL, pauses offscreen & when tab hidden).
 */
export function HeroFluxBackground() {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 1;
    let height = 1;
    let dpr = 1;
    let visible = true;
    let pageVis = isPageVisible();
    let rafId = 0;
    let lastTime = 0;
    let t = 0;

    // Smooth spring-tracked pointer + smoothed velocity wake
    const pointer = {
      x: -9999,
      y: -9999,
      tx: -9999,
      ty: -9999,
      vx: 0,
      vy: 0,
      active: 0,
      inside: false,
    };

    const ripples: Ripple[] = [];

    const drawFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      // Soft warm sunlit glow trailing the active cursor
      if (pointer.active > 0.02 && pointer.x > -500) {
        const speedBoost = Math.min(1, Math.hypot(pointer.vx, pointer.vy) / 38);
        const haloR = 230 + speedBoost * 80;
        const grad = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          haloR
        );
        grad.addColorStop(
          0,
          `rgba(184, 60, 14, ${(0.085 * pointer.active + speedBoost * 0.03).toFixed(3)})`
        );
        grad.addColorStop(
          0.42,
          `rgba(186, 126, 46, ${(0.042 * pointer.active).toFixed(3)})`
        );
        grad.addColorStop(1, "rgba(243, 234, 217, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(
          Math.max(0, pointer.x - haloR),
          Math.max(0, pointer.y - haloR),
          haloR * 2,
          haloR * 2
        );
      }

      const spacing = width < 640 ? 38 : width < 1100 ? 40 : 42;
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const offsetX = (width - (cols - 1) * spacing) / 2;
      const offsetY = (height - (rows - 1) * spacing) / 2;

      const reach = width < 640 ? 180 : 340;
      const reachSq = reach * reach;
      const centerX = width * 0.5;
      const centerY = height * 0.34;
      const pSpeed = Math.hypot(pointer.vx, pointer.vy);
      const velAngle = pSpeed > 1.2 ? Math.atan2(pointer.vy, pointer.vx) : 0;
      const velWeight = Math.min(0.45, pSpeed / 90);

      // Bucket low-energy resting strokes into 1 path for ultra-fast drawing,
      // and draw energized (cursor/ripple-touched) needles with smooth color grading.
      ctx.lineCap = "round";

      // Resting buckets (3 calm alpha tiers for natural headline readability)
      const restPaths = [new Path2D(), new Path2D(), new Path2D()];
      const activeNeedles: Array<{
        x1: number;
        y1: number;
        x2: number;
        y2: number;
        e: number;
      }> = [];

      for (let r = 0; r < rows; r++) {
        const by = offsetY + r * spacing;
        for (let c = 0; c < cols; c++) {
          const bx = offsetX + c * spacing;

          // Keep a slightly softer pocket right behind the main hero headline
          const hdx = (bx - centerX) / (width * 0.36);
          const hdy = (by - centerY) / (height * 0.25);
          const hDist = Math.hypot(hdx, hdy);
          const centerQuiet = Math.min(1, Math.max(0.28, (hDist - 0.38) / 0.85));

          // Soft ambient drafting-table breeze
          let angle =
            Math.sin(bx * 0.0036 + time * 0.55) * 0.48 +
            Math.cos(by * 0.0041 - time * 0.42) * 0.36 -
            0.35;
          let energy = 0;
          let shiftX = 0;
          let shiftY = 0;

          // Magnetic mouse orientation + velocity wake + subtle physical parting
          if (pointer.active > 0.01) {
            const dx = pointer.x - bx;
            const dy = pointer.y - by;
            const dSq = dx * dx + dy * dy;
            if (dSq < reachSq && dSq > 0.25) {
              const dist = Math.sqrt(dSq);
              const raw = 1 - dist / reach;
              const infl = raw * raw * (3 - 2 * raw) * pointer.active; // smoothstep
              const targetAngle = Math.atan2(dy, dx);
              const swirl = 0.22 * (1 - raw); // gentle elegant curl around halo edge
              const blendedTarget =
                velWeight > 0.02
                  ? lerpAngle(targetAngle + swirl, velAngle, velWeight * raw)
                  : targetAngle + swirl;

              angle = lerpAngle(angle, blendedTarget, Math.min(1, infl * 1.15));
              energy = Math.max(energy, infl);

              // Subtle magnetic pull/bow so the field feels physically alive
              const push = Math.sin(raw * Math.PI) * 5.2 * pointer.active;
              shiftX += (dx / dist) * push;
              shiftY += (dy / dist) * push;
            }
          }

          // Expanding click/tap ink-wave ripples
          for (let i = 0; i < ripples.length; i++) {
            const rp = ripples[i];
            const dx = bx - rp.x;
            const dy = by - rp.y;
            const dist = Math.hypot(dx, dy);
            const band = 78;
            const delta = dist - rp.radius;
            if (Math.abs(delta) < band && dist > 1) {
              const wave = Math.cos((delta / band) * (Math.PI / 2)) ** 2 * rp.strength;
              const radialAngle = Math.atan2(dy, dx) + Math.PI * 0.5;
              angle = lerpAngle(angle, radialAngle, Math.min(1, wave * 0.95));
              energy = Math.max(energy, wave * 1.05);
              const push = wave * 7;
              shiftX += (dx / dist) * push;
              shiftY += (dy / dist) * push;
            }
          }

          const ax = bx + shiftX;
          const ay = by + shiftY;
          const clampedE = Math.min(1, energy);
          const halfLen = (5.5 + clampedE * 7.2) * (0.86 + 0.14 * centerQuiet);
          const cos = Math.cos(angle);
          const sin = Math.sin(angle);
          const x1 = ax - cos * halfLen;
          const y1 = ay - sin * halfLen;
          const x2 = ax + cos * halfLen;
          const y2 = ay + sin * halfLen;

          if (clampedE > 0.04) {
            activeNeedles.push({ x1, y1, x2, y2, e: clampedE });
          } else {
            const bucket = centerQuiet < 0.48 ? 0 : centerQuiet < 0.78 ? 1 : 2;
            restPaths[bucket].moveTo(x1, y1);
            restPaths[bucket].lineTo(x2, y2);
          }
        }
      }

      // Draw resting sepia needle tiers (just 3 stroke calls!)
      const restStyles = [
        "rgba(116, 86, 56, 0.105)",
        "rgba(116, 86, 56, 0.185)",
        "rgba(116, 86, 56, 0.28)",
      ];
      ctx.lineWidth = 1.05;
      for (let i = 0; i < 3; i++) {
        ctx.strokeStyle = restStyles[i];
        ctx.stroke(restPaths[i]);
      }

      // Draw cursor-activated & ripple-activated needles (sepia -> aged brass -> vermilion)
      for (let i = 0; i < activeNeedles.length; i++) {
        const n = activeNeedles[i];
        const e = n.e;
        const r = Math.round(lerp(122, 184, Math.min(1, e * 1.15)));
        const g = Math.round(lerp(88, 60, e * e));
        const b = Math.round(lerp(56, 14, e));
        const a = lerp(0.22, 0.84, e);
        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${a.toFixed(3)})`;
        ctx.lineWidth = 1.05 + e * 0.95;
        ctx.beginPath();
        ctx.moveTo(n.x1, n.y1);
        ctx.lineTo(n.x2, n.y2);
        ctx.stroke();
      }

      // Expanding delicate hairline wave ring for click/tap ripples
      for (let i = 0; i < ripples.length; i++) {
        const rp = ripples[i];
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(184, 60, 14, ${(rp.strength * 0.22).toFixed(3)})`;
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }

      // Subtle precision center mark directly at the smoothed mouse pointer
      if (pointer.active > 0.08 && pointer.x > -500) {
        ctx.save();
        ctx.strokeStyle = `rgba(184, 60, 14, ${(0.34 * pointer.active).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 12, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = `rgba(184, 60, 14, ${(0.6 * pointer.active).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };

    const resize = () => {
      width = Math.max(1, host.clientWidth);
      height = Math.max(1, host.clientHeight);
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawFrame(t);
    };

    const tick = (now: number) => {
      rafId = 0;
      if (!visible || !pageVis) return;
      const dt = lastTime ? Math.min(0.05, Math.max(0.008, (now - lastTime) / 1000)) : 1 / 60;
      lastTime = now;
      t += dt;

      // Butter-smooth spring tracking & velocity decay
      if (pointer.inside) {
        if (pointer.x < -500) {
          pointer.x = pointer.tx;
          pointer.y = pointer.ty;
        }
        const prevX = pointer.x;
        const prevY = pointer.y;
        pointer.x += (pointer.tx - pointer.x) * 0.16;
        pointer.y += (pointer.ty - pointer.y) * 0.16;
        const dx = pointer.x - prevX;
        const dy = pointer.y - prevY;
        pointer.vx = lerp(pointer.vx, dx / Math.max(0.008, dt) * 0.04, 0.25);
        pointer.vy = lerp(pointer.vy, dy / Math.max(0.008, dt) * 0.04, 0.25);
        pointer.active += (1 - pointer.active) * 0.11;
      } else {
        pointer.vx *= 0.9;
        pointer.vy *= 0.9;
        pointer.active *= 0.92;
        if (pointer.active < 0.01) {
          pointer.active = 0;
          pointer.x = -9999;
          pointer.y = -9999;
        }
      }

      // Advance click/tap ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.radius += dt * 440;
        rp.strength = Math.max(0, 1 - rp.radius / rp.maxRadius);
        if (rp.radius >= rp.maxRadius) ripples.splice(i, 1);
      }

      drawFrame(t);
      rafId = requestAnimationFrame(tick);
    };

    const wake = () => {
      if (prefersReduced) {
        drawFrame(0.8);
        return;
      }
      if (!rafId && visible && pageVis) {
        lastTime = 0;
        rafId = requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const rect = host.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= 0 && y >= 0 && x <= rect.width && y <= rect.height) {
        pointer.tx = x;
        pointer.ty = y;
        pointer.inside = true;
      } else {
        pointer.inside = false;
      }
    };

    const onPointerLeave = () => {
      pointer.inside = false;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (prefersReduced) return;
      const rect = host.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= 0 && y >= 0 && x <= rect.width && y <= rect.height) {
        ripples.push({
          x,
          y,
          radius: 8,
          maxRadius: Math.hypot(Math.max(x, rect.width - x), Math.max(y, rect.height - y)) * 0.72,
          strength: 1,
        });
        if (ripples.length > 4) ripples.shift();
        wake();
      }
    };

    const resizeObs = new ResizeObserver(resize);
    resizeObs.observe(host);
    const io = new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
      if (visible) wake();
    });
    io.observe(host);
    const unsubVis = subscribeVisibility(() => {
      pageVis = isPageVisible();
      if (pageVis) wake();
    });

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    resize();
    wake();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObs.disconnect();
      io.disconnect();
      unsubVis();
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* Overhead sunlit cotton reading light */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_78%_56%_at_50%_6%,rgba(255,253,246,0.74)_0%,rgba(243,234,217,0.1)_56%,rgba(222,205,181,0.28)_100%)]" />

      {/* Interactive magnetic drafting-needle canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full block"
      />

      {/* Bottom fade into parchment canvas */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#F3EAD9] to-transparent" />
    </div>
  );
}
