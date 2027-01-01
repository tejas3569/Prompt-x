"use client";

import React, {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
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
  stiffness: 290,
  damping: 22,
  stretch: 0.22,
  tail: 0.42,
  force: 0.46,
  bend: 0.22,
  bendX: 0.22,
} as const;

/**
 * Genuine `liquid-gooey` bubble selector with zero-jump mounting and zero clipping.
 * Measures the active button's exact box before mounting `<Liquid>`, paints a matching
 * solid ink fallback on frame 0 so active text is never unreadable over light paper, and
 * gives the SVG filter generous padding so multi-row wrapped pill bars glide cleanly.
 */
export function GooeyPills<T extends string>({
  items,
  activeId,
  onSelect,
  fill = "#B83C0E",
  radius = 8,
  className,
  itemsClassName = "flex flex-wrap items-center gap-1.5",
  buttonClassName,
  activeButtonClassName = "text-[#FFFCF6]",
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
  const [liquidArmed, setLiquidArmed] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const itemsKey = items.map((item) => item.id).join("\0");

  useLayoutEffect(() => {
    const measure = () => {
      const btn = buttonRefs.current[activeId];
      if (!btn || btn.offsetWidth === 0 || btn.offsetHeight === 0) return;
      const next: PillRect = {
        x: Math.round(btn.offsetLeft),
        y: Math.round(btn.offsetTop),
        w: Math.round(btn.offsetWidth),
        h: Math.round(btn.offsetHeight),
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
      void document.fonts.ready.then(() => requestAnimationFrame(measure));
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

  // Arm the gooey SVG layer strictly AFTER the initial rect has been measured and painted
  // (or on first click) so it never springs in from (0,0) and never clips on page load.
  useEffect(() => {
    if (!rect || liquidArmed) return;
    if (!hasInteracted) return;
    const raf = requestAnimationFrame(() => setLiquidArmed(true));
    return () => cancelAnimationFrame(raf);
  }, [hasInteracted, liquidArmed, rect]);

  const hasRect = rect !== null && rect.w > 0;
  const rx = rect?.x ?? 0;
  const ry = rect?.y ?? 0;
  const rw = rect?.w ?? 0;
  const rh = rect?.h ?? 0;

  // Before the user clicks a tab, show a crisp instant-positioned pill (zero clipping,
  // zero white-on-cream race). Once the user switches tabs, mount `liquid-gooey` anchored
  // directly on the pill so every transition stretches & bubbles with genuine ink physics.
  const liquidLayer = useMemo(() => {
    if (!hasRect || !liquidArmed) return null;
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-visible"
      >
        <Liquid
          blur={5}
          contrast={19}
          fill={fill}
          shadow="0 1.5px 0 rgba(122,37,7,0.75), 0 6px 14px -6px rgba(46,30,16,0.3)"
          filterPadding={42}
          className="relative h-full w-full"
        >
          <Liquid.Item
            effect="move"
            radius={radius}
            move={LIQUID_MOVE_CONFIG}
            style={{
              position: "absolute",
              left: rx,
              top: ry,
              width: rw,
              height: rh,
            }}
          >
            <div
              style={{
                width: "100%",
                height: "100%",
                borderRadius: radius,
              }}
            />
          </Liquid.Item>
        </Liquid>
      </div>
    );
  }, [fill, hasRect, liquidArmed, radius, rh, rw, rx, ry]);

  return (
    <div className={className}>
      <div ref={trackRef} className={cn("relative isolate", itemsClassName)}>
        {/* Instant positioned crisp ink pill before first click */}
        {hasRect && !liquidArmed && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute z-0 transition-[left,top,width,height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] shadow-[0_1.5px_0_rgba(122,37,7,0.75),0_4px_10px_-4px_rgba(46,30,16,0.28)]"
            style={{
              left: rx,
              top: ry,
              width: rw,
              height: rh,
              backgroundColor: fill,
              borderRadius: radius,
            }}
          />
        )}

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
                if (!item.disabled) {
                  setHasInteracted(true);
                  onSelect(item.id);
                }
              }}
              aria-pressed={active}
              className={cn(
                "relative z-10 inline-flex items-center justify-center text-center cursor-pointer transition-colors disabled:opacity-40 disabled:cursor-not-allowed",
                buttonClassName,
                active ? activeButtonClassName : inactiveButtonClassName
              )}
              style={
                active && !hasRect
                  ? { backgroundColor: fill, borderRadius: radius }
                  : undefined
              }
            >
              <span className="relative z-10 inline-flex items-center justify-center gap-1.5">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
