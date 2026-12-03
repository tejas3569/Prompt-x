"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LogOut, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { EASE_SMOOTH, FloatingWindow } from "@/components/ui/MotionPrimitives";

export function SignOutConfirmModal({
  open,
  loading = false,
  userEmail,
  onCancel,
  onConfirm,
}: {
  open: boolean;
  loading?: boolean;
  userEmail?: string | null;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !loading) {
        onCancel();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, loading, onCancel]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: EASE_SMOOTH }}
          onClick={() => {
            if (!loading) onCancel();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="sign-out-dialog-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.32, ease: EASE_SMOOTH }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md"
          >
            <FloatingWindow
              highlighted
              showDots={false}
              animateIn={false}
              title="Confirm Sign Out"
              rightSlot={
                <button
                  type="button"
                  disabled={loading}
                  onClick={onCancel}
                  className="rounded-lg p-1 text-ink-secondary hover:bg-elevated hover:text-ink disabled:opacity-50"
                  aria-label="Close sign out confirmation"
                >
                  <X className="h-4 w-4" />
                </button>
              }
            >
              <div className="p-5 sm:p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#FF7A2D]/40 bg-[#FF7A2D]/15 text-[#FF7A2D]">
                    <LogOut className="h-5 w-5" />
                  </div>
                  <div className="space-y-1 min-w-0">
                    <h2
                      id="sign-out-dialog-title"
                      className="text-base font-semibold text-ink"
                    >
                      Are you sure you want to sign out?
                    </h2>
                    <p className="text-xs text-ink-secondary leading-relaxed break-words">
                      {userEmail
                        ? `You are currently signed in as ${userEmail}. You can sign back in anytime to access your saved prompts and skills.`
                        : "You can sign back in anytime to access your saved prompts and skills."}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2 border-t border-border-subtle">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    disabled={loading}
                    onClick={onCancel}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    loading={loading}
                    onClick={onConfirm}
                    className="border border-[#FF7A2D]/60 bg-gradient-to-r from-[#FF7A2D] to-[#FFC63E] text-[#121713] font-semibold hover:brightness-105"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    Yes, Sign Out
                  </Button>
                </div>
              </div>
            </FloatingWindow>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
