"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Bookmark,
  Copy,
  FileCode2,
  Heart,
  Layers,
  Search,
  Sparkles,
  Trash2,
} from "lucide-react";
import { useApp } from "@/components/providers/AppProviders";
import { GooeyPills } from "@/components/motion/GooeyPills";
import { LiquidMetalButton } from "@/components/motion/LiquidMetalCta";
import { SkillwickBotAvatar } from "@/components/motion/SkillwickBotAvatar";
import { Badge } from "@/components/ui/Badge";
import { Button, buttonVariants } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Select } from "@/components/ui/FormControls";
import { FadeIn, StaggerCard, StaggerContainer } from "@/components/ui/MotionPrimitives";
import { Skeleton } from "@/components/ui/Skeleton";
import { PROMPT_CATEGORIES } from "@/lib/constants/prompt-config";
import { cn } from "@/lib/utils/cn";
import { copyTextToClipboard, downloadPromptFile } from "@/lib/utils/export";
import type { SavedPromptRecord } from "@/types/prompt";

export default function DashboardPage() {
  const { user, authLoading, supabaseEnabled, toast } = useApp();
  const [prompts, setPrompts] = useState<SavedPromptRecord[]>([]);
  const [fetchingPrompts, setFetchingPrompts] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | "saved" | "favorites">("all");
  const [category, setCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    if (authLoading || !user || !supabaseEnabled) {
      return;
    }

    let cancelled = false;
    fetch("/api/prompts?limit=100")
      .then(async (res) => {
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(
            (data as { error?: string }).error || `Failed (${res.status})`
          );
        }
        return data;
      })
      .then((data) => {
        if (!cancelled) {
          setLoadError(null);
          setPrompts((data.prompts ?? []) as SavedPromptRecord[]);
          setFetchingPrompts(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          const msg =
            err instanceof Error
              ? err.message
              : "Unable to load prompt library.";
          setLoadError(msg);
          setFetchingPrompts(false);
          toast(msg, "error");
        }
      });

    return () => {
      cancelled = true;
    };
  }, [authLoading, supabaseEnabled, toast, user]);

  const loading = fetchingPrompts;

  const stats = useMemo(() => {
    const total = prompts.length;
    const saved = prompts.filter((p) => p.is_saved).length;
    const favorites = prompts.filter((p) => p.is_favorite).length;
    const categories = new Set(prompts.map((p) => p.category)).size;
    return { total, saved, favorites, categories };
  }, [prompts]);

  const filteredPrompts = useMemo(() => {
    return prompts.filter((item) => {
      if (filter === "saved" && !item.is_saved) return false;
      if (filter === "favorites" && !item.is_favorite) return false;
      if (category !== "All" && item.category !== category) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          item.title.toLowerCase().includes(q) ||
          item.original_input.toLowerCase().includes(q) ||
          item.enhanced_prompt.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [category, filter, prompts, searchQuery]);

  const handleToggleFlags = async (
    item: SavedPromptRecord,
    nextSaved: boolean,
    nextFavorite: boolean
  ) => {
    try {
      const res = await fetch(`/api/prompts/${item.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          is_saved: nextSaved,
          is_favorite: nextFavorite,
        }),
      });
      if (!res.ok) throw new Error();
      setPrompts((prev) =>
        prev.map((p) =>
          p.id === item.id
            ? { ...p, is_saved: nextSaved, is_favorite: nextFavorite }
            : p
        )
      );
      toast("Prompt updated.", "success");
    } catch {
      toast("Failed to update prompt.", "error");
    }
  };

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    try {
      const res = await fetch(`/api/prompts/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      setPrompts((prev) => prev.filter((p) => p.id !== id));
      toast("Prompt deleted permanently.", "info");
    } catch {
      toast("Unable to delete prompt.", "error");
    } finally {
      setDeletingId(null);
    }
  };

  if (authLoading) {
    return (
      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-6">
        <Skeleton className="h-10 w-56" />
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <Skeleton className="h-28 rounded-2xl" />
          <Skeleton className="h-28 rounded-2xl" />
          <Skeleton className="h-28 rounded-2xl" />
          <Skeleton className="h-28 rounded-2xl" />
        </div>
        <Skeleton className="h-64 rounded-2xl" />
      </div>
    );
  }

  if (!supabaseEnabled || !user) {
    return (
      <div className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <Card className="p-8 text-center space-y-5">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#EA580C]/35 bg-[#07090B]">
            <SkillwickBotAvatar type="clover" color="#EA580C" size={38} state="default" glasses="round" label="Dashboard assistant" />
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-ink">
              {supabaseEnabled
                ? "Sign in to access your Dashboard"
                : "Supabase Database Setup Required for Saved History"}
            </h1>
            <p className="text-sm text-ink-secondary max-w-lg mx-auto leading-relaxed">
              {supabaseEnabled
                ? "Track your enhanced prompts, organize favorites, and revisit your saved library anytime."
                : "Prompt Studio works right away without a database. To unlock user authentication, saved prompts, and favorites, add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local and run supabase/schema.sql."}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            {supabaseEnabled && (
              <LiquidMetalButton borderRadius={12}>
                <Link href="/auth" className={buttonVariants({ size: "lg" })}>
                  Sign in / Create Account
                </Link>
              </LiquidMetalButton>
            )}
            <LiquidMetalButton borderRadius={12}>
              <Link
                href="/studio"
                className={buttonVariants({
                  size: "lg",
                  variant: supabaseEnabled ? "outline" : "primary",
                })}
              >
                <Sparkles className="h-4 w-4" />
                Open Prompt Studio
              </Link>
            </LiquidMetalButton>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3.5">
          <SkillwickBotAvatar type="clover" color="#EA580C" size={36} state="default" glasses="round" label="Dashboard bot" />
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
              Prompt Dashboard
            </h1>
            <p className="text-sm text-ink-secondary mt-0.5">
              Review recent enhancements, curated saves, and favorite prompt templates.
            </p>
          </div>
        </div>
        <LiquidMetalButton borderRadius={12}>
          <Link href="/studio" className={buttonVariants()}>
            <Sparkles className="h-4 w-4" />
            New Prompt in Studio
          </Link>
        </LiquidMetalButton>
      </div>

      {/* Stats */}
      <StaggerContainer className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StaggerCard>
          <Card className="h-full shadow-md shadow-black/5 dark:shadow-black/25">
            <CardHeader className="pb-2">
              <p className="text-xs font-medium uppercase tracking-wider text-ink-muted">
                Total Enhanced
              </p>
              <CardTitle className="text-2xl sm:text-3xl font-bold">
                {stats.total}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-ink-secondary">Recorded in your workspace</p>
            </CardContent>
          </Card>
        </StaggerCard>

        <StaggerCard>
          <Card className="h-full shadow-md shadow-black/5 dark:shadow-black/25">
            <CardHeader className="pb-2">
              <p className="text-xs font-medium uppercase tracking-wider text-ink-muted">
                Saved Prompts
              </p>
              <CardTitle className="text-2xl sm:text-3xl font-bold">
                {stats.saved}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-ink-secondary">Bookmarked for reuse</p>
            </CardContent>
          </Card>
        </StaggerCard>

        <StaggerCard>
          <Card className="h-full shadow-md shadow-black/5 dark:shadow-black/25">
            <CardHeader className="pb-2">
              <p className="text-xs font-medium uppercase tracking-wider text-ink-muted">
                Favorites
              </p>
              <CardTitle className="text-2xl sm:text-3xl font-bold">
                {stats.favorites}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-ink-secondary">Top-performing prompts</p>
            </CardContent>
          </Card>
        </StaggerCard>

        <StaggerCard>
          <Card className="h-full shadow-md shadow-black/5 dark:shadow-black/25">
            <CardHeader className="pb-2">
              <p className="text-xs font-medium uppercase tracking-wider text-ink-muted">
                Categories Used
              </p>
              <CardTitle className="text-2xl sm:text-3xl font-bold">
                {stats.categories}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-ink-secondary">Across {PROMPT_CATEGORIES.length} domains</p>
            </CardContent>
          </Card>
        </StaggerCard>
      </StaggerContainer>

      {/* Filters */}
      <FadeIn delay={0.08}>
        <div className="flex flex-col gap-3 rounded-2xl border border-border-subtle bg-surface p-4 md:flex-row md:items-center md:justify-between shadow-md shadow-black/5 dark:shadow-black/25">
        <GooeyPills<"all" | "saved" | "favorites">
          items={[
            { id: "all", label: `Recent (${stats.total})` },
            { id: "saved", label: `Saved (${stats.saved})` },
            { id: "favorites", label: `Favorites (${stats.favorites})` },
          ]}
          activeId={filter}
          onSelect={setFilter}
          fill="#EA580C"
          radius={10}
          className="block max-w-full rounded-xl border border-border-subtle bg-elevated/50 p-1"
          buttonClassName="rounded-[10px] px-3.5 py-2 text-xs sm:text-sm font-medium"
        />

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
            <input
              type="search"
              aria-label="Search prompts"
              placeholder="Search titles or content..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-10 w-full sm:w-64 rounded-xl border border-border-subtle bg-elevated/60 pl-9 pr-3 text-sm text-ink placeholder:text-ink-muted focus:border-border-strong focus:outline-none"
            />
          </div>
          <div className="w-full sm:w-48">
            <Select
              aria-label="Filter by category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="All">All Categories</option>
              {PROMPT_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </Select>
          </div>
        </div>
        </div>
      </FadeIn>

      {/* Prompt List */}
      {loadError ? (
        <Card className="p-6 border-rose-500/35 bg-rose-500/10 space-y-2">
          <h2 className="text-base font-semibold text-rose-600 dark:text-rose-300">
            Unable to load prompt library
          </h2>
          <p className="text-sm text-ink-secondary leading-relaxed">
            {loadError}
          </p>
        </Card>
      ) : loading ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Skeleton className="h-52 rounded-2xl" />
          <Skeleton className="h-52 rounded-2xl" />
        </div>
      ) : filteredPrompts.length === 0 ? (
        <Card className="p-10 text-center space-y-3">
          <Layers className="mx-auto h-10 w-10 text-ink-muted" />
          <h2 className="text-lg font-semibold text-ink">
            No matching prompts yet
          </h2>
          <p className="text-sm text-ink-secondary max-w-md mx-auto">
            {prompts.length === 0
              ? "Enhance your first idea in the Prompt Studio and it will appear here automatically."
              : "Try clearing your search filter or switching tabs."}
          </p>
          <div className="pt-2">
            <Link href="/studio" className={buttonVariants()}>
              <Sparkles className="h-4 w-4" />
              Go to Prompt Studio
            </Link>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredPrompts.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 22, scale: 0.986 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.62, delay: (idx % 2) * 0.06, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -3 }}
              className="h-full"
            >
              <Card className="h-full flex flex-col justify-between p-5 space-y-4 shadow-lg shadow-black/5 dark:shadow-black/30 hover:border-border-strong transition-colors">
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-base font-semibold text-ink line-clamp-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-ink-muted mt-0.5">
                      {new Date(item.created_at).toLocaleDateString(undefined, {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() =>
                        void handleToggleFlags(item, !item.is_saved, item.is_favorite)
                      }
                      aria-label={item.is_saved ? "Unsave prompt" : "Save prompt"}
                      className="rounded-lg p-1.5 text-ink-muted hover:text-ink hover:bg-elevated transition-colors cursor-pointer"
                    >
                      <Bookmark
                        className={cn(
                          "h-4 w-4",
                          item.is_saved && "fill-ink text-ink"
                        )}
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        void handleToggleFlags(
                          item,
                          item.is_saved || !item.is_favorite,
                          !item.is_favorite
                        )
                      }
                      aria-label={
                        item.is_favorite ? "Remove from favorites" : "Add to favorites"
                      }
                      className="rounded-lg p-1.5 text-ink-muted hover:text-rose-500 hover:bg-elevated transition-colors cursor-pointer"
                    >
                      <Heart
                        className={cn(
                          "h-4 w-4",
                          item.is_favorite && "fill-rose-500 text-rose-500"
                        )}
                      />
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  <Badge variant="accent">{item.mode}</Badge>
                  <Badge variant="outline">{item.platform}</Badge>
                  <Badge variant="default">{item.category}</Badge>
                </div>

                <p className="text-xs text-ink-secondary line-clamp-2">
                  <span className="font-medium text-ink">Idea: </span>
                  {item.original_input}
                </p>

                <pre className="rounded-xl border border-border-subtle bg-elevated/60 p-3 font-mono text-xs text-ink line-clamp-4 whitespace-pre-wrap">
                  {item.enhanced_prompt}
                </pre>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-border-subtle">
                <div className="flex items-center gap-1.5">
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={async () => {
                      const ok = await copyTextToClipboard(item.enhanced_prompt);
                      if (ok) toast("Copied prompt.", "success");
                    }}
                  >
                    <Copy className="h-3.5 w-3.5" />
                    Copy
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() =>
                      downloadPromptFile({
                        title: item.title,
                        originalInput: item.original_input,
                        enhancedPrompt: item.enhanced_prompt,
                        mode: item.mode,
                        platform: item.platform,
                        format: "md",
                      })
                    }
                    aria-label="Export Markdown"
                  >
                    <FileCode2 className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    loading={deletingId === item.id}
                    onClick={() => void handleDelete(item.id)}
                    aria-label="Delete prompt"
                    className="text-rose-500 hover:text-rose-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>

                <Link
                  href={`/studio?promptId=${item.id}`}
                  className={buttonVariants({ size: "sm", variant: "outline" })}
                >
                  Open in Studio
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
