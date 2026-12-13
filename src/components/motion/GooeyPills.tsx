"use client";

import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Liquid } from "liquid-gooey";
import { cn } from "@/lib/utils/cn";

export interface GooeyPillItem<T extends string = string> {
  id: T;
  label: string;
}

interface PillRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

/**
 * Gooey pill / tab selector powered by `libraries.dev`'s `liquid-gooey`.
 * Renders accessible crisp buttons on top while the SVG-filtered liquid rubber
 * pill glides and stretches between selections underneath. Falls back cleanly
 * on SSR and `prefers-reduced-motion`.
 */
export function GooeyPills<T extends string>({
  items,
  activeId,
  onSelect,
  fill = "#1E242B",
  radius = 8,
  className,
  buttonClassName,
  activeButtonClassName = "text-ink",
  inactiveButtonClassName = "text-ink-secondary hover:text-ink",
}: {
  items: ReadonlyArray<GooeyPillItem<T>>;
  activeId: T;
  onSelect: (id: T) => void;
  fill?: string;
  radius?: number;
  className?: string;
  buttonClassName?: string;
  activeButtonClassName?: string;
  inactiveButtonClassName?: string;
}) {
  const reduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [rect, setRect] = useState<PillRect | null>(null);

  useEffect(() => {
    if (reduced) return;

    const measure = () => {
      const btn = buttonRefs.current[activeId];
      if (!btn) return;
      const next: PillRect = {
        x: btn.offsetLeft,
        y: btn.offsetTop,
        w: btn.offsetWidth,
        h: btn.offsetHeight,
      };
      setRect((prev) =>
        prev &&
        prev.x === next.x &&
        prev.y === next.y &&
        prev.w === next.w &&
        prev.h === next.h
          ? prev
          : next
      );
    };

    const rafId = requestAnimationFrame(measure);
    const el = containerRef.current;
    if (!el || typeof ResizeObserver === "undefined") {
      return () => cancelAnimationFrame(rafId);
    }

    const observer = new ResizeObserver(() => requestAnimationFrame(measure));
    observer.observe(el);
    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [activeId, items, reduced]);

  const showLiquid = !reduced && rect !== null && rect.w > 0;

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      {showLiquid && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-visible"
        >
          <Liquid
            blur={5}
            contrast={18}
            fill={fill}
            shadow="inset 0 0 0 1px rgba(234, 88, 12, 0.35), 0 2px 10px rgba(0, 0, 0, 0.25)"
            filterPadding={20}
            className="relative h-full w-full"
          >
            <Liquid.Item
              effect="move"
              x={rect.x}
              y={rect.y}
              radius={radius}
              transition="bouncy"
              move={{
                springiness: 0.58,
                wobble: 0.52,
                stretch: 0.4,
                trail: 0.52,
              }}
            >
              <div
                style={{
                  width: rect.w,
                  height: rect.h,
                  borderRadius: radius,
                }}
              />
            </Liquid.Item>
          </Liquid>
        </div>
      )}

      <div className="relative z-10 flex flex-wrap items-center gap-1">
        {items.map((item) => {
          const active = item.id === activeId;
          return (
            <button
              key={item.id}
              ref={(el) => {
                buttonRefs.current[item.id] = el;
              }}
              type="button"
              onClick={() => onSelect(item.id)}
              aria-pressed={active}
              className={cn(
                "relative cursor-pointer transition-colors",
                buttonClassName,
                active
                  ? cn(
                      activeButtonClassName,
                      !showLiquid &&
                        "bg-elevated border-border-strong ring-1 ring-[#EA580C]/35"
                    )
                  : inactiveButtonClassName
              )}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
