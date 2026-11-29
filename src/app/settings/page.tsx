"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Monitor, Moon, Save, Shield, Sun, User as UserIcon } from "lucide-react";
import { useApp, type ThemeMode } from "@/components/providers/AppProviders";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { Input, Select } from "@/components/ui/FormControls";
import { FadeIn } from "@/components/ui/MotionPrimitives";
import {
  AI_PLATFORMS,
  ENHANCEMENT_MODES,
  OUTPUT_DETAIL_LEVELS,
} from "@/lib/constants/prompt-config";
import { cn } from "@/lib/utils/cn";
import type {
  AIPlatformTarget,
  EnhancementMode,
  OutputDetailLevel,
} from "@/types/prompt";

export default function SettingsPage() {
  const { theme, setTheme, user, supabaseEnabled, toast } = useApp();

  const [fullName, setFullName] = useState("");
  const [defaultMode, setDefaultMode] = useState<EnhancementMode>("professional");
  const [defaultPlatform, setDefaultPlatform] =
    useState<AIPlatformTarget>("universal");
  const [defaultDetail, setDefaultDetail] =
    useState<OutputDetailLevel>("balanced");
  const [saveHistoryEnabled, setSaveHistoryEnabled] = useState(true);
  const [loadingProfile, setLoadingProfile] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!user || !supabaseEnabled) return;
    let cancelled = false;

    fetch("/api/profile")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data?.profile) return;
        const p = data.profile;
        setFullName(p.full_name ?? "");
        if (p.default_mode) setDefaultMode(p.default_mode as EnhancementMode);
        if (p.default_platform)
          setDefaultPlatform(p.default_platform as AIPlatformTarget);
        if (p.default_detail)
          setDefaultDetail(p.default_detail as OutputDetailLevel);
        if (typeof p.save_history_enabled === "boolean") {
          setSaveHistoryEnabled(p.save_history_enabled);
        }
        if (p.theme_preference) {
          setTheme(p.theme_preference as ThemeMode);
        }
      })
      .finally(() => {
        if (!cancelled) setLoadingProfile(false);
      });

    return () => {
      cancelled = true;
    };
  }, [setTheme, supabaseEnabled, user]);

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !supabaseEnabled) {
      toast("Theme updated locally. Sign in to sync profile settings.", "info");
      return;
    }

    setSaving(true);
    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: fullName.trim(),
          theme_preference: theme,
          default_mode: defaultMode,
          default_platform: defaultPlatform,
          default_detail: defaultDetail,
          save_history_enabled: saveHistoryEnabled,
        }),
      });
      if (!res.ok) throw new Error("Failed to save settings");
      toast("Preferences saved to your account.", "success");
    } catch {
      toast("Unable to save settings.", "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
          Settings
        </h1>
        <p className="text-sm text-ink-secondary mt-1">
          Manage appearance, default studio configuration, profile, and privacy controls.
        </p>
      </div>

      <form onSubmit={handleSaveSettings} className="space-y-6">
        {/* Theme Settings */}
        <FadeIn delay={0.04}>
          <Card className="shadow-lg shadow-black/5 dark:shadow-black/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sun className="h-4 w-4 text-ink-muted" />
                Theme Appearance
              </CardTitle>
              <CardDescription>
                Choose between sleek charcoal dark mode, crisp light mode, or follow your OS.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-3">
                {(
                  [
                    { id: "dark", label: "Dark", icon: Moon },
                    { id: "light", label: "Light", icon: Sun },
                    { id: "system", label: "System", icon: Monitor },
                  ] as const
                ).map((opt) => {
                  const Icon = opt.icon;
                  const active = theme === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setTheme(opt.id);
                        toast(`Switched theme to ${opt.label}.`, "info");
                      }}
                      className={cn(
                        "relative z-0 flex items-center justify-center gap-2 rounded-xl border p-3 text-sm font-medium transition-colors cursor-pointer",
                        active
                          ? "border-border-strong text-ink"
                          : "border-border-subtle bg-elevated/30 text-ink-secondary hover:text-ink"
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="settings-theme-pill"
                          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute inset-0 rounded-xl bg-elevated -z-10"
                        />
                      )}
                      <Icon className="h-4 w-4" />
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </FadeIn>

        {/* Profile Settings */}
        <FadeIn delay={0.08}>
          <Card className="shadow-lg shadow-black/5 dark:shadow-black/30">
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <CardTitle className="flex items-center gap-2">
                <UserIcon className="h-4 w-4 text-ink-muted" />
                Profile & Account Preferences
              </CardTitle>
              {!user && <Badge variant="outline">Guest Session</Badge>}
            </div>
            <CardDescription>
              {user
                ? "Customize your profile details and default Prompt Studio settings."
                : "Sign in to sync profile and studio defaults across devices."}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {!user ? (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border-subtle bg-elevated/50 p-4">
                <p className="text-xs sm:text-sm text-ink-secondary">
                  Account preferences are available when signed in with Supabase Auth.
                </p>
                <Link href="/auth">
                  <Button size="sm" variant="outline">
                    Sign in
                  </Button>
                </Link>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Input
                    label="Full Name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    disabled={loadingProfile}
                    placeholder="Your display name"
                  />
                  <Input
                    label="Account Email"
                    value={user.email ?? ""}
                    disabled
                    helperText="Managed by Supabase Auth"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 pt-2">
                  <Select
                    label="Default Mode"
                    value={defaultMode}
                    onChange={(e) =>
                      setDefaultMode(e.target.value as EnhancementMode)
                    }
                    disabled={loadingProfile}
                  >
                    {ENHANCEMENT_MODES.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.label}
                      </option>
                    ))}
                  </Select>

                  <Select
                    label="Default Target AI"
                    value={defaultPlatform}
                    onChange={(e) =>
                      setDefaultPlatform(e.target.value as AIPlatformTarget)
                    }
                    disabled={loadingProfile}
                  >
                    {AI_PLATFORMS.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.label}
                      </option>
                    ))}
                  </Select>

                  <Select
                    label="Default Detail"
                    value={defaultDetail}
                    onChange={(e) =>
                      setDefaultDetail(e.target.value as OutputDetailLevel)
                    }
                    disabled={loadingProfile}
                  >
                    {OUTPUT_DETAIL_LEVELS.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.label}
                      </option>
                    ))}
                  </Select>
                </div>
              </>
            )}
          </CardContent>
        </Card>
        </FadeIn>

        {/* Privacy Controls */}
        <FadeIn delay={0.12}>
        <Card className="shadow-lg shadow-black/5 dark:shadow-black/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-ink-muted" />
              Privacy Controls
            </CardTitle>
            <CardDescription>
              Control how PromptX AI handles prompt history and personal records.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={saveHistoryEnabled}
                onChange={(e) => setSaveHistoryEnabled(e.target.checked)}
                disabled={!user}
                className="mt-1 h-4 w-4 rounded border-border-strong accent-blue-600"
              />
              <div>
                <div className="text-sm font-medium text-ink">
                  Automatically save enhanced prompts to personal history
                </div>
                <p className="text-xs text-ink-secondary mt-0.5 leading-relaxed">
                  When disabled, enhancements are returned directly to your browser
                  without storing prompt text in Supabase unless you explicitly click
                  Save.
                </p>
              </div>
            </label>

            <p className="text-xs text-ink-muted border-t border-border-subtle pt-3">
              Row Level Security ensures only your authenticated account can read or
              delete your saved prompts. You can delete any individual prompt anytime
              from the{" "}
              <Link href="/dashboard" className="text-blue-600 dark:text-blue-400 hover:underline">
                Dashboard
              </Link>
              .
            </p>
          </CardContent>
        </Card>
        </FadeIn>

        {user && (
          <div className="flex justify-end">
            <Button type="submit" size="lg" loading={saving}>
              <Save className="h-4 w-4" />
              Save Preferences
            </Button>
          </div>
        )}
      </form>
    </div>
  );
}
