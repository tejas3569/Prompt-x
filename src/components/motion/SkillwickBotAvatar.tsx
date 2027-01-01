"use client";

import React, { useEffect, useRef } from "react";
import {
  autoInk,
  BOT_AVATAR_OVERSCAN,
  botAvatarParts,
  botAvatarPresets,
  BotAvatarSim,
  botAvatarShapes,
  drawBotAvatarFrame,
  type BotAvatarDrawConfig,
  type BotAvatarFace,
  type BotAvatarGlasses,
  type BotAvatarHat,
  type BotAvatarShading,
  type BotAvatarState,
  type BotAvatarType,
} from "bot-avatars";
import { isPageVisible, subscribeRaf, subscribeScroll } from "@/lib/motion/runtime";
import { cn } from "@/lib/utils/cn";

const PATH_CACHE = new Map<string, Path2D>();
function getCachedPath(d: string): Path2D {
  let cached = PATH_CACHE.get(d);
  if (!cached) {
    cached = new Path2D(d);
    PATH_CACHE.set(d, cached);
  }
  return cached;
}

function seedFromKey(key: string): number {
  let h = 2166136261;
  for (let i = 0; i < key.length; i += 1) {
    h ^= key.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return ((h >>> 0) % 1000) / 1000;
}

/**
 * Client-safe wrapper around libraries.dev's `bot-avatars` powered by its public
 * simulation & renderer (`BotAvatarSim` + `drawBotAvatarFrame`) on Skillwick's
 * shared `subscribeRaf` loop. Uses soft dimensional `smooth` shading (~8.8x faster
 * than `fabric` and free of thin-antenna artifacts) so bots animate continuously
 * at silky 36-60 FPS on both desktop and mobile without stalling panel opens.
 */
export function SkillwickBotAvatar({
  type = "clover",
  state = "default",
  size = 28,
  color = "#B83C0E",
  shading = "smooth",
  face,
  hat = "none",
  glasses = "none",
  headphones = false,
  interactive = true,
  paused = false,
  label,
  className,
}: {
  type?: BotAvatarType;
  state?: BotAvatarState;
  size?: number;
  color?: string;
  shading?: BotAvatarShading;
  face?: BotAvatarFace;
  hat?: BotAvatarHat;
  glasses?: BotAvatarGlasses;
  headphones?: boolean;
  interactive?: boolean;
  paused?: boolean;
  label?: string;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const simRef = useRef<BotAvatarSim | null>(null);
  const inViewRef = useRef(true);
  const initialStateRef = useRef(state);
  const stateRef = useRef(state);
  const pausedRef = useRef(paused);

  // Sync live state changes (default <-> working <-> sleeping) without resetting simulation
  useEffect(() => {
    stateRef.current = state;
    simRef.current?.setState(state);
  }, [state]);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof Path2D === "undefined") return;

    const preset = botAvatarPresets[type] ?? botAvatarPresets.clover;
    const shapeStr = botAvatarShapes[type] ?? botAvatarShapes.clover;
    const partStr = botAvatarParts[type];
    const resolvedColor = color ?? preset.color;
    const resolvedFace = face ?? preset.face;
    const resolvedInk = autoInk(resolvedColor);

    const sim = new BotAvatarSim(
      seedFromKey(`${type}-${resolvedColor}-${size}`),
      initialStateRef.current
    );
    simRef.current = sim;

    const drawCfg: BotAvatarDrawConfig = {
      path: getCachedPath(shapeStr),
      parts: partStr ? getCachedPath(partStr) : undefined,
      face: resolvedFace,
      faceX: preset.faceX,
      faceY: preset.faceY,
      faceScale: preset.faceScale,
      color: resolvedColor,
      ink: resolvedInk,
      shading,
      depth: 0.65,
      roundness: 1,
      typeKey: type,
      theme: "light",
      still: true,
      wear: {
        hat,
        glasses,
        headphones,
        bowTie: false,
        color: "#2c1f17",
        fabric: shading === "fabric",
      },
    };

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isFinePointer =
      typeof window !== "undefined" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const maxDpr = 1.5;
    let dpr = Math.min(maxDpr, window.devicePixelRatio || 1);
    const backing = Math.round(size * BOT_AVATAR_OVERSCAN * dpr);
    if (canvas.width !== backing || canvas.height !== backing) {
      canvas.width = backing;
      canvas.height = backing;
    }
    drawCfg.dpr = dpr;

    const renderFrame = (stillNow: boolean) => {
      const nextDpr = Math.min(maxDpr, window.devicePixelRatio || 1);
      if (nextDpr !== dpr) {
        dpr = nextDpr;
        const nextBacking = Math.round(size * BOT_AVATAR_OVERSCAN * dpr);
        canvas.width = nextBacking;
        canvas.height = nextBacking;
        drawCfg.dpr = dpr;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawCfg.still = stillNow;
      drawBotAvatarFrame(ctx, size, sim.pose, drawCfg);
    };

    // Skip drawing completely when hidden (`display: none`, e.g. desktop sidebar bot on mobile).
    let hasInitialDraw = false;
    const ensureInitialDraw = () => {
      if (hasInitialDraw || pausedRef.current || canvas.getClientRects().length === 0) return;
      hasInitialDraw = true;
      renderFrame(true);
    };
    ensureInitialDraw();

    let cachedRect: DOMRect | null = null;
    let rectDirty = true;
    let scrolling = false;
    let pendingPointer: { x: number; y: number } | null = null;

    const markRectDirty = () => {
      rectDirty = true;
    };

    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              inViewRef.current = entries.some((e) => e.isIntersecting);
              rectDirty = true;
              if (inViewRef.current) ensureInitialDraw();
            },
            { rootMargin: "120px", threshold: 0.01 }
          )
        : null;
    observer?.observe(canvas);

    const unsubScroll = subscribeScroll(({ scrolling: activeScroll }) => {
      markRectDirty();
      scrolling = activeScroll;
    });
    const resizeObs =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(markRectDirty)
        : null;
    resizeObs?.observe(canvas);

    let lastActiveMs = 0;
    const handlePointerMove = (e: PointerEvent) => {
      if (!interactive || pausedRef.current || !inViewRef.current || scrolling) return;
      pendingPointer = { x: e.clientX, y: e.clientY };
      lastActiveMs = performance.now();
    };

    const flushPointer = () => {
      if (!pendingPointer) return;
      const pt = pendingPointer;
      pendingPointer = null;
      if (rectDirty || !cachedRect) {
        cachedRect = canvas.getBoundingClientRect();
        rectDirty = false;
      }
      const rect = cachedRect;
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.5;
      const dx = pt.x - cx;
      const dy = pt.y - cy;
      const dist = Math.hypot(dx, dy);
      const reach = 260;
      if (dist > reach) {
        sim.setPointer(0, 0, 0);
        return;
      }
      const norm = Math.max(24, size * 1.4);
      const px = Math.max(-1, Math.min(1, dx / norm));
      const py = Math.max(-1, Math.min(1, dy / norm));
      const strength = 1 - dist / reach;
      sim.setPointer(px, py, strength);
    };

    const handlePointerLeave = () => {
      pendingPointer = null;
      sim.setPointer(0, 0, 0);
    };

    if (interactive && isFinePointer) {
      window.addEventListener("pointermove", handlePointerMove, { passive: true });
      document.addEventListener("pointerleave", handlePointerLeave);
    }

    let stepAccum = 0;
    const unsubRaf = subscribeRaf((now, dt) => {
      if (pausedRef.current || !inViewRef.current || !isPageVisible() || scrolling) return;
      if (!hasInitialDraw) {
        ensureInitialDraw();
        return;
      }
      flushPointer();
      stepAccum += dt;
      const isHot =
        stateRef.current !== "default" || now - lastActiveMs < 700 || sim.pose.whirl > 0.02;
      const minStep = isHot ? 0.016 : 0.028;
      if (stepAccum < minStep) return;
      const elapsed = Math.min(0.05, stepAccum);
      stepAccum = 0;
      sim.update(elapsed);
      renderFrame(false);
    });

    return () => {
      unsubRaf();
      unsubScroll();
      resizeObs?.disconnect();
      observer?.disconnect();
      if (interactive && isFinePointer) {
        window.removeEventListener("pointermove", handlePointerMove);
        document.removeEventListener("pointerleave", handlePointerLeave);
      }
      simRef.current = null;
    };
  }, [color, face, glasses, hat, headphones, interactive, shading, size, type]);

  const canvasCssSize = Math.round(size * BOT_AVATAR_OVERSCAN);
  const offset = -((canvasCssSize - size) / 2);

  return (
    <span
      data-bot-avatar={type}
      data-bot-state={state}
      onClick={() => {
        if (interactive && !paused) simRef.current?.poke();
      }}
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center align-middle select-none",
        interactive && "cursor-pointer",
        className
      )}
      style={{ width: size, height: size }}
    >
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={label ?? `Skillwick ${type} agent, ${state}`}
        className="pointer-events-none block"
        style={{
          width: canvasCssSize,
          height: canvasCssSize,
          position: "absolute",
          left: offset,
          top: offset,
        }}
      />
    </span>
  );
}

const ROSTER_BOTS: Array<{
  type: BotAvatarType;
  name: string;
  color: string;
  hat?: BotAvatarHat;
  headphones?: boolean;
  glasses?: BotAvatarGlasses;
}> = [
  { type: "clover", name: "Architect", color: "#EA580C", glasses: "round" },
  { type: "droid", name: "Builder", color: "#F59E0B", headphones: true },
  { type: "mech", name: "Auditor", color: "#38BDF8" },
  { type: "star", name: "Scout", color: "#34D399" },
];

/**
 * Shared single-canvas stage (`BotAvatarStage` equivalent for web) used on both
 * desktop and mobile. With soft `smooth` shading (~0.5ms/bot), all 4 bots animate
 * continuously together at 36-60 FPS on one canvas with zero lag or artifacts.
 */
function BotAvatarStage({
  busy = false,
  size = 26,
}: {
  busy?: boolean;
  size?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const simsRef = useRef<BotAvatarSim[]>([]);
  const inViewRef = useRef(true);
  const busyRef = useRef(busy);
  const stepGap = 2;
  const slot = size + stepGap;
  const stageW = ROSTER_BOTS.length * size + (ROSTER_BOTS.length - 1) * stepGap;
  const pad = Math.ceil((size * (BOT_AVATAR_OVERSCAN - 1)) / 2);
  const canvasW = stageW + pad * 2;
  const canvasH = size + pad * 2;

  useEffect(() => {
    busyRef.current = busy;
    const nextState: BotAvatarState = busy ? "working" : "default";
    for (const sim of simsRef.current) sim.setState(nextState);
  }, [busy]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof Path2D === "undefined") return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isFinePointer =
      typeof window !== "undefined" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const dpr = Math.min(1.5, window.devicePixelRatio || 1);
    canvas.width = Math.round(canvasW * dpr);
    canvas.height = Math.round(canvasH * dpr);

    const entries = ROSTER_BOTS.map((bot, idx) => {
      const preset = botAvatarPresets[bot.type] ?? botAvatarPresets.clover;
      const shapeStr = botAvatarShapes[bot.type] ?? botAvatarShapes.clover;
      const partStr = botAvatarParts[bot.type];
      const sim = new BotAvatarSim(
        seedFromKey(`stage-${bot.type}-${bot.color}-${idx}`),
        busyRef.current ? "working" : "default"
      );
      const drawCfg: BotAvatarDrawConfig = {
        path: getCachedPath(shapeStr),
        parts: partStr ? getCachedPath(partStr) : undefined,
        face: preset.face,
        faceX: preset.faceX,
        faceY: preset.faceY,
        faceScale: preset.faceScale,
        color: bot.color,
        ink: autoInk(bot.color),
        shading: "smooth",
        depth: 0.65,
        roundness: 1,
        typeKey: bot.type,
        theme: "light",
        dpr,
        still: true,
        wear: {
          hat: bot.hat ?? "none",
          glasses: bot.glasses ?? "none",
          headphones: Boolean(bot.headphones),
          bowTie: false,
          color: "#2c1f17",
          fabric: false,
        },
      };
      return { sim, drawCfg, offsetX: pad + idx * slot };
    });
    simsRef.current = entries.map((e) => e.sim);

    const botCss = Math.round(size * BOT_AVATAR_OVERSCAN);
    const botBacking = Math.round(botCss * dpr);
    const scratch = document.createElement("canvas");
    scratch.width = botBacking;
    scratch.height = botBacking;
    const scratchCtx = scratch.getContext("2d");
    if (!scratchCtx) return;

    const drawAll = (stillNow: boolean) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, canvasW, canvasH);
      for (const e of entries) {
        scratchCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        scratchCtx.clearRect(0, 0, botCss, botCss);
        e.drawCfg.still = stillNow;
        drawBotAvatarFrame(scratchCtx, size, e.sim.pose, e.drawCfg);
        ctx.drawImage(scratch, e.offsetX - pad, 0, botCss, botCss);
      }
    };

    let hasInitialDraw = false;
    const ensureInitialDraw = () => {
      if (hasInitialDraw || canvas.getClientRects().length === 0) return;
      hasInitialDraw = true;
      drawAll(true);
    };
    ensureInitialDraw();

    let cachedRect: DOMRect | null = null;
    let rectDirty = true;
    let scrolling = false;
    let lastActiveMs = 0;
    let pendingPointer: { x: number; y: number } | null = null;
    const markDirty = () => {
      rectDirty = true;
    };

    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (es) => {
              inViewRef.current = es.some((x) => x.isIntersecting);
              rectDirty = true;
              if (inViewRef.current) ensureInitialDraw();
            },
            { rootMargin: "120px", threshold: 0.01 }
          )
        : null;
    observer?.observe(canvas);

    const unsubScroll = subscribeScroll(({ scrolling: activeScroll }) => {
      markDirty();
      scrolling = activeScroll;
    });
    const resizeObs =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(markDirty) : null;
    resizeObs?.observe(canvas);

    const onPointerMove = (e: PointerEvent) => {
      if (!inViewRef.current || scrolling) return;
      pendingPointer = { x: e.clientX, y: e.clientY };
      lastActiveMs = performance.now();
    };
    const onPointerLeave = () => {
      pendingPointer = null;
      for (const item of entries) item.sim.setPointer(0, 0, 0);
    };

    if (isFinePointer) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.addEventListener("pointerleave", onPointerLeave);
    }

    let accum = 0;
    const unsubRaf = subscribeRaf((now, dt) => {
      if (!inViewRef.current || !isPageVisible() || scrolling) return;
      if (!hasInitialDraw) {
        ensureInitialDraw();
        return;
      }
      if (pendingPointer) {
        const pt = pendingPointer;
        pendingPointer = null;
        if (rectDirty || !cachedRect) {
          cachedRect = canvas.getBoundingClientRect();
          rectDirty = false;
        }
        for (const item of entries) {
          const cx = cachedRect.left + item.offsetX + size * 0.5;
          const cy = cachedRect.top + pad + size * 0.5;
          const dx = pt.x - cx;
          const dy = pt.y - cy;
          const dist = Math.hypot(dx, dy);
          if (dist > 260) {
            item.sim.setPointer(0, 0, 0);
          } else {
            const norm = Math.max(24, size * 1.4);
            item.sim.setPointer(
              Math.max(-1, Math.min(1, dx / norm)),
              Math.max(-1, Math.min(1, dy / norm)),
              1 - dist / 260
            );
          }
        }
      }
      accum += dt;
      const isActive =
        busyRef.current ||
        now - lastActiveMs < 700 ||
        entries.some((item) => item.sim.pose.whirl > 0.02);
      if (accum < (isActive ? 0.016 : 0.028)) return;
      const elapsed = Math.min(0.05, accum);
      accum = 0;
      for (const item of entries) item.sim.update(elapsed);
      drawAll(false);
    });

    return () => {
      unsubRaf();
      unsubScroll();
      resizeObs?.disconnect();
      observer?.disconnect();
      if (isFinePointer) {
        window.removeEventListener("pointermove", onPointerMove);
        document.removeEventListener("pointerleave", onPointerLeave);
      }
      simsRef.current = [];
    };
  }, [canvasH, canvasW, pad, size, slot]);

  const handleClick = (e: React.MouseEvent<HTMLSpanElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const idx = Math.max(0, Math.min(ROSTER_BOTS.length - 1, Math.floor(x / slot)));
    simsRef.current[idx]?.poke();
  };

  return (
    <span
      data-bot-stage="true"
      onClick={handleClick}
      className="relative inline-flex shrink-0 items-center cursor-pointer select-none"
      style={{ width: stageW, height: size }}
    >
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="4 live Skillwick AI agent bots"
        className="pointer-events-none block"
        style={{
          width: canvasW,
          height: canvasH,
          position: "absolute",
          left: -pad,
          top: -pad,
        }}
      />
    </span>
  );
}

/**
 * Interactive 4-bot AI agent roster built on `bot-avatars`.
 * Always renders via the single shared `<canvas>` stage on both desktop and mobile
 * for crisp continuous motion, zero double-mount churn, and low CPU use.
 */
export function SkillwickBotRoster({
  busy = false,
  size = 26,
  className,
}: {
  busy?: boolean;
  size?: number;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-surface/95 px-2.5 py-1.5 shadow-[0_1px_2px_rgba(66,41,24,0.06)]",
        className
      )}
      title="Click any AI agent bot to play"
    >
      <BotAvatarStage busy={busy} size={size} />
    </div>
  );
}
