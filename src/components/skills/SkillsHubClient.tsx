"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Boxes,
  Compass,
  CopyPlus,
  Download,
  FileArchive,
  Flame,
  GitBranch,
  Layers,
  Lock,
  Package,
  PenTool,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Star,
  Trash2,
  Upload,
  Wand2,
  Wrench,
} from "lucide-react";
import { TOTAL_SKILLS_LABEL } from "@/lib/constants/site-stats";
import { useApp } from "@/components/providers/AppProviders";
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
import type { InitialCuratedHubData } from "@/lib/skills/skillwick-catalog";
import { Skeleton } from "@/components/ui/Skeleton";

const SkillGeneratorPanel = dynamic(
  () =>
    import("@/components/skills/SkillGeneratorPanel").then(
      (m) => m.SkillGeneratorPanel
    ),
  {
    ssr: false,
    loading: () => (
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <Skeleton className="lg:col-span-5 h-[420px] rounded-2xl" />
        <Skeleton className="lg:col-span-7 h-[420px] rounded-2xl" />
      </div>
    ),
  }
);

const SkillToolsPanel = dynamic(
  () =>
    import("@/components/skills/SkillToolsPanel").then(
      (m) => m.SkillToolsPanel
    ),
  {
    ssr: false,
    loading: () => (
      <div className="space-y-4">
        <Skeleton className="h-14 w-full rounded-2xl" />
        <Skeleton className="h-[460px] w-full rounded-2xl" />
      </div>
    ),
  }
);
import { BotEmptyPanel } from "@/components/motion/BotEmptyPanel";
import { GooeyPills } from "@/components/motion/GooeyPills";
import { LiquidMetalButton } from "@/components/motion/LiquidMetalCta";
import {
  SkillwickBotAvatar,
  SkillwickBotRoster,
} from "@/components/motion/SkillwickBotAvatar";
import { Badge } from "@/components/ui/Badge";
import { Button, buttonVariants } from "@/components/ui/Button";
import { Input, Select } from "@/components/ui/FormControls";
import {
  EASE_SMOOTH,
  FloatingWindow,
  ScrollReveal,
} from "@/components/ui/MotionPrimitives";
import { TypewriterSplitText } from "@/components/ui/TypewriterText";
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
  {
    id: "generator",
    label: "AI Generator",
    icon: <Wand2 className="h-4 w-4" />,
  },
  { id: "tools", label: "AI Tools", icon: <Wrench className="h-4 w-4" /> },
  {
    id: "create",
    label: "Create New",
    icon: <PenTool className="h-4 w-4" />,
  },
  { id: "my-skills", label: "My Skills", icon: <Layers className="h-4 w-4" /> },
];

const MarketplaceSkillCard = React.memo(function MarketplaceSkillCard({
  item,
  onPrefetch,
  onInspect,
}: {
  item: MarketplaceSkillSummary;
  onPrefetch: (slug: string) => void;
  onInspect: (slug: string) => void;
}) {
  return (
    <ScrollReveal
      className="min-w-0 flex"
      onMouseEnter={() => onPrefetch(item.slug)}
      onFocus={() => onPrefetch(item.slug)}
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
            <span className="rounded-md border border-[#C2410C]/40 bg-[#C2410C]/12 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#9A3412] tabular-nums">
              {item.tags[0]}
            </span>
          ) : undefined
        }
        rightSlot={
          <span className="inline-flex items-center gap-1 text-[11px] text-ink-muted">
            <Star className="h-3 w-3 text-[#925107]" />
            {item.githubStars.toLocaleString()}
          </span>
        }
        className="paper-fold group w-full justify-between"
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
                <h3 className="text-sm font-semibold text-ink group-hover:text-[#B83B07] transition-colors line-clamp-2 break-words leading-snug">
                  {item.name}
                </h3>
                <p className="mt-1 text-xs text-ink-secondary line-clamp-3 break-words leading-relaxed">
                  {item.description || "Structured AI agent workflow specification."}
                </p>
              </div>
            </div>

            {item.uses && item.uses.length > 0 && (
              <div className="rounded-xl border border-[#E1D0BE] bg-[#EBDACA]/35 p-2.5 space-y-1 min-w-0">
                <div className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#9A3412]">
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

            <div className="flex flex-wrap gap-1.5">
              {item.platforms.slice(0, 4).map((plat) => (
                <span
                  key={plat}
                  className="rounded-md bg-[#EBDACA]/55 px-2 py-0.5 text-[10px] text-ink-secondary border border-[#DECBB7]"
                >
                  {plat}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#DECBB7]">
            <span className="flex-1 text-[11px] text-ink-muted truncate min-w-0">
              {item.isCurated ? "Skillwick Studio" : `${item.author} · ${item.license}`}
            </span>
            <Button
              size="sm"
              variant="outline"
              className="shrink-0 border-[#C1A68C] bg-[#EBDACA]/45 hover:border-[#C2410C]/60 hover:bg-[#C2410C]/15 hover:text-[#9A3412] transition-colors"
              onClick={() => onInspect(item.slug)}
            >
              View &amp; Use
            </Button>
          </div>
        </div>
      </FloatingWindow>
    </ScrollReveal>
  );
});

export function SkillsHubClient({
  initialCatalog,
}: {
  initialCatalog?: InitialCuratedHubData;
} = {}) {
  const { user, supabaseEnabled, toast } = useApp();
  const searchParams = useSearchParams();
  const initialSectionParam = searchParams.get("section");
  const validSections: HubSection[] = [
    "overview",
    "discover",
    "categories",
    "generator",
    "tools",
    "create",
    "my-skills",
    "settings",
  ];
  const initialSection: HubSection =
    initialSectionParam === "categories"
      ? "discover"
      : initialSectionParam === "settings"
        ? "overview"
        : validSections.includes(initialSectionParam as HubSection)
          ? (initialSectionParam as HubSection)
          : "overview";
  const [section, setSection] = useState<HubSection>(initialSection);
  const [generatorMounted, setGeneratorMounted] = useState(() => initialSection === "generator");
  const [createMounted, setCreateMounted] = useState(() => initialSection === "create");
  const [toolsMounted, setToolsMounted] = useState(() => initialSection === "tools");

  // Unified skills catalog filter state (all 1,540 skills together)
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState<MarketplaceSort>("popular");
  const [page, setPage] = useState(1);

  useEffect(() => {
    const trimmed = searchQuery.trim();
    if (trimmed === debouncedSearchQuery) return;
    const timer = window.setTimeout(() => {
      setDebouncedSearchQuery(trimmed);
    }, trimmed ? 140 : 0);
    return () => window.clearTimeout(timer);
  }, [debouncedSearchQuery, searchQuery]);

  const panelTopRef = useRef<HTMLElement | null>(null);
  const skillsGridTopRef = useRef<HTMLDivElement | null>(null);
  const lastAppliedDiscoverKeyRef = useRef<string | null>(
    initialCatalog ? "unified:all:popular:1:" : null
  );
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
            "unified:all:popular:1:",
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
      src: string = "unified",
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
    [searchQuery]
  );

  const selectSection = useCallback((next: HubSection) => {
    if (next === "generator") setGeneratorMounted(true);
    if (next === "create") setCreateMounted(true);
    if (next === "tools") setToolsMounted(true);
    setSection(next);
    if (typeof window !== "undefined") {
      requestAnimationFrame(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }, []);

  const goToPage = useCallback(
    (nextPage: number) => {
      applyDiscoverCacheIfPresent(selectedCategory, sortBy, nextPage, "unified", searchQuery);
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
    [applyDiscoverCacheIfPresent, searchQuery, selectedCategory, sortBy]
  );

  const loadDiscover = useCallback(async () => {
    setDiscoverLoading(true);
    setDiscoverError(null);
    try {
      const params = new URLSearchParams({
        source: "unified",
        category: selectedCategory,
        sort: sortBy,
        page: String(page),
        pageSize: "12",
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
  }, [page, searchQuery, selectedCategory, sortBy]);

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
    const trimmedQ = debouncedSearchQuery.trim();
    const cacheKey = `unified:${selectedCategory}:${sortBy}:${page}:${trimmedQ}`;
    if (discoverCacheRef.current.has(cacheKey)) {
      const hit = discoverCacheRef.current.get(cacheKey)!;
      if (lastAppliedDiscoverKeyRef.current !== cacheKey) {
        lastAppliedDiscoverKeyRef.current = cacheKey;
        setDiscoverSkills(hit.skills);
        setCategories(hit.categories);
        setTotalPages(hit.totalPages);
        setTotalAvailable(hit.totalAvailable);
        setDiscoverLoading(false);
      }
      const prefetchTimer = window.setTimeout(() => {
        void prefetchMarketplaceDetailsBatch(hit.skills.map((s) => s.slug));
      }, 650);
      return () => window.clearTimeout(prefetchTimer);
    }

    let active = true;
    let prefetchTimer = 0;
    const controller = new AbortController();
    async function syncDiscover() {
      setDiscoverLoading(true);
      try {
        const params = new URLSearchParams({
          source: "unified",
          category: selectedCategory,
          sort: sortBy,
          page: String(page),
          pageSize: "12",
        });
        if (trimmedQ) {
          params.set("q", trimmedQ);
        }
        const res = await safeJsonFetch<{
          skills?: MarketplaceSkillSummary[];
          categories?: MarketplaceCategory[];
          pagination?: { totalPages?: number; totalAvailable?: number };
        }>(`/api/skills/discover?${params.toString()}`, {
          signal: controller.signal,
        });
        if (!active) return;
        if (!res.ok) {
          if (res.code === "ABORTED") return;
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
        lastAppliedDiscoverKeyRef.current = cacheKey;

        setDiscoverSkills(nextSkills);
        setCategories(nextCategories);
        setTotalPages(nextTotalPages);
        setTotalAvailable(nextTotalAvailable);
        prefetchTimer = window.setTimeout(() => {
          if (active) {
            void prefetchMarketplaceDetailsBatch(nextSkills.map((s) => s.slug));
          }
        }, 650);
      } finally {
        if (active) setDiscoverLoading(false);
      }
    }
    void syncDiscover();
    return () => {
      active = false;
      controller.abort();
      window.clearTimeout(prefetchTimer);
    };
  }, [debouncedSearchQuery, page, prefetchMarketplaceDetailsBatch, selectedCategory, sortBy]);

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

  const handleOpenMarketplaceInspect = useCallback(async (slug: string) => {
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
  }, [fetchSkillDetailCached]);

  const handlePrefetchSkill = useCallback(
    (slug: string) => {
      if (!detailCacheRef.current.has(slug)) {
        void fetchSkillDetailCached(slug);
      }
    },
    [fetchSkillDetailCached]
  );

  const handleInspectCard = useCallback(
    (slug: string) => {
      void handleOpenMarketplaceInspect(slug);
    },
    [handleOpenMarketplaceInspect]
  );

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

  const renderMarketplaceCard = useCallback(
    (item: MarketplaceSkillSummary) => (
      <MarketplaceSkillCard
        key={item.slug}
        item={item}
        onPrefetch={handlePrefetchSkill}
        onInspect={handleInspectCard}
      />
    ),
    [handleInspectCard, handlePrefetchSkill]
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
        className="w-full justify-between lg:shadow-[0_4px_12px_-6px_rgba(66,41,24,0.12)] lg:hover:shadow-[0_14px_28px_-12px_rgba(66,41,24,0.22)]"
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
                  className="block text-base font-semibold text-ink hover:text-[#9A3412] transition-colors break-words leading-snug"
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
                <Trash2 className="h-3.5 w-3.5 text-[#9F1239]" />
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
  const sectionSubtitles: Record<HubSection, string> = {
    overview: "Browse, generate, audit, and package portable SKILL.md agent workflows.",
    discover: "Search and filter the full catalog of audited AI coding, design, video, and workflow skills.",
    categories: "Jump straight into curated collections by craft, platform, and trending momentum.",
    "my-skills": "Manage saved versions, cloud sync, imports, and one-click ZIP exports.",
    generator: "Enhance your goal in Skillwick Engine and generate a complete, structured SKILL.md pack.",
    create: "Author clean frontmatter, triggers, workflows, and examples manually with live scoring.",
    tools: "Score quality, upgrade weak rules, test 7-agent compatibility, name, and translate any SKILL.md.",
    settings: "Security sandboxing, AI rewriting rules, and transparent license attribution.",
  };

  return (
    <div className="relative overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[340px] bg-[radial-gradient(ellipse_60%_55%_at_50%_0%,rgba(194,65,12,0.06),transparent_72%)]"
      />
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.38, ease: EASE_SMOOTH }}
        className="relative mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8 space-y-6"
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
              <div className="mx-auto w-full max-w-5xl rounded-2xl border border-[#CBB39B] bg-[radial-gradient(ellipse_70%_80%_at_100%_0%,rgba(194,65,12,0.06),transparent_65%),linear-gradient(170deg,#FFFBF5_0%,#FBF5EC_58%,#F3E6D6_100%)] shadow-[0_14px_34px_-16px_rgba(66,41,24,0.18),0_5px_0_-2px_#EFE1D1,0_5px_0_-1px_#C7AF97] overflow-hidden">
                <div
                  aria-hidden="true"
                  className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#C2410C]/70 to-transparent"
                />
                <div className="px-4 py-3.5 sm:px-5 flex flex-col gap-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => selectSection("overview")}
                        className="border-[#C2410C]/45 bg-[#C2410C]/10 text-[#9A3412] hover:bg-[#C2410C]/20 hover:border-[#C2410C]/70 font-semibold shrink-0"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        Back to Hub
                      </Button>
                      <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#C2410C]/35 bg-[#C2410C]/10 px-2.5 py-0.5 text-[10px] font-mono font-semibold uppercase tracking-wider text-[#9A3412]">
                        {activeSectionMeta?.icon}
                        <span>Skills Hub</span>
                      </span>
                    </div>
                    <span className="rounded-full border border-[#D2B9A0] bg-[#EBDACA]/55 px-2.5 py-1 font-mono text-[10px] sm:text-[11px] font-medium text-ink tabular-nums shrink-0">
                      {section === "discover"
                        ? `${(totalAvailable || 1540).toLocaleString()} skills`
                        : section === "tools"
                          ? "5 AI tools"
                          : section === "my-skills"
                            ? `${mySkills.length} saved`
                            : "SKILL.md v2"}
                    </span>
                  </div>
                  <div className="space-y-0.5 min-w-0">
                    <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-ink">
                      <TypewriterSplitText
                        key={`hub-title-${section}`}
                        prefix={`${activeSectionMeta?.label ?? "Skills Hub"} `}
                        highlight="Workspace"
                        highlightClassName="font-[family-name:var(--font-editorial)] italic font-normal text-[#B83B07] tracking-normal"
                        inline
                        showUnderline
                        underlineColorClass="bg-[#C2410C]"
                        charDelayMs={26}
                        startDelayMs={50}
                      />
                    </h1>
                    <p className="text-xs text-ink-secondary leading-relaxed">
                      {sectionSubtitles[section]}
                    </p>
                  </div>
                </div>
              </div>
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
          <aside className="lg:col-span-3 space-y-4 lg:sticky lg:top-20 lg:[transform:translateZ(0)] lg:[contain:layout_style]">
            <FloatingWindow
              highlighted
              animateIn={false}
              title="Skills Hub"
              badge={<Badge variant="outline">6 Panels</Badge>}
              className="lg:shadow-md"
            >
              <div className="p-2.5">
                <nav aria-label="Skills Hub Navigation">
                  <GooeyPills<HubSection>
                    items={SIDEBAR_ITEMS.map((item) => ({
                      id: item.id,
                      label: (
                        <span className="w-full min-w-0 flex items-center justify-between gap-1.5 text-left">
                          <span className="flex items-center gap-1.5 min-w-0">
                            <span className="shrink-0">{item.icon}</span>
                            <span className="truncate">{item.label}</span>
                          </span>
                          {item.id === "generator" && (
                            <span className="hidden lg:inline-flex shrink-0 whitespace-nowrap rounded-full bg-[#B7791F]/20 px-1.5 py-0.5 text-[10px] font-bold leading-none text-[#925107]">
                              AI
                            </span>
                          )}
                          {item.id === "tools" && (
                            <span className="hidden lg:inline-flex shrink-0 whitespace-nowrap rounded-full bg-[#B7791F]/20 px-1.5 py-0.5 text-[10px] font-bold leading-none text-[#925107]">
                              5
                            </span>
                          )}
                          {item.id === "my-skills" && mySkills.length > 0 && (
                            <span className="shrink-0 whitespace-nowrap rounded-full bg-elevated px-1.5 py-0.5 text-[10px] leading-none text-ink-muted">
                              {mySkills.length}
                            </span>
                          )}
                        </span>
                      ),
                    }))}
                    activeId={section}
                    onSelect={selectSection}
                    fill="#C2410C"
                    radius={10}
                    className="rounded-xl border border-border-subtle bg-elevated/35 p-1.5"
                    itemsClassName="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-1.5"
                    buttonClassName="w-full rounded-[10px] px-2.5 py-2 text-[11px] sm:text-xs font-medium"
                  />
                </nav>
              </div>
            </FloatingWindow>

            <FloatingWindow showDots={false} title="Skillwick Native Library" className="hidden lg:flex">
              <div className="p-4 space-y-3">
                <div className="flex items-center gap-2.5">
                  <SkillwickBotAvatar type="droid" color="#EA580C" size={28} label="Skillwick library bot" />
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-ink">Engineered for Agents</div>
                    <div className="text-[11px] text-ink-muted">9 compatible runtimes</div>
                  </div>
                </div>
                <p className="text-xs text-ink-secondary leading-relaxed">
                  Every built-in skill includes clear triggers, structured workflows, and clean SKILL.md ZIP exports.
                </p>
                <button
                  type="button"
                  onClick={() => selectSection("generator")}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B83B07] hover:text-[#9A3412] transition-colors cursor-pointer"
                >
                  Create Custom Skill with AI
                  <ArrowRight className="h-3.5 w-3.5" />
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
              {/* Skills Hub Welcome Hero Strip */}
              <div className="paper-folio paper-fold relative overflow-hidden rounded-xl px-5 py-5 sm:px-7 sm:py-6 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-2.5 min-w-0">
                  <p className="editorial-kicker">
                    <span>Skills Hub &middot; {TOTAL_SKILLS_LABEL} Ready AI Skills</span>
                  </p>
                  <h1 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-ink leading-[1.16]">
                    <TypewriterSplitText
                      prefix="Ready-to-Use AI Skills &"
                      highlight="Custom Skill Packs."
                      highlightClassName="font-[family-name:var(--font-editorial)] italic font-normal text-[1.1em] text-[#A6340B] tracking-normal"
                      breakBeforeHighlight
                      showUnderline
                      underlineColorClass="bg-[#B83C0E]/80"
                      typingKey="skills"
                    />
                  </h1>
                  <p className="text-xs sm:text-[13px] text-ink-secondary max-w-xl leading-relaxed">
                    Browse audited agent skills, generate custom <code className="text-[#9A3412]">SKILL.md</code> packs with AI, or run 5 diagnostic tools in one place.
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <SkillwickBotRoster busy={discoverLoading} size={26} />
                    <span className="hidden sm:inline-block h-4 w-px bg-[#EBDACA]" aria-hidden="true" />
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-ink-muted">
                      <span className="rounded-md border border-[#D6BFA8] bg-[#EBDACA]/45 px-2 py-0.5 tabular-nums text-ink">1,540+ Skills</span>
                      <span className="rounded-md border border-[#D6BFA8] bg-[#EBDACA]/45 px-2 py-0.5 text-[#9A3412]">5 AI Tools</span>
                      <span className="rounded-md border border-[#D6BFA8] bg-[#EBDACA]/45 px-2 py-0.5 text-ink">SKILL.md + ZIP</span>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 sm:flex sm:flex-col items-stretch sm:w-[172px] gap-2.5 shrink-0">
                  <LiquidMetalButton fullWidth borderRadius={10}>
                    <Button size="sm" onClick={() => selectSection("generator")} className="w-full px-3">
                      <Wand2 className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">Generate Skill</span>
                    </Button>
                  </LiquidMetalButton>
                  <LiquidMetalButton fullWidth borderRadius={10}>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => selectSection("tools")}
                      className="w-full border-transparent bg-[#FBF5EC] hover:bg-[#EFE1D0] hover:text-[#9A3412] px-3"
                    >
                      <Wrench className="h-3.5 w-3.5 shrink-0 text-[#9A3412]" />
                      <span className="truncate">Open AI Tools</span>
                    </Button>
                  </LiquidMetalButton>
                </div>
              </div>

              {/* Featured Skills */}
              <div className="space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-base font-semibold text-ink flex items-center gap-2">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg border border-[#C99B52]/40 bg-[#EED9B3]/50">
                      <Star className="h-3.5 w-3.5 text-[#925107]" />
                    </span>
                    Best &amp; Featured Skills
                  </h2>
                  <button
                    type="button"
                    onClick={() => {
                      applyDiscoverCacheIfPresent("all", "popular", 1, "unified", searchQuery);
                      setSelectedCategory("all");
                      setSortBy("popular");
                      setPage(1);
                      selectSection("discover");
                    }}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#B83B07] hover:text-[#9A3412] transition-colors cursor-pointer shrink-0"
                  >
                    Browse All 1,540
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                {discoverError ? (
                  <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs text-[#92400E] flex items-center justify-between gap-3">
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
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 lg:[contain:layout_style]">
                    {discoverSkills.slice(0, 6).map(renderMarketplaceCard)}
                  </div>
                )}
              </div>

              {/* Trending & Recently Added */}
              {trendingSkills.length > 0 && (
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-base font-semibold text-ink flex items-center gap-2">
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg border border-[#C2410C]/30 bg-[#C2410C]/12">
                        <Flame className="h-3.5 w-3.5 text-[#B83B07]" />
                      </span>
                      Trending Skills
                    </h2>
                    <button
                      type="button"
                      onClick={() => {
                        applyDiscoverCacheIfPresent("all", "trending", 1, "unified", "");
                        setSelectedCategory("all");
                        setSortBy("trending");
                        setPage(1);
                        selectSection("discover");
                      }}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#B83B07] hover:text-[#9A3412] transition-colors cursor-pointer shrink-0"
                    >
                      Explore Trending
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 lg:[contain:layout_style]">
                    {trendingSkills.slice(0, 3).map(renderMarketplaceCard)}
                  </div>
                </div>
              )}

              {recentSkills.length > 0 && (
                <div className="space-y-3.5">
                  <h2 className="text-base font-semibold text-ink flex items-center gap-2">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg border border-[#C99B52]/40 bg-[#EED9B3]/50">
                      <Sparkles className="h-3.5 w-3.5 text-[#925107]" />
                    </span>
                    Recently Added
                  </h2>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 lg:[contain:layout_style]">
                    {recentSkills.slice(0, 3).map(renderMarketplaceCard)}
                  </div>
                </div>
              )}

              {/* Bottom Summary Floating Cards: Catalog, Saved Library, Export Packs */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 pt-2">
                <FloatingWindow interactive showDots={false} title="Catalog">
                  <div className="p-4 flex items-start justify-between gap-3">
                    <div>
                      <div className="text-2xl font-bold text-ink tabular-nums tracking-tight">
                        1,540+
                      </div>
                      <div className="mt-1 text-xs text-ink-secondary leading-relaxed">
                        Coding, design, UI, animation &amp; workflow skills unified
                      </div>
                    </div>
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#D2B9A0] bg-[#EBDACA]/55 text-ink">
                      <Compass className="h-4 w-4" />
                    </span>
                  </div>
                </FloatingWindow>
                <FloatingWindow interactive showDots={false} title="Saved Library">
                  <div className="p-4 flex items-start justify-between gap-3">
                    <div>
                      <div className="text-2xl font-bold text-[#B83B07] tabular-nums tracking-tight">
                        {mySkills.length}
                      </div>
                      <div className="mt-1 text-xs text-ink-secondary leading-relaxed">
                        {mySkills.filter((s) => s.origin_type === "imported_rewritten").length}{" "}
                        AI-transformed original skills
                      </div>
                    </div>
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#C2410C]/25 bg-[#C2410C]/10 text-[#B83B07]">
                      <Boxes className="h-4 w-4" />
                    </span>
                  </div>
                </FloatingWindow>
                <FloatingWindow interactive showDots={false} title="Export Packs">
                  <div className="p-4 flex items-start justify-between gap-3">
                    <div>
                      <div className="text-2xl font-bold text-[#925107] tracking-tight">
                        SKILL.md
                      </div>
                      <div className="mt-1 text-xs text-ink-secondary leading-relaxed">
                        ZIP bundles ready for 9 AI coding agents
                      </div>
                    </div>
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#C99B52]/40 bg-[#EED9B3]/50 text-[#925107]">
                      <Package className="h-4 w-4" />
                    </span>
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
                    {totalAvailable.toLocaleString()} skills
                  </span>
                }
              >
                <div className="p-4 space-y-3.5">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-12 items-end">
                    <div className="md:col-span-5">
                      <Input
                        label="Search All Skills"
                        placeholder="Search all 1,540 skills..."
                        value={searchQuery}
                        onChange={(e) => {
                          setSearchQuery(e.target.value);
                          setPage(1);
                        }}
                      />
                    </div>
                    <div className="md:col-span-4">
                      <Select
                        label="Browse by Category"
                        value={
                          selectedCategory === "video-shorts" && sortBy === "trending"
                            ? "video-shorts:trending"
                            : selectedCategory === "all" && sortBy === "trending"
                              ? "trending"
                              : selectedCategory
                        }
                        onChange={(e) => {
                          const nextVal = e.target.value;
                          if (nextVal === "video-shorts:trending") {
                            applyDiscoverCacheIfPresent("video-shorts", "trending", 1, "unified", searchQuery);
                            setSelectedCategory("video-shorts");
                            setSortBy("trending");
                            setPage(1);
                            return;
                          }
                          if (nextVal === "trending") {
                            applyDiscoverCacheIfPresent("all", "trending", 1, "unified", searchQuery);
                            setSelectedCategory("all");
                            setSortBy("trending");
                            setPage(1);
                            return;
                          }
                          applyDiscoverCacheIfPresent(nextVal, sortBy, 1, "unified", searchQuery);
                          setPage(1);
                          setSelectedCategory(nextVal);
                        }}
                      >
                        <option value="all">All Categories (1,540)</option>
                        <option value="video-shorts:trending">
                          Video &amp; Shorts &middot; Trending
                        </option>
                        <option value="trending">All Categories &middot; Trending</option>
                        {categories.map((cat) => (
                          <option key={cat.slug} value={cat.slug}>
                            {cat.name}
                          </option>
                        ))}
                      </Select>
                    </div>
                    <div className="md:col-span-3">
                      <Select
                        label="Sort Order"
                        value={sortBy}
                        onChange={(e) => {
                          const nextSort = e.target.value as MarketplaceSort;
                          applyDiscoverCacheIfPresent(selectedCategory, nextSort, 1, "unified", searchQuery);
                          setPage(1);
                          setSortBy(nextSort);
                        }}
                      >
                        <option value="popular">Best Skills First</option>
                        <option value="trending">Trending Now</option>
                        <option value="recent">Newest &amp; Rising</option>
                        <option value="all">Most Downloaded</option>
                      </Select>
                    </div>
                  </div>

                  {/* Quick One-Click Filter Chips */}
                  <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-[#E1D0BE]">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-ink-muted mr-1">
                      Quick Jump
                    </span>
                    {[
                      { label: "All Best", cat: "all", sort: "popular" as MarketplaceSort },
                      { label: "Trending", cat: "all", sort: "trending" as MarketplaceSort },
                      { label: "Video & Shorts", cat: "video-shorts", sort: "trending" as MarketplaceSort },
                      { label: "Newest", cat: "all", sort: "recent" as MarketplaceSort },
                    ].map((chip) => {
                      const active = selectedCategory === chip.cat && sortBy === chip.sort;
                      return (
                        <button
                          key={chip.label}
                          type="button"
                          onClick={() => {
                            applyDiscoverCacheIfPresent(chip.cat, chip.sort, 1, "unified", searchQuery);
                            setSelectedCategory(chip.cat);
                            setSortBy(chip.sort);
                            setPage(1);
                          }}
                          className={`rounded-full px-2.5 py-1 text-[11px] font-medium border transition-colors cursor-pointer ${
                            active
                              ? "border-[#C2410C]/60 bg-[#C2410C]/15 text-[#9A3412]"
                              : "border-[#D6BFA8] bg-[#EBDACA]/45 text-ink-secondary hover:border-[#B6987B] hover:text-ink"
                          }`}
                        >
                          {chip.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </FloatingWindow>

              <div ref={skillsGridTopRef} className="scroll-mt-24 space-y-5">
                <motion.div
                  key={`${selectedCategory}:${sortBy}:${page}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.34, ease: EASE_SMOOTH }}
                  className="space-y-5"
                >
              {discoverError ? (
                <FloatingWindow showDots={false} animateIn={false} title="Marketplace Status">
                  <div className="p-6 text-center space-y-3">
                    <AlertTriangle className="h-6 w-6 text-[#9F1239] mx-auto" />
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
                <BotEmptyPanel
                  botType="mech"
                  botColor="#38BDF8"
                  botLabel="Catalog search bot"
                  frameCaption="No Matches"
                  title="No skills matched that search"
                  description="Try a simpler keyword, clear filters, or generate a custom skill in the AI Skill Generator."
                  actions={
                    <>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          setSearchQuery("");
                          setSelectedCategory("all");
                          setSortBy("popular");
                          setPage(1);
                        }}
                      >
                        Clear filters
                      </Button>
                      <Button size="sm" onClick={() => selectSection("generator")}>
                        Generate with AI
                      </Button>
                    </>
                  }
                />
              ) : (
                <>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 lg:[contain:layout_style]">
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
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#C2410C]/14 px-2 py-0.5 text-[10px] font-semibold text-[#9A3412]">
                        <Flame className="h-3 w-3" />
                        Hot Now
                      </span>
                    }
                    rightSlot={
                      <span className="text-[11px] font-medium text-[#C2410C]">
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
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#EED9B3]/65 px-2 py-0.5 text-[10px] font-semibold text-[#925107]">
                        <Sparkles className="h-3 w-3" />
                        Curated
                      </span>
                    }
                    rightSlot={
                      <span className="text-[11px] font-medium text-[#C2410C]">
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

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 lg:[contain:layout_style]">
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
                            <span className="text-[11px] font-medium text-[#C2410C]">
                              Open &rarr;
                            </span>
                          }
                          className="w-full lg:shadow-[0_4px_12px_-6px_rgba(66,41,24,0.12)] lg:hover:shadow-[0_14px_28px_-12px_rgba(66,41,24,0.22)]"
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
                <BotEmptyPanel
                  botType="droid"
                  botColor="#EA580C"
                  headphones
                  botLabel="Cloud sync assistant"
                  frameCaption="My Skills Sync"
                  title="Sign in to save your Skillwick library"
                  description="You can still browse, generate, and download skills as a guest. Sign in to sync versions, imports, and favorites across devices."
                  meta={[
                    { label: "Access", value: "Guest ok" },
                    { label: "Cloud sync", value: "Optional" },
                    { label: "Export", value: ".md / .zip" },
                  ]}
                  actions={
                    <LiquidMetalButton borderRadius={10}>
                      <Link href="/auth" className={buttonVariants({ size: "sm" })}>
                        Sign in / Create Account
                      </Link>
                    </LiquidMetalButton>
                  }
                />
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
                    <BotEmptyPanel
                      botType="droid"
                      botColor="#F59E0B"
                      headphones
                      botLabel="My skills library bot"
                      frameCaption="Empty Library"
                      title="No saved skills here yet"
                      description="Save a skill from Discover Skills, import from GitHub, or generate your own custom SKILL.md pack."
                      actions={
                        <>
                          <Button size="sm" onClick={() => selectSection("discover")}>
                            Discover Skills
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => selectSection("generator")}>
                            Generate New Skill
                          </Button>
                        </>
                      }
                    />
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

          {/* Keep Generator, Create, and AI Tools mounted once visited so switching tabs never erases work */}
          {generatorMounted && (
            <div className={section === "generator" ? "block" : "hidden"}>
              <SkillGeneratorPanel
                mode="generator"
                existingNames={existingSkillNames}
                onSaved={loadMySkills}
                paused={section !== "generator"}
              />
            </div>
          )}

          {createMounted && (
            <div className={section === "create" ? "block" : "hidden"}>
              <SkillGeneratorPanel
                mode="create"
                existingNames={existingSkillNames}
                onSaved={loadMySkills}
                paused={section !== "create"}
              />
            </div>
          )}

          {toolsMounted && (
            <div className={section === "tools" ? "block" : "hidden"}>
              <SkillToolsPanel
                savedSkills={mySkills}
                existingNames={existingSkillNames}
                paused={section !== "tools"}
              />
            </div>
          )}

          {/* SECTION: SETTINGS */}
          {section === "settings" && (
            <FloatingWindow highlighted showDots={false} animateIn={false} title="Skills Hub Governance & Defaults">
              <div className="p-6 space-y-5">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {[
                    {
                      icon: <ShieldCheck className="h-4 w-4 text-[#166534]" />,
                      title: "Untrusted Data Sandbox",
                      desc: "Every imported skill is scanned for unsafe shell commands and prompt injections.",
                    },
                    {
                      icon: <Sparkles className="h-4 w-4 text-[#B83B07]" />,
                      title: "Original AI Rewriting",
                      desc: "Imported skills can be cleanly rewritten into structured Skillwick specifications.",
                    },
                    {
                      icon: <GitBranch className="h-4 w-4 text-[#925107]" />,
                      title: "License Attribution",
                      desc: "Source URLs, authors, and original licenses stay preserved with every export.",
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="rounded-xl border border-[#DECBB7] bg-[#EBDACA]/35 p-4 space-y-2"
                    >
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#D2B9A0] bg-[#EFE2D3]">
                        {item.icon}
                      </span>
                      <div className="text-xs font-semibold text-ink">{item.title}</div>
                      <p className="text-[11px] text-ink-secondary leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>
                <div className="pt-1 flex flex-wrap gap-2">
                  <LiquidMetalButton borderRadius={10}>
                    <Link
                      href="/settings"
                      className={buttonVariants({ variant: "outline", size: "sm" })}
                    >
                      Manage Skillwick Account Settings
                    </Link>
                  </LiquidMetalButton>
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
    </div>
  );
}
