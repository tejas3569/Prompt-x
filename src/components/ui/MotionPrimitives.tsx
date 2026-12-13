"use client";

import React, { useState } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils/cn";

export const EASE_SMOOTH: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const SPRING_TACTILE = {
  type: "spring" as const,
  stiffness: 240,
  damping: 26,
  mass: 0.9,
};

export function FadeIn({
  children,
  className,
  delay = 0,
  y = 22,
  ...props
}: HTMLMotionProps<"div"> & { delay?: number; y?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.65, delay: Math.min(delay, 0.25), ease: EASE_SMOOTH }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function ScrollReveal({
  children,
  className,
  delay = 0,
  y = 24,
  scale = 0.986,
  ...props
}: HTMLMotionProps<"div"> & { delay?: number; y?: number; scale?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y, scale }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.66, delay: Math.min(delay, 0.24), ease: EASE_SMOOTH }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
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
  return (
    <motion.div
      key={tabKey}
      initial={{ opacity: 0, y: 10, filter: "blur(3px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: -6, filter: "blur(2px)" }}
      transition={{ duration: 0.28, ease: EASE_SMOOTH }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function BorderBeam({
  active = true,
  fast = false,
  className,
}: {
  active?: boolean;
  fast?: boolean;
  className?: string;
}) {
  if (!active) return null;
  return (
    <span
      aria-hidden="true"
      className={cn(
        "skillwick-border-beam z-20",
        fast && "skillwick-border-beam--fast",
        className
      )}
    />
  );
}

export function ThinkingOrbs({
  label,
  sublabel,
  compact = false,
  className,
}: {
  label?: string;
  sublabel?: string;
  compact?: boolean;
  className?: string;
}) {
  const orbs = [
    { color: "bg-[#EA580C]", delay: 0 },
    { color: "bg-[#FFB77D]", delay: 0.16 },
    { color: "bg-[#F3F5F7]", delay: 0.32 },
  ];

  return (
    <div
      className={cn(
        "inline-flex items-center gap-3",
        compact ? "gap-2" : "gap-3.5",
        className
      )}
    >
      <div
        className={cn(
          "relative flex items-center justify-center rounded-xl border border-[#2D3540] bg-[#07090B] shrink-0",
          compact ? "h-7 px-2 gap-1" : "h-10 px-2.5 gap-1.5"
        )}
        aria-hidden="true"
      >
        {orbs.map((orb, i) => (
          <motion.span
            key={i}
            className={cn(
              "rounded-full block",
              orb.color,
              compact ? "h-1.5 w-1.5" : "h-2 w-2"
            )}
            animate={{
              y: [0, compact ? -3 : -4.5, 0],
              scale: [0.85, 1.15, 0.85],
              opacity: [0.45, 1, 0.45],
            }}
            transition={{
              duration: 1.05,
              repeat: Infinity,
              delay: orb.delay,
              ease: EASE_SMOOTH,
            }}
          />
        ))}
      </div>
      {(label || sublabel) && (
        <div className="min-w-0 text-left">
          {label && (
            <p
              className={cn(
                "font-semibold text-ink truncate",
                compact ? "text-xs" : "text-sm"
              )}
            >
              {label}
            </p>
          )}
          {sublabel && (
            <p className="text-xs text-ink-secondary truncate">{sublabel}</p>
          )}
        </div>
      )}
    </div>
  );
}

export function SpotlightCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const [coords, setCoords] = useState<{ x: number; y: number } | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({
      x: Math.round(e.clientX - rect.left),
      y: Math.round(e.clientY - rect.top),
    });
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setCoords(null)}
      className={cn("group relative overflow-hidden", className)}
    >
      <div className="relative z-10 h-full">{children}</div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
        style={{
          opacity: coords ? 1 : 0,
          background: coords
            ? `radial-gradient(240px circle at ${coords.x}px ${coords.y}px, rgba(234, 88, 12, 0.1), transparent 72%)`
            : undefined,
        }}
      />
    </div>
  );
}

export function WindowDots() {
  return (
    <div className="flex items-center gap-1.5" aria-hidden="true">
      <span className="h-2.5 w-2.5 rounded-full bg-[#CC5500] ring-1 ring-black/15 dark:ring-white/10" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#FFC63E] ring-1 ring-black/15 dark:ring-white/10" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#636B7B] ring-1 ring-black/15 dark:ring-white/10" />
    </div>
  );
}

export function FloatingWindow({
  children,
  className,
  title,
  badge,
  rightSlot,
  animateIn = true,
  highlighted = false,
  interactive = false,
  borderBeam = false,
  beamFast = false,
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
  borderBeam?: boolean;
  beamFast?: boolean;
  showDots?: boolean;
}) {
  const containerClassName = cn(
    "relative rounded-2xl bg-surface overflow-hidden flex flex-col transition-all duration-300 ease-out",
    highlighted
      ? "border border-[#636B7B]/55 shadow-2xl shadow-black/14 dark:shadow-black/60 ring-1 ring-[#CC5500]/25"
      : "border border-border-strong shadow-xl shadow-black/8 dark:shadow-black/45 ring-1 ring-inset ring-white/40 dark:ring-white/[0.03]",
    interactive &&
      "hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/25 dark:hover:shadow-black/70 hover:border-[#CC5500]/55 hover:ring-[#CC5500]/20",
    className
  );

  const innerContent = (
    <>
      <BorderBeam active={borderBeam} fast={beamFast} />
      {highlighted && (
        <div
          aria-hidden="true"
          className="h-[2px] w-full shrink-0 bg-[#EA580C]"
        />
      )}
      {(title || badge || rightSlot) && (
        <div
          className={cn(
            "flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5 shrink-0",
            highlighted
              ? "bg-[#07090B] text-[#F3F5F7] border-[#1E242B]"
              : "bg-elevated/70 text-ink border-border-subtle"
          )}
        >
          <div className="flex items-center gap-2 min-w-0 flex-wrap">
            {showDots ? (
              <WindowDots />
            ) : (
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#CC5500] shrink-0 shadow-[0_0_8px_rgba(204,85,0,0.55)]"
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
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.986 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.64, ease: EASE_SMOOTH }}
      className={containerClassName}
    >
      {innerContent}
    </motion.div>
  );
}

export function StaggerContainer({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.08,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 22, scale: 0.985 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.6, ease: EASE_SMOOTH },
        },
      }}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.24, ease: EASE_SMOOTH }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
