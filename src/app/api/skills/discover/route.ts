import { NextResponse } from "next/server";
import {
  discoverMarketplaceSkills,
  fetchMarketplaceCategories,
  fetchMarketplaceSkillDetail,
} from "@/lib/skills/mdskills";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { getClientIp } from "@/lib/security/validation";
import type { MarketplaceSort } from "@/types/skill";

export const maxDuration = 30;

export async function GET(request: Request) {
  const rate = checkRateLimit(`discover:${getClientIp(request)}`);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: rate.reason ?? "Too many discovery requests." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } }
    );
  }

  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug")?.trim();

  if (slug) {
    const detail = await fetchMarketplaceSkillDetail(slug);
    if (!detail.ok || !detail.skill) {
      return NextResponse.json(
        { error: detail.error ?? "Skill listing not found." },
        { status: detail.status ?? 404 }
      );
    }
    return NextResponse.json({ skill: detail.skill, source: "mdskills.ai" });
  }

  const q = searchParams.get("q") ?? "";
  const category = searchParams.get("category") ?? "all";
  const artifactType = searchParams.get("artifact_type") ?? "all";
  const sortParam = searchParams.get("sort");
  const sort: MarketplaceSort =
    sortParam === "recent" || sortParam === "trending" ? sortParam : "popular";
  const page = Number.parseInt(searchParams.get("page") ?? "1", 10) || 1;
  const pageSize = Number.parseInt(searchParams.get("pageSize") ?? "12", 10) || 12;

  const [listResult, categoriesResult] = await Promise.all([
    discoverMarketplaceSkills({ q, category, artifactType, sort, page, pageSize }),
    fetchMarketplaceCategories(),
  ]);

  if (!listResult.ok) {
    return NextResponse.json(
      {
        error: listResult.error ?? "Unable to reach mdskills.ai public catalogue.",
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
    source: "mdskills.ai",
  });
}
