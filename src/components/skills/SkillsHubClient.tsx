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
  GitBranch,
  Grid,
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
import { GooeyPills } from "@/components/motion/GooeyPills";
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
import type { InitialCuratedHubData } from "@/lib/skills/skillwick-catalog";
import { SkillwickBorderBeam } from "@/components/motion/SkillwickBorderBeam";
import { Badge } from "@/components/ui/Badge";
import { Button, buttonVariants } from "@/components/ui/Button";
import { Input, Select } from "@/components/ui/FormControls";
import {
  EASE_SMOOTH,
  FloatingWindow,
  ScrollReveal,
} from "@/components/ui/MotionPrimitives";
import { Skeleton } from "@/components/ui/Skeleton";
import {
  TypewriterCycle,
  TypewriterSplitText,
} from "@/components/ui/TypewriterText";
import { safeJsonFetch } from "@/lib/utils/safe-fetch";
import type {
  MarketplaceCategory,
  MarketplaceSkillDetail,
  MarketplaceSkillSummary,
  MarketplaceSort,
  SkillwickSkill,
  SkillImportLogRecord,
} from "@/types/skill";

type HubSection =
  | "overview"
  | "discover"
  | "categories"
  | "generator"
  | "tools"
  | "create"
  | "my-skills"
  | "settings";

const SIDEBAR_ITEMS: Array<{
  id: HubSection;
  label: string;
  icon: React.ReactNode;
}> = [
  { id: "overview", label: "Overview", icon: <Compass className="h-4 w-4" /> },
  { id: "discover", label: "Discover Skills", icon: <Boxes className="h-4 w-4" /> },
  { id: "categories", label: "Categories", icon: <Grid className="h-4 w-4" /> },
  {
    id: "generator",
    label: "AI Skill Generator",
    icon: <Wand2 className="h-4 w-4" />,
  },
  { id: "tools", label: "AI Skill Tools", icon: <Wrench className="h-4 w-4" /> },
  {
    id: "create",
    label: "Create Your Own",
    icon: <PenTool className="h-4 w-4" />,
  },
  { id: "my-skills", label: "My Skills", icon: <Layers className="h-4 w-4" /> },
  { id: "settings", label: "Settings", icon: <Settings className="h-4 w-4" /> },
];

export function SkillsHubClient({
  initialCatalog,
}: {
  initialCatalog?: InitialCuratedHubData;
} = {}) {
  const { user, supabaseEnabled, toast } = useApp();
  const [section, setSection] = useState<HubSection>("overview");

  // Skillwick & UI Skills catalog filter state
  const [catalogSource, setCatalogSource] = useState<"curated" | "aitmpl" | "uiskills">("curated");
  const [searchQuery, setSearchQuery] = useState("");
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
  >(
    initialCatalog
      ? new Map([
          [
            "curated:all:popular:1:",
            {
              skills: initialCatalog.discoverSkills,
              categories: initialCatalog.categories,
              totalPages: initialCatalog.totalPages,
              totalAvailable: initialCatalog.totalAvailable,
            },
          ],
        ])
      : new Map()
  );
  const detailCacheRef = useRef<Map<string, MarketplaceSkillDetail>>(
    initialCatalog
      ? new Map(Object.entries(initialCatalog.detailsBySlug))
      : new Map()
  );
  const detailInflightRef = useRef<
    Map<string, Promise<MarketplaceSkillDetail | null>>
  >(new Map());

  const [categories, setCategories] = useState<MarketplaceCategory[]>(
    initialCatalog?.categories ?? []
  );
  const [discoverSkills, setDiscoverSkills] = useState<MarketplaceSkillSummary[]>(
    initialCatalog?.discoverSkills ?? []
  );
  const [trendingSkills, setTrendingSkills] = useState<MarketplaceSkillSummary[]>(
    initialCatalog?.trendingSkills ?? []
  );
  const [recentSkills, setRecentSkills] = useState<MarketplaceSkillSummary[]>(
    initialCatalog?.recentSkills ?? []
  );
  const [totalPages, setTotalPages] = useState(
    initialCatalog?.totalPages ?? 1
  );
  const [totalAvailable, setTotalAvailable] = useState(
    initialCatalog?.totalAvailable ?? 0
  );
  const [discoverLoading, setDiscoverLoading] = useState(!initialCatalog);
  const [discoverError, setDiscoverError] = useState<string | null>(null);

  // User library state
  const [mySkills, setMySkills] = useState<SkillwickSkill[]>([]);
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
    (
      cat: string,
      sort: MarketplaceSort,
      pg: number,
      src: "curated" | "aitmpl" | "uiskills" = catalogSource,
      q: string = searchQuery
    ) => {
      const hit = discoverCacheRef.current.get(`${src}:${cat}:${sort}:${pg}:${q.trim()}`);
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
    [catalogSource, searchQuery]
  );

  const switchCatalogSource = useCallback(
    (nextSource: "curated" | "aitmpl" | "uiskills") => {
      const nextSort: MarketplaceSort = "popular";
      const nextCat = "all";
      setCatalogSource(nextSource);
      setSelectedCategory(nextCat);
      setSortBy(nextSort);
      setPage(1);
      setSearchQuery("");
      if (!applyDiscoverCacheIfPresent(nextCat, nextSort, 1, nextSource, "")) {
        setDiscoverLoading(true);
      }
    },
    [applyDiscoverCacheIfPresent]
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
      applyDiscoverCacheIfPresent(selectedCategory, sortBy, nextPage, catalogSource, searchQuery);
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
    [applyDiscoverCacheIfPresent, catalogSource, searchQuery, selectedCategory, sortBy]
  );

  const loadDiscover = useCallback(async () => {
    setDiscoverLoading(true);
    setDiscoverError(null);
    try {
      const params = new URLSearchParams({
        source: catalogSource,
        category: selectedCategory,
        sort: sortBy,
        page: String(page),
        pageSize: catalogSource === "curated" ? "9" : "12",
      });
      if (searchQuery.trim()) {
        params.set("q", searchQuery.trim());
      }
      const res = await safeJsonFetch<{
        skills?: MarketplaceSkillSummary[];
        categories?: MarketplaceCategory[];
        pagination?: { totalPages?: number; totalAvailable?: number };
      }>(`/api/skills/discover?${params.toString()}`);
      if (!res.ok) {
        setDiscoverError(res.error);
        setDiscoverSkills([]);
        return;
      }

      setDiscoverSkills(res.data.skills ?? []);
      setCategories(res.data.categories ?? []);
      setTotalPages(res.data.pagination?.totalPages ?? 1);
      setTotalAvailable(res.data.pagination?.totalAvailable ?? 0);
    } finally {
      setDiscoverLoading(false);
    }
  }, [catalogSource, page, searchQuery, selectedCategory, sortBy]);

  const loadMySkills = useCallback(async () => {
    if (!user || !supabaseEnabled) {
      setMySkills([]);
      setImportLogs([]);
      return;
    }
    setLibraryLoading(true);
    try {
      const res = await safeJsonFetch<{
        skills?: SkillwickSkill[];
        importLogs?: SkillImportLogRecord[];
      }>("/api/skills");
      if (res.ok) {
        setMySkills(res.data.skills ?? []);
        setImportLogs(res.data.importLogs ?? []);
      } else {
        toast(res.error, "error");
      }
    } finally {
      setLibraryLoading(false);
    }
  }, [supabaseEnabled, toast, user]);

  const fetchSkillDetailCached = useCallback(
    async (slug: string): Promise<MarketplaceSkillDetail | null> => {
      const hit = detailCacheRef.current.get(slug);
      if (hit) return hit;

      const inflight = detailInflightRef.current.get(slug);
      if (inflight) return inflight;

      const req = safeJsonFetch<{ skill?: MarketplaceSkillDetail }>(
        `/api/skills/discover?slug=${encodeURIComponent(slug)}`
      )
        .then((res) => {
          if (res.ok && res.data.skill) {
            detailCacheRef.current.set(slug, res.data.skill);
            return res.data.skill;
          }
          return null;
        })
        .catch(() => null)
        .finally(() => {
          detailInflightRef.current.delete(slug);
        });

      detailInflightRef.current.set(slug, req);
      return req;
    },
    []
  );

  const prefetchMarketplaceDetailsBatch = useCallback(
    async (slugs: string[]) => {
      const missing = slugs.filter(
        (slug) =>
          slug &&
          !detailCacheRef.current.has(slug) &&
          !detailInflightRef.current.has(slug)
      );
      if (missing.length === 0) return;

      const batchPromise = safeJsonFetch<{
        skills?: Record<string, MarketplaceSkillDetail>;
      }>(`/api/skills/discover?slugs=${encodeURIComponent(missing.join(","))}`)
        .then((res) => {
          if (res.ok && res.data.skills) {
            for (const [slug, detail] of Object.entries(res.data.skills)) {
              detailCacheRef.current.set(slug, detail);
            }
          }
        })
        .catch(() => undefined);

      await batchPromise;
    },
    []
  );

  useEffect(() => {
    const trimmedQ = searchQuery.trim();
    const cacheKey = `${catalogSource}:${selectedCategory}:${sortBy}:${page}:${trimmedQ}`;
    if (discoverCacheRef.current.has(cacheKey)) {
      const hit = discoverCacheRef.current.get(cacheKey)!;
      setDiscoverSkills(hit.skills);
      setCategories(hit.categories);
      setTotalPages(hit.totalPages);
      setTotalAvailable(hit.totalAvailable);
      setDiscoverLoading(false);
      void prefetchMarketplaceDetailsBatch(hit.skills.map((s) => s.slug));
      return;
    }

    let active = true;
    async function syncDiscover() {
      setDiscoverLoading(true);
      try {
        const params = new URLSearchParams({
          source: catalogSource,
          category: selectedCategory,
          sort: sortBy,
          page: String(page),
          pageSize: catalogSource === "curated" ? "9" : "12",
        });
        if (trimmedQ) {
          params.set("q", trimmedQ);
        }
        const res = await safeJsonFetch<{
          skills?: MarketplaceSkillSummary[];
          categories?: MarketplaceCategory[];
          pagination?: { totalPages?: number; totalAvailable?: number };
        }>(`/api/skills/discover?${params.toString()}`);
        if (!active) return;
        if (!res.ok) {
          setDiscoverError(res.error);
          setDiscoverSkills([]);
          return;
        }
        setDiscoverError(null);
        const nextSkills = res.data.skills ?? [];
        const nextCategories = res.data.categories ?? [];
        const nextTotalPages = res.data.pagination?.totalPages ?? 1;
        const nextTotalAvailable = res.data.pagination?.totalAvailable ?? 0;

        discoverCacheRef.current.set(cacheKey, {
          skills: nextSkills,
          categories: nextCategories,
          totalPages: nextTotalPages,
          totalAvailable: nextTotalAvailable,
        });

        setDiscoverSkills(nextSkills);
        setCategories(nextCategories);
        setTotalPages(nextTotalPages);
        setTotalAvailable(nextTotalAvailable);
        void prefetchMarketplaceDetailsBatch(nextSkills.map((s) => s.slug));
      } finally {
        if (active) setDiscoverLoading(false);
      }
    }
    void syncDiscover();
    return () => {
      active = false;
    };
  }, [catalogSource, page, prefetchMarketplaceDetailsBatch, searchQuery, selectedCategory, sortBy]);

  useEffect(() => {
    if (initialCatalog) return;
    let active = true;
    async function syncOverview() {
      const [trendRes, recentRes] = await Promise.all([
        safeJsonFetch<{ skills?: MarketplaceSkillSummary[] }>(
          "/api/skills/discover?sort=trending&page=1&pageSize=6"
        ),
        safeJsonFetch<{ skills?: MarketplaceSkillSummary[] }>(
          "/api/skills/discover?sort=recent&page=1&pageSize=6"
        ),
      ]);
      if (!active) return;
      if (trendRes.ok) {
        setTrendingSkills(trendRes.data.skills ?? []);
      }
      if (recentRes.ok) {
        setRecentSkills(recentRes.data.skills ?? []);
      }
    }
    void syncOverview();
    return () => {
      active = false;
    };
  }, [initialCatalog]);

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
        const res = await safeJsonFetch<{
          skills?: SkillwickSkill[];
          importLogs?: SkillImportLogRecord[];
        }>("/api/skills");
        if (!active) return;
        if (res.ok) {
          setMySkills(res.data.skills ?? []);
          setImportLogs(res.data.importLogs ?? []);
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
      const loaded = await fetchSkillDetailCached(slug);
      if (!loaded) {
        setInspectError("Failed to inspect skill details.");
        return;
      }
      setInspectedSkill(loaded);
    } finally {
      setLoadingInspect(false);
    }
  };

  const handleDuplicateSkill = async (skill: SkillwickSkill) => {
    const res = await safeJsonFetch("/api/skills", {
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
    } else {
      toast(res.error, "error");
    }
  };

  const handleDeleteSkill = async (skill: SkillwickSkill) => {
    const res = await safeJsonFetch(`/api/skills/${skill.id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setMySkills((prev) => prev.filter((s) => s.id !== skill.id));
      toast(`Deleted "${skill.name}"`, "info");
    } else {
      toast(res.error, "error");
    }
  };

  const existingSkillNames = useMemo(
    () => mySkills.map((s) => s.name),
    [mySkills]
  );

  const filteredMySkills = useMemo(() => {
    return mySkills.filter((skill) => {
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
  }, [libraryCategory, librarySearch, mySkills]);

  const renderMarketplaceCard = (item: MarketplaceSkillSummary) => (
    <ScrollReveal
      key={item.slug}
      className="min-w-0 flex"
      onMouseEnter={() => void fetchSkillDetailCached(item.slug)}
      onFocus={() => void fetchSkillDetailCached(item.slug)}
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
          ) : item.tags[0]?.startsWith("#") ? (
            <span className="rounded-md border border-[#EA580C]/40 bg-[#EA580C]/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#FF944D] tabular-nums">
              {item.tags[0]}
            </span>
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
                <h3 className="text-sm font-semibold text-ink group-hover:text-[#CC5500] transition-colors line-clamp-2 break-words leading-snug">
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
              {item.isCurated ? "Skillwick Studio" : `${item.author} · ${item.license}`}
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
    </ScrollReveal>
  );

  const renderSavedSkillCard = (skill: SkillwickSkill) => (
    <ScrollReveal key={skill.id} className="min-w-0 flex">
      <FloatingWindow
        interactive
        showDots={false}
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
                  className="block text-base font-semibold text-ink hover:text-[#CC5500] transition-colors break-words leading-snug"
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
    </ScrollReveal>
  );

  const activeSectionMeta = SIDEBAR_ITEMS.find((item) => item.id === section);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.38, ease: EASE_SMOOTH }}
      className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6"
    >
      {/* Sub-panel Top Header Bar (only rendered when inside an opened option; Overview starts straight with Workspace & Skills) */}
      <AnimatePresence initial={false}>
        {section !== "overview" && (
          <motion.div
            key={`panel-header-${section}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE_SMOOTH }}
          >
            <SkillwickBorderBeam borderRadius={16}>
              <FloatingWindow
                highlighted
                animateIn={false}
                className="mx-auto w-full max-w-5xl"
                title={`Skills Hub · ${activeSectionMeta?.label ?? "Workspace"}`}
              >
              <div className="px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => selectSection("overview")}
                    className="border-[#CC5500]/60 bg-[#CC5500]/15 text-[#CC5500] hover:bg-[#CC5500]/25 hover:border-[#CC5500] font-semibold shadow-sm shadow-[#CC5500]/15 shrink-0"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Back to Skills Hub
                  </Button>
                  <h1 className="text-lg sm:text-xl font-bold tracking-tight text-ink">
                    {activeSectionMeta?.label ?? "Skills Hub"}
                  </h1>
                </div>
                <span className="text-xs text-ink-muted">
                  {section === "discover"
                    ? `${totalAvailable || 103} curated skills`
                    : "Skillwick Skills Workspace"}
                </span>
              </div>
            </FloatingWindow>
            </SkillwickBorderBeam>
          </motion.div>
        )}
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
            <SkillwickBorderBeam borderRadius={16}>
              <FloatingWindow
                highlighted
                animateIn={false}
                title="Hub Workspace"
                badge={<Badge variant="outline">8 Panels</Badge>}
              >
                <nav aria-label="Skills Hub Navigation" className="p-2.5 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-1 gap-1.5">
                  {SIDEBAR_ITEMS.map((item) => {
                    const active = section === item.id;
                    const isAiHighlight =
                      (item.id === "generator" || item.id === "tools") && !active;
                    const tabBtn = (
                      <button
                        type="button"
                        onClick={() => selectSection(item.id)}
                        className={`relative w-full min-w-0 flex items-center justify-between gap-1.5 rounded-xl px-2.5 py-2 text-[11px] sm:text-xs font-medium transition-colors text-left ${
                          active
                            ? "bg-[#CC5500]/15 text-[#CC5500] border border-[#CC5500]/30"
                            : isAiHighlight
                              ? "border border-[#FFC63E]/55 bg-[#FFC63E]/12 text-[#FFC63E] hover:bg-[#FFC63E]/20 font-semibold shadow-sm shadow-[#FFC63E]/10"
                              : "text-ink-secondary hover:bg-elevated/60 hover:text-ink border border-transparent"
                        }`}
                      >
                        <span className="flex items-center gap-1.5 min-w-0">
                          <span className="shrink-0">{item.icon}</span>
                          <span className="truncate">{item.label}</span>
                        </span>
                        {item.id === "generator" && (
                          <span className="shrink-0 whitespace-nowrap rounded-full bg-[#FFC63E]/20 px-1.5 py-0.5 text-[10px] font-bold leading-none text-[#FFC63E]">
                            AI
                          </span>
                        )}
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
                      </button>
                    );

                    return active ? (
                      <SkillwickBorderBeam
                        key={item.id}
                        borderRadius={12}
                        energized
                        className="w-full"
                      >
                        {tabBtn}
                      </SkillwickBorderBeam>
                    ) : (
                      <React.Fragment key={item.id}>{tabBtn}</React.Fragment>
                    );
                  })}
                </nav>
              </FloatingWindow>
            </SkillwickBorderBeam>

            <FloatingWindow showDots={false} title="Skillwick Native Library" className="hidden lg:flex">
              <div className="p-4 space-y-2">
                <p className="text-xs text-ink-secondary leading-relaxed">
                  Every built-in skill is engineered directly for Skillwick with clear triggers, workflows, and ready-to-export SKILL.md packs.
                </p>
                <button
                  type="button"
                  onClick={() => selectSection("generator")}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#CC5500] hover:underline"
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
          <motion.div
            key={section}
            initial={{ opacity: 0, y: 16, scale: 0.992 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.36, ease: EASE_SMOOTH }}
            className="space-y-6"
          >
          {/* SECTION: OVERVIEW */}
          {section === "overview" && (
            <div className="space-y-6">
              {/* Skills Hub Welcome Typing Strip */}
              <div className="rounded-2xl border border-border-subtle bg-surface/85 px-4 py-4 sm:px-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-1.5 min-w-0">
                  <div className="inline-flex max-w-full items-center gap-1.5 whitespace-nowrap rounded-lg border border-border-subtle bg-[#0E1216] px-2.5 py-1 text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-ink-secondary">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#EA580C] shrink-0" />
                    <span className="shrink-0">Skills Hub &middot;</span>
                    <TypewriterCycle
                      phrases={[
                        "100+ Ready AI Skills",
                        "5 Built-In AI Tools",
                        "1-Click Skill Packs",
                        "Beginner Skill Hub",
                      ]}
                      className="text-[#F3F5F7]"
                    />
                  </div>
                  <h1 className="text-lg sm:text-2xl font-bold tracking-tight text-ink leading-[1.28]">
                    <TypewriterSplitText
                      prefix="Ready-to-Use AI Skills &"
                      highlight="Custom Skill Packs."
                      breakBeforeHighlight
                      showUnderline
                      charDelayMs={38}
                      startDelayMs={240}
                    />
                  </h1>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <Button size="sm" onClick={() => selectSection("generator")}>
                    <Wand2 className="h-3.5 w-3.5" />
                    Generate Skill
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      switchCatalogSource("aitmpl");
                      selectSection("discover");
                    }}
                  >
                    <Flame className="h-3.5 w-3.5 text-[#FFC63E]" />
                    AITMPL Top (400)
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      switchCatalogSource("uiskills");
                      selectSection("discover");
                    }}
                  >
                    <Boxes className="h-3.5 w-3.5 text-[#EA580C]" />
                    UI Skills (887)
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      switchCatalogSource("curated");
                      selectSection("discover");
                    }}
                  >
                    <Compass className="h-3.5 w-3.5" />
                    Browse All
                  </Button>
                </div>
              </div>

              {/* Featured Skills */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-semibold text-ink flex items-center gap-2">
                    <Star className="h-4 w-4 text-[#FFC63E]" />
                    Best &amp; Featured Skills
                  </h2>
                  <button
                    type="button"
                    onClick={() => {
                      applyDiscoverCacheIfPresent("all", "popular", 1, "curated", searchQuery);
                      setSelectedCategory("all");
                      setSortBy("popular");
                      setPage(1);
                      selectSection("discover");
                    }}
                    className="text-xs font-medium text-[#CC5500] hover:underline"
                  >
                    Browse All 183 Packs &rarr;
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
                  <div className="flex items-center justify-between">
                    <h2 className="text-base font-semibold text-ink flex items-center gap-2">
                      <Flame className="h-4 w-4 text-[#CC5500]" />
                      Trending Skills
                    </h2>
                    <button
                      type="button"
                      onClick={() => {
                        applyDiscoverCacheIfPresent("all", "trending", 1, "curated", "");
                        setCatalogSource("curated");
                        setSelectedCategory("all");
                        setSortBy("trending");
                        setPage(1);
                        selectSection("discover");
                      }}
                      className="text-xs font-medium text-[#CC5500] hover:underline"
                    >
                      Explore Trending &rarr;
                    </button>
                  </div>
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

              {/* Bottom Summary Floating Cards: Catalog, Saved Library, Export Packs */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 pt-2">
                <FloatingWindow interactive showDots={false} title="Catalog">
                  <div className="p-4">
                    <div className="text-2xl font-bold text-ink tabular-nums">
                      1,470 Skills
                    </div>
                    <div className="mt-1 text-xs text-ink-secondary">
                      183 Skillwick packs &middot; 400 AITMPL top &middot; 887 UI Skills
                    </div>
                  </div>
                </FloatingWindow>
                <FloatingWindow interactive showDots={false} title="Saved Library">
                  <div className="p-4">
                    <div className="text-2xl font-bold text-[#CC5500]">
                      {mySkills.length}
                    </div>
                    <div className="mt-1 text-xs text-ink-secondary">
                      {mySkills.filter((s) => s.origin_type === "imported_rewritten").length}{" "}
                      AI-transformed original skills
                    </div>
                  </div>
                </FloatingWindow>
                <FloatingWindow interactive showDots={false} title="Export Packs">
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
                  <span className="text-[11px] font-mono text-ink-muted tabular-nums">
                    {totalAvailable}{" "}
                    {catalogSource === "uiskills"
                      ? "UI Skills"
                      : catalogSource === "aitmpl"
                        ? "AITMPL Skills"
                        : "skills"}
                  </span>
                }
              >
                <div className="p-4 space-y-3.5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <GooeyPills<"curated" | "aitmpl" | "uiskills">
                      items={[
                        { id: "curated", label: "Skillwick Packs (183)" },
                        { id: "aitmpl", label: "AITMPL Top (400)" },
                        { id: "uiskills", label: "UI Skills (887)" },
                      ]}
                      activeId={catalogSource}
                      onSelect={switchCatalogSource}
                      fill="#EA580C"
                      radius={8}
                      className="inline-block max-w-full rounded-xl border border-border-subtle bg-elevated/50 p-1"
                      buttonClassName="rounded-lg px-3 py-1.5 text-xs font-medium"
                    />
                    <div className="w-full sm:w-64">
                      <Input
                        placeholder={
                          catalogSource === "uiskills"
                            ? "Search 887 UI Skills..."
                            : catalogSource === "aitmpl"
                              ? "Search 400 AITMPL Skills..."
                              : "Search curated skills..."
                        }
                        value={searchQuery}
                        onChange={(e) => {
                          setSearchQuery(e.target.value);
                          setPage(1);
                        }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-12 items-end">
                    <div className="md:col-span-7">
                      <Select
                        label={
                          catalogSource === "uiskills"
                            ? "UI Skills Topic"
                            : catalogSource === "aitmpl"
                              ? "AITMPL Category"
                              : "Browse by Category"
                        }
                        value={
                          catalogSource === "curated" &&
                          selectedCategory === "video-shorts" &&
                          sortBy === "trending"
                            ? "video-shorts:trending"
                            : catalogSource === "curated" &&
                                selectedCategory === "all" &&
                                sortBy === "trending"
                              ? "trending"
                              : selectedCategory
                        }
                        onChange={(e) => {
                          const nextVal = e.target.value;
                          if (catalogSource === "curated" && nextVal === "video-shorts:trending") {
                            applyDiscoverCacheIfPresent("video-shorts", "trending", 1, "curated", searchQuery);
                            setSelectedCategory("video-shorts");
                            setSortBy("trending");
                            setPage(1);
                            return;
                          }
                          if (catalogSource === "curated" && nextVal === "trending") {
                            applyDiscoverCacheIfPresent("all", "trending", 1, "curated", searchQuery);
                            setSelectedCategory("all");
                            setSortBy("trending");
                            setPage(1);
                            return;
                          }
                          applyDiscoverCacheIfPresent(nextVal, sortBy, 1, catalogSource, searchQuery);
                          setPage(1);
                          setSelectedCategory(nextVal);
                        }}
                      >
                        <option value="all">
                          {catalogSource === "uiskills"
                            ? "All 18 UI Topics (887)"
                            : catalogSource === "aitmpl"
                              ? "All AITMPL Categories (400)"
                              : "All Categories"}
                        </option>
                        {catalogSource === "curated" && (
                          <>
                            <option value="video-shorts:trending">
                              Video &amp; Shorts &middot; Trending
                            </option>
                            <option value="trending">All Categories &middot; Trending</option>
                          </>
                        )}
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
                          applyDiscoverCacheIfPresent(selectedCategory, nextSort, 1, catalogSource, searchQuery);
                          setPage(1);
                          setSortBy(nextSort);
                        }}
                      >
                        <option value="popular">
                          {catalogSource === "uiskills"
                            ? "Best & Featured First"
                            : catalogSource === "aitmpl"
                              ? "Best & SAFE First"
                              : "Best Skills First"}
                        </option>
                        <option value="trending">
                          {catalogSource === "uiskills"
                            ? "Trending (Motion & Interactive)"
                            : catalogSource === "aitmpl"
                              ? "Trending AI & Engineering"
                              : "Trending Now"}
                        </option>
                        <option value="recent">
                          {catalogSource === "aitmpl" ? "Rising Gems (#81 → #400)" : "Newest Additions"}
                        </option>
                        <option value="all">
                          {catalogSource === "uiskills"
                            ? "Directory Order (#1 → #887)"
                            : catalogSource === "aitmpl"
                              ? "Most Downloaded (#1 → #400)"
                              : "Top Quality Score (#1 → #183)"}
                        </option>
                      </Select>
                    </div>
                  </div>

                  {/* Quick Sort Mode Switcher */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-border-subtle">
                    <span className="text-[11px] font-medium uppercase tracking-wider text-ink-muted">
                      Sort Mode
                    </span>
                    <GooeyPills<MarketplaceSort>
                      items={[
                        {
                          id: "popular",
                          label: catalogSource === "aitmpl" ? "Best & SAFE" : "Best First",
                        },
                        { id: "trending", label: "Trending Now" },
                        {
                          id: "recent",
                          label: catalogSource === "aitmpl" ? "Rising Gems" : "Newest",
                        },
                        {
                          id: "all",
                          label:
                            catalogSource === "uiskills"
                              ? "#1 → #887 Order"
                              : catalogSource === "aitmpl"
                                ? "Most Downloaded"
                                : "Score Order",
                        },
                      ]}
                      activeId={sortBy}
                      onSelect={(nextSort) => {
                        applyDiscoverCacheIfPresent(
                          selectedCategory,
                          nextSort,
                          1,
                          catalogSource,
                          searchQuery
                        );
                        setSortBy(nextSort);
                        setPage(1);
                      }}
                      fill="#EA580C"
                      radius={9999}
                      className="inline-block max-w-full rounded-full border border-border-subtle bg-elevated/45 p-1"
                      buttonClassName="rounded-full px-3 py-1 text-[11px] font-medium"
                    />
                  </div>

                  {/* Quick Category & Trending Pills */}
                  <div className="pt-2 border-t border-border-subtle">
                    {catalogSource === "uiskills" || catalogSource === "aitmpl" ? (
                      <GooeyPills<string>
                        items={[
                          {
                            id: "all",
                            label:
                              catalogSource === "aitmpl"
                                ? "All Categories (400)"
                                : "All Topics (887)",
                          },
                          ...categories.slice(0, 12).map((cat) => ({
                            id: cat.slug,
                            label: cat.name,
                          })),
                        ]}
                        activeId={selectedCategory}
                        onSelect={(nextTopic) => {
                          applyDiscoverCacheIfPresent(nextTopic, sortBy, 1, catalogSource, searchQuery);
                          setSelectedCategory(nextTopic);
                          setPage(1);
                        }}
                        fill="#EA580C"
                        radius={9999}
                        className="rounded-2xl border border-border-subtle bg-elevated/45 p-1"
                        buttonClassName="rounded-full px-3 py-1 text-[11px] font-medium"
                      />
                    ) : (
                      <GooeyPills<string>
                        items={[
                          {
                            id: "video-shorts:trending",
                            label: (
                              <span className="inline-flex items-center gap-1">
                                <Flame className="h-3 w-3" />
                                Video &amp; Shorts &middot; Trending
                              </span>
                            ),
                          },
                          {
                            id: "all:trending",
                            label: (
                              <span className="inline-flex items-center gap-1">
                                <Sparkles className="h-3 w-3" />
                                Trending
                              </span>
                            ),
                          },
                          {
                            id: "all:all",
                            label: "All Categories",
                          },
                          ...categories.slice(0, 6).map((cat) => ({
                            id: cat.slug,
                            label: cat.name,
                          })),
                        ]}
                        activeId={
                          selectedCategory === "video-shorts" && sortBy === "trending"
                            ? "video-shorts:trending"
                            : selectedCategory === "all" && sortBy === "trending"
                              ? "all:trending"
                              : selectedCategory === "all"
                                ? "all:all"
                                : selectedCategory
                        }
                        onSelect={(nextId) => {
                          if (nextId === "video-shorts:trending") {
                            applyDiscoverCacheIfPresent("video-shorts", "trending", 1, "curated", searchQuery);
                            setSelectedCategory("video-shorts");
                            setSortBy("trending");
                            setPage(1);
                          } else if (nextId === "all:trending") {
                            applyDiscoverCacheIfPresent("all", "trending", 1, "curated", searchQuery);
                            setSelectedCategory("all");
                            setSortBy("trending");
                            setPage(1);
                          } else if (nextId === "all:all") {
                            applyDiscoverCacheIfPresent("all", "all", 1, "curated", searchQuery);
                            setSelectedCategory("all");
                            setSortBy("all");
                            setPage(1);
                          } else {
                            const nextSort = sortBy === "trending" ? "all" : sortBy;
                            applyDiscoverCacheIfPresent(nextId, nextSort, 1, "curated", searchQuery);
                            setSelectedCategory(nextId);
                            setSortBy(nextSort);
                            setPage(1);
                          }
                        }}
                        fill="#EA580C"
                        radius={9999}
                        className="rounded-2xl border border-border-subtle bg-elevated/45 p-1"
                        buttonClassName="rounded-full px-3 py-1 text-[11px] font-medium"
                      />
                    )}
                  </div>
                </div>
              </FloatingWindow>

              <div ref={skillsGridTopRef} className="scroll-mt-24 space-y-5">
                <motion.div
                  key={`${selectedCategory}:${sortBy}:${page}:${discoverLoading ? "loading" : "ready"}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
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
              </div>
            </div>
          )}

          {/* SECTION: CATEGORIES */}
          {section === "categories" && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => {
                    applyDiscoverCacheIfPresent("video-shorts", "trending", 1);
                    setSelectedCategory("video-shorts");
                    setSortBy("trending");
                    setPage(1);
                    selectSection("discover");
                  }}
                  className="text-left flex w-full"
                >
                  <FloatingWindow
                    interactive
                    highlighted
                    showDots={false}
                    animateIn={false}
                    title="Video & Shorts · Trending"
                    badge={
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#CC5500]/20 px-2 py-0.5 text-[10px] font-semibold text-[#FF944D]">
                        <Flame className="h-3 w-3" />
                        Hot Now
                      </span>
                    }
                    rightSlot={
                      <span className="text-[11px] font-medium text-[#CC5500]">
                        Explore Trending &rarr;
                      </span>
                    }
                    className="w-full"
                  >
                    <div className="p-4">
                      <p className="text-xs text-ink-secondary leading-relaxed">
                        Top trending explainer-video, stickman, Vox paper-collage, GSAP motion, 3D WebGL, and faceless Shorts skills ready to run.
                      </p>
                    </div>
                  </FloatingWindow>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    applyDiscoverCacheIfPresent("all", "trending", 1);
                    setSelectedCategory("all");
                    setSortBy("trending");
                    setPage(1);
                    selectSection("discover");
                  }}
                  className="text-left flex w-full"
                >
                  <FloatingWindow
                    interactive
                    showDots={false}
                    animateIn={false}
                    title="All Categories · Trending"
                    badge={
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#FFC63E]/15 px-2 py-0.5 text-[10px] font-semibold text-[#FFC63E]">
                        <Sparkles className="h-3 w-3" />
                        Curated
                      </span>
                    }
                    rightSlot={
                      <span className="text-[11px] font-medium text-[#CC5500]">
                        Open Trending &rarr;
                      </span>
                    }
                    className="w-full"
                  >
                    <div className="p-4">
                      <p className="text-xs text-ink-secondary leading-relaxed">
                        Fastest-rising Skillwick skills across Video &amp; Shorts, frontend, browser automation, SEO, and marketing workflows.
                      </p>
                    </div>
                  </FloatingWindow>
                </button>
              </div>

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
                    <ScrollReveal key={cat.slug} delay={(idx % 3) * 0.05} className="flex">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedCategory(cat.slug);
                          setPage(1);
                          selectSection("discover");
                        }}
                        className="text-left flex w-full"
                      >
                        <FloatingWindow
                          interactive
                          showDots={false}
                          animateIn={false}
                          title={cat.name}
                          rightSlot={
                            <span className="text-[11px] font-medium text-[#CC5500]">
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
                      </button>
                    </ScrollReveal>
                  ))
                )}
              </div>
            </div>
          )}

          {/* SECTION: MY SKILLS */}
          {section === "my-skills" && (
            <div className="space-y-5">
              {!user ? (
                <FloatingWindow highlighted showDots={false} animateIn={false} title="Skillwick Account Sync">
                  <div className="p-8 text-center space-y-3">
                    <h3 className="text-base font-semibold text-ink">
                      Sign in to Manage Your Saved Skillwick Skills
                    </h3>
                    <p className="text-xs text-ink-secondary max-w-md mx-auto">
                      You can still discover, rewrite, generate, and download skills as guests. Sign in to persist versions and imports across devices.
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
                      <div className="flex flex-wrap gap-2">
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
                          Upload .md / .zip
                        </Button>
                      </div>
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

                  {importLogs.length > 0 && (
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
                    Every imported skill is treated strictly as untrusted data, scanned for dangerous commands, cleanly rewritten into an original Skillwick skill, and stored with transparent license &amp; source attribution.
                  </p>
                </div>
                <div className="pt-2 flex flex-wrap gap-2">
                  <Link
                    href="/settings"
                    className={buttonVariants({ variant: "outline", size: "sm" })}
                  >
                    Manage Skillwick Account Settings
                  </Link>
                </div>
              </div>
            </FloatingWindow>
          )}
          </motion.div>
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
