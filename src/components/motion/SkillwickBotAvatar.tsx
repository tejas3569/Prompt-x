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

function quantizePoseKey(pose: BotAvatarSim["pose"]): string {
  const q = (v: number, step: number) => Math.round(v / step);
  return (
    `${q(pose.yaw, 0.025)}|${q(pose.pitch, 0.025)}|${q(pose.roll, 0.025)}|` +
    `${q(pose.x, 0.6)}|${q(pose.y, 0.6)}|${q(pose.sx, 0.02)}|${q(pose.sy, 0.02)}|` +
    `${q(pose.eyeOpen, 0.06)}|${q(pose.blinkL, 0.06)}|${q(pose.blinkR, 0.06)}|` +
    `${q(pose.lookX, 0.08)}|${q(pose.lookY, 0.08)}|${q(pose.laugh, 0.06)}|` +
    `${q(pose.whirl, 0.06)}|${q(pose.whirlAngle, 0.12)}`
  );
}

/**
 * Client-safe wrapper around libraries.dev's `bot-avatars` powered by its public
 * simulation & renderer (`BotAvatarSim` + `drawBotAvatarFrame`) on Skillwick's
 * shared `subscribeRaf` loop. Always animates smoothly on laptop & mobile
 * (including when OS `prefers-reduced-motion: reduce` is enabled), pauses when
 * offscreen or tab-hidden, tracks nearby pointer movement, and hops/spins on click.
 */
export function SkillwickBotAvatar({
  type = "clover",
  state = "default",
  size = 28,
  color = "#B83C0E",
  shading = "fabric",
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

    // Small per-instance LRU cache of rendered fabric frames (only ~6-15KB each)
    // so repeating idle breathing angles blit in ~0.02ms instead of re-running 20 conic slices.
    const MAX_FRAME_CACHE = size <= 48 ? 40 : 0;
    const frameCache = new Map<string, HTMLCanvasElement>();
    const cacheReadyAt = performance.now() + 900;
    let needsBakedRefresh = true;
    const blitCachedOrRender = (sig: string, allowCacheWrite: boolean) => {
      const nextDpr = Math.min(maxDpr, window.devicePixelRatio || 1);
      if (nextDpr !== lastDpr) {
        frameCache.clear();
        lastDpr = nextDpr;
      }
      if (MAX_FRAME_CACHE > 0 && allowCacheWrite) {
        const hit = frameCache.get(sig);
        if (hit) {
          frameCache.delete(sig);
          frameCache.set(sig, hit);
          ctx.setTransform(1, 0, 0, 1, 0, 0);
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(hit, 0, 0);
          return;
        }
      }
      // Always use `still: false` so `bot-avatars` bakes heavy fabric pile cooperatively
      // on requestIdleCallback instead of freezing the mobile main thread on mount.
      renderFrame(false);
      if (MAX_FRAME_CACHE > 0 && allowCacheWrite && canvas.width > 0 && canvas.height > 0) {
        let copy: HTMLCanvasElement;
        if (frameCache.size >= MAX_FRAME_CACHE) {
          const oldestKey = frameCache.keys().next().value;
          copy = oldestKey !== undefined ? frameCache.get(oldestKey)! : document.createElement("canvas");
          if (oldestKey !== undefined) frameCache.delete(oldestKey);
        } else {
          copy = document.createElement("canvas");
        }
        if (copy.width !== canvas.width || copy.height !== canvas.height) {
          copy.width = canvas.width;
          copy.height = canvas.height;
        }
        const cctx = copy.getContext("2d");
        if (cctx) {
          cctx.setTransform(1, 0, 0, 1, 0, 0);
          cctx.clearRect(0, 0, copy.width, copy.height);
          cctx.drawImage(canvas, 0, 0);
          frameCache.set(sig, copy);
        }
      }
    };

    // Skip baking completely when hidden (`display: none`, e.g. desktop sidebar bot on mobile).
    let lastDpr = dpr;
    let lastPoseSig = quantizePoseKey(sim.pose);
    let hasInitialDraw = false;
    const ensureInitialDraw = () => {
      if (hasInitialDraw || pausedRef.current || canvas.getClientRects().length === 0) return;
      hasInitialDraw = true;
      lastPoseSig = quantizePoseKey(sim.pose);
      blitCachedOrRender(lastPoseSig, false);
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

    let stepAccum = isFinePointer ? -(seedFromKey(`${type}-${resolvedColor}`) * 0.032) : 0;
    const unsubRaf = subscribeRaf((now, dt) => {
      if (pausedRef.current || !inViewRef.current || !isPageVisible() || scrolling) return;
      if (!hasInitialDraw) {
        ensureInitialDraw();
        return;
      }
      flushPointer();
      stepAccum += dt;
      const isHot = stateRef.current !== "default" || now - lastActiveMs < 650 || sim.pose.whirl > 0.02;
      const minStep = isHot ? 0.028 : isFinePointer ? 0.095 : 0.11;
      if (stepAccum < minStep) return;
      const elapsed = Math.min(0.05, stepAccum);
      stepAccum = 0;
      sim.update(elapsed);
      const cacheReady = now >= cacheReadyAt;
      const nextSig = quantizePoseKey(sim.pose);
      if (cacheReady && needsBakedRefresh) {
        needsBakedRefresh = false;
        lastPoseSig = nextSig;
        blitCachedOrRender(nextSig, true);
        return;
      }
      if (!isHot && nextSig === lastPoseSig) return;
      if (dpr !== lastDpr) {
        frameCache.clear();
        lastDpr = dpr;
      }
      lastPoseSig = nextSig;
      blitCachedOrRender(nextSig, cacheReady);
    });

    return () => {
      unsubRaf();
      unsubScroll();
      resizeObs?.disconnect();
      observer?.disconnect();
      frameCache.clear();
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
 * desktop and mobile so the 4-bot roster shares one canvas, one LRU frame cache,
 * cooperative idle fabric baking, and 1-bot-per-tick staggering.
 */
function DesktopBotAvatarStage({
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
        shading: "fabric",
        depth: 0.65,
        roundness: 1,
        typeKey: bot.type,
        theme: "light",
        dpr,
        still: false,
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
    const MAX_STAGE_CACHE = 40;
    const cacheReadyAt = performance.now() + 950;
    const cachedEntries = entries.map((e) => {
      const buf = document.createElement("canvas");
      buf.width = botBacking;
      buf.height = botBacking;
      const bctx = buf.getContext("2d");
      return {
        ...e,
        buf,
        bctx,
        lastSig: "",
        needsBakedRefresh: true,
        frameCache: new Map<string, HTMLCanvasElement>(),
      };
    });
    let roundRobin = 0;

    const drawAll = (forceAll: boolean, maxNewRenders: number, allowCacheWrite: boolean) => {
      let anyUpdated = forceAll;
      let newRenders = 0;
      const count = cachedEntries.length;
      for (let step = 0; step < count; step++) {
        const idx = (roundRobin + step) % count;
        const e = cachedEntries[idx];
        if (!e.bctx) continue;
        const nextSig = quantizePoseKey(e.sim.pose);
        const refreshBaked = allowCacheWrite && e.needsBakedRefresh;
        if (!forceAll && !refreshBaked && nextSig === e.lastSig) continue;

        if (allowCacheWrite && !refreshBaked) {
          const hit = e.frameCache.get(nextSig);
          if (hit) {
            e.frameCache.delete(nextSig);
            e.frameCache.set(nextSig, hit);
            e.bctx.setTransform(1, 0, 0, 1, 0, 0);
            e.bctx.clearRect(0, 0, botBacking, botBacking);
            e.bctx.drawImage(hit, 0, 0);
            e.lastSig = nextSig;
            anyUpdated = true;
            continue;
          }
        }

        if (!forceAll && newRenders >= maxNewRenders) continue;
        newRenders += 1;
        roundRobin = (idx + 1) % count;
        e.lastSig = nextSig;
        if (refreshBaked) e.needsBakedRefresh = false;
        anyUpdated = true;
        e.bctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        e.bctx.clearRect(0, 0, botCss, botCss);
        e.drawCfg.still = false;
        drawBotAvatarFrame(e.bctx, size, e.sim.pose, e.drawCfg);

        if (allowCacheWrite) {
          let snap: HTMLCanvasElement;
          if (e.frameCache.size >= MAX_STAGE_CACHE) {
            const oldestKey = e.frameCache.keys().next().value;
            snap =
              oldestKey !== undefined
                ? e.frameCache.get(oldestKey)!
                : document.createElement("canvas");
            if (oldestKey !== undefined) e.frameCache.delete(oldestKey);
          } else {
            snap = document.createElement("canvas");
          }
          if (snap.width !== botBacking || snap.height !== botBacking) {
            snap.width = botBacking;
            snap.height = botBacking;
          }
          const sctx = snap.getContext("2d");
          if (sctx) {
            sctx.setTransform(1, 0, 0, 1, 0, 0);
            sctx.clearRect(0, 0, botBacking, botBacking);
            sctx.drawImage(e.buf, 0, 0);
            e.frameCache.set(nextSig, snap);
          }
        }
      }
      if (!anyUpdated) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, canvasW, canvasH);
      for (const e of cachedEntries) {
        ctx.drawImage(e.buf, e.offsetX - pad, 0, botCss, botCss);
      }
    };

    if (canvas.getClientRects().length > 0) {
      drawAll(true, cachedEntries.length, false);
    }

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
        now - lastActiveMs < 650 ||
        cachedEntries.some((item) => item.sim.pose.whirl > 0.02);
      if (accum < (isActive ? 0.028 : isFinePointer ? 0.095 : 0.11)) return;
      const elapsed = Math.min(0.05, accum);
      accum = 0;
      for (const item of cachedEntries) item.sim.update(elapsed);
      drawAll(false, isActive ? cachedEntries.length : 1, now >= cacheReadyAt);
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
      for (const item of cachedEntries) item.frameCache.clear();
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
 * for zero double-mount hydration churn, 1-bot-per-tick staggering, and low CPU use.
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
      <DesktopBotAvatarStage busy={busy} size={size} />
    </div>
  );
}
