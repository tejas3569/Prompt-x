"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckMarkIcon, CopySheetIcon } from "@/components/icons/SkillwickIcons";

/** Animated copy label/icon that morphs from Copy -> Checkmark with a short pop. */
export function CopyMorph({
  copied,
  idleLabel = "Copy to Clipboard",
  copiedLabel = "Copied!",
}: {
  copied: boolean;
  idleLabel?: string;
  copiedLabel?: string;
}) {
  return (
    <>
      <AnimatePresence mode="wait" initial={false}>
        {copied ? (
          <motion.span
            key="check"
            initial={{ scale: 0.55, opacity: 0, rotate: -14 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            exit={{ scale: 0.75, opacity: 0 }}
            transition={{ type: "spring", stiffness: 420, damping: 22 }}
            className="paper-stamp-active inline-flex items-center justify-center text-[#166534]"
          >
            <CheckMarkIcon className="h-3.5 w-3.5" />
          </motion.span>
        ) : (
          <motion.span
            key="copy"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.85, opacity: 0 }}
            transition={{ duration: 0.14 }}
            className="inline-flex items-center justify-center"
          >
            <CopySheetIcon className="h-3.5 w-3.5" />
          </motion.span>
        )}
      </AnimatePresence>
      <span>{copied ? copiedLabel : idleLabel}</span>
    </>
  );
}
