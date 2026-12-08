"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, m } from "framer-motion";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  KeyRound,
  Mail,
  Sparkles,
} from "lucide-react";
import { PasswordInputWithToggle } from "@/components/auth/PasswordStrengthChecklist";
import { SignOutConfirmModal } from "@/components/auth/SignOutConfirmModal";
import { useApp } from "@/components/providers/AppProviders";
import { Button, buttonVariants } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/FormControls";
import { FloatingWindow } from "@/components/ui/MotionPrimitives";
import { MOTION_DURATIONS, MOTION_EASE, MOTION_TRANSITIONS } from "@/lib/motion";
import { validateStrongPassword } from "@/lib/security/validation";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils/cn";

export default function AuthPage() {
  const router = useRouter();
  const { user, supabaseEnabled, signOut, toast } = useApp();

  const [tab, setTab] = useState<"login" | "signup">("login");
  const [forgotMode, setForgotMode] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [confirmSignOutOpen, setConfirmSignOutOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "error" | "success";
    text: string;
  } | null>(null);

  const passwordStatus = useMemo(
    () => validateStrongPassword(password),
    [password]
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setStatusMessage({
        type: "error",
        text: "Supabase is not configured yet. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local.",
      });
      return;
    }

    if (forgotMode) {
      setLoading(true);
      setStatusMessage(null);
      try {
        const { error } = await supabase.auth.resetPasswordForEmail(
          email.trim(),
          {
            redirectTo: `${window.location.origin}/auth/callback?next=/auth/reset-password`,
          }
        );
        if (error) throw error;
        setStatusMessage({
          type: "success",
          text: "If an account exists for that email, a password reset link has been sent to your inbox.",
        });
      } catch (err) {
        setStatusMessage({
          type: "error",
          text:
            err instanceof Error
              ? err.message
              : "Unable to send password reset email right now.",
        });
      } finally {
        setLoading(false);
      }
      return;
    }

    if (tab === "signup" && !passwordStatus.valid) {
      setStatusMessage({
        type: "error",
        text:
          passwordStatus.error ??
          "Please choose a stronger password meeting all requirements below.",
      });
      return;
    }

    setLoading(true);
    setStatusMessage(null);

    try {
      if (tab === "login") {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (error) throw error;
        toast("Welcome back to Skillwick AI!", "success");
        router.push("/studio");
      } else {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: {
              full_name: fullName.trim(),
            },
            emailRedirectTo: `${window.location.origin}/auth/callback`,
          },
        });
        if (error) throw error;

        if (data.session) {
          toast("Account created successfully!", "success");
          router.push("/studio");
        } else {
          setStatusMessage({
            type: "success",
            text: "Account created! Please check your email inbox to confirm your address before signing in.",
          });
        }
      }
    } catch (err) {
      setStatusMessage({
        type: "error",
        text:
          err instanceof Error
            ? err.message
            : "Authentication failed. Please verify your credentials.",
      });
    } finally {
      setLoading(false);
    }
  };

  if (user) {
    return (
      <div className="mx-auto flex w-full max-w-md min-h-[calc(100dvh-4rem)] flex-col justify-center px-4 py-6">
        <Card className="p-7 text-center space-y-5">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-500">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div className="space-y-1">
            <h1 className="text-xl font-bold text-ink">You are signed in</h1>
            <p className="text-sm text-ink-secondary">{user.email}</p>
          </div>
          <div className="flex flex-col gap-2.5">
            <Link href="/studio" className={buttonVariants({ className: "w-full" })}>
              <Sparkles className="h-4 w-4" />
              Go to Prompt Studio
            </Link>
            <Link
              href="/dashboard"
              className={buttonVariants({
                variant: "outline",
                className: "w-full",
              })}
            >
              Open Dashboard
            </Link>
            <Button
              variant="ghost"
              className="w-full text-rose-500"
              onClick={() => setConfirmSignOutOpen(true)}
            >
              Sign out
            </Button>
          </div>
        </Card>

        <SignOutConfirmModal
          open={confirmSignOutOpen}
          loading={signingOut}
          userEmail={user.email}
          onCancel={() => setConfirmSignOutOpen(false)}
          onConfirm={async () => {
            setSigningOut(true);
            try {
              await signOut();
              setConfirmSignOutOpen(false);
              toast("Signed out.", "info");
              router.push("/");
            } finally {
              setSigningOut(false);
            }
          }}
        />
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-md min-h-[calc(100dvh-4rem)] flex-col justify-center px-4 py-6">
      <div className="mb-5 flex flex-col items-center text-center space-y-1.5">
        <h1 className="text-2xl font-bold tracking-tight text-ink">
          {forgotMode
            ? "Reset your password"
            : tab === "login"
            ? "Sign in to Skillwick AI"
            : "Create your workspace"}
        </h1>
        <p className="text-sm text-ink-secondary">
          {forgotMode
            ? "Enter your account email and we will send a recovery link."
            : "Save prompts, track favorites, and sync studio defaults securely."}
        </p>
      </div>

      {!supabaseEnabled && (
        <div className="mb-5 rounded-2xl border border-amber-500/35 bg-amber-500/10 p-4 text-xs space-y-1.5">
          <div className="flex items-center gap-2 font-semibold text-amber-700 dark:text-amber-300">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            Supabase Auth Not Yet Configured
          </div>
          <p className="text-ink-secondary leading-relaxed">
            Add <code className="font-mono text-ink">NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
            <code className="font-mono text-ink">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>{" "}
            to <code className="font-mono text-ink">.env.local</code>. Meanwhile, you
            can{" "}
            <Link
              href="/studio"
              className="text-[var(--accent-link)] underline font-medium"
            >
              use Prompt Studio as a guest
            </Link>
            .
          </p>
        </div>
      )}

      <FloatingWindow
        title={forgotMode ? "Password Recovery" : "Skillwick Account"}
        highlighted
        animateIn={false}
      >
        <div className="p-6 space-y-5">
          {!forgotMode && (
            <div className="grid grid-cols-2 gap-1 rounded-xl bg-elevated p-1 border border-border-subtle">
              <button
                type="button"
                onClick={() => {
                  setTab("login");
                  setStatusMessage(null);
                }}
                className={cn(
                  "relative z-0 rounded-lg py-2 text-sm font-medium transition-colors cursor-pointer",
                  tab === "login" ? "text-ink" : "text-ink-secondary hover:text-ink"
                )}
              >
                {tab === "login" && (
                  <m.span
                    layoutId="auth-tab-pill"
                    transition={MOTION_TRANSITIONS.tabIndicator}
                    className="absolute inset-0 rounded-lg bg-surface shadow-sm -z-10"
                  />
                )}
                Login
              </button>
              <button
                type="button"
                onClick={() => {
                  setTab("signup");
                  setStatusMessage(null);
                }}
                className={cn(
                  "relative z-0 rounded-lg py-2 text-sm font-medium transition-colors cursor-pointer",
                  tab === "signup"
                    ? "text-ink"
                    : "text-ink-secondary hover:text-ink"
                )}
              >
                {tab === "signup" && (
                  <m.span
                    layoutId="auth-tab-pill"
                    transition={MOTION_TRANSITIONS.tabIndicator}
                    className="absolute inset-0 rounded-lg bg-surface shadow-sm -z-10"
                  />
                )}
                Sign Up
              </button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <AnimatePresence initial={false}>
              {!forgotMode && tab === "signup" && (
                <m.div
                  key="auth-fullname"
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: MOTION_DURATIONS.fast, ease: MOTION_EASE }}
                >
                  <Input
                    label="Full Name"
                    type="text"
                    placeholder="Alex Rivera"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                  />
                </m.div>
              )}
            </AnimatePresence>

            <Input
              label="Email Address"
              type="email"
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            {!forgotMode && (
              <PasswordInputWithToggle
                id="auth-password"
                label="Password"
                value={password}
                onChange={setPassword}
                placeholder={
                  tab === "signup"
                    ? "Create a strong password (e.g., X9#kL!2pQ)"
                    : "Enter your password"
                }
                minLength={tab === "signup" ? 8 : 1}
                showChecklist={tab === "signup"}
                rightHeaderSlot={
                  tab === "login" ? (
                    <button
                      type="button"
                      onClick={() => {
                        setForgotMode(true);
                        setStatusMessage(null);
                      }}
                      className="text-xs font-medium text-[var(--accent-link)] hover:underline cursor-pointer"
                    >
                      Forgot password?
                    </button>
                  ) : undefined
                }
              />
            )}

            {statusMessage && (
              <div
                className={cn(
                  "rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed",
                  statusMessage.type === "error"
                    ? "border-rose-500/35 bg-rose-500/10 text-rose-600 dark:text-rose-300"
                    : "border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                )}
              >
                {statusMessage.text}
              </div>
            )}

            <Button
              type="submit"
              size="lg"
              className="w-full"
              loading={loading}
              disabled={!supabaseEnabled}
            >
              {forgotMode ? (
                <>
                  <KeyRound className="h-4 w-4" />
                  Send Reset Link
                </>
              ) : (
                <>
                  <Mail className="h-4 w-4" />
                  {tab === "login" ? "Sign In with Email" : "Create Free Account"}
                </>
              )}
            </Button>

            {forgotMode && (
              <Button
                type="button"
                variant="ghost"
                className="w-full"
                onClick={() => {
                  setForgotMode(false);
                  setStatusMessage(null);
                }}
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Sign In
              </Button>
            )}
          </form>

          <p className="text-center text-xs text-ink-muted pt-1 border-t border-border-subtle">
            Want to test before registering?{" "}
            <Link
              href="/studio"
              className="text-[var(--accent-link)] hover:underline font-medium"
            >
              Try Prompt Studio free
            </Link>
          </p>
        </div>
      </FloatingWindow>
    </div>
  );
}
