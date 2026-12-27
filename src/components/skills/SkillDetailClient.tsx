"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { isSafeHttpUrl } from "@/lib/security/skill-validation";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Download,
  ExternalLink,
  FileArchive,
  Gauge,
  Heart,
  History,
  RotateCcw,
  Save,
  ShieldAlert,
  Trash2,
  Wand2,
} from "lucide-react";
import { useApp } from "@/components/providers/AppProviders";
import {
  downloadSkillMarkdownFile,
  downloadSkillZipBundle,
  SafeSkillMarkdownPreview,
} from "@/components/skills/SkillPreviewRenderer";
import { SkillLogo } from "@/components/skills/SkillLogo";
import {
  QualityScoreRing,
  SafetyStatusBadge,
} from "@/components/skills/SkillQualityBadge";
import { scanSkillSafety } from "@/lib/skills/parser";
import { evaluateSkillQualityDeterministic } from "@/lib/skills/quality";
import { BotEmptyPanel } from "@/components/motion/BotEmptyPanel";
import { CopyMorph } from "@/components/motion/CopyMorph";
import { Badge } from "@/components/ui/Badge";
import { Button, buttonVariants } from "@/components/ui/Button";
import { Input, Select, Textarea } from "@/components/ui/FormControls";
import { FloatingWindow } from "@/components/ui/MotionPrimitives";
import { Skeleton } from "@/components/ui/Skeleton";
import { TypewriterSplitText } from "@/components/ui/TypewriterText";
import {
  SKILL_CATEGORIES,
  SKILL_TARGET_AGENTS,
} from "@/lib/constants/skill-config";
import { copyTextToClipboard } from "@/lib/utils/export";
import { safeJsonFetch } from "@/lib/utils/safe-fetch";
import type {
  SkillwickSkill,
  SkillQualityReport,
  SkillTargetAgent,
  SkillVersionRecord,
} from "@/types/skill";

export function SkillDetailClient({ id }: { id: string }) {
  const router = useRouter();
  const { user, toast } = useApp();

  const [skill, setSkill] = useState<SkillwickSkill | null>(null);
  const [versions, setVersions] = useState<SkillVersionRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Editable draft state
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("General");
  const [targetAgent, setTargetAgent] = useState<SkillTargetAgent>("Universal");
  const [skillMd, setSkillMd] = useState("");
  const [changeNote, setChangeNote] = useState("");

  const [saving, setSaving] = useState(false);
  const [copied, setCopied] = useState(false);
  const [runningTool, setRunningTool] = useState<"analyze" | "improve" | null>(
    null
  );
  const [qualityReport, setQualityReport] = useState<SkillQualityReport | null>(
    null
  );

  useEffect(() => {
    let active = true;
    async function hydrate() {
      if (!user) {
        await Promise.resolve();
        if (active) setLoading(false);
        return;
      }
      try {
        const res = await safeJsonFetch<{
          skill?: SkillwickSkill;
          versions?: SkillVersionRecord[];
        }>(`/api/skills/${encodeURIComponent(id)}`);
        if (!active) return;
        if (!res.ok || !res.data.skill) {
          setError(res.ok ? "Unable to load skill." : res.error);
          return;
        }
        const loaded = res.data.skill;
        setSkill(loaded);
        setVersions(res.data.versions ?? []);
        setName(loaded.name);
        setDescription(loaded.description);
        setCategory(loaded.category);
        setTargetAgent((loaded.target_agent as SkillTargetAgent) || "Universal");
        setSkillMd(loaded.skill_md);
      } finally {
        if (active) setLoading(false);
      }
    }
    void hydrate();
    return () => {
      active = false;
    };
  }, [id, user]);

  const handleSaveChanges = async () => {
    if (!skill) return;
    setSaving(true);
    try {
      const res = await safeJsonFetch<{
        skill?: SkillwickSkill;
        versions?: SkillVersionRecord[];
      }>(`/api/skills/${skill.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          description: description.trim(),
          category,
          target_agent: targetAgent,
          skill_md: skillMd,
          change_note: changeNote.trim() || "Manual editor update",
        }),
      });
      if (!res.ok || !res.data.skill) {
        toast(res.ok ? "Failed to update skill." : res.error, "error");
        return;
      }

      setSkill(res.data.skill);
      setVersions(res.data.versions ?? []);
      setChangeNote("");
      toast(`Saved version v${res.data.skill.version_number}!`, "success");
    } finally {
      setSaving(false);
    }
  };

  const handleRestoreVersion = async (versionId: string) => {
    if (!skill) return;
    setSaving(true);
    try {
      const res = await safeJsonFetch<{
        skill?: SkillwickSkill;
        versions?: SkillVersionRecord[];
      }>(`/api/skills/${skill.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ restore_version_id: versionId }),
      });
      if (!res.ok || !res.data.skill) {
        toast(res.ok ? "Failed to restore version." : res.error, "error");
        return;
      }

      const restored = res.data.skill;
      setSkill(restored);
      setVersions(res.data.versions ?? []);
      setName(restored.name);
      setDescription(restored.description);
      setSkillMd(restored.skill_md);
      toast(`Restored snapshot into v${restored.version_number}!`, "success");
    } finally {
      setSaving(false);
    }
  };

  const handleToggleFavorite = async () => {
    if (!skill) return;
    const res = await safeJsonFetch<{ skill?: SkillwickSkill }>(
      `/api/skills/${skill.id}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ is_favorite: !skill.is_favorite }),
      }
    );
    if (!res.ok || !res.data.skill) {
      toast(res.ok ? "Could not update favorite state." : res.error, "error");
      return;
    }
    setSkill(res.data.skill);
    toast(
      res.data.skill.is_favorite ? "Added to favorites." : "Removed from favorites.",
      "info"
    );
  };

  const handleDelete = async () => {
    if (!skill) return;
    const res = await safeJsonFetch(`/api/skills/${skill.id}`, { method: "DELETE" });
    if (res.ok) {
      toast("Skill deleted.", "info");
      router.push("/skills");
    } else {
      toast(res.error, "error");
    }
  };

  const handleQuickTool = async (action: "analyze" | "improve") => {
    setRunningTool(action);
    try {
      const res = await safeJsonFetch<{
        result?: SkillQualityReport & { improvedSkillMd?: string };
      }>("/api/skills/tools", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action,
          name: name || "Skillwick Skill",
          skillMd,
          targetAgent,
        }),
      });
      if (!res.ok) {
        toast(res.error, "error");
        return;
      }
      if (action === "analyze" && res.data.result) {
        setQualityReport(res.data.result as SkillQualityReport);
        toast("Quality score calculated.", "success");
      } else {
        const improved = String(res.data.result?.improvedSkillMd ?? "").trim();
        if (improved) {
          setSkillMd(improved);
          setChangeNote("Applied AI Skill Improver enhancements");
          toast("Applied AI improvements to draft. Click Save to commit version.", "success");
        }
      }
    } finally {
      setRunningTool(null);
    }
  };

  const handleCopy = async () => {
    const ok = await copyTextToClipboard(skillMd);
    if (ok) {
      setCopied(true);
      toast("Copied SKILL.md to clipboard", "info");
      setTimeout(() => setCopied(false), 1800);
    } else {
      toast("Clipboard unavailable. Select and copy manually.", "error");
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8 space-y-6">
        <Skeleton className="h-10 w-64" />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <Skeleton className="lg:col-span-6 h-[500px] rounded-2xl" />
          <Skeleton className="lg:col-span-6 h-[500px] rounded-2xl" />
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12">
        <BotEmptyPanel
          botType="droid"
          botColor="#EA580C"
          headphones
          botLabel="Skill editor bot"
          frameCaption="Skill Editor"
          title="Sign in to open saved skills"
          description="Sign in to open, edit, version, and manage saved skills in your Skillwick library."
          actions={
            <Link href="/auth" className={buttonVariants()}>
              Sign in
            </Link>
          }
        />
      </div>
    );
  }

  if (error || !skill) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12">
        <BotEmptyPanel
          botType="mech"
          botColor="#38BDF8"
          botLabel="Skill lookup bot"
          frameCaption="Not Found"
          title="Skill unavailable"
          description={error ?? "We couldn't find that saved skill."}
          actions={
            <Link href="/skills" className={buttonVariants({ variant: "outline" })}>
              Back to Skills Hub
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
      {/* Top Toolbar */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1.5">
          <Link
            href="/skills"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#CC5500]/55 bg-[#CC5500]/15 px-3 py-1.5 text-xs font-semibold text-[#CC5500] hover:bg-[#CC5500]/25 hover:border-[#CC5500] transition-colors shadow-sm shadow-[#CC5500]/15 w-fit"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Skills Hub
          </Link>
          <div className="flex flex-wrap items-center gap-2.5">
            <SkillLogo
              slug={skill.slug}
              category={skill.category}
              name={skill.name}
              size="md"
            />
            <h1 className="text-2xl font-bold text-ink">
              <TypewriterSplitText
                prefix=""
                highlight={skill.name}
                highlightClassName="font-[family-name:var(--font-editorial)] italic font-normal text-[#F97316] tracking-normal"
                inline
                showUnderline
                underlineColorClass="bg-[#EA580C]"
                charDelayMs={24}
                startDelayMs={60}
              />
            </h1>
            <Badge variant="accent">v{skill.version_number}</Badge>
            <Badge variant="outline">{skill.origin_type.replace("_", " ")}</Badge>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => void handleToggleFavorite()}
          >
            <Heart
              className={`h-3.5 w-3.5 ${skill.is_favorite ? "text-[#CC5500]" : ""}`}
              fill={skill.is_favorite ? "currentColor" : "none"}
            />
            {skill.is_favorite ? "Favorited" : "Favorite"}
          </Button>
          <Button
            size="sm"
            variant="outline"
            loading={runningTool === "analyze"}
            onClick={() => void handleQuickTool("analyze")}
          >
            <Gauge className="h-3.5 w-3.5" />
            Score Quality
          </Button>
          <Button
            size="sm"
            variant="outline"
            loading={runningTool === "improve"}
            onClick={() => void handleQuickTool("improve")}
          >
            <Wand2 className="h-3.5 w-3.5" />
            AI Improve
          </Button>
          <Button size="sm" variant="outline" onClick={() => void handleCopy()}>
            <CopyMorph copied={copied} idleLabel="Copy" copiedLabel="Copied!" />
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => downloadSkillMarkdownFile(name, skillMd)}
          >
            <Download className="h-3.5 w-3.5" />
            SKILL.md
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() =>
              downloadSkillZipBundle({
                name,
                slug: skill.slug,
                skillMd,
                supportingFiles: skill.supporting_files ?? [],
                attributionText: skill.attribution_text,
                originalLicense: skill.original_license,
                originalUrl: skill.original_source_url,
              })
            }
          >
            <FileArchive className="h-3.5 w-3.5" />
            Export ZIP
          </Button>
          <Button size="sm" variant="danger" onClick={() => void handleDelete()}>
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>

      {/* Attribution & Safety Notices */}
      {(skill.attribution_text || (skill.safety_warnings?.length ?? 0) > 0) && (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {skill.attribution_text && (
            <div className="rounded-2xl border border-border-subtle bg-surface p-4 text-xs text-ink-secondary flex items-center justify-between gap-3">
              <span>{skill.attribution_text}</span>
              {skill.original_source_url && isSafeHttpUrl(skill.original_source_url) && (
                <a
                  href={skill.original_source_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#CC5500] hover:underline shrink-0"
                >
                  Source
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          )}

          {(skill.safety_warnings?.length ?? 0) > 0 && (
            <div className="rounded-2xl border border-amber-500/35 bg-amber-500/10 p-4 text-xs text-amber-200 flex items-start gap-2">
              <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" />
              <div>
                <strong>Safety Advisory:</strong> {skill.safety_warnings.join(" ")}
              </div>
            </div>
          )}
        </div>
      )}

          {(() => {
            const activeQuality =
              qualityReport ??
              (skillMd.trim()
                ? evaluateSkillQualityDeterministic(
                    name || skill?.name || "skill",
                    skillMd,
                    targetAgent
                  )
                : null);
            const activeWarnings = skillMd.trim()
              ? scanSkillSafety(skillMd)
              : skill.safety_warnings;
            if (!activeQuality) return null;
            return (
              <FloatingWindow
                showDots={false}
                animateIn={false}
                title={
                  qualityReport
                    ? "AI Quality Score & Safety Breakdown"
                    : "Live Quality Score & Safety Breakdown"
                }
              >
                <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
                  <div className="flex items-center gap-3.5">
                    <QualityScoreRing
                      score={activeQuality.overallScore}
                      size="md"
                    />
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono font-semibold text-ink">
                          {activeQuality.overallScore}/100
                        </span>
                        <SafetyStatusBadge warnings={activeWarnings} />
                      </div>
                      <p className="text-ink-secondary">
                        {activeQuality.recommendations[0] ??
                          "Well-structured SKILL.md specification."}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(activeQuality.dimensions).map(([k, v]) => (
                      <Badge key={k} variant="outline">
                        {k}: {v}
                      </Badge>
                    ))}
                  </div>
                </div>
              </FloatingWindow>
            );
          })()}

      {/* Main Split Editor & Preview */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <FloatingWindow
          highlighted
          animateIn={false}
          title="SKILL.md Editor"
          className="lg:col-span-6"
        >
          <div className="p-5 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Input
                label="Skill Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <Select
                label="Target Agent"
                value={targetAgent}
                onChange={(e) => setTargetAgent(e.target.value as SkillTargetAgent)}
              >
                {SKILL_TARGET_AGENTS.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.label}
                  </option>
                ))}
              </Select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Select
                label="Category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {SKILL_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </Select>
              <Input
                label="Version Change Note"
                placeholder="e.g., Added verification steps"
                value={changeNote}
                onChange={(e) => setChangeNote(e.target.value)}
              />
            </div>

            <Textarea
              label="Description"
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            <Textarea
              label="SKILL.md Markdown"
              rows={18}
              className="font-mono text-xs"
              value={skillMd}
              onChange={(e) => setSkillMd(e.target.value)}
            />

            <Button className="w-full" loading={saving} onClick={handleSaveChanges}>
              <Save className="h-4 w-4" />
              Save New Version (v{skill.version_number + 1})
            </Button>
          </div>
        </FloatingWindow>

        <div className="lg:col-span-6 space-y-6">
          <FloatingWindow animateIn={false} title="Rendered Preview">
            <div className="p-5 max-h-[540px] overflow-y-auto">
              <SafeSkillMarkdownPreview content={skillMd} />
            </div>
          </FloatingWindow>

          <FloatingWindow
            animateIn={false}
            title="Skill Version History"
            badge={<Badge variant="outline">{versions.length} snapshots</Badge>}
          >
            <div className="divide-y divide-border-subtle max-h-72 overflow-y-auto">
              {versions.length === 0 ? (
                <div className="p-4 text-xs text-ink-muted">
                  No historical snapshots recorded yet.
                </div>
              ) : (
                versions.map((v) => (
                  <div
                    key={v.id}
                    className="p-3.5 flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="space-y-0.5">
                      <div className="font-medium text-ink flex items-center gap-2">
                        <History className="h-3.5 w-3.5 text-[#CC5500]" />
                        v{v.version_number}: {v.name}
                      </div>
                      <div className="text-ink-muted">
                        {v.change_note || "Snapshot"} &middot;{" "}
                        {new Date(v.created_at).toLocaleString()}
                      </div>
                    </div>
                    {v.version_number !== skill.version_number && (
                      <Button
                        size="sm"
                        variant="outline"
                        disabled={saving}
                        onClick={() => void handleRestoreVersion(v.id)}
                      >
                        <RotateCcw className="h-3 w-3" />
                        Restore
                      </Button>
                    )}
                  </div>
                ))
              )}
            </div>
          </FloatingWindow>
        </div>
      </div>
    </div>
  );
}
