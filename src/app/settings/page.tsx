"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Save, Shield, User as UserIcon } from "lucide-react";
import { useApp } from "@/components/providers/AppProviders";
import { GooeyPills } from "@/components/motion/GooeyPills";
import { LiquidMetalButton } from "@/components/motion/LiquidMetalCta";
import { SkillwickBotAvatar } from "@/components/motion/SkillwickBotAvatar";
import { Badge } from "@/components/ui/Badge";
import { Button, buttonVariants } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { Input, Select } from "@/components/ui/FormControls";
import { FadeIn } from "@/components/ui/MotionPrimitives";
import { TypewriterSplitText } from "@/components/ui/TypewriterText";
import {
  AI_PLATFORMS,
  ENHANCEMENT_MODES,
  OUTPUT_DETAIL_LEVELS,
} from "@/lib/constants/prompt-config";
import type {
  AIPlatformTarget,
  EnhancementMode,
  OutputDetailLevel,
} from "@/types/prompt";

export default function SettingsPage() {
  const { user, supabaseEnabled, toast } = useApp();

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
      })
      .finally(() => {
        if (!cancelled) setLoadingProfile(false);
      });

    return () => {
      cancelled = true;
    };
  }, [supabaseEnabled, user]);

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !supabaseEnabled) {
      toast("Sign in to sync profile settings.", "info");
      return;
    }

    setSaving(true);
    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: fullName.trim(),
          theme_preference: "dark",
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
      <div className="flex items-center gap-3.5">
        <SkillwickBotAvatar type="clover" color="#EA580C" size={36} state="default" glasses="round" label="Settings bot" />
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
            <TypewriterSplitText
              prefix="Account "
              highlight="Settings"
              highlightClassName="font-[family-name:var(--font-editorial)] italic font-normal text-[#F97316] tracking-normal"
              inline
              showUnderline
              underlineColorClass="bg-[#EA580C]"
              charDelayMs={32}
              startDelayMs={60}
            />
          </h1>
          <p className="text-sm text-ink-secondary mt-0.5">
            Manage default studio configuration, profile details, and privacy controls.
          </p>
        </div>
      </div>

      <form onSubmit={handleSaveSettings} className="space-y-6">
        {/* Profile Settings */}
        <FadeIn delay={0.04}>
          <Card className="shadow-lg shadow-black/30">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle className="flex items-center gap-2">
                  <UserIcon className="h-4 w-4 text-ink-muted" />
                  Profile &amp; Studio Defaults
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
                    Account preferences are available when signed in.
                  </p>
                  <Link
                    href="/auth"
                    className={buttonVariants({ size: "sm", variant: "outline" })}
                  >
                    Sign in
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

                    <div className="space-y-1.5">
                      <span className="block text-xs font-medium uppercase tracking-wider text-ink-secondary">
                        Default Detail
                      </span>
                      <GooeyPills<OutputDetailLevel>
                        items={OUTPUT_DETAIL_LEVELS.map((d) => ({
                          id: d.id,
                          label: d.label,
                        }))}
                        activeId={defaultDetail}
                        onSelect={setDefaultDetail}
                        fill="#EA580C"
                        radius={8}
                        className="rounded-xl border border-border-subtle bg-elevated/60 p-1"
                        itemsClassName="grid grid-cols-3 gap-1"
                        buttonClassName="w-full rounded-lg py-1.5 text-xs font-medium"
                      />
                    </div>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </FadeIn>

        {/* Privacy Controls */}
        <FadeIn delay={0.08}>
          <Card className="shadow-lg shadow-black/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-ink-muted" />
                Privacy Controls
              </CardTitle>
              <CardDescription>
                Control how Skillwick AI handles prompt history and personal records.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={saveHistoryEnabled}
                  onChange={(e) => setSaveHistoryEnabled(e.target.checked)}
                  disabled={!user}
                  className="mt-1 h-4 w-4 rounded border-border-strong accent-[#CC5500]"
                />
                <div>
                  <div className="text-sm font-medium text-ink">
                    Automatically save enhanced prompts to personal history
                  </div>
                  <p className="text-xs text-ink-secondary mt-0.5 leading-relaxed">
                    When disabled, enhancements are returned directly to your browser
                    without storing prompt text unless you explicitly click Save.
                  </p>
                </div>
              </label>

              <p className="text-xs text-ink-muted border-t border-border-subtle pt-3">
                Row Level Security ensures only your authenticated account can read or
                delete your saved prompts. You can delete any individual prompt anytime
                from the{" "}
                <Link
                  href="/dashboard"
                  className="text-[var(--accent-link)] hover:underline"
                >
                  Dashboard
                </Link>
                .
              </p>
            </CardContent>
          </Card>
        </FadeIn>

        {user && (
          <div className="flex justify-end">
            <LiquidMetalButton borderRadius={12}>
              <Button type="submit" size="lg" loading={saving}>
                <Save className="h-4 w-4" />
                Save Preferences
              </Button>
            </LiquidMetalButton>
          </div>
        )}
      </form>
    </div>
  );
}
