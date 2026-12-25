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
 * shared `subscribeRaf` loop. Always animates smoothly on laptop & mobile
 * (including when OS `prefers-reduced-motion: reduce` is enabled), pauses when
 * offscreen or tab-hidden, tracks nearby pointer movement, and hops/spins on click.
 */
export function SkillwickBotAvatar({
  type = "clover",
  state = "default",
  size = 28,
  color = "#EA580C",
  shading = "plastic",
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

  // Sync live state changes (default <-> working <-> sleeping) without resetting simulation
  useEffect(() => {
    stateRef.current = state;
    simRef.current?.setState(state);
  }, [state]);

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
      theme: "dark",
      still: true,
      wear: {
        hat,
        glasses,
        headphones,
        bowTie: false,
        color: "#1e2024",
        fabric: shading === "fabric",
      },
    };

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isFinePointer =
      typeof window !== "undefined" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const maxDpr = isFinePointer ? 1.5 : 2;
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

    // Draw first frame immediately with `still: true` so the material bakes synchronously
    renderFrame(true);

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
            },
            { rootMargin: "120px", threshold: 0.01 }
          )
        : null;
    observer?.observe(canvas);

    const unsubScroll = subscribeScroll(({ scrolling: activeScroll }) => {
      markRectDirty();
      if (isFinePointer) {
        scrolling = activeScroll;
      }
    });
    const resizeObs =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(markRectDirty)
        : null;
    resizeObs?.observe(canvas);

    const handlePointerMove = (e: PointerEvent) => {
      if (!interactive || paused || !inViewRef.current || scrolling) return;
      pendingPointer = { x: e.clientX, y: e.clientY };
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

    let stepAccum = isFinePointer ? -(seedFromKey(`${type}-${resolvedColor}`) * 0.058) : 0;
    const unsubRaf = subscribeRaf((_now, dt) => {
      if (paused || !inViewRef.current || !isPageVisible()) return;
      if (isFinePointer && scrolling) return;
      flushPointer();
      stepAccum += dt;
      const minStep =
        isFinePointer && stateRef.current === "default" ? 0.058 : 0.032;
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
  }, [color, face, glasses, hat, headphones, interactive, paused, shading, size, type]);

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
 * Interactive 4-bot AI agent roster built on `bot-avatars`.
 * Click any avatar to make it hop and spin; all share one RAF loop.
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
        "inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-[#07090B]/90 px-2.5 py-1.5",
        className
      )}
      title="Click any AI agent bot to play"
    >
      <div className="flex items-center -space-x-0.5">
        {ROSTER_BOTS.map((bot) => (
          <SkillwickBotAvatar
            key={bot.type}
            type={bot.type}
            color={bot.color}
            size={size}
            state={busy ? "working" : "default"}
            hat={bot.hat}
            headphones={bot.headphones}
            glasses={bot.glasses}
            label={`${bot.name} AI agent`}
            className="transition-transform hover:scale-110 hover:z-10"
          />
        ))}
      </div>
      <span className="text-[11px] font-mono text-ink-muted whitespace-nowrap pr-0.5">
        4 Live Agents
      </span>
    </div>
  );
}
