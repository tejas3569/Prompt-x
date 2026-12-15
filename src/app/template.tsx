"use client";

import React from "react";
import { motion } from "framer-motion";
import { EASE_SMOOTH } from "@/components/ui/MotionPrimitives";

/**
 * Subtle compositor-only route enter transition for Next.js App Router navigations.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0.92, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: EASE_SMOOTH }}
      className="flex-1 flex flex-col w-full"
    >
      {children}
    </motion.div>
  );
}
