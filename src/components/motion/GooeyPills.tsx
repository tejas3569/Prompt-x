"use client";

import React, { useLayoutEffect, useMemo, useRef, useState } from "react";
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

const LIQUID_MOVE_CONFIG = {
  springiness: 0.38,
  wobble: 0.68,
  stretch: 0.56,
  trail: 0.68,
} as const;

const LIQUID_ITEM_STYLE: React.CSSProperties = {
  position: "absolute",
  top: 0,
  left: 0,
};

/**
 * Gooey pill / tab selector powered by `libraries.dev`'s `liquid-gooey`.
 * Keeps `<Liquid>` mounted and strictly memoized on `rect` so parent re-renders
 * (such as typing in sibling textareas) never wake its MutationObserver or SVG
 * filter loop, while still gliding smoothly on every tab/pill selection.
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
  const trackRef = useRef<HTMLDivElement | null>(null);
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [rect, setRect] = useState<PillRect | null>(null);
  const itemsKey = items.map((item) => item.id).join("\0");

  useLayoutEffect(() => {
    const measure = () => {
      const btn = buttonRefs.current[activeId];
      if (!btn || btn.offsetWidth === 0 || btn.offsetHeight === 0) return;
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
  }, [activeId, itemsKey]);

  const hasRect = rect !== null && rect.w > 0;
  const rx = rect?.x ?? 0;
  const ry = rect?.y ?? 0;
  const rw = rect?.w ?? 0;
  const rh = rect?.h ?? 0;

  const liquidLayer = useMemo(() => {
    if (!hasRect) return null;
    return (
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
            move={LIQUID_MOVE_CONFIG}
            style={LIQUID_ITEM_STYLE}
          >
            <div
              style={{
                width: rw,
                height: rh,
                borderRadius: radius,
                transform: `translate3d(${rx}px, ${ry}px, 0)`,
              }}
            />
          </Liquid.Item>
        </Liquid>
      </div>
    );
  }, [fill, hasRect, radius, rh, rw, rx, ry]);

  return (
    <div className={cn(className, "lg:[isolation:isolate] lg:[transform:translateZ(0)]")}>
      <div ref={trackRef} className={cn("relative", itemsClassName)}>
        {liquidLayer}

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
