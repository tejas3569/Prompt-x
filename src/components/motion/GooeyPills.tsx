"use client";

import React, { useId } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils/cn";

export interface GooeyPillItem<T extends string = string> {
  id: T;
  label: React.ReactNode;
  disabled?: boolean;
}

/**
 * Tactile spring-animated pill selector tailored for single-row and multi-row wrapped
 * stationery tab bars. Uses Framer Motion `layoutId` so the active pill never clips,
 * jumps from (0,0), or leaves white text briefly unreadable over light paper.
 */
export function GooeyPills<T extends string>({
  items,
  activeId,
  onSelect,
  fill = "#C2410C",
  radius = 8,
  className,
  itemsClassName = "flex flex-wrap items-center gap-1.5",
  buttonClassName,
  activeButtonClassName = "text-[#FFFBF5]",
  inactiveButtonClassName = "text-ink-secondary hover:text-ink",
}: {
  items: ReadonlyArray<GooeyPillItem<T>>;
  activeId: T;
  onSelect: (id: T) => void;
  fill?: string;
  radius?: number;
  className?: string;
  itemsClassName?: string;
  buttonClassName?: string;
  activeButtonClassName?: string;
  inactiveButtonClassName?: string;
}) {
  const layoutGroupId = useId();

  return (
    <div className={className}>
      <div className={cn("relative", itemsClassName)}>
        {items.map((item) => {
          const active = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              disabled={item.disabled}
              onClick={() => {
                if (!item.disabled) onSelect(item.id);
              }}
              aria-pressed={active}
              className={cn(
                "relative z-10 inline-flex items-center justify-center text-center cursor-pointer transition-colors disabled:opacity-40 disabled:cursor-not-allowed",
                buttonClassName,
                active ? activeButtonClassName : inactiveButtonClassName
              )}
            >
              {active && (
                <motion.span
                  layoutId={`pill-${layoutGroupId}`}
                  aria-hidden="true"
                  transition={{ type: "spring", stiffness: 420, damping: 34, mass: 0.7 }}
                  className="pointer-events-none absolute inset-0 -z-10 shadow-[0_2px_8px_-2px_rgba(154,52,18,0.38)]"
                  style={{ backgroundColor: fill, borderRadius: radius }}
                />
              )}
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
