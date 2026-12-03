"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowLeft,
  Boxes,
  Compass,
  CopyPlus,
  Download,
  FileArchive,
  Flame,
  FolderGit2,
  GitBranch,
  Grid,
  Heart,
  Layers,
  Lock,
  PenTool,
  RefreshCw,
  Settings,
  Sparkles,
  Star,
  Trash2,
  Upload,
  Wand2,
  Wrench,
} from "lucide-react";
import { useApp } from "@/components/providers/AppProviders";
import { SkillGeneratorPanel } from "@/components/skills/SkillGeneratorPanel";
import {
  SkillImportModal,
  type ImportedSourceDraft,
} from "@/components/skills/SkillImportModal";
import {
  downloadSkillMarkdownFile,
  downloadSkillZipBundle,
} from "@/components/skills/SkillPreviewRenderer";
import { SkillRewriterModal } from "@/components/skills/SkillRewriterModal";
import { SkillLogo } from "@/components/skills/SkillLogo";
import { SkillToolsPanel } from "@/components/skills/SkillToolsPanel";
import { Badge } from "@/components/ui/Badge";
import { Button, buttonVariants } from "@/components/ui/Button";
import { Input, Select } from "@/components/ui/FormControls";
import { EASE_SMOOTH, FloatingWindow } from "@/components/ui/MotionPrimitives";
import { Skeleton } from "@/components/ui/Skeleton";
import type {
  MarketplaceCategory,
  MarketplaceSkillDetail,
  MarketplaceSkillSummary,
  MarketplaceSort,
  PromptXSkill,
  SkillImportLogRecord,
} from "@/types/skill";

type HubSection =
  | "overview"
  | "discover"
  | "categories"
  | "my-skills"
  | "imported"
  | "create"
  | "generator"
  | "favorites"
  | "tools"
  | "settings";

const SIDEBAR_ITEMS: Array<{
  id: HubSection;
  label: string;
  icon: React.ReactNode;
}> = [
  { id: "overview", label: "Overview", icon: <Compass className="h-4 w-4" /> },
  { id: "discover", label: "Discover Skills", icon: <Boxes className="h-4 w-4" /> },
  { id: "categories", label: "Categories", icon: <Grid className="h-4 w-4" /> },
  { id: "my-skills", label: "My Skills", icon: <Layers className="h-4 w-4" /> },
  {
    id: "imported",
    label: "Imported Skills",
    icon: <FolderGit2 className="h-4 w-4" />,
  },
  {
    id: "generator",
    label: "AI Skill Generator",
    icon: <Wand2 className="h-4 w-4" />,
  },
  {
    id: "create",
    label: "Create Your Own",
    icon: <PenTool className="h-4 w-4" />,
  },
  { id: "favorites", label: "Favorites", icon: <Heart className="h-4 w-4" /> },
  { id: "tools", label: "AI Skill Tools", icon: <Wrench className="h-4 w-4" /> },
  { id: "settings", label: "Settings", icon: <Settings className="h-4 w-4" /> },
];

export function SkillsHubClient() {
  const { user, supabaseEnabled, toast } = useApp();
  const [section, setSection] = useState<HubSection>("overview");

  // PromptX catalog & filter state
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState<MarketplaceSort>("popular");
  const [page, setPage] = useState(1);

  const panelTopRef = useRef<HTMLElement | null>(null);
  const skillsGridTopRef = useRef<HTMLDivElement | null>(null);
  const discoverCacheRef = useRef<
    Map<
      string,
      {
        skills: MarketplaceSkillSummary[];
        categories: MarketplaceCategory[];
        totalPages: number;
        totalAvailable: number;
      }
    >
  >(new Map());
  const detailCacheRef = useRef<Map<string, MarketplaceSkillDetail>>(new Map());

  const [categories, setCategories] = useState<MarketplaceCategory[]>([]);
  const [discoverSkills, setDiscoverSkills] = useState<MarketplaceSkillSummary[]>([]);
  const [trendingSkills, setTrendingSkills] = useState<MarketplaceSkillSummary[]>([]);
  const [recentSkills, setRecentSkills] = useState<MarketplaceSkillSummary[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [totalAvailable, setTotalAvailable] = useState(0);
  const [discoverLoading, setDiscoverLoading] = useState(true);
  const [discoverError, setDiscoverError] = useState<string | null>(null);

  // User library state
  const [mySkills, setMySkills] = useState<PromptXSkill[]>([]);
  const [importLogs, setImportLogs] = useState<SkillImportLogRecord[]>([]);
  const [libraryLoading, setLibraryLoading] = useState(false);
  const [librarySearch, setLibrarySearch] = useState("");
  const [libraryCategory, setLibraryCategory] = useState("all");

  // Modals: inspection / GitHub / File upload / AI Rewriter
  const [importModalMode, setImportModalMode] = useState<
    "marketplace" | "github" | "file" | "registry" | null
  >(null);
  const [inspectedSkill, setInspectedSkill] =
    useState<MarketplaceSkillDetail | null>(null);
  const [loadingInspect, setLoadingInspect] = useState(false);
  const [inspectError, setInspectError] = useState<string | null>(null);
  const [rewriteDraft, setRewriteDraft] = useState<ImportedSourceDraft | null>(
    null
  );

  const applyDiscoverCacheIfPresent = useCallback(
    (cat: string, sort: MarketplaceSort, pg: number) => {
      const hit = discoverCacheRef.current.get(`${cat}:${sort}:${pg}`);
      if (hit) {
        setDiscoverSkills(hit.skills);
        setCategories(hit.categories);
        setTotalPages(hit.totalPages);
        setTotalAvailable(hit.totalAvailable);
        setDiscoverLoading(false);
        return true;
      }
      return false;
    },
    []
  );

  const selectSection = useCallback((next: HubSection) => {
    setSection(next);
    if (typeof window !== "undefined") {
      requestAnimationFrame(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }, []);

  const goToPage = useCallback(
    (nextPage: number) => {
      applyDiscoverCacheIfPresent(selectedCategory, sortBy, nextPage);
      setPage(nextPage);
      if (typeof window !== "undefined") {
        requestAnimationFrame(() => {
          skillsGridTopRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        });
      }
    },
    [applyDiscoverCacheIfPresent, selectedCategory, sortBy]
  );

  const loadDiscover = useCallback(async () => {
    setDiscoverLoading(true);
    setDiscoverError(null);
    try {
      const params = new URLSearchParams({
        category: selectedCategory,
        sort: sortBy,
        page: String(page),
        pageSize: "9",
      });
      const res = await fetch(`/api/skills/discover?${params.toString()}`);
      const json = await res.json();
      if (!res.ok) {
        setDiscoverError(json.error ?? "Unable to load PromptX catalog right now.");
        if (Array.isArray(json.categories)) setCategories(json.categories);
        setDiscoverSkills([]);
        return;
      }

      setDiscoverSkills(json.skills ?? []);
      setCategories(json.categories ?? []);
      setTotalPages(json.pagination?.totalPages ?? 1);
      setTotalAvailable(json.pagination?.totalAvailable ?? 0);
    } catch {
      setDiscoverError("Network error connecting to discovery proxy.");
    } finally {
      setDiscoverLoading(false);
    }
  }, [page, selectedCategory, sortBy]);

  const loadMySkills = useCallback(async () => {
    if (!user || !supabaseEnabled) {
      setMySkills([]);
      setImportLogs([]);
      return;
    }
    setLibraryLoading(true);
    try {
      const res = await fetch("/api/skills");
      if (res.ok) {
        const json = await res.json();
        setMySkills(json.skills ?? []);
        setImportLogs(json.importLogs ?? []);
      }
    } finally {
      setLibraryLoading(false);
    }
  }, [supabaseEnabled, user]);

  useEffect(() => {
    let active = true;
    async function syncDiscover() {
      try {
        const params = new URLSearchParams({
          category: selectedCategory,
          sort: sortBy,
          page: String(page),
          pageSize: "9",
        });
        const res = await fetch(`/api/skills/discover?${params.toString()}`);
        const json = await res.json();
        if (!active) return;
        if (!res.ok) {
          setDiscoverError(json.error ?? "Unable to load PromptX catalog right now.");
          if (Array.isArray(json.categories)) setCategories(json.categories);
          setDiscoverSkills([]);
          return;
        }
        setDiscoverError(null);
        const nextSkills = json.skills ?? [];
        const nextCategories = json.categories ?? [];
        const nextTotalPages = json.pagination?.totalPages ?? 1;
        const nextTotalAvailable = json.pagination?.totalAvailable ?? 0;

        discoverCacheRef.current.set(`${selectedCategory}:${sortBy}:${page}`, {
          skills: nextSkills,
          categories: nextCategories,
          totalPages: nextTotalPages,
          totalAvailable: nextTotalAvailable,
        });

        setDiscoverSkills(nextSkills);
        setCategories(nextCategories);
        setTotalPages(nextTotalPages);
        setTotalAvailable(nextTotalAvailable);
      } catch {
        if (active) setDiscoverError("Network error connecting to discovery proxy.");
      } finally {
        if (active) setDiscoverLoading(false);
      }
    }
    void syncDiscover();
    return () => {
      active = false;
    };
  }, [page, selectedCategory, sortBy]);

  useEffect(() => {
    let active = true;
    async function syncOverview() {
      try {
        const [trendRes, recentRes] = await Promise.all([
          fetch("/api/skills/discover?sort=trending&page=1&pageSize=6"),
          fetch("/api/skills/discover?sort=recent&page=1&pageSize=6"),
        ]);
        if (!active) return;
        if (trendRes.ok) {
          const trendJson = await trendRes.json();
          if (active) setTrendingSkills(trendJson.skills ?? []);
        }
        if (recentRes.ok) {
          const recentJson = await recentRes.json();
          if (active) setRecentSkills(recentJson.skills ?? []);
        }
      } catch {
        // Non-blocking overview preview
      }
    }
    void syncOverview();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    async function syncLibrary() {
      if (!user || !supabaseEnabled) {
        await Promise.resolve();
        if (active) {
          setMySkills([]);
          setImportLogs([]);
        }
        return;
      }
      try {
        const res = await fetch("/api/skills");
        if (!active) return;
        if (res.ok) {
          const json = await res.json();
          if (!active) return;
          setMySkills(json.skills ?? []);
          setImportLogs(json.importLogs ?? []);
        }
      } finally {
        if (active) setLibraryLoading(false);
      }
    }
    void syncLibrary();
    return () => {
      active = false;
    };
  }, [supabaseEnabled, user]);

  const handleOpenMarketplaceInspect = async (slug: string) => {
    setImportModalMode("marketplace");
    setInspectError(null);
    const cachedDetail = detailCacheRef.current.get(slug);
    if (cachedDetail) {
      setInspectedSkill(cachedDetail);
      setLoadingInspect(false);
      return;
    }

    setInspectedSkill(null);
    setLoadingInspect(true);
    try {
      const res = await fetch(
        `/api/skills/discover?slug=${encodeURIComponent(slug)}`
      );
      const json = await res.json();
      if (!res.ok || !json.skill) {
        setInspectError(json.error ?? "Failed to inspect skill details.");
        return;
      }
      const loaded = json.skill as MarketplaceSkillDetail;
      detailCacheRef.current.set(slug, loaded);
      setInspectedSkill(loaded);
    } catch {
      setInspectError("Network error while inspecting skill.");
    } finally {
      setLoadingInspect(false);
    }
  };

  const handleToggleFavorite = async (skill: PromptXSkill) => {
    try {
      const res = await fetch(`/api/skills/${skill.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ is_favorite: !skill.is_favorite }),
      });
      if (res.ok) {
        setMySkills((prev) =>
          prev.map((s) =>
            s.id === skill.id ? { ...s, is_favorite: !s.is_favorite } : s
          )
        );
        toast(
          skill.is_favorite ? "Removed from favorites." : "Added to favorites.",
          "info"
        );
      }
    } catch {
      toast("Failed to update favorite status.", "error");
    }
  };

  const handleDuplicateSkill = async (skill: PromptXSkill) => {
    try {
      const res = await fetch("/api/skills", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: `${skill.name} Copy`,
          description: skill.description,
          category: skill.category,
          target_agent: skill.target_agent || "Universal",
          supported_agents: skill.supported_agents ?? [],
          tags: skill.tags ?? [],
          origin_type: skill.origin_type,
          rewrite_mode: skill.rewrite_mode,
          skill_md: skill.skill_md,
          supporting_files: skill.supporting_files ?? [],
          structured_sections: skill.structured_sections ?? {},
          original_source_name: skill.original_source_name,
          original_source_url: skill.original_source_url,
          original_repo_url: skill.original_repo_url,
          original_author: skill.original_author,
          original_license: skill.original_license,
          attribution_text: skill.attribution_text,
          change_note: `Duplicated from ${skill.name}`,
        }),
      });
      if (res.ok) {
        toast("Skill duplicated cleanly!", "success");
        await loadMySkills();
      }
    } catch {
      toast("Failed to duplicate skill.", "error");
    }
  };

  const handleDeleteSkill = async (skill: PromptXSkill) => {
    try {
      const res = await fetch(`/api/skills/${skill.id}`, { method: "DELETE" });
      if (res.ok) {
        setMySkills((prev) => prev.filter((s) => s.id !== skill.id));
        toast(`Deleted "${skill.name}"`, "info");
      }
    } catch {
      toast("Failed to delete skill.", "error");
    }
  };

  const existingSkillNames = useMemo(
    () => mySkills.map((s) => s.name),
    [mySkills]
  );

  const filteredMySkills = useMemo(() => {
    return mySkills.filter((skill) => {
      if (section === "favorites" && !skill.is_favorite) return false;
      if (
        section === "imported" &&
        skill.origin_type !== "imported_rewritten" &&
        skill.origin_type !== "imported_raw"
      ) {
        return false;
      }
      if (libraryCategory !== "all" && skill.category !== libraryCategory) {
        return false;
      }
      if (librarySearch.trim()) {
        const q = librarySearch.trim().toLowerCase();
        return (
          skill.name.toLowerCase().includes(q) ||
          skill.description.toLowerCase().includes(q) ||
          skill.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [libraryCategory, librarySearch, mySkills, section]);

  const renderMarketplaceCard = (item: MarketplaceSkillSummary) => (
    <motion.div
      key={item.slug}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.34, ease: EASE_SMOOTH }}
      className="min-w-0 flex"
    >
      <FloatingWindow
        interactive
        showDots={false}
        animateIn={false}
        title={item.category}
        badge={
          item.isPaid ? (
            <Badge variant="warning">
              <Lock className="h-3 w-3" /> Paid
            </Badge>
          ) : undefined
        }
        rightSlot={
          <span className="inline-flex items-center gap-1 text-[11px] text-ink-muted">
            <Star className="h-3 w-3 text-[#FFC63E]" />
            {item.githubStars.toLocaleString()}
          </span>
        }
        className="group w-full justify-between"
      >
        <div className="p-4 flex-1 flex flex-col justify-between gap-4 min-w-0">
          <div className="space-y-2.5 min-w-0">
            <div className="min-w-0 flex items-start gap-3">
              <SkillLogo
                slug={item.slug}
                logoKey={item.logoKey}
                category={item.category}
                name={item.name}
                size="md"
              />
              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-semibold text-ink group-hover:text-[#FF7A2D] transition-colors line-clamp-2 break-words leading-snug">
                  {item.name}
                </h3>
                <p className="mt-1 text-xs text-ink-secondary line-clamp-3 break-words leading-relaxed">
                  {item.description || "Structured AI agent workflow specification."}
                </p>
              </div>
            </div>

            {item.uses && item.uses.length > 0 && (
              <div className="rounded-xl border border-border-subtle bg-elevated/40 p-2.5 space-y-1 min-w-0">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-[#FFC63E]">
                  Key Uses
                </div>
                <ul className="space-y-1 text-[11px] text-ink-secondary leading-snug">
                  {item.uses.slice(0, 2).map((u, idx) => (
                    <li key={idx} className="line-clamp-2 break-words">
                      &bull; {u}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex flex-wrap gap-1">
              {item.platforms.slice(0, 4).map((plat) => (
                <span
                  key={plat}
                  className="rounded-md bg-elevated px-2 py-0.5 text-[10px] text-ink-muted border border-border-subtle"
                >
                  {plat}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-border-subtle">
            <span className="text-[11px] text-ink-muted truncate min-w-0">
              {item.isCurated ? "PromptX Studio" : `${item.author} · ${item.license}`}
            </span>
            <Button
              size="sm"
              variant="outline"
              className="shrink-0"
              onClick={() => void handleOpenMarketplaceInspect(item.slug)}
            >
              View &amp; Use
            </Button>
          </div>
        </div>
      </FloatingWindow>
    </motion.div>
  );

  const renderSavedSkillCard = (skill: PromptXSkill) => (
    <motion.div
      key={skill.id}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.34, ease: EASE_SMOOTH }}
      className="min-w-0 flex"
    >
      <FloatingWindow
        interactive
        showDots={false}
        highlighted={skill.is_favorite}
        animateIn={false}
        title={skill.category}
        badge={
          <div className="flex flex-wrap items-center gap-1">
            <Badge variant="outline">{skill.target_agent}</Badge>
            {skill.origin_type === "imported_rewritten" && (
              <Badge variant="success">AI Rewritten</Badge>
            )}
          </div>
        }
        rightSlot={
          <button
            type="button"
            onClick={() => void handleToggleFavorite(skill)}
            className={`rounded-lg p-1 shrink-0 transition-colors ${
              skill.is_favorite
                ? "text-[#FF7A2D] bg-[#FF7A2D]/15"
                : "text-ink-muted hover:text-ink"
            }`}
            aria-label="Toggle favorite"
          >
            <Heart
              className="h-3.5 w-3.5"
              fill={skill.is_favorite ? "currentColor" : "none"}
            />
          </button>
        }
        className="w-full justify-between"
      >
        <div className="p-4 flex-1 flex flex-col justify-between gap-3.5 min-w-0">
          <div className="space-y-2 min-w-0">
            <div className="flex items-start gap-3 min-w-0">
              <SkillLogo
                slug={skill.slug}
                category={skill.category}
                name={skill.name}
                size="md"
              />
              <div className="min-w-0 flex-1">
                <Link
                  href={`/skills/${skill.id}`}
                  className="block text-base font-semibold text-ink hover:text-[#FF7A2D] transition-colors break-words leading-snug"
                >
                  {skill.name}
                </Link>
                <p className="mt-1 text-xs text-ink-secondary line-clamp-2 break-words leading-relaxed">
                  {skill.description}
                </p>
              </div>
            </div>

            {skill.attribution_text && (
              <p className="text-[11px] text-ink-muted line-clamp-1 break-words">
                {skill.attribution_text}
              </p>
            )}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-3 border-t border-border-subtle">
            <span className="text-[11px] text-ink-muted">
              v{skill.version_number} &middot;{" "}
              {new Date(skill.updated_at).toLocaleDateString()}
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              <Button
                size="sm"
                variant="ghost"
                title="Download SKILL.md"
                onClick={() => downloadSkillMarkdownFile(skill.name, skill.skill_md)}
              >
                <Download className="h-3.5 w-3.5" />
              </Button>
              <Button
                size="sm"
                variant="ghost"
                title="Export ZIP bundle"
                onClick={() =>
                  downloadSkillZipBundle({
                    name: skill.name,
                    slug: skill.slug,
                    skillMd: skill.skill_md,
                    supportingFiles: skill.supporting_files ?? [],
                    attributionText: skill.attribution_text,
                    originalLicense: skill.original_license,
                    originalUrl: skill.original_source_url,
                  })
                }
              >
                <FileArchive className="h-3.5 w-3.5" />
              </Button>
              <Button
                size="sm"
                variant="ghost"
                title="Duplicate skill"
                onClick={() => void handleDuplicateSkill(skill)}
              >
                <CopyPlus className="h-3.5 w-3.5" />
              </Button>
              <Button
                size="sm"
                variant="ghost"
                title="Delete skill"
                onClick={() => void handleDeleteSkill(skill)}
              >
                <Trash2 className="h-3.5 w-3.5 text-rose-400" />
              </Button>
              <Link
                href={`/skills/${skill.id}`}
                className={buttonVariants({ size: "sm", variant: "outline" })}
              >
                Open Editor
              </Link>
            </div>
          </div>
        </div>
      </FloatingWindow>
    </motion.div>
  );

  const activeSectionMeta = SIDEBAR_ITEMS.find((item) => item.id === section);

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: EASE_SMOOTH }}
      className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6"
    >
      {/* Header Banner: Floating Window on Overview, Compact Floating Header Bar inside any selected option */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={section === "overview" ? "overview-header" : "panel-header"}
          initial={{ opacity: 0, y: 10, scale: 0.992 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.992 }}
          transition={{ duration: 0.32, ease: EASE_SMOOTH }}
        >
          {section === "overview" ? (
            <FloatingWindow
              highlighted
              animateIn={false}
              title="PromptX Skills Hub · AI Agent Skills Marketplace"
              badge={<Badge variant="accent">80 Curated</Badge>}
            >
              <div className="p-5 sm:p-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="space-y-1.5">
                  <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                    Discover, Customize &amp; Architect AI Agent Skills
                  </h1>
                  <p className="text-sm text-ink-secondary max-w-2xl">
                    Explore curated PromptX skills with practical workflows and use cases, generate custom SKILL.md packs with AI, or transform your own files and repositories.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <Button
                    variant="outline"
                    onClick={() => setImportModalMode("github")}
                  >
                    <GitBranch className="h-4 w-4" />
                    Import GitHub
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setImportModalMode("file")}
                  >
                    <Upload className="h-4 w-4" />
                    Upload SKILL.md
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => selectSection("tools")}
                    className="border-[#FFC63E]/60 bg-[#FFC63E]/15 text-[#FFC63E] hover:bg-[#FFC63E]/25 font-semibold shadow-sm shadow-[#FFC63E]/10"
                  >
                    <Wrench className="h-4 w-4" />
                    AI Skill Tools
                    <span className="rounded-full bg-[#FFC63E]/20 px-1.5 py-0.5 text-[10px] font-bold">
                      5
                    </span>
                  </Button>
                  <Button onClick={() => selectSection("generator")}>
                    <Wand2 className="h-4 w-4" />
                    Generate Skill
                  </Button>
                </div>
              </div>
            </FloatingWindow>
          ) : (
            <FloatingWindow
              highlighted
              animateIn={false}
              className="mx-auto w-full max-w-5xl"
              title={`Skills Hub · ${activeSectionMeta?.label ?? "Workspace"}`}
              rightSlot={
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => selectSection("overview")}
                  className="border-[#FF7A2D]/60 bg-[#FF7A2D]/15 text-[#FF7A2D] hover:bg-[#FF7A2D]/25 hover:border-[#FF7A2D] font-semibold shadow-sm shadow-[#FF7A2D]/15"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Back to Skills Hub
                </Button>
              }
            >
              <div className="px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                <h1 className="text-lg sm:text-xl font-bold tracking-tight text-ink">
                  {activeSectionMeta?.label ?? "Skills Hub"}
                </h1>
                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setImportModalMode("github")}
                  >
                    <GitBranch className="h-3.5 w-3.5" />
                    Import GitHub
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setImportModalMode("file")}
                  >
                    <Upload className="h-3.5 w-3.5" />
                    Upload SKILL.md
                  </Button>
                  {section !== "tools" && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => selectSection("tools")}
                      className="border-[#FFC63E]/60 bg-[#FFC63E]/15 text-[#FFC63E] hover:bg-[#FFC63E]/25 font-semibold"
                    >
                      <Wrench className="h-3.5 w-3.5" />
                      AI Skill Tools
                    </Button>
                  )}
                </div>
              </div>
            </FloatingWindow>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Main Workspace: Overview with Sidebar OR Centered Focused Panel when any option is selected */}
      <div
        className={
          section === "overview"
            ? "grid grid-cols-1 gap-6 lg:grid-cols-12 items-start"
            : "w-full"
        }
      >
        {section === "overview" && (
          <aside className="lg:col-span-3 space-y-4 lg:sticky lg:top-20">
            <FloatingWindow
              highlighted
              animateIn={false}
              title="Hub Workspace"
              badge={<Badge variant="outline">10 Panels</Badge>}
            >
              <nav aria-label="Skills Hub Navigation" className="p-2.5 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-1 gap-1.5">
                {SIDEBAR_ITEMS.map((item) => {
                  const active = section === item.id;
                  const isToolsHighlight = item.id === "tools" && !active;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => selectSection(item.id)}
                      className={`relative min-w-0 flex items-center justify-between gap-1.5 rounded-xl px-2.5 py-2 text-[11px] sm:text-xs font-medium transition-colors text-left ${
                        active
                          ? "bg-[#FF7A2D]/15 text-[#FF7A2D] border border-[#FF7A2D]/30"
                          : isToolsHighlight
                            ? "border border-[#FFC63E]/55 bg-[#FFC63E]/12 text-[#FFC63E] hover:bg-[#FFC63E]/20 font-semibold shadow-sm shadow-[#FFC63E]/10"
                            : "text-ink-secondary hover:bg-elevated/60 hover:text-ink border border-transparent"
                      }`}
                    >
                      <span className="flex items-center gap-1.5 min-w-0">
                        <span className="shrink-0">{item.icon}</span>
                        <span className="truncate">{item.label}</span>
                      </span>
                      {item.id === "tools" && (
                        <span className="shrink-0 whitespace-nowrap rounded-full bg-[#FFC63E]/20 px-1.5 py-0.5 text-[10px] font-bold leading-none text-[#FFC63E]">
                          5 Tools
                        </span>
                      )}
                      {item.id === "my-skills" && mySkills.length > 0 && (
                        <span className="shrink-0 whitespace-nowrap rounded-full bg-elevated px-1.5 py-0.5 text-[10px] leading-none text-ink-muted">
                          {mySkills.length}
                        </span>
                      )}
                      {item.id === "favorites" &&
                        mySkills.filter((s) => s.is_favorite).length > 0 && (
                          <span className="shrink-0 whitespace-nowrap rounded-full bg-elevated px-1.5 py-0.5 text-[10px] leading-none text-[#FF7A2D]">
                            {mySkills.filter((s) => s.is_favorite).length}
                          </span>
                        )}
                    </button>
                  );
                })}
              </nav>
            </FloatingWindow>

            <FloatingWindow showDots={false} animateIn={false} title="PromptX Native Library" className="hidden lg:flex">
              <div className="p-4 space-y-2">
                <p className="text-xs text-ink-secondary leading-relaxed">
                  Every built-in skill is engineered directly for PromptX with clear triggers, workflows, and ready-to-export SKILL.md packs.
                </p>
                <button
                  type="button"
                  onClick={() => selectSection("generator")}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#FF7A2D] hover:underline"
                >
                  Create Custom Skill with AI &rarr;
                </button>
              </div>
            </FloatingWindow>
          </aside>
        )}

        <main
          ref={panelTopRef}
          className={
            section === "overview"
              ? "lg:col-span-9 space-y-6 scroll-mt-24"
              : "mx-auto w-full max-w-5xl space-y-6 scroll-mt-24"
          }
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={section}
              initial={{ opacity: 0, y: 16, scale: 0.992 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.992 }}
              transition={{ duration: 0.36, ease: EASE_SMOOTH }}
              className="space-y-6"
            >
          {/* SECTION: OVERVIEW */}
          {section === "overview" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <FloatingWindow interactive showDots={false} animateIn={false} title="Catalog">
                  <div className="p-4">
                    <div className="text-2xl font-bold text-ink">
                      {totalAvailable || 80} Curated Skills
                    </div>
                    <div className="mt-1 text-xs text-ink-secondary">
                      {categories.length || 16} engineering categories &amp; uses
                    </div>
                  </div>
                </FloatingWindow>
                <FloatingWindow interactive showDots={false} animateIn={false} title="Saved Library">
                  <div className="p-4">
                    <div className="text-2xl font-bold text-[#FF7A2D]">
                      {mySkills.length}
                    </div>
                    <div className="mt-1 text-xs text-ink-secondary">
                      {mySkills.filter((s) => s.origin_type === "imported_rewritten").length}{" "}
                      AI-transformed original skills
                    </div>
                  </div>
                </FloatingWindow>
                <FloatingWindow interactive showDots={false} animateIn={false} title="Export Packs">
                  <div className="p-4">
                    <div className="text-2xl font-bold text-[#FFC63E]">
                      SKILL.md + ZIP
                    </div>
                    <div className="mt-1 text-xs text-ink-secondary">
                      Compatible with 9 AI coding agents
                    </div>
                  </div>
                </FloatingWindow>
              </div>

              {/* Beginner-Friendly Guide to Every Tool */}
              <FloatingWindow
                animateIn={false}
                title="How to Use PromptX Skills Hub — Tool Guide"
              >
                <div className="p-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3 text-xs">
                  <div className="rounded-xl border border-border-subtle bg-elevated/35 p-3.5 space-y-1.5">
                    <div className="font-semibold text-ink">1. Discover Skills &amp; Categories</div>
                    <p className="text-ink-secondary leading-relaxed">
                      <strong>Use:</strong> Ready-to-use skills with real workflows. <strong>How:</strong> Pick a category, click <em>View &amp; Use</em> on any card, then save, download, or tailor it with AI.
                    </p>
                  </div>
                  <div className="rounded-xl border border-border-subtle bg-elevated/35 p-3.5 space-y-1.5">
                    <div className="font-semibold text-ink">2. AI Skill Generator</div>
                    <p className="text-ink-secondary leading-relaxed">
                      <strong>Use:</strong> Build a brand-new skill from scratch. <strong>How:</strong> Type what task your agent should master, select your target tool (Cursor, Claude Code, ChatGPT, etc.), and click <em>Generate</em>.
                    </p>
                  </div>
                  <div className="rounded-xl border border-border-subtle bg-elevated/35 p-3.5 space-y-1.5">
                    <div className="font-semibold text-ink">3. Import &amp; AI Rewriter</div>
                    <p className="text-ink-secondary leading-relaxed">
                      <strong>Use:</strong> Turn an existing repo or file into a custom skill. <strong>How:</strong> Click <em>Import GitHub</em> or <em>Upload SKILL.md</em> above, pick rewrite depth, and transform it cleanly.
                    </p>
                  </div>
                  <div className="rounded-xl border border-border-subtle bg-elevated/35 p-3.5 space-y-1.5">
                    <div className="font-semibold text-ink">4. Create Your Own</div>
                    <p className="text-ink-secondary leading-relaxed">
                      <strong>Use:</strong> Write your own skill step-by-step without AI. <strong>How:</strong> Fill triggers, rules, and examples in the form, compile into <code>SKILL.md</code>, and save.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => selectSection("tools")}
                    className="rounded-xl border border-[#FFC63E]/55 bg-[#FFC63E]/10 hover:bg-[#FFC63E]/15 p-3.5 space-y-1.5 text-left transition-colors"
                  >
                    <div className="font-semibold text-[#FFC63E] flex items-center justify-between gap-2">
                      <span className="flex items-center gap-1.5">
                        <Wrench className="h-3.5 w-3.5" />
                        5. AI Skill Tools
                      </span>
                      <span className="rounded-full bg-[#FFC63E]/20 px-2 py-0.5 text-[10px]">
                        Open &rarr;
                      </span>
                    </div>
                    <p className="text-ink-secondary leading-relaxed">
                      <strong>Use:</strong> Audit and upgrade any skill. <strong>How:</strong> Click here to score quality (/100), auto-improve, check compatibility, generate names, or translate.
                    </p>
                  </button>
                  <div className="rounded-xl border border-border-subtle bg-elevated/35 p-3.5 space-y-1.5">
                    <div className="font-semibold text-ink">6. Editor, Versions &amp; Export</div>
                    <p className="text-ink-secondary leading-relaxed">
                      <strong>Use:</strong> Install skills into your AI tool. <strong>How:</strong> Open any saved skill to edit Markdown, restore past versions, or download <code>SKILL.md</code> / complete <code>.zip</code> pack.
                    </p>
                  </div>
                </div>
              </FloatingWindow>

              {/* Featured Skills */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-semibold text-ink flex items-center gap-2">
                    <Star className="h-4 w-4 text-[#FFC63E]" />
                    Featured Skills
                  </h2>
                  <button
                    type="button"
                    onClick={() => {
                      applyDiscoverCacheIfPresent(selectedCategory, "all", 1);
                      setSortBy("all");
                      setPage(1);
                      selectSection("discover");
                    }}
                    className="text-xs font-medium text-[#FF7A2D] hover:underline"
                  >
                    Browse All Skills &rarr;
                  </button>
                </div>

                {discoverError ? (
                  <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs text-amber-200 flex items-center justify-between gap-3">
                    <span>{discoverError}</span>
                    <Button size="sm" variant="outline" onClick={() => void loadDiscover()}>
                      Retry
                    </Button>
                  </div>
                ) : discoverLoading ? (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {[1, 2, 3].map((i) => (
                      <Skeleton key={i} className="h-48 rounded-2xl" />
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {discoverSkills.slice(0, 6).map(renderMarketplaceCard)}
                  </div>
                )}
              </div>

              {/* Trending & Recently Added */}
              {trendingSkills.length > 0 && (
                <div className="space-y-3">
                  <h2 className="text-base font-semibold text-ink flex items-center gap-2">
                    <Flame className="h-4 w-4 text-[#FF7A2D]" />
                    Trending Skills
                  </h2>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {trendingSkills.slice(0, 3).map(renderMarketplaceCard)}
                  </div>
                </div>
              )}

              {recentSkills.length > 0 && (
                <div className="space-y-3">
                  <h2 className="text-base font-semibold text-ink flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-[#FFC63E]" />
                    Recently Added
                  </h2>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {recentSkills.slice(0, 3).map(renderMarketplaceCard)}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* SECTION: DISCOVER SKILLS */}
          {section === "discover" && (
            <div className="space-y-5">
              <FloatingWindow
                highlighted
                animateIn={false}
                title="Filter & Sort Catalog"
                rightSlot={
                  <span className="text-[11px] text-ink-muted">
                    {totalAvailable} skills
                  </span>
                }
              >
                <div className="p-4 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-12 items-end">
                  <div className="md:col-span-7">
                    <Select
                      label="Browse by Category"
                      value={selectedCategory}
                      onChange={(e) => {
                        const nextCat = e.target.value;
                        applyDiscoverCacheIfPresent(nextCat, sortBy, 1);
                        setPage(1);
                        setSelectedCategory(nextCat);
                      }}
                    >
                      <option value="all">All Categories</option>
                      {categories.map((cat) => (
                        <option key={cat.slug} value={cat.slug}>
                          {cat.name}
                        </option>
                      ))}
                    </Select>
                  </div>
                  <div className="md:col-span-5">
                    <Select
                      label="Sort Order"
                      value={sortBy}
                      onChange={(e) => {
                        const nextSort = e.target.value as MarketplaceSort;
                        applyDiscoverCacheIfPresent(selectedCategory, nextSort, 1);
                        setPage(1);
                        setSortBy(nextSort);
                      }}
                    >
                      <option value="all">All Skills</option>
                      <option value="popular">Popular</option>
                      <option value="trending">Trending</option>
                      <option value="recent">Recent</option>
                    </Select>
                  </div>
                </div>
              </FloatingWindow>

              <div ref={skillsGridTopRef} className="scroll-mt-24 space-y-5">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={`${selectedCategory}:${sortBy}:${page}:${discoverLoading ? "loading" : "ready"}`}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.34, ease: EASE_SMOOTH }}
                    className="space-y-5"
                  >
              {discoverError ? (
                <FloatingWindow showDots={false} animateIn={false} title="Marketplace Status">
                  <div className="p-6 text-center space-y-3">
                    <AlertTriangle className="h-6 w-6 text-rose-400 mx-auto" />
                    <div className="text-sm font-medium text-ink">
                      Live Marketplace Feed Temporarily Unavailable
                    </div>
                    <p className="text-xs text-ink-secondary max-w-md mx-auto">
                      {discoverError}
                    </p>
                    <div className="flex flex-wrap justify-center gap-2 pt-2">
                      <Button size="sm" onClick={() => void loadDiscover()}>
                        <RefreshCw className="h-3.5 w-3.5" />
                        Retry Connection
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setImportModalMode("github")}
                      >
                        Import From GitHub
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setImportModalMode("file")}
                      >
                        Upload SKILL.md
                      </Button>
                    </div>
                  </div>
                </FloatingWindow>
              ) : discoverLoading ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <Skeleton key={i} className="h-56 rounded-2xl" />
                  ))}
                </div>
              ) : discoverSkills.length === 0 ? (
                <FloatingWindow showDots={false} animateIn={false} title="No Matches Found">
                  <div className="p-10 text-center space-y-2">
                    <p className="text-sm font-medium text-ink">
                      No marketplace skills matched that query.
                    </p>
                    <p className="text-xs text-ink-secondary">
                      Try another keyword, clear filters, or generate your own skill in the AI Skill Generator.
                    </p>
                  </div>
                </FloatingWindow>
              ) : (
                <>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {discoverSkills.map(renderMarketplaceCard)}
                  </div>

                  {totalPages > 1 && (
                    <FloatingWindow animateIn={false} className="mx-auto w-fit">
                      <div className="flex items-center justify-center gap-2 px-4 py-2.5">
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={page <= 1}
                          onClick={() => goToPage(Math.max(1, page - 1))}
                        >
                          Previous
                        </Button>
                        <span className="text-xs text-ink-secondary px-2">
                          Page {page} of {totalPages}
                        </span>
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={page >= totalPages}
                          onClick={() => goToPage(Math.min(totalPages, page + 1))}
                        >
                          Next
                        </Button>
                      </div>
                    </FloatingWindow>
                  )}
                </>
              )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          )}

          {/* SECTION: CATEGORIES */}
          {section === "categories" && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {categories.length === 0 ? (
                <div className="sm:col-span-2 xl:col-span-3">
                  <FloatingWindow animateIn={false} title="Categories">
                    <div className="p-8 text-center text-xs text-ink-secondary">
                      Categories could not be loaded right now. Check the Discover tab or retry.
                    </div>
                  </FloatingWindow>
                </div>
              ) : (
                categories.map((cat, idx) => (
                  <motion.button
                    key={cat.slug}
                    type="button"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.34, delay: Math.min(idx * 0.03, 0.2), ease: EASE_SMOOTH }}
                    onClick={() => {
                      setSelectedCategory(cat.slug);
                      setPage(1);
                      selectSection("discover");
                    }}
                    className="text-left flex"
                  >
                    <FloatingWindow
                      interactive
                      showDots={false}
                      animateIn={false}
                      title={cat.name}
                      rightSlot={
                        <span className="text-[11px] font-medium text-[#FF7A2D]">
                          Open &rarr;
                        </span>
                      }
                      className="w-full"
                    >
                      <div className="p-4">
                        <p className="text-xs text-ink-secondary leading-relaxed">
                          {cat.description}
                        </p>
                      </div>
                    </FloatingWindow>
                  </motion.button>
                ))
              )}
            </div>
          )}

          {/* SECTION: MY SKILLS / IMPORTED SKILLS / FAVORITES */}
          {(section === "my-skills" ||
            section === "imported" ||
            section === "favorites") && (
            <div className="space-y-5">
              {!user ? (
                <FloatingWindow highlighted showDots={false} animateIn={false} title="PromptX Account Sync">
                  <div className="p-8 text-center space-y-3">
                    <h3 className="text-base font-semibold text-ink">
                      Sign in to Manage Your Saved PromptX Skills
                    </h3>
                    <p className="text-xs text-ink-secondary max-w-md mx-auto">
                      You can still discover, rewrite, generate, and download skills as guests. Sign in to persist versions, favorites, and import logs across devices.
                    </p>
                    <Link href="/auth" className={buttonVariants({ size: "sm" })}>
                      Sign in / Create Account
                    </Link>
                  </div>
                </FloatingWindow>
              ) : (
                <>
                  <FloatingWindow
                    showDots={false}
                    animateIn={false}
                    title="Filter Your Library"
                    rightSlot={
                      section === "imported" ? (
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => setImportModalMode("github")}
                          >
                            <GitBranch className="h-3.5 w-3.5" />
                            GitHub Import
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => setImportModalMode("file")}
                          >
                            <Upload className="h-3.5 w-3.5" />
                            Upload .md
                          </Button>
                        </div>
                      ) : undefined
                    }
                  >
                    <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <Input
                        label="Search"
                        placeholder="Search skill name or description..."
                        value={librarySearch}
                        onChange={(e) => setLibrarySearch(e.target.value)}
                      />
                      <Select
                        label="Category"
                        value={libraryCategory}
                        onChange={(e) => setLibraryCategory(e.target.value)}
                      >
                        <option value="all">All Categories</option>
                        {Array.from(
                          new Set(mySkills.map((s) => s.category).filter(Boolean))
                        ).map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </Select>
                    </div>
                  </FloatingWindow>

                  {libraryLoading ? (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {[1, 2, 3, 4].map((i) => (
                        <Skeleton key={i} className="h-44 rounded-2xl" />
                      ))}
                    </div>
                  ) : filteredMySkills.length === 0 ? (
                    <FloatingWindow showDots={false} animateIn={false} title="Skill Library">
                      <div className="p-10 text-center space-y-3">
                        <p className="text-sm font-medium text-ink">
                          No skills found in this view yet.
                        </p>
                        <div className="flex flex-wrap justify-center gap-2">
                          <Button
                            size="sm"
                            onClick={() => selectSection("discover")}
                          >
                            Discover &amp; Customize
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => selectSection("generator")}
                          >
                            Generate New Skill
                          </Button>
                        </div>
                      </div>
                    </FloatingWindow>
                  ) : (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {filteredMySkills.map(renderSavedSkillCard)}
                    </div>
                  )}

                  {section === "imported" && importLogs.length > 0 && (
                    <FloatingWindow showDots={false} animateIn={false} title="Recent Import Logs">
                      <div className="divide-y divide-border-subtle">
                        {importLogs.slice(0, 8).map((log) => (
                          <div
                            key={log.id}
                            className="px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs"
                          >
                            <div>
                              <span className="font-medium text-ink">
                                {log.transformed_name || log.original_name}
                              </span>
                              <span className="text-ink-muted">
                                {" "}
                                &larr; {log.original_name} ({log.source_type})
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              {log.original_license && (
                                <Badge variant="outline">{log.original_license}</Badge>
                              )}
                              <span className="text-ink-muted">
                                {new Date(log.created_at).toLocaleDateString()}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </FloatingWindow>
                  )}
                </>
              )}
            </div>
          )}

          {/* SECTION: CREATE OR GENERATOR */}
          {(section === "generator" || section === "create") && (
            <SkillGeneratorPanel
              mode={section}
              existingNames={existingSkillNames}
              onSaved={loadMySkills}
            />
          )}

          {/* SECTION: AI SKILL TOOLS */}
          {section === "tools" && (
            <SkillToolsPanel
              savedSkills={mySkills}
              existingNames={existingSkillNames}
            />
          )}

          {/* SECTION: SETTINGS */}
          {section === "settings" && (
            <FloatingWindow showDots={false} animateIn={false} title="Skills Hub Governance & Defaults">
              <div className="p-6 space-y-4">
                <div className="space-y-1">
                  <h3 className="text-sm font-semibold text-ink">
                    Security &amp; Originality Standards
                  </h3>
                  <p className="text-xs text-ink-secondary leading-relaxed">
                    Every imported skill is treated strictly as untrusted data, scanned for dangerous commands, cleanly rewritten into an original PromptX skill, and stored with transparent license &amp; source attribution.
                  </p>
                </div>
                <div className="pt-2 flex flex-wrap gap-2">
                  <Link
                    href="/settings"
                    className={buttonVariants({ variant: "outline", size: "sm" })}
                  >
                    Manage PromptX Account Settings
                  </Link>
                </div>
              </div>
            </FloatingWindow>
          )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Modals with Smooth Enter / Exit Transitions */}
      <AnimatePresence>
        {importModalMode && (
          <SkillImportModal
            key="skill-import-modal"
            initialMode={importModalMode}
            marketplaceSkill={inspectedSkill}
            loadingMarketplace={loadingInspect}
            marketplaceError={inspectError}
            onClose={() => setImportModalMode(null)}
            onSaved={loadMySkills}
            onProceedToRewrite={(draft) => {
              setImportModalMode(null);
              setRewriteDraft(draft);
            }}
          />
        )}

        {rewriteDraft && (
          <SkillRewriterModal
            key="skill-rewriter-modal"
            sourceDraft={rewriteDraft}
            existingNames={existingSkillNames}
            onClose={() => setRewriteDraft(null)}
            onSaved={loadMySkills}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
