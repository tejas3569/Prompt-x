"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CheckCircle2, KeyRound, Sparkles } from "lucide-react";
import { PasswordInputWithToggle } from "@/components/auth/PasswordStrengthChecklist";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { useApp } from "@/components/providers/AppProviders";
import { Button } from "@/components/ui/Button";
import { FloatingWindow } from "@/components/ui/MotionPrimitives";
import { validateStrongPassword } from "@/lib/security/validation";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils/cn";

export default function ResetPasswordPage() {
  const router = useRouter();
  const { user, authLoading, toast } = useApp();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const passwordStatus = useMemo(
    () => validateStrongPassword(password),
    [password]
  );

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!passwordStatus.valid) {
      setErrorMsg(
        passwordStatus.error ??
          "Please choose a stronger password meeting all requirements."
      );
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg("Passwords do not match.");
      return;
    }

    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setErrorMsg("Supabase is not configured.");
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      setDone(true);
      toast("Password updated successfully!", "success");
      setTimeout(() => {
        router.push("/studio");
        router.refresh();
      }, 1400);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Unable to update password. Please request a fresh reset link."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-4 py-12">
      <div className="mb-6 flex flex-col items-center text-center space-y-2">
        <BrandLogo />
        <h1 className="text-2xl font-bold tracking-tight text-ink pt-2">
          Set a new password
        </h1>
        <p className="text-sm text-ink-secondary">
          Choose a strong new password for your PromptX AI account.
        </p>
      </div>

      <FloatingWindow title="Set New Password" animateIn={false}>
        <div className="p-6 space-y-5">
          {done ? (
            <div className="text-center space-y-4 py-3">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-500">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <div className="space-y-1">
                <p className="text-base font-semibold text-ink">
                  Password updated!
                </p>
                <p className="text-xs text-ink-secondary">
                  Redirecting you to Prompt Studio...
                </p>
              </div>
              <Link href="/studio">
                <Button className="w-full">
                  <Sparkles className="h-4 w-4" />
                  Open Prompt Studio
                </Button>
              </Link>
            </div>
          ) : !authLoading && !user ? (
            <div className="text-center space-y-4 py-2">
              <p className="text-sm text-ink-secondary leading-relaxed">
                This password reset link is missing or expired. Request a new
                reset email from the Sign In page.
              </p>
              <Link href="/auth">
                <Button className="w-full">Back to Sign In</Button>
              </Link>
            </div>
          ) : (
            <form onSubmit={handleUpdatePassword} className="space-y-4">
              <PasswordInputWithToggle
                id="new-password"
                label="New Password"
                value={password}
                onChange={setPassword}
                placeholder="Create a strong password (e.g., X9#kL!2pQ)"
                minLength={8}
                showChecklist
              />

              <PasswordInputWithToggle
                id="confirm-password"
                label="Confirm New Password"
                value={confirmPassword}
                onChange={setConfirmPassword}
                placeholder="Re-enter your new password"
                minLength={8}
              />

              {errorMsg && (
                <div
                  className={cn(
                    "rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed border-rose-500/35 bg-rose-500/10 text-rose-600 dark:text-rose-300"
                  )}
                >
                  {errorMsg}
                </div>
              )}

              <Button
                type="submit"
                size="lg"
                className="w-full"
                loading={loading || authLoading}
              >
                <KeyRound className="h-4 w-4" />
                Update Password
              </Button>
            </form>
          )}
        </div>
      </FloatingWindow>
    </div>
  );
}
