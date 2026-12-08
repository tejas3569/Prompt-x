"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Check, Eye, EyeOff, ShieldCheck, X } from "lucide-react";
import { MOTION_DURATIONS, MOTION_EASE } from "@/lib/motion";
import { validateStrongPassword } from "@/lib/security/validation";
import { cn } from "@/lib/utils/cn";

export function PasswordStrengthChecklist({ password }: { password: string }) {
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

  return (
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
          { ok: passwordStatus.checks.minLength, label: "8+ characters" },
          { ok: passwordStatus.checks.uppercase, label: "Uppercase (A-Z)" },
          { ok: passwordStatus.checks.lowercase, label: "Lowercase (a-z)" },
          { ok: passwordStatus.checks.number, label: "Number (0-9)" },
          { ok: passwordStatus.checks.special, label: "Special char (!@#$)" },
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
  );
}

export function PasswordInputWithToggle({
  id,
  label,
  value,
  onChange,
  placeholder,
  minLength,
  required = true,
  rightHeaderSlot,
  showChecklist = false,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  minLength?: number;
  required?: boolean;
  rightHeaderSlot?: React.ReactNode;
  showChecklist?: boolean;
}) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor={id}
          className="block text-xs font-medium uppercase tracking-wider text-ink-secondary"
        >
          {label}
        </label>
        {rightHeaderSlot}
      </div>
      <div className="relative">
        <input
          id={id}
          type={visible ? "text" : "password"}
          placeholder={placeholder}
          minLength={minLength}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          className="w-full h-10 rounded-xl border border-border-subtle bg-elevated/60 pl-3.5 pr-10 text-sm text-ink placeholder:text-ink-muted transition-colors focus:border-border-strong focus:bg-surface focus:outline-none focus:ring-2 focus:ring-zinc-500/25"
        />
        <button
          type="button"
          onClick={() => setVisible((prev) => !prev)}
          aria-label={visible ? "Hide password" : "Show password"}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink transition-colors cursor-pointer"
        >
          {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>

      <AnimatePresence initial={false}>
        {showChecklist && (
          <m.div
            key={`${id}-checklist`}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: MOTION_DURATIONS.fast, ease: MOTION_EASE }}
          >
            <PasswordStrengthChecklist password={value} />
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
