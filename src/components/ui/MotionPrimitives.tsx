"use client";

import React, { useState } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { SkillwickBeamOverlay } from "@/components/motion/SkillwickBorderBeam";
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
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.24, ease: EASE_SMOOTH }}
      className={className}
    >
      {children}
    </motion.div>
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
  showDots = false,
  showGlow = false,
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
  showGlow?: boolean;
}) {
  const containerClassName = cn(
    "relative rounded-2xl overflow-hidden flex flex-col [contain:layout_style] transition-[transform,border-color,box-shadow] duration-300 ease-out",
    "bg-[linear-gradient(165deg,rgba(19,24,32,0.97)_0%,rgba(10,13,18,0.99)_100%)]",
    highlighted
      ? "border border-white/12 shadow-2xl shadow-black/55 ring-1 ring-inset ring-white/[0.04]"
      : "border border-white/[0.09] shadow-xl shadow-black/45 ring-1 ring-inset ring-white/[0.03]",
    interactive &&
      "hover:-translate-y-0.5 hover:border-[#EA580C]/50 hover:shadow-[0_14px_34px_rgba(234,88,12,0.13),0_20px_42px_rgba(0,0,0,0.65)]",
    className
  );

  const innerContent = (
    <>
      {showGlow && <SkillwickBeamOverlay borderRadius={16} />}
      {highlighted && (
        <div
          aria-hidden="true"
          className="h-[1px] w-full shrink-0 bg-gradient-to-r from-transparent via-[#EA580C]/75 to-transparent"
        />
      )}
      {(title || badge || rightSlot) && (
        <div
          className={cn(
            "flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5 shrink-0",
            highlighted
              ? "bg-[#07090B]/90 text-[#F3F5F7] border-white/[0.08]"
              : "bg-[#07090B]/60 text-ink border-white/[0.06]"
          )}
        >
          <div className="flex items-center gap-2 min-w-0 flex-wrap">
            {showDots ? (
              <WindowDots />
            ) : (
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#EA580C] shrink-0 shadow-[0_0_8px_rgba(234,88,12,0.75)]"
              />
            )}
            {title && (
              <span
                className={cn(
                  "text-[11px] font-medium tracking-tight break-words",
                  highlighted ? "text-[#E2E8F0]" : "text-ink-secondary"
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
