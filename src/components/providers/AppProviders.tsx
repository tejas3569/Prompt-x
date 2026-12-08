"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import type { User } from "@supabase/supabase-js";
import { AnimatePresence, LazyMotion, MotionConfig, domMax, m, useReducedMotion } from "framer-motion";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";
import { MOTION_DURATIONS, MOTION_EASE } from "@/lib/motion";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";

interface ToastItem {
  id: string;
  type: "success" | "error" | "info";
  message: string;
}

interface AppContextValue {
  user: User | null;
  authLoading: boolean;
  supabaseEnabled: boolean;
  signOut: () => Promise<void>;
  toast: (message: string, type?: ToastItem["type"]) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProviders({ children }: { children: React.ReactNode }) {
  const prefersReduced = useReducedMotion();
  const supabaseEnabled = isSupabaseConfigured();
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(supabaseEnabled);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("light");
    root.classList.add("dark");
  }, []);

  useEffect(() => {
    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      return;
    }

    let mounted = true;
    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (mounted) {
          setUser(data.session?.user ?? null);
          setAuthLoading(false);
        }
      })
      .catch(() => {
        if (mounted) setAuthLoading(false);
      });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (mounted) {
        setUser(session?.user ?? null);
        setAuthLoading(false);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const signOut = useCallback(async () => {
    const supabase = createSupabaseBrowserClient();
    if (supabase) {
      await supabase.auth.signOut();
      setUser(null);
    }
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const toast = useCallback(
    (message: string, type: ToastItem["type"] = "info") => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-3), { id, type, message }]);
      setTimeout(() => {
        dismissToast(id);
      }, 3600);
    },
    [dismissToast]
  );

  return (
    <AppContext.Provider
      value={{
        user,
        authLoading,
        supabaseEnabled,
        signOut,
        toast,
      }}
    >
      <LazyMotion features={domMax} strict>
        <MotionConfig reducedMotion="user">
        {children}

        {/* Toast Portal */}
        <div
          aria-live="polite"
          className="pointer-events-none fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full px-4 sm:px-0"
        >
          <AnimatePresence>
            {toasts.map((item) => (
              <m.div
                key={item.id}
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: prefersReduced ? 0.08 : MOTION_DURATIONS.fast,
                  ease: MOTION_EASE,
                }}
                className="pointer-events-auto flex items-start gap-3 rounded-xl border border-border-strong bg-surface px-4 py-3 shadow-xl"
              >
                {item.type === "success" && (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500 mt-0.5" />
                )}
                {item.type === "error" && (
                  <AlertCircle className="h-5 w-5 shrink-0 text-rose-500 mt-0.5" />
                )}
                {item.type === "info" && (
                  <Info className="h-5 w-5 shrink-0 text-accent mt-0.5" />
                )}
                <p className="text-sm text-ink flex-1 leading-snug">{item.message}</p>
                <button
                  type="button"
                  onClick={() => dismissToast(item.id)}
                  aria-label="Dismiss notification"
                  className="text-ink-muted hover:text-ink transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </m.div>
            ))}
          </AnimatePresence>
        </div>
        </MotionConfig>
      </LazyMotion>
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used inside AppProviders");
  }
  return ctx;
}
