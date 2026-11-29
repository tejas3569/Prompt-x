"use client";

import React from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils/cn";

export const EASE_SMOOTH: [number, number, number, number] = [0.22, 1, 0.36, 1];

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
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.42, delay, ease: EASE_SMOOTH }}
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
      <span className="h-2.5 w-2.5 rounded-full bg-rose-500/85 ring-1 ring-black/10 dark:ring-white/10" />
      <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90 ring-1 ring-black/10 dark:ring-white/10" />
      <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/85 ring-1 ring-black/10 dark:ring-white/10" />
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
}: {
  children: React.ReactNode;
  className?: string;
  title?: string;
  badge?: React.ReactNode;
  rightSlot?: React.ReactNode;
  animateIn?: boolean;
}) {
  const content = (
    <div
      className={cn(
        "rounded-2xl border border-border-strong bg-surface shadow-2xl shadow-black/8 dark:shadow-black/50 ring-1 ring-inset ring-white/40 dark:ring-white/[0.04] overflow-hidden",
        className
      )}
    >
      {(title || badge || rightSlot) && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle bg-elevated/60 px-4 py-2.5">
          <div className="flex items-center gap-2.5">
            <WindowDots />
            {title && (
              <span className="text-xs font-medium text-ink-secondary tracking-tight">
                {title}
              </span>
            )}
            {badge}
          </div>
          {rightSlot && <div className="flex items-center gap-2">{rightSlot}</div>}
        </div>
      )}
      {children}
    </div>
  );

  if (!animateIn) return content;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.99 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.45, ease: EASE_SMOOTH }}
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
      viewport={{ once: true, margin: "-40px" }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.06,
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
        hidden: { opacity: 0, y: 14 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.38, ease: EASE_SMOOTH },
        },
      }}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.18 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
