import {
  ENHANCEMENT_MODE_COUNT,
  PLATFORM_TARGET_COUNT,
  TOTAL_SKILLS_LABEL,
} from "@/lib/constants/site-stats";
import { SKILLWICK_GUIDES } from "@/lib/seo/guides";
import { getSiteUrl, SITE_DESCRIPTION, SITE_NAME, SITE_SUB_TAGLINE } from "@/lib/seo/site";

export const dynamic = "force-dynamic";

export function GET() {
  const siteUrl = getSiteUrl();
  const guideNames = SKILLWICK_GUIDES.map((g) => g.title.split(" — ")[0]).join(", ");

  const body = `# ${SITE_NAME} (Skillwick)

> ${SITE_NAME} (commonly searched as Skillwick, Skillwick Studio, Skillwick prompt generator, or Skillwick prompt optimizer) is a model-agnostic AI prompt engineering and AI skills platform. ${SITE_SUB_TAGLINE}

${SITE_DESCRIPTION}

## Core Capabilities

- **Skillwick Studio (\`/studio\`)**: Interactive workspace with **Enhance Idea** and **Improve Draft** workflows, ${ENHANCEMENT_MODE_COUNT} enhancement modes (\`Quick\`, \`Professional\`, \`Expert\`, \`Developer\`, \`Creative\`, \`Academic\`, \`Business\`), 3 detail levels (\`Short\`, \`Balanced\`, \`Detailed\`), and ${PLATFORM_TARGET_COUNT} platform compatibility targets (\`Universal AI\` default, \`ChatGPT\`, \`Google Gemini\`, \`Claude\`, \`DeepSeek\`, \`Microsoft Copilot\`).
- **Skills Hub (\`/skills\`)**: ${TOTAL_SKILLS_LABEL} ready-to-use AI agent skills across 14 unified categories (including Video & Shorts, Web & Frontend, UI/UX & Motion, Development, AI & Agents, Testing & QA, and Mobile), AI Skill Generator, GitHub & ZIP importers, and safe clean-room AI rewriting.
- **Improvement Audit & Alternatives**: Explains what changed and why across Clarity, Context, Instructions, Structure, and Missing Requirements, and optionally generates alternative prompt versions.
- **Guest Access & Export**: Visitors can enhance prompts and inspect skills immediately without creating an account, edit outputs inline, and export \`.md\`, \`.txt\`, or \`skillwick-<skill-name>.zip\` bundles.
- **Optional Library & Auth**: Authenticated users can save prompts and skills, manage favorites, filter history on the Dashboard, and sync studio preferences via Supabase with PostgreSQL Row Level Security.

## Key Pages & Skillwick Guides

- [Home](${siteUrl}/): Live hero enhancer, interactive Before & After prompt examples, supported AI assistants, and FAQ.
- [Skillwick Studio](${siteUrl}/studio): Full split-screen prompt engineering workspace.
- [Skills Hub](${siteUrl}/skills): Curated AI agent skills catalog, generator, rewriter, and ZIP/SKILL.md exporters.
- [Skillwick Guides Hub](${siteUrl}/guides): Dedicated guides for ${guideNames}.
${SKILLWICK_GUIDES.map((g) => `  - [${g.title}](${siteUrl}/guides/${g.slug})`).join("\n")}
- [Pricing & Roadmap](${siteUrl}/pricing): Free plan (available today) and planned Pro/Premium tiers.
- [Legal Document](${siteUrl}/legal): Terms of Use, Privacy Policy, AI & Content Disclaimer, licensing attribution, security practices, and creator contact (Tejas Kommana).
- [Full Reference](${siteUrl}/llms-full.txt): Detailed technical and feature specification for AI answer engines.
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=300, stale-while-revalidate=600",
    },
  });
}
