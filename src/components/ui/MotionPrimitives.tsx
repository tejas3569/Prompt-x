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
            ? `radial-gradient(240px circle at ${coords.x}px ${coords.y}px, rgba(194, 65, 12, 0.08), transparent 72%)`
            : undefined,
        }}
      />
    </div>
  );
}

export function WindowDots() {
  return (
    <div className="flex items-center gap-1.5" aria-hidden="true">
      <span className="h-2.5 w-2.5 rounded-full bg-[#C2410C] ring-1 ring-[#231812]/12" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#C6892C] ring-1 ring-[#231812]/12" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#9C846E] ring-1 ring-[#231812]/12" />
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
    "bg-[linear-gradient(170deg,#FFFBF5_0%,#FBF5EC_58%,#F5EBDD_100%)]",
    highlighted ? "paper-folio" : "paper-sheet",
    interactive &&
      "hover:-translate-y-0.5 hover:border-[#C2410C]/45 hover:shadow-[0_14px_30px_-12px_rgba(66,41,24,0.22),0_4px_0_-2px_#EFE1D1,0_4px_0_-1px_#C7AF97]",
    className
  );

  const innerContent = (
    <>
      {showGlow && <SkillwickBeamOverlay borderRadius={16} />}
      {highlighted && (
        <div
          aria-hidden="true"
          className="h-[1px] w-full shrink-0 bg-gradient-to-r from-transparent via-[#C2410C]/45 to-transparent"
        />
      )}
      {(title || badge || rightSlot) && (
        <div
          className={cn(
            "flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5 shrink-0",
            highlighted
              ? "bg-[#EFE2D1]/90 text-[#231812] border-[#D2B9A0]"
              : "bg-[#F3E7D7]/75 text-ink border-[#DCC7B2]"
          )}
        >
          <div className="flex items-center gap-2 min-w-0 flex-wrap">
            {showDots ? (
              <WindowDots />
            ) : (
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#C2410C] shrink-0"
              />
            )}
            {title && (
              <span
                className={cn(
                  "text-[11px] font-semibold tracking-tight break-words",
                  highlighted ? "text-[#231812]" : "text-ink-secondary"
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
