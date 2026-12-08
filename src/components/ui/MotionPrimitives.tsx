"use client";

import React from "react";
import { m, useReducedMotion, type HTMLMotionProps } from "framer-motion";
import {
  MOTION_DISTANCE,
  MOTION_DURATIONS,
  MOTION_EASE,
  MOTION_STAGGER,
  MOTION_TRANSITIONS,
  MOTION_VIEWPORT,
} from "@/lib/motion";
import { cn } from "@/lib/utils/cn";

export const EASE_SMOOTH: [number, number, number, number] = [...MOTION_EASE];

export function Reveal({
  children,
  className,
  delay = 0,
  y = MOTION_DISTANCE,
  immediate = false,
  ...props
}: HTMLMotionProps<"div"> & {
  delay?: number;
  y?: number;
  immediate?: boolean;
}) {
  const reduced = useReducedMotion();
  const offset = reduced ? 0 : Math.min(Math.max(y, -MOTION_DISTANCE), MOTION_DISTANCE);
  const transition = {
    duration: reduced ? 0.01 : MOTION_DURATIONS.base,
    delay: reduced ? 0 : delay,
    ease: MOTION_EASE,
  };

  if (immediate) {
    return (
      <m.div
        initial={{ opacity: reduced ? 1 : 0, y: offset }}
        animate={{ opacity: 1, y: 0 }}
        transition={transition}
        className={className}
        {...props}
      >
        {children}
      </m.div>
    );
  }

  return (
    <m.div
      initial={{ opacity: reduced ? 1 : 0, y: offset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={MOTION_VIEWPORT}
      transition={transition}
      className={className}
      {...props}
    >
      {children}
    </m.div>
  );
}

export function Stagger({
  children,
  className,
  immediate = false,
  stagger = MOTION_STAGGER,
}: {
  children: React.ReactNode;
  className?: string;
  immediate?: boolean;
  stagger?: number;
}) {
  const reduced = useReducedMotion();
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduced ? 0 : stagger,
      },
    },
  };

  if (immediate) {
    return (
      <m.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className={className}
      >
        {children}
      </m.div>
    );
  }

  return (
    <m.div
      initial="hidden"
      whileInView="visible"
      viewport={MOTION_VIEWPORT}
      variants={containerVariants}
      className={className}
    >
      {children}
    </m.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();

  return (
    <m.div
      variants={{
        hidden: { opacity: reduced ? 1 : 0, y: reduced ? 0 : MOTION_DISTANCE },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: reduced ? 0.01 : MOTION_DURATIONS.base,
            ease: MOTION_EASE,
          },
        },
      }}
      className={className}
    >
      {children}
    </m.div>
  );
}

export function PageTransition({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();

  return (
    <m.div
      initial={{ opacity: reduced ? 1 : 0 }}
      animate={{ opacity: 1 }}
      transition={reduced ? { duration: 0.01 } : MOTION_TRANSITIONS.fastFade}
      className={className}
    >
      {children}
    </m.div>
  );
}

export function FadeIn({
  children,
  className,
  delay = 0,
  y = MOTION_DISTANCE,
  ...props
}: HTMLMotionProps<"div"> & { delay?: number; y?: number }) {
  return (
    <Reveal delay={delay} y={y} className={className} {...props}>
      {children}
    </Reveal>
  );
}

export function ScrollReveal({
  children,
  className,
  delay = 0,
  y = MOTION_DISTANCE,
  ...props
}: HTMLMotionProps<"div"> & { delay?: number; y?: number; scale?: number }) {
  return (
    <Reveal delay={delay} y={y} className={className} {...props}>
      {children}
    </Reveal>
  );
}

export function TabTransitionPanel({
  children,
  tabKey,
  className,
}: {
  children: React.ReactNode;
  tabKey: string;
  className?: string;
}) {
  const reduced = useReducedMotion();

  return (
    <m.div
      key={tabKey}
      initial={{ opacity: reduced ? 1 : 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: reduced ? 1 : 0 }}
      transition={{ duration: reduced ? 0.01 : 0.2, ease: MOTION_EASE }}
      className={className}
    >
      {children}
    </m.div>
  );
}

export function WindowDots() {
  return (
    <div className="flex items-center gap-1.5" aria-hidden="true">
      <span className="h-2.5 w-2.5 rounded-full bg-[#FF6B1A] ring-1 ring-white/10" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#FFC63E] ring-1 ring-white/10" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#636B7B] ring-1 ring-white/10" />
    </div>
  );
}

export const CARD_HOVER_CLASS =
  "transition-[transform,border-color,box-shadow] duration-200 ease-out hover:-translate-y-[3px] hover:border-[#FF6B1A]/40 hover:shadow-xl hover:shadow-black/35 motion-reduce:hover:translate-y-0";

export function FloatingWindow({
  children,
  className,
  title,
  badge,
  rightSlot,
  animateIn = true,
  highlighted = false,
  interactive = false,
  showDots = true,
}: {
  children: React.ReactNode;
  className?: string;
  title?: string;
  badge?: React.ReactNode;
  rightSlot?: React.ReactNode;
  animateIn?: boolean;
  highlighted?: boolean;
  interactive?: boolean;
  showDots?: boolean;
}) {
  const reduced = useReducedMotion();

  const containerClassName = cn(
    "rounded-2xl bg-surface overflow-hidden flex flex-col",
    highlighted
      ? "border border-[#636B7B]/55 shadow-xl shadow-black/45 ring-1 ring-[#FF6B1A]/20"
      : "border border-border-strong shadow-lg shadow-black/35",
    interactive && CARD_HOVER_CLASS,
    className
  );

  const innerContent = (
    <>
      {highlighted && (
        <div
          aria-hidden="true"
          className="h-[2px] w-full shrink-0 bg-[#FF6B1A]"
        />
      )}
      {(title || badge || rightSlot) && (
        <div
          className={cn(
            "flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5 shrink-0",
            highlighted
              ? "bg-[#020403] text-[#EFF1F0] border-[#1f2622]"
              : "bg-elevated/70 text-ink border-border-subtle"
          )}
        >
          <div className="flex items-center gap-2 min-w-0 flex-wrap">
            {showDots ? (
              <WindowDots />
            ) : (
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#FF6B1A] shrink-0"
              />
            )}
            {title && (
              <span
                className={cn(
                  "text-xs font-medium tracking-tight break-words",
                  highlighted ? "text-[#EFF1F0]" : "text-ink-secondary"
                )}
              >
                {title}
              </span>
            )}
            {badge}
          </div>
          {rightSlot && (
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {rightSlot}
            </div>
          )}
        </div>
      )}
      {children}
    </>
  );

  if (!animateIn) {
    return <div className={containerClassName}>{innerContent}</div>;
  }

  return (
    <m.div
      initial={{ opacity: reduced ? 1 : 0, y: reduced ? 0 : MOTION_DISTANCE }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={MOTION_VIEWPORT}
      transition={{ duration: reduced ? 0.01 : MOTION_DURATIONS.base, ease: MOTION_EASE }}
      className={containerClassName}
    >
      {innerContent}
    </m.div>
  );
}

export function StaggerContainer({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <Stagger className={className}>{children}</Stagger>;
}

export function StaggerCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <StaggerItem className={className}>{children}</StaggerItem>;
}

export function CountUpNumber({ value }: { value: number }) {
  const reduced = useReducedMotion();
  const [animated, setAnimated] = React.useState<{ target: number; val: number } | null>(null);
  const ref = React.useRef<HTMLSpanElement | null>(null);
  const completedRef = React.useRef(false);

  React.useEffect(() => {
    if (reduced || value <= 0 || completedRef.current) return;
    const el = ref.current;
    if (!el) return;

    let frameId = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || completedRef.current) return;
        completedRef.current = true;
        observer.disconnect();
        const start = performance.now();
        const durationMs = 800;
        const step = (now: number) => {
          const progress = Math.min(1, (now - start) / durationMs);
          const eased = 1 - Math.pow(1 - progress, 3);
          setAnimated({ target: value, val: Math.round(value * eased) });
          if (progress < 1) {
            frameId = requestAnimationFrame(step);
          }
        };
        frameId = requestAnimationFrame(step);
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [value, reduced]);

  const shown =
    reduced || value <= 0
      ? value
      : animated
        ? animated.target === value
          ? animated.val
          : value
        : 0;

  return <span ref={ref}>{shown}</span>;
}
