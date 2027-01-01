"use client";

import React from "react";
import { motion, type HTMLMotionProps } from "framer-motion";

export const MOTION_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Paper lay-down entrance: elements settle gently onto the desk with a subtle vertical
 * drop and fractional rotation — like setting down a printed folio sheet.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  duration = 0.52,
  y = 14,
  ...props
}: Omit<HTMLMotionProps<"div">, "children"> & {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  y?: number;
  scale?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y, rotate: -0.35 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: Math.min(duration, 0.62), delay: Math.min(delay, 0.2), ease: MOTION_EASE }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function RevealStagger({
  children,
  className,
  stagger = 0.055,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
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
            staggerChildren: stagger,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({
  children,
  className,
  y = 12,
  duration = 0.46,
}: {
  children: React.ReactNode;
  className?: string;
  y?: number;
  scale?: number;
  duration?: number;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y, rotate: -0.25 },
        visible: {
          opacity: 1,
          y: 0,
          rotate: 0,
          transition: { duration: Math.min(duration, 0.55), ease: MOTION_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
