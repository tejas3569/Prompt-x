"use client";

import React, { useLayoutEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Liquid } from "liquid-gooey";
import { cn } from "@/lib/utils/cn";

export interface GooeyPillItem<T extends string = string> {
  id: T;
  label: React.ReactNode;
  disabled?: boolean;
}

interface PillRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

/**
 * Gooey pill / tab selector powered by `libraries.dev`'s `liquid-gooey`.
 * Keeps `<Liquid>` mounted so its built-in MutationObserver + spring droplet engine
 * stretches and glides smoothly from the previous pill on every click/keyboard change,
 * and sleeps automatically after 30 idle frames (~0.5s) with zero idle CPU usage.
 */
export function GooeyPills<T extends string>({
  items,
  activeId,
  onSelect,
  fill = "#EA580C",
  radius = 8,
  className,
  itemsClassName = "flex flex-wrap items-center gap-1.5",
  buttonClassName,
  activeButtonClassName = "text-[#F3F5F7]",
  inactiveButtonClassName = "text-ink-secondary hover:text-ink",
}: {
  items: ReadonlyArray<GooeyPillItem<T>>;
  activeId: T;
  onSelect: (id: T) => void;
  fill?: string;
  radius?: number;
  className?: string;
  itemsClassName?: string;
  buttonClassName?: string;
  activeButtonClassName?: string;
  inactiveButtonClassName?: string;
}) {
  const reduced = useReducedMotion();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [rect, setRect] = useState<PillRect | null>(null);

  useLayoutEffect(() => {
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

    measure();
    const rafId = requestAnimationFrame(measure);
    if (typeof document !== "undefined" && document.fonts?.ready) {
      void document.fonts.ready.then(() => {
        requestAnimationFrame(measure);
      });
    }

    const el = trackRef.current;
    if (!el || typeof ResizeObserver === "undefined") {
      return () => cancelAnimationFrame(rafId);
    }

    const observer = new ResizeObserver(() => requestAnimationFrame(measure));
    observer.observe(el);
    const activeBtn = buttonRefs.current[activeId];
    if (activeBtn) observer.observe(activeBtn);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [activeId, items]);

  const hasRect = rect !== null && rect.w > 0;

  return (
    <div className={className}>
      <div ref={trackRef} className={cn("relative", itemsClassName)}>
        {hasRect && !reduced ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 overflow-visible"
          >
            <Liquid
              blur={6}
              contrast={18}
              fill={fill}
              shadow="0 2px 14px rgba(234, 88, 12, 0.38)"
              filterPadding={14}
              className="relative h-full w-full"
            >
              <Liquid.Item
                effect="move"
                radius={radius}
                move={{
                  springiness: 0.38,
                  wobble: 0.68,
                  stretch: 0.56,
                  trail: 0.68,
                }}
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                }}
              >
                <div
                  style={{
                    width: rect.w,
                    height: rect.h,
                    borderRadius: radius,
                    transform: `translate3d(${rect.x}px, ${rect.y}px, 0)`,
                  }}
                />
              </Liquid.Item>
            </Liquid>
          </div>
        ) : hasRect ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 z-0"
            style={{
              width: rect.w,
              height: rect.h,
              borderRadius: radius,
              backgroundColor: fill,
              boxShadow: "0 2px 14px rgba(234, 88, 12, 0.38)",
              transform: `translate3d(${rect.x}px, ${rect.y}px, 0)`,
            }}
          />
        ) : null}

        {items.map((item) => {
          const active = item.id === activeId;
          return (
            <button
              key={item.id}
              ref={(el) => {
                buttonRefs.current[item.id] = el;
              }}
              type="button"
              disabled={item.disabled}
              onClick={() => {
                if (!item.disabled) onSelect(item.id);
              }}
              aria-pressed={active}
              className={cn(
                "relative z-10 inline-flex items-center justify-center text-center cursor-pointer transition-colors disabled:opacity-40 disabled:cursor-not-allowed",
                buttonClassName,
                active
                  ? cn(
                      activeButtonClassName,
                      !hasRect && "bg-[#EA580C] text-[#F3F5F7]"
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
