"use client";

import React, { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils/cn";

export interface GooeyPillItem<T extends string = string> {
  id: T;
  label: React.ReactNode;
  disabled?: boolean;
  href?: string;
}

interface PillRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

const LEAD_SPRING = { stiffness: 250, damping: 26, mass: 0.9 };
const TRAIL_SPRING = { stiffness: 125, damping: 17, mass: 1.05 };
const BLOB_BASE_W = 100;
const BLOB_BASE_H = 40;

/**
 * Dual-blob SVG metaball liquid-bubble pill selector.
 * - Uses pure GPU `transform: translate3d + scale` during flight (zero layout thrash).
 * - Mounts the SVG gooey filter (`feGaussianBlur` + `feColorMatrix`) ONLY while moving
 *   (`isMoving === true`). At rest and while scrolling, renders one crisp pixel-exact pill
 *   with matching CSS shadow (zero idle GPU blur cost, identical look).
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
  onSelect?: (id: T) => void;
  fill?: string;
  radius?: number;
  className?: string;
  itemsClassName?: string;
  buttonClassName?: string;
  activeButtonClassName?: string;
  inactiveButtonClassName?: string;
}) {
  const rawId = useId();
  const filterId = `goo-pill-${rawId.replace(/[:]/g, "")}`;
  const trackRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Record<string, HTMLElement | null>>({});
  const initializedRef = useRef(false);
  const settleTimerRef = useRef<number>(0);
  const lastTrackSizeRef = useRef<{ w: number; h: number }>({ w: 0, h: 0 });
  const [hasRect, setHasRect] = useState(false);
  const [isMoving, setIsMoving] = useState(false);
  const [activeRect, setActiveRect] = useState<PillRect>({ x: 0, y: 0, w: 0, h: 0 });
  const [trackSize, setTrackSize] = useState<{ w: number; h: number }>({ w: 400, h: 80 });

  // Lead bubble motion values
  const lx = useMotionValue(0);
  const ly = useMotionValue(0);
  const lw = useMotionValue(0);
  const lh = useMotionValue(0);

  const leadX = useSpring(lx, LEAD_SPRING);
  const leadY = useSpring(ly, LEAD_SPRING);
  const leadW = useSpring(lw, LEAD_SPRING);
  const leadH = useSpring(lh, LEAD_SPRING);

  // Trailing droplet motion values (lags organically behind lead blob to create gooey bridge)
  const trailX = useSpring(lx, TRAIL_SPRING);
  const trailY = useSpring(ly, TRAIL_SPRING);
  const trailW = useSpring(lw, TRAIL_SPRING);
  const trailH = useSpring(lh, TRAIL_SPRING);

  const leadTransform = useTransform(
    [leadX, leadY, leadW, leadH],
    ([x, y, w, h]: number[]) =>
      `translate3d(${x}px, ${y}px, 0) scale(${Math.max(0.01, w / BLOB_BASE_W)}, ${Math.max(0.01, h / BLOB_BASE_H)})`
  );
  const trailTransform = useTransform(
    [trailX, trailY, trailW, trailH],
    ([x, y, w, h]: number[]) =>
      `translate3d(${x}px, ${y}px, 0) scale(${Math.max(0.01, w / BLOB_BASE_W)}, ${Math.max(0.01, h / BLOB_BASE_H)})`
  );

  useEffect(() => {
    return () => window.clearTimeout(settleTimerRef.current);
  }, []);

  const itemsKey = items.map((item) => item.id).join("\0");

  useLayoutEffect(() => {
    const applyRect = (snap: boolean) => {
      const track = trackRef.current;
      if (track) {
        const tw = track.offsetWidth;
        const th = track.offsetHeight;
        if (tw > 0 && th > 0) {
          lastTrackSizeRef.current = { w: tw, h: th };
          setTrackSize((prev) => (prev.w === tw && prev.h === th ? prev : { w: tw, h: th }));
        }
      }

      const el = activeId ? itemRefs.current[activeId] : undefined;
      if (!el || el.offsetWidth === 0 || el.offsetHeight === 0) {
        window.clearTimeout(settleTimerRef.current);
        initializedRef.current = false;
        setIsMoving(false);
        setHasRect(false);
        return;
      }

      const next: PillRect = {
        x: el.offsetLeft,
        y: el.offsetTop,
        w: el.offsetWidth,
        h: el.offsetHeight,
      };

      setActiveRect((prev) =>
        prev.x === next.x && prev.y === next.y && prev.w === next.w && prev.h === next.h
          ? prev
          : next
      );

      if (!initializedRef.current || snap) {
        initializedRef.current = true;
        lx.jump(next.x);
        ly.jump(next.y);
        lw.jump(next.w);
        lh.jump(next.h);
        leadX.jump(next.x);
        leadY.jump(next.y);
        leadW.jump(next.w);
        leadH.jump(next.h);
        trailX.jump(next.x);
        trailY.jump(next.y);
        trailW.jump(next.w);
        trailH.jump(next.h);
        window.clearTimeout(settleTimerRef.current);
        setIsMoving(false);
      } else {
        lx.set(next.x);
        ly.set(next.y);
        lw.set(next.w);
        lh.set(next.h);
        window.clearTimeout(settleTimerRef.current);
        setIsMoving(true);
        settleTimerRef.current = window.setTimeout(() => {
          setIsMoving(false);
        }, 720);
      }
      setHasRect(true);
    };

    applyRect(!initializedRef.current);

    const track = trackRef.current;
    if (!track || typeof ResizeObserver === "undefined") {
      return undefined;
    }

    // Only snap on REAL track container resizes (never on initial observe() after activeId change!)
    const observer = new ResizeObserver(() => {
      const tw = track.offsetWidth;
      const th = track.offsetHeight;
      if (tw !== lastTrackSizeRef.current.w || th !== lastTrackSizeRef.current.h) {
        applyRect(true);
      }
    });
    observer.observe(track);

    return () => {
      observer.disconnect();
    };
  }, [activeId, itemsKey, leadH, leadW, leadX, leadY, lh, lw, lx, ly, trailH, trailW, trailX, trailY]);

  const pad = 48;

  return (
    <div className={className}>
      <div ref={trackRef} className={cn("relative isolate", itemsClassName)}>
        {/* Mount SVG metaball filter ONLY while bubble is actively moving */}
        {isMoving && (
          <svg
            aria-hidden="true"
            width="0"
            height="0"
            className="pointer-events-none absolute"
            style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}
          >
            <defs>
              <filter
                id={filterId}
                filterUnits="userSpaceOnUse"
                x={-pad}
                y={-pad}
                width={trackSize.w + pad * 2}
                height={trackSize.h + pad * 2}
              >
                <feGaussianBlur in="SourceGraphic" stdDeviation="5.5" result="blur" />
                <feColorMatrix
                  in="blur"
                  mode="matrix"
                  values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"
                  result="goo"
                />
                <feComposite in="SourceGraphic" in2="goo" operator="atop" />
              </filter>
            </defs>
          </svg>
        )}

        {/* Liquid bubble layer (SVG gooey filter while moving; crisp zero-cost pill at rest) */}
        {hasRect &&
          (isMoving ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 overflow-visible"
              style={{
                filter: `url(#${filterId}) drop-shadow(0 1.5px 0 rgba(122,37,7,0.68)) drop-shadow(0 6px 12px rgba(46,30,16,0.22))`,
              }}
            >
              <motion.span
                className="absolute left-0 top-0"
                style={{
                  width: BLOB_BASE_W,
                  height: BLOB_BASE_H,
                  transformOrigin: "0 0",
                  transform: trailTransform,
                  backgroundColor: fill,
                  borderRadius: radius,
                  willChange: "transform",
                }}
              />
              <motion.span
                className="absolute left-0 top-0"
                style={{
                  width: BLOB_BASE_W,
                  height: BLOB_BASE_H,
                  transformOrigin: "0 0",
                  transform: leadTransform,
                  backgroundColor: fill,
                  borderRadius: radius,
                  willChange: "transform",
                }}
              />
            </div>
          ) : (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 z-0"
              style={{
                width: activeRect.w,
                height: activeRect.h,
                transform: `translate3d(${activeRect.x}px, ${activeRect.y}px, 0)`,
                backgroundColor: fill,
                borderRadius: radius,
                boxShadow: "0 1.5px 0 rgba(122,37,7,0.68), 0 6px 12px rgba(46,30,16,0.22)",
              }}
            />
          ))}

        {items.map((item) => {
          const active = item.id === activeId;
          const sharedClassName = cn(
            "relative z-10 inline-flex items-center justify-center text-center cursor-pointer transition-colors duration-200 disabled:opacity-40 disabled:cursor-not-allowed",
            buttonClassName,
            active ? activeButtonClassName : inactiveButtonClassName
          );
          const fallbackStyle =
            active && !hasRect
              ? { backgroundColor: fill, borderRadius: radius }
              : undefined;

          if (item.href) {
            return (
              <Link
                key={item.id}
                ref={(el) => {
                  itemRefs.current[item.id] = el;
                }}
                href={item.href}
                onClick={() => onSelect?.(item.id)}
                aria-current={active ? "page" : undefined}
                className={sharedClassName}
                style={fallbackStyle}
              >
                <span className="relative z-10 inline-flex items-center justify-center gap-1.5">
                  {item.label}
                </span>
              </Link>
            );
          }

          return (
            <button
              key={item.id}
              ref={(el) => {
                itemRefs.current[item.id] = el;
              }}
              type="button"
              disabled={item.disabled}
              onClick={() => {
                if (!item.disabled) onSelect?.(item.id);
              }}
              aria-pressed={active}
              className={sharedClassName}
              style={fallbackStyle}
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
