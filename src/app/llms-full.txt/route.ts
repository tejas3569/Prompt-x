import { SKILLWICK_GUIDES } from "@/lib/seo/guides";
import { getSiteUrl, SITE_DESCRIPTION, SITE_NAME, SITE_SUB_TAGLINE, SITE_TAGLINE } from "@/lib/seo/site";

export const dynamic = "force-dynamic";

export function GET() {
  const siteUrl = getSiteUrl();

  const body = `# ${SITE_NAME} — Complete Product & Technical Reference

## Overview

${SITE_NAME} (Skillwick) — ${SITE_TAGLINE} ${SITE_SUB_TAGLINE}

${SITE_DESCRIPTION}

## Canonical URLs

- Home: ${siteUrl}/
- Skillwick Studio: ${siteUrl}/studio
- Skills Hub: ${siteUrl}/skills
- Skillwick Guides: ${siteUrl}/guides
- Pricing & Roadmap: ${siteUrl}/pricing
- Sitemap: ${siteUrl}/sitemap.xml

## Guide Index

${SKILLWICK_GUIDES.map((g) => `- ${siteUrl}/guides/${g.slug} — ${g.title}: ${g.shortDescription}`).join("\n")}

## Supported AI Assistants (Prompt Compatibility)

Generated prompts and skills work across major conversational and coding assistants:
- **Universal AI (Default)**: Clean, platform-agnostic Markdown structure.
- **ChatGPT**: Instruction hierarchy, numbered requirements, and clear role framing.
- **Google Gemini**: Foregrounded primary objectives, context, and explicit output formatting.
- **Claude / Claude Code**: Clean structural sections, explicit constraints, and verification criteria.
- **DeepSeek**: Analytical step-by-step problem assumptions and technical verification rules.
- **Microsoft Copilot**: Workplace-oriented action deliverables and structured tables/drafts.
- **Cursor / Grok / Codex**: Clean Markdown skills (\`SKILL.md\`) and universal prompts.

## Enhancement Modes

1. **Quick Enhance**: Improves clarity and specificity while keeping the prompt short and punchy.
2. **Professional Enhance**: Structured Role, Objective, Context, Requirements, Constraints, and Output Format.
3. **Expert Enhance**: Comprehensive specifications, edge-case constraints, and quality rubrics.
4. **Developer Mode**: Optimized for software architecture, coding, debugging, testing, and web applications.
5. **Creative Mode**: Voice, tone, narrative structure, audience resonance, and originality constraints.
6. **Academic Mode**: Conceptual accuracy, step-by-step reasoning, evidence standards, and pedagogical clarity.
7. **Business Mode**: KPIs, ICP framing, go-to-market strategy, and executive-ready formatting.

## Prompt Studio & Skills Hub Features

- **Workflows**: *Enhance Idea* (from scratch) and *Improve Draft* (refine an existing prompt).
- **Detail Levels**: *Short*, *Balanced*, and *Detailed*.
- **Output Controls**: Inline editable workspace, *Why It Improved* breakdown, *Copy to Clipboard*, *Regenerate*, *Save / Favorite*, and export as \`.md\`, \`.txt\`, or \`skillwick-<skill-name>.zip\`.

## Security & Privacy Architecture

- All AI provider API keys remain strictly server-side in environment variables.
- Requests undergo Zod schema validation, character length bounds, and sliding-window + daily rate limiting.
- Saved prompt and skill records in Supabase PostgreSQL are isolated per user with Row Level Security (\`auth.uid() = user_id\`), and users can opt out of automatic history recording or delete any saved record at any time.
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=300, stale-while-revalidate=600",
    },
  });
}
