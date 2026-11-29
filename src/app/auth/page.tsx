"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertTriangle, CheckCircle2, Lock, Mail, Sparkles } from "lucide-react";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { useApp } from "@/components/providers/AppProviders";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/FormControls";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils/cn";

export default function AuthPage() {
  const router = useRouter();
  const { user, supabaseEnabled, signOut, toast } = useApp();

  const [tab, setTab] = useState<"login" | "signup">("login");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [oauthLoading, setOauthLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "error" | "success";
    text: string;
  } | null>(null);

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

  const handleGoogleLogin = async () => {
    const supabase = createSupabaseBrowserClient();
    if (!supabase) return;

    setOauthLoading(true);
    setStatusMessage(null);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth/callback?next=/studio`,
        },
      });
      if (error) throw error;
    } catch (err) {
      setStatusMessage({
        type: "error",
        text:
          err instanceof Error
            ? err.message
            : "Unable to initiate Google sign-in. Ensure Google OAuth is enabled in Supabase.",
      });
      setOauthLoading(false);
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
            <Link href="/studio" className="text-indigo-500 underline font-medium">
              use Prompt Studio as a guest
            </Link>
            .
          </p>
        </div>
      )}

      <Card className="p-6 space-y-5">
        <div className="grid grid-cols-2 gap-1 rounded-xl bg-elevated p-1 border border-border-subtle">
          <button
            type="button"
            onClick={() => {
              setTab("login");
              setStatusMessage(null);
            }}
            className={cn(
              "rounded-lg py-2 text-sm font-medium transition-colors cursor-pointer",
              tab === "login"
                ? "bg-surface text-ink shadow-sm"
                : "text-ink-secondary hover:text-ink"
            )}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => {
              setTab("signup");
              setStatusMessage(null);
            }}
            className={cn(
              "rounded-lg py-2 text-sm font-medium transition-colors cursor-pointer",
              tab === "signup"
                ? "bg-surface text-ink shadow-sm"
                : "text-ink-secondary hover:text-ink"
            )}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {tab === "signup" && (
            <Input
              label="Full Name"
              type="text"
              placeholder="Alex Rivera"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
          )}

          <Input
            label="Email Address"
            type="email"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <Input
            label="Password"
            type="password"
            placeholder="At least 6 characters"
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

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

        <div className="relative flex items-center py-1">
          <div className="flex-grow border-t border-border-subtle" />
          <span className="mx-3 text-[11px] uppercase tracking-wider text-ink-muted">
            or continue with
          </span>
          <div className="flex-grow border-t border-border-subtle" />
        </div>

        <Button
          type="button"
          variant="outline"
          className="w-full"
          loading={oauthLoading}
          disabled={!supabaseEnabled}
          onClick={() => void handleGoogleLogin()}
        >
          <Lock className="h-4 w-4 text-indigo-500" />
          Continue with Google
        </Button>

        <p className="text-center text-xs text-ink-muted">
          Want to test before registering?{" "}
          <Link href="/studio" className="text-indigo-500 hover:underline font-medium">
            Try Prompt Studio free
          </Link>
        </p>
      </Card>
    </div>
  );
}
