"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Liquid } from "liquid-gooey";
import { useIntroAndView } from "@/components/motion/useIntroAndView";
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
 * Only mounts the SVG filter + observation loop when visible in viewport and
 * after LogoRevealIntro settles, preventing idle RAF/SVG overhead on page load.
 */
export function GooeyPills<T extends string>({
  items,
  activeId,
  onSelect,
  fill = "#EA580C",
  radius = 8,
  className,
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
  buttonClassName?: string;
  activeButtonClassName?: string;
  inactiveButtonClassName?: string;
}) {
  const reduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const { introReady, inView } = useIntroAndView(containerRef, "40px");
  const [rect, setRect] = useState<PillRect | null>(null);

  useEffect(() => {
    if (!introReady || !inView || reduced) return;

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
  }, [activeId, inView, introReady, items, reduced]);

  const showLiquid = !reduced && introReady && inView && rect !== null && rect.w > 0;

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
            shadow="0 2px 12px rgba(234, 88, 12, 0.34)"
            filterPadding={24}
            className="relative h-full w-full"
          >
            <Liquid.Item
              effect="move"
              radius={radius}
              move={{
                springiness: 0.45,
                wobble: 0.56,
                stretch: 0.45,
                trail: 0.58,
              }}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
              }}
            >
              <motion.div
                initial={false}
                animate={{
                  x: rect.x,
                  y: rect.y,
                  width: rect.w,
                  height: rect.h,
                }}
                transition={{
                  type: "spring",
                  stiffness: 340,
                  damping: 24,
                  mass: 0.85,
                }}
                style={{
                  borderRadius: radius,
                }}
              />
            </Liquid.Item>
          </Liquid>
        </div>
      )}

      <div className="relative z-10 flex flex-wrap items-center gap-1.5">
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
                      !showLiquid && "bg-[#EA580C] text-[#F3F5F7]"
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
