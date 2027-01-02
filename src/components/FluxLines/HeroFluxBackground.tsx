"use client";

import React, { useEffect, useRef } from "react";
import { isPageVisible, subscribeVisibility } from "@/lib/motion/runtime";

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  strength: number;
  secondary?: boolean;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpAngle(a: number, b: number, t: number): number {
  let diff = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return a + diff * t;
}

// Smooth sepia -> aged brass -> burnt copper -> vermilion ink ramp
function sampleInkColor(e: number): [number, number, number] {
  if (e < 0.45) {
    const k = e / 0.45;
    return [
      Math.round(lerp(116, 168, k)),
      Math.round(lerp(86, 108, k)),
      Math.round(lerp(56, 36, k)),
    ];
  }
  const k = Math.min(1, (e - 0.45) / 0.55);
  return [
    Math.round(lerp(168, 184, k)),
    Math.round(lerp(108, 60, k)),
    Math.round(lerp(36, 14, k)),
  ];
}

/**
 * Signature interactive Swiss drafting-needle / magnetic letterpress field
 * crafted for Skillwick's warm cotton-parchment palette.
 * - Alive even WITHOUT mouse input: two sweeping diagonal harmonic ink waves and
 *   two gliding Lissajous magnetic attractors gracefully orient, lengthen, and
 *   tint needles across the parchment from sepia -> brass -> vermilion.
 * - Ultra-responsive WITH mouse input: the cursor smoothly takes over as the
 *   dominant magnetic pole with velocity wake, sunlit radial halo, subtle
 *   swirling curl, and a rotating precision compass reticle.
 * - Clicking or tapping anywhere sends a double-ring harmonic ink-wave ripple.
 * Pure Canvas 2D (60 FPS, Path2D-batched resting tiers, zero WebGL).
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
    let nextAutoPulse = 4.2;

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

    const drawHalo = (x: number, y: number, radius: number, r: number, g: number, b: number, alpha: number) => {
      if (alpha <= 0.004) return;
      const grad = ctx.createRadialGradient(x, y, 0, x, y, radius);
      grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`);
      grad.addColorStop(0.45, `rgba(176, 118, 42, ${(alpha * 0.45).toFixed(3)})`);
      grad.addColorStop(1, "rgba(243, 234, 217, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(
        Math.max(0, x - radius),
        Math.max(0, y - radius),
        radius * 2,
        radius * 2
      );
    };

    const drawFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      const isMobile = width < 640;
      const spacing = isMobile ? 36 : width < 1100 ? 38 : 40;
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const offsetX = (width - (cols - 1) * spacing) / 2;
      const offsetY = (height - (rows - 1) * spacing) / 2;

      const centerX = width * 0.5;
      const centerY = height * 0.34;

      // Two invisible ambient magnetic attractors gliding gracefully along the margins
      // so the hero looks rich, alive, and intentional even when the mouse sits idle.
      const autoWeight = 1 - pointer.active * 0.78;
      const pole1X = width * (0.19 + 0.14 * Math.sin(time * 0.34));
      const pole1Y = height * (0.36 + 0.24 * Math.cos(time * 0.27));
      const pole2X = width * (0.81 + 0.13 * Math.cos(time * 0.29 + 1.2));
      const pole2Y = height * (0.48 + 0.26 * Math.sin(time * 0.38 + 0.8));

      // Ambient warm halos beneath the gliding magnetic poles
      const autoHaloR = isMobile ? 160 : 250;
      drawHalo(pole1X, pole1Y, autoHaloR, 184, 60, 14, 0.052 * autoWeight);
      drawHalo(pole2X, pole2Y, autoHaloR, 168, 108, 36, 0.048 * autoWeight);

      // Rich warm sunlit halo trailing the active cursor
      const pSpeed = Math.hypot(pointer.vx, pointer.vy);
      if (pointer.active > 0.02 && pointer.x > -500) {
        const speedBoost = Math.min(1, pSpeed / 32);
        const haloR = (isMobile ? 190 : 270) + speedBoost * 95;
        drawHalo(
          pointer.x,
          pointer.y,
          haloR,
          184,
          60,
          14,
          0.095 * pointer.active + speedBoost * 0.04
        );
      }

      const mouseReach = isMobile ? 185 : 350;
      const mouseReachSq = mouseReach * mouseReach;
      const poleReach = isMobile ? 175 : 285;
      const poleReachSq = poleReach * poleReach;
      const velAngle = pSpeed > 1.0 ? Math.atan2(pointer.vy, pointer.vx) : 0;
      const velWeight = Math.min(0.48, pSpeed / 78);

      // Sweeping diagonal harmonic wave crest (gives effortless continuous motion)
      const sweepDirX = 0.84;
      const sweepDirY = -0.54;
      const spanDiag = width * sweepDirX + height * Math.abs(sweepDirY);
      const wavePeriod = 1.0;
      const wavePos = ((time * 0.145) % wavePeriod) * (spanDiag + 420) - 210;

      ctx.lineCap = "round";

      // Batch quiet resting needles into 3 Path2D alpha tiers (just 3 stroke calls)
      const restPaths = [new Path2D(), new Path2D(), new Path2D()];
      // Batch energized needles into 5 crisp ink-color tiers for 60 FPS even with full-hero waves!
      const ENERGY_TIERS = 5;
      const energyPaths = Array.from({ length: ENERGY_TIERS }, () => new Path2D());

      for (let r = 0; r < rows; r++) {
        const by = offsetY + r * spacing;
        for (let c = 0; c < cols; c++) {
          const bx = offsetX + c * spacing;

          // Keep center headline typography calm & crystal clear
          const hdx = (bx - centerX) / (width * 0.34);
          const hdy = (by - centerY) / (height * 0.24);
          const hDist = Math.hypot(hdx, hdy);
          const centerQuiet = Math.min(1, Math.max(0.24, (hDist - 0.34) / 0.82));

          // Continuous harmonic wind field across the sheet
          const wind1 = Math.sin(bx * 0.0044 + by * 0.0022 - time * 0.92);
          const wind2 = Math.cos(bx * 0.0028 - by * 0.0048 + time * 0.68);
          let angle = wind1 * 0.58 + wind2 * 0.44 - 0.32;
          let energy = 0;
          let shiftX = 0;
          let shiftY = 0;

          // 1) Travelling luminous diagonal ink wave (always alive with zero mouse!)
          const proj = bx * sweepDirX + (height - by) * Math.abs(sweepDirY);
          const dWave = Math.abs(proj - wavePos);
          if (dWave < 175) {
            const w = Math.cos((dWave / 175) * (Math.PI / 2)) ** 2;
            angle = lerpAngle(angle, -0.58 + wind2 * 0.25, w * 0.72);
            energy = Math.max(energy, w * 0.54 * (0.35 + 0.65 * centerQuiet));
            shiftX += sweepDirX * w * 3.8;
            shiftY += sweepDirY * w * 3.8;
          }

          // Secondary subtle brass shimmer wave
          const shimmer = (wind1 * 0.5 + 0.5) * (wind2 * 0.5 + 0.5);
          if (shimmer > 0.68) {
            const s = (shimmer - 0.68) / 0.32;
            energy = Math.max(energy, s * 0.28 * centerQuiet);
          }

          // 2) Dual autonomous Lissajous magnetic poles (smooth swirls with zero mouse!)
          if (autoWeight > 0.04) {
            const poles = [
              { x: pole1X, y: pole1Y, swirl: 0.42, strength: 0.78 },
              { x: pole2X, y: pole2Y, swirl: -0.42, strength: 0.72 },
            ];
            for (let p = 0; p < 2; p++) {
              const pole = poles[p];
              const dx = pole.x - bx;
              const dy = pole.y - by;
              const dSq = dx * dx + dy * dy;
              if (dSq < poleReachSq && dSq > 0.25) {
                const dist = Math.sqrt(dSq);
                const raw = 1 - dist / poleReach;
                const infl = raw * raw * (3 - 2 * raw) * autoWeight * pole.strength;
                const targetAngle = Math.atan2(dy, dx) + pole.swirl * (1 - raw * 0.5);
                angle = lerpAngle(angle, targetAngle, Math.min(1, infl * 0.95));
                energy = Math.max(energy, infl * 0.76 * (0.35 + 0.65 * centerQuiet));
                const push = Math.sin(raw * Math.PI) * 4.4 * autoWeight;
                shiftX += (dx / dist) * push;
                shiftY += (dy / dist) * push;
              }
            }
          }

          // 3) Dominant magnetic mouse field + velocity wake + physical parting
          if (pointer.active > 0.01) {
            const dx = pointer.x - bx;
            const dy = pointer.y - by;
            const dSq = dx * dx + dy * dy;
            if (dSq < mouseReachSq && dSq > 0.25) {
              const dist = Math.sqrt(dSq);
              const raw = 1 - dist / mouseReach;
              const infl = raw * raw * (3 - 2 * raw) * pointer.active;
              const targetAngle = Math.atan2(dy, dx);
              const swirl = 0.24 * (1 - raw);
              const blendedTarget =
                velWeight > 0.02
                  ? lerpAngle(targetAngle + swirl, velAngle, velWeight * raw)
                  : targetAngle + swirl;

              angle = lerpAngle(angle, blendedTarget, Math.min(1, infl * 1.18));
              energy = Math.max(energy, infl * (0.48 + 0.52 * centerQuiet));
              const push = Math.sin(raw * Math.PI) * 6.5 * pointer.active;
              shiftX += (dx / dist) * push;
              shiftY += (dy / dist) * push;
            }
          }

          // 4) Expanding click/tap & subtle ambient ripples
          for (let i = 0; i < ripples.length; i++) {
            const rp = ripples[i];
            if (rp.radius <= 0) continue;
            const dx = bx - rp.x;
            const dy = by - rp.y;
            const dist = Math.hypot(dx, dy);
            const band = rp.secondary ? 58 : 84;
            const delta = dist - rp.radius;
            if (Math.abs(delta) < band && dist > 1) {
              const wave = Math.cos((delta / band) * (Math.PI / 2)) ** 2 * rp.strength;
              const tangent = Math.atan2(dy, dx) + Math.PI * 0.5;
              angle = lerpAngle(angle, tangent, Math.min(1, wave * 0.92));
              energy = Math.max(energy, wave * (rp.secondary ? 0.65 : 1.0));
              const push = wave * (rp.secondary ? 4.2 : 7.5);
              shiftX += (dx / dist) * push;
              shiftY += (dy / dist) * push;
            }
          }

          const ax = bx + shiftX;
          const ay = by + shiftY;
          const clampedE = Math.min(1, energy);
          const halfLen = (5.4 + clampedE * 7.8) * (0.86 + 0.14 * centerQuiet);
          const cos = Math.cos(angle);
          const sin = Math.sin(angle);
          const x1 = ax - cos * halfLen;
          const y1 = ay - sin * halfLen;
          const x2 = ax + cos * halfLen;
          const y2 = ay + sin * halfLen;

          if (clampedE > 0.06) {
            const tier = Math.min(
              ENERGY_TIERS - 1,
              Math.floor(((clampedE - 0.06) / 0.94) * ENERGY_TIERS)
            );
            energyPaths[tier].moveTo(x1, y1);
            energyPaths[tier].lineTo(x2, y2);
          } else {
            const bucket = centerQuiet < 0.45 ? 0 : centerQuiet < 0.76 ? 1 : 2;
            restPaths[bucket].moveTo(x1, y1);
            restPaths[bucket].lineTo(x2, y2);
          }
        }
      }

      // Draw resting sepia needle tiers (3 batched stroke calls)
      const restStyles = [
        "rgba(116, 86, 56, 0.11)",
        "rgba(116, 86, 56, 0.19)",
        "rgba(116, 86, 56, 0.285)",
      ];
      ctx.lineWidth = 1.05;
      for (let i = 0; i < 3; i++) {
        ctx.strokeStyle = restStyles[i];
        ctx.stroke(restPaths[i]);
      }

      // Draw energized ink tiers (5 batched stroke calls: sepia -> brass -> copper -> vermilion)
      for (let i = 0; i < ENERGY_TIERS; i++) {
        const e = (i + 0.65) / ENERGY_TIERS;
        const [r, g, b] = sampleInkColor(e);
        const alpha = lerp(0.26, 0.86, e);
        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1.15 + e * 0.95;
        ctx.stroke(energyPaths[i]);
      }

      // Subtle hairline wave rings for click/tap & ambient ripples
      for (let i = 0; i < ripples.length; i++) {
        const rp = ripples[i];
        if (rp.radius <= 0) continue;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
        const rgb = rp.secondary ? "168, 108, 36" : "184, 60, 14";
        ctx.strokeStyle = `rgba(${rgb}, ${(rp.strength * (rp.secondary ? 0.16 : 0.24)).toFixed(3)})`;
        ctx.lineWidth = rp.secondary ? 0.9 : 1.15;
        ctx.stroke();
      }

      // Precision rotating brass/vermilion compass reticle at the active mouse cursor
      if (pointer.active > 0.06 && pointer.x > -500) {
        ctx.save();
        ctx.translate(pointer.x, pointer.y);
        const outerR = 14 + Math.min(6, pSpeed * 0.16);
        ctx.strokeStyle = `rgba(184, 60, 14, ${(0.38 * pointer.active).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(0, 0, outerR, 0, Math.PI * 2);
        ctx.stroke();

        // 4 slow rotating precision caliper ticks
        ctx.rotate(time * 0.55);
        ctx.strokeStyle = `rgba(168, 108, 36, ${(0.5 * pointer.active).toFixed(3)})`;
        for (let k = 0; k < 4; k++) {
          const ang = (k * Math.PI) / 2;
          ctx.beginPath();
          ctx.moveTo(Math.cos(ang) * (outerR - 3), Math.sin(ang) * (outerR - 3));
          ctx.lineTo(Math.cos(ang) * (outerR + 3.5), Math.sin(ang) * (outerR + 3.5));
          ctx.stroke();
        }

        ctx.fillStyle = `rgba(184, 60, 14, ${(0.72 * pointer.active).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(0, 0, 2.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };

    const spawnRipple = (x: number, y: number, strength = 1, includeEcho = true) => {
      const maxRadius = Math.hypot(Math.max(x, width - x), Math.max(y, height - y)) * 0.72;
      ripples.push({ x, y, radius: 8, maxRadius, strength });
      if (includeEcho) {
        ripples.push({
          x,
          y,
          radius: -36,
          maxRadius: maxRadius * 0.82,
          strength: strength * 0.68,
          secondary: true,
        });
      }
      while (ripples.length > 6) ripples.shift();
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

      // Occasional gentle ambient margin pulse so idle viewers experience waves too
      if (t >= nextAutoPulse && ripples.length < 2) {
        const useLeft = Math.floor(t) % 2 === 0;
        spawnRipple(
          width * (useLeft ? 0.14 : 0.86),
          height * (useLeft ? 0.34 : 0.62),
          0.46,
          false
        );
        nextAutoPulse = t + 6.4;
      }

      if (pointer.inside) {
        if (pointer.x < -500) {
          pointer.x = pointer.tx;
          pointer.y = pointer.ty;
        }
        const prevX = pointer.x;
        const prevY = pointer.y;
        pointer.x += (pointer.tx - pointer.x) * 0.17;
        pointer.y += (pointer.ty - pointer.y) * 0.17;
        const dx = pointer.x - prevX;
        const dy = pointer.y - prevY;
        pointer.vx = lerp(pointer.vx, (dx / Math.max(0.008, dt)) * 0.04, 0.25);
        pointer.vy = lerp(pointer.vy, (dy / Math.max(0.008, dt)) * 0.04, 0.25);
        pointer.active += (1 - pointer.active) * 0.12;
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

      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.radius += dt * (rp.secondary ? 380 : 430);
        const progress = Math.max(0, rp.radius) / rp.maxRadius;
        rp.strength = Math.max(0, (1 - progress) * (rp.secondary ? 0.68 : 1));
        if (rp.radius >= rp.maxRadius) ripples.splice(i, 1);
      }

      drawFrame(t);
      rafId = requestAnimationFrame(tick);
    };

    const wake = () => {
      if (prefersReduced) {
        drawFrame(1.4);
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
        spawnRipple(x, y, 1, true);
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
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_78%_56%_at_50%_6%,rgba(255,253,246,0.74)_0%,rgba(243,234,217,0.1)_56%,rgba(222,205,181,0.3)_100%)]" />

      {/* Elevated magnetic drafting-needle canvas (alive with or without mouse!) */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full block"
      />

      {/* Quiet architectural drafting border + corner crop marks (desktop) */}
      <div className="hidden sm:block absolute inset-x-6 lg:inset-x-10 inset-y-6 rounded-sm border border-[#CBB69C]/40">
        <span className="absolute -left-2 -top-2 h-4 w-4 border-l border-t border-[#9B8268]/60" />
        <span className="absolute -right-2 -top-2 h-4 w-4 border-r border-t border-[#9B8268]/60" />
        <span className="absolute -left-2 -bottom-2 h-4 w-4 border-l border-b border-[#9B8268]/60" />
        <span className="absolute -right-2 -bottom-2 h-4 w-4 border-r border-b border-[#9B8268]/60" />
      </div>

      {/* Bottom fade into parchment canvas */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#F3EAD9] to-transparent" />
    </div>
  );
}
