"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  Mail,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { useApp } from "@/components/providers/AppProviders";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/FormControls";
import { FloatingWindow } from "@/components/ui/MotionPrimitives";
import { validateStrongPassword } from "@/lib/security/validation";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils/cn";

export default function AuthPage() {
  const router = useRouter();
  const { user, supabaseEnabled, signOut, toast } = useApp();

  const [tab, setTab] = useState<"login" | "signup">("login");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "error" | "success";
    text: string;
  } | null>(null);

  const passwordStatus = useMemo(
    () => validateStrongPassword(password),
    [password]
  );

  const passedRulesCount = useMemo(() => {
    const c = passwordStatus.checks;
    return [c.minLength, c.uppercase, c.lowercase, c.number, c.special].filter(
      Boolean
    ).length;
  }, [passwordStatus]);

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
        toast("Welcome back to PromptX AI!", "success");
        router.push("/studio");
        router.refresh();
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
          router.refresh();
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
      <div className="mx-auto w-full max-w-md px-4 py-16">
        <Card className="p-7 text-center space-y-5">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-500">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div className="space-y-1">
            <h1 className="text-xl font-bold text-ink">You are signed in</h1>
            <p className="text-sm text-ink-secondary">{user.email}</p>
          </div>
          <div className="flex flex-col gap-2.5">
            <Link href="/studio">
              <Button className="w-full">
                <Sparkles className="h-4 w-4" />
                Go to Prompt Studio
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button variant="outline" className="w-full">
                Open Dashboard
              </Button>
            </Link>
            <Button
              variant="ghost"
              className="w-full text-rose-500"
              onClick={async () => {
                await signOut();
                toast("Signed out.", "info");
              }}
            >
              Sign out
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-4 py-12">
      <div className="mb-6 flex flex-col items-center text-center space-y-2">
        <BrandLogo />
        <h1 className="text-2xl font-bold tracking-tight text-ink pt-2">
          {tab === "login" ? "Sign in to PromptX AI" : "Create your workspace"}
        </h1>
        <p className="text-sm text-ink-secondary">
          Save prompts, track favorites, and sync studio defaults securely.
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
            <Link href="/studio" className="text-blue-600 dark:text-blue-400 underline font-medium">
              use Prompt Studio as a guest
            </Link>
            .
          </p>
        </div>
      )}

      <FloatingWindow title="PromptX Account" animateIn={false}>
        <div className="p-6 space-y-5">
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
              <motion.span
                layoutId="auth-tab-pill"
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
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
              tab === "signup" ? "text-ink" : "text-ink-secondary hover:text-ink"
            )}
          >
            {tab === "signup" && (
              <motion.span
                layoutId="auth-tab-pill"
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 rounded-lg bg-surface shadow-sm -z-10"
              />
            )}
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <AnimatePresence initial={false}>
            {tab === "signup" && (
              <motion.div
                key="auth-fullname"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <Input
                  label="Full Name"
                  type="text"
                  placeholder="Alex Rivera"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
              </motion.div>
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

          <div className="space-y-2">
            <label
              htmlFor="auth-password"
              className="block text-xs font-medium uppercase tracking-wider text-ink-secondary"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="auth-password"
                type={showPassword ? "text" : "password"}
                placeholder={
                  tab === "signup"
                    ? "Create a strong password (e.g., X9#kL!2pQ)"
                    : "Enter your password"
                }
                minLength={tab === "signup" ? 8 : 1}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full h-10 rounded-xl border border-border-subtle bg-elevated/60 pl-3.5 pr-10 text-sm text-ink placeholder:text-ink-muted transition-colors focus:border-border-strong focus:bg-surface focus:outline-none focus:ring-2 focus:ring-zinc-500/25"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink transition-colors cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>

            <AnimatePresence initial={false}>
              {tab === "signup" && (
                <motion.div
                  key="auth-password-rules"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="rounded-xl border border-border-subtle bg-elevated/40 p-3 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 font-medium text-ink-secondary">
                    <ShieldCheck className="h-3.5 w-3.5 text-ink-muted" />
                    Strong Password Requirements
                  </span>
                  <span
                    className={cn(
                      "font-semibold",
                      passwordStatus.valid
                        ? "text-emerald-500"
                        : passedRulesCount >= 3
                        ? "text-amber-500"
                        : "text-ink-muted"
                    )}
                  >
                    {passedRulesCount}/5
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-1 sm:grid-cols-2 text-[11px]">
                  {[
                    {
                      ok: passwordStatus.checks.minLength,
                      label: "8+ characters",
                    },
                    {
                      ok: passwordStatus.checks.uppercase,
                      label: "Uppercase (A-Z)",
                    },
                    {
                      ok: passwordStatus.checks.lowercase,
                      label: "Lowercase (a-z)",
                    },
                    {
                      ok: passwordStatus.checks.number,
                      label: "Number (0-9)",
                    },
                    {
                      ok: passwordStatus.checks.special,
                      label: "Special char (!@#$)",
                    },
                  ].map((rule) => (
                    <div
                      key={rule.label}
                      className={cn(
                        "flex items-center gap-1.5",
                        rule.ok
                          ? "text-emerald-600 dark:text-emerald-400"
                          : "text-ink-muted"
                      )}
                    >
                      {rule.ok ? (
                        <Check className="h-3 w-3 shrink-0" />
                      ) : (
                        <X className="h-3 w-3 shrink-0" />
                      )}
                      <span>{rule.label}</span>
                    </div>
                  ))}
                </div>
              </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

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
            <Mail className="h-4 w-4" />
            {tab === "login" ? "Sign In with Email" : "Create Free Account"}
          </Button>
        </form>

        <p className="text-center text-xs text-ink-muted pt-1 border-t border-border-subtle">
          Want to test before registering?{" "}
          <Link href="/studio" className="text-blue-600 dark:text-blue-400 hover:underline font-medium">
            Try Prompt Studio free
          </Link>
        </p>
        </div>
      </FloatingWindow>
    </div>
  );
}
