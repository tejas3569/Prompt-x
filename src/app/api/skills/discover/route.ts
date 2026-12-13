import { NextResponse } from "next/server";
import {
  discoverMarketplaceSkills,
  fetchMarketplaceCategories,
  fetchMarketplaceSkillDetail,
} from "@/lib/skills/mdskills";
import {
  getCuratedDetailsBatch,
  getCuratedSkillDetail,
  queryCuratedCatalog,
} from "@/lib/skills/skillwick-catalog";
import {
  getUiSkillDetail,
  getUiSkillDetailsSummaryBatch,
  isUiSkillsSlug,
  queryUiSkillsCatalog,
} from "@/lib/skills/ui-skills-catalog";
import {
  getAitmplSkillDetail,
  getAitmplSkillDetailsSummaryBatch,
  isAitmplSlug,
  queryAitmplCatalog,
} from "@/lib/skills/aitmpl-catalog";
import { queryUnifiedCatalog } from "@/lib/skills/unified-catalog";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { getClientIp } from "@/lib/security/validation";
import { unexpectedApiErrorResponse } from "@/lib/security/api-error";
import type { MarketplaceSort } from "@/types/skill";

export const maxDuration = 30;

export async function GET(request: Request) {
  try {
  const rate = checkRateLimit(`discover:${getClientIp(request)}`);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: rate.reason ?? "Too many discovery requests." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } }
    );
  }

  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug")?.trim();
  const slugsParam = searchParams.get("slugs")?.trim();
  const source = searchParams.get("source")?.trim() ?? "unified";

  const curatedCacheHeaders = {
    "Cache-Control": "public, max-age=300, stale-while-revalidate=600",
  };

  if (slugsParam) {
    const slugList = slugsParam
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const curatedBatch = getCuratedDetailsBatch(slugList);
    const aitmplBatch = getAitmplSkillDetailsSummaryBatch(slugList);
    const uiBatch = getUiSkillDetailsSummaryBatch(slugList);
    return NextResponse.json(
      { skills: { ...curatedBatch, ...aitmplBatch, ...uiBatch }, source: "skillwick" },
      { headers: curatedCacheHeaders }
    );
  }

  if (slug) {
    const curated = getCuratedSkillDetail(slug);
    if (curated) {
      return NextResponse.json(
        { skill: curated, source: "skillwick" },
        { headers: curatedCacheHeaders }
      );
    }

    if (isAitmplSlug(slug)) {
      const aitmplSkill = await getAitmplSkillDetail(slug);
      if (aitmplSkill) {
        return NextResponse.json(
          { skill: aitmplSkill, source: "aitmpl" },
          { headers: curatedCacheHeaders }
        );
      }
    }

    if (isUiSkillsSlug(slug)) {
      const uiSkill = await getUiSkillDetail(slug);
      if (uiSkill) {
        return NextResponse.json(
          { skill: uiSkill, source: "uiskills" },
          { headers: curatedCacheHeaders }
        );
      }
    }

    if (source === "external") {
      const detail = await fetchMarketplaceSkillDetail(slug);
      if (!detail.ok || !detail.skill) {
        return NextResponse.json(
          { error: detail.error ?? "Skill listing not found." },
          { status: detail.status ?? 404 }
        );
      }
      return NextResponse.json({ skill: detail.skill, source: "external" });
    }

    return NextResponse.json({ error: "Skill not found." }, { status: 404 });
  }

  const q = searchParams.get("q") ?? "";
  const category = searchParams.get("category") ?? "all";
  const artifactType = searchParams.get("artifact_type") ?? "all";
  const sortParam = searchParams.get("sort");
  const sort: MarketplaceSort =
    sortParam === "all" || sortParam === "recent" || sortParam === "trending"
      ? sortParam
      : "popular";
  const page = Number.parseInt(searchParams.get("page") ?? "1", 10) || 1;
  const pageSize = Number.parseInt(searchParams.get("pageSize") ?? "12", 10) || 12;

  if (source === "external") {
    const externalSort = sort === "all" ? "popular" : sort;
    const [listResult, categoriesResult] = await Promise.all([
      discoverMarketplaceSkills({
        q,
        category,
        artifactType,
        sort: externalSort,
        page,
        pageSize,
      }),
      fetchMarketplaceCategories(),
    ]);

    if (!listResult.ok) {
      return NextResponse.json(
        {
          error: listResult.error ?? "Unable to reach external skill directory.",
          categories: categoriesResult.categories,
        },
        { status: 503 }
      );
    }

    return NextResponse.json({
      skills: listResult.skills,
      categories: categoriesResult.categories,
      pagination: {
        page: listResult.page,
        pageSize: listResult.pageSize,
        totalAvailable: listResult.totalAvailable,
        totalPages: listResult.totalPages,
      },
      source: "external",
    });
  }

  if (source === "aitmpl") {
    const aitmplResult = queryAitmplCatalog({
      q,
      category,
      sort,
      page,
      pageSize,
    });

    return NextResponse.json(
      {
        skills: aitmplResult.skills,
        categories: aitmplResult.categories,
        pagination: {
          page: aitmplResult.page,
          pageSize: aitmplResult.pageSize,
          totalAvailable: aitmplResult.totalAvailable,
          totalPages: aitmplResult.totalPages,
        },
        source: "aitmpl",
      },
      { headers: curatedCacheHeaders }
    );
  }

  if (source === "uiskills") {
    const uiResult = queryUiSkillsCatalog({
      q,
      category,
      sort: sortParam === "popular" || sortParam === "trending" || sortParam === "recent" ? sortParam : "all",
      page,
      pageSize,
    });

    return NextResponse.json(
      {
        skills: uiResult.skills,
        categories: uiResult.categories,
        pagination: {
          page: uiResult.page,
          pageSize: uiResult.pageSize,
          totalAvailable: uiResult.totalAvailable,
          totalPages: uiResult.totalPages,
        },
        source: "uiskills",
      },
      { headers: curatedCacheHeaders }
    );
  }

  if (source === "curated") {
    const curatedResult = queryCuratedCatalog({
      q,
      category,
      sort,
      page,
      pageSize,
    });

    return NextResponse.json(
      {
        skills: curatedResult.skills,
        categories: curatedResult.categories,
        pagination: {
          page: curatedResult.page,
          pageSize: curatedResult.pageSize,
          totalAvailable: curatedResult.totalAvailable,
          totalPages: curatedResult.totalPages,
        },
        source: "skillwick",
      },
      { headers: curatedCacheHeaders }
    );
  }

  const unifiedResult = queryUnifiedCatalog({
    q,
    category,
    sort,
    page,
    pageSize,
  });

  return NextResponse.json(
    {
      skills: unifiedResult.skills,
      categories: unifiedResult.categories,
      pagination: {
        page: unifiedResult.page,
        pageSize: unifiedResult.pageSize,
        totalAvailable: unifiedResult.totalAvailable,
        totalPages: unifiedResult.totalPages,
      },
      source: "unified",
    },
    { headers: curatedCacheHeaders }
  );
  } catch (err) {
    return unexpectedApiErrorResponse(
      "GET /api/skills/discover",
      err,
      "Unable to query skills catalog right now."
    );
  }
}
