import { NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { ImportSkillSourceSchema } from "@/lib/security/skill-validation";
import { getClientIp } from "@/lib/security/validation";
import { importSkillFromGitHubUrl } from "@/lib/skills/github-import";
import { fetchMarketplaceSkillDetail } from "@/lib/skills/mdskills";
import { parseSkillMarkdown } from "@/lib/skills/parser";

export const maxDuration = 30;

export async function POST(request: Request) {
  const rate = checkRateLimit(`import:${getClientIp(request)}`);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: rate.reason ?? "Too many import requests." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsedInput = ImportSkillSourceSchema.safeParse(body);
  if (!parsedInput.success) {
    return NextResponse.json(
      { error: parsedInput.error.issues[0]?.message ?? "Invalid import source." },
      { status: 400 }
    );
  }

  const payload = parsedInput.data;

  if (payload.sourceType === "file") {
    const baseName = payload.filename
      .replace(/\.(md|markdown|txt|mdc)$/i, "")
      .replace(/[-_]+/g, " ")
      .trim();
    const doc = parseSkillMarkdown(payload.content, { name: baseName });
    return NextResponse.json({
      sourceType: "file",
      originalName: doc.name,
      originalDescription: doc.description,
      originalContent: payload.content,
      category: doc.category,
      targetAgent: doc.targetAgent,
      supportedAgents: doc.supportedAgents,
      tags: doc.tags,
      sourceName: `Uploaded File (${payload.filename})`,
      sourceUrl: null,
      repoUrl: null,
      author: null,
      license: doc.license,
      safetyWarnings: doc.safetyWarnings,
      sections: doc.sections,
    });
  }

  if (payload.sourceType === "github") {
    const gh = await importSkillFromGitHubUrl(payload.repoUrl);
    if (!gh.ok || !gh.parsed || !gh.rawContent) {
      return NextResponse.json(
        { error: gh.error ?? "Failed to import from GitHub." },
        { status: gh.status ?? 400 }
      );
    }

    return NextResponse.json({
      sourceType: "github",
      originalName: gh.parsed.name,
      originalDescription: gh.parsed.description,
      originalContent: gh.rawContent,
      category: gh.parsed.category,
      targetAgent: gh.parsed.targetAgent,
      supportedAgents: gh.parsed.supportedAgents,
      tags: gh.parsed.tags,
      sourceName: `GitHub (${gh.fetchedFilePath ?? "SKILL.md"})`,
      sourceUrl: gh.sourceUrl ?? payload.repoUrl,
      repoUrl: gh.repoUrl ?? payload.repoUrl,
      author: gh.author ?? null,
      license: gh.license ?? "Unspecified",
      safetyWarnings: gh.parsed.safetyWarnings,
      sections: gh.parsed.sections,
    });
  }

  // Authorized mdskills.ai detail fetch
  const detail = await fetchMarketplaceSkillDetail(payload.slug);
  if (!detail.ok || !detail.skill) {
    return NextResponse.json(
      { error: detail.error ?? "Skill listing could not be loaded from mdskills.ai." },
      { status: detail.status ?? 404 }
    );
  }

  const skill = detail.skill;
  if (!skill.isEligibleForImport) {
    return NextResponse.json(
      {
        error:
          skill.eligibilityReason ??
          "This mdskills.ai listing is not eligible for automated import.",
        purchaseUrl: skill.purchaseUrl,
        sourceUrl: skill.sourceUrl,
      },
      { status: 422 }
    );
  }

  const effectiveContent = skill.skillMdContent || skill.readmeContent;
  const doc = parseSkillMarkdown(effectiveContent, {
    name: skill.name,
    description: skill.description,
    category: skill.category,
    license: skill.license,
    platforms: skill.platforms,
    tags: skill.tags,
  });

  return NextResponse.json({
    sourceType: "mdskills",
    originalName: skill.name,
    originalDescription: skill.description,
    originalContent: effectiveContent,
    category: skill.category,
    targetAgent: doc.targetAgent,
    supportedAgents: skill.platforms,
    tags: skill.tags,
    sourceName: "mdskills.ai Public Catalogue",
    sourceUrl: skill.sourceUrl,
    repoUrl: skill.repoUrl,
    author: skill.author,
    license: skill.license,
    safetyWarnings: Array.from(
      new Set([...skill.safetyWarnings, ...doc.safetyWarnings])
    ),
    sections: doc.sections,
  });
}
