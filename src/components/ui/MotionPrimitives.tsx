"use client";

import React from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils/cn";

export const EASE_SMOOTH: [number, number, number, number] = [0.16, 1, 0.3, 1];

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
  y = 14,
  ...props
}: HTMLMotionProps<"div"> & { delay?: number; y?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.42, delay: Math.min(delay, 0.14), ease: EASE_SMOOTH }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function WindowDots() {
  return (
    <div className="flex items-center gap-1.5" aria-hidden="true">
      <span className="h-2.5 w-2.5 rounded-full bg-[#FF7A2D] ring-1 ring-black/15 dark:ring-white/10" />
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
  const content = (
    <div
      className={cn(
        "rounded-2xl bg-surface overflow-hidden flex flex-col transition-all duration-300 ease-out",
        highlighted
          ? "border border-[#636B7B]/55 shadow-2xl shadow-black/14 dark:shadow-black/60 ring-1 ring-[#FF7A2D]/20"
          : "border border-border-strong shadow-xl shadow-black/8 dark:shadow-black/45 ring-1 ring-inset ring-white/40 dark:ring-white/[0.03]",
        interactive &&
          "hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/25 dark:hover:shadow-black/70 hover:border-[#FF7A2D]/45 hover:ring-[#FF7A2D]/15",
        className
      )}
    >
      {highlighted && (
        <div
          aria-hidden="true"
          className="h-[2px] w-full shrink-0 bg-gradient-to-r from-[#FF7A2D] via-[#FFC63E] to-[#FF7A2D]/70"
        />
      )}
      {(title || badge || rightSlot) && (
        <div
          className={cn(
            "flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5 shrink-0",
            highlighted
              ? "bg-[#121713] text-[#EFF1F0] border-[#2b332d]"
              : "bg-elevated/70 text-ink border-border-subtle"
          )}
        >
          <div className="flex items-center gap-2 min-w-0 flex-wrap">
            {showDots ? (
              <WindowDots />
            ) : (
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-gradient-to-tr from-[#FF7A2D] to-[#FFC63E] shrink-0 shadow-[0_0_8px_rgba(255,122,45,0.55)]"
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
    </div>
  );

  if (!animateIn) return content;

  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.99 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.42, ease: EASE_SMOOTH }}
    >
      {content}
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
            staggerChildren: 0.05,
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
        hidden: { opacity: 0, y: 12 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.36, ease: EASE_SMOOTH },
        },
      }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2, ease: EASE_SMOOTH }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
