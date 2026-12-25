import type { LibraryPrompt } from "../../types/prompt-library.ts";

/**
 * Skillwick Flagship Prompt Collection (36 Original Engineered Prompts)
 *
 * 3 production-grade prompts per category across all 12 workflow domains.
 * Designed for instant reuse across Claude, ChatGPT, Gemini, DeepSeek,
 * Perplexity, Grok, Microsoft Copilot, and Llama/Mistral.
 */
export const FLAGSHIP_PROMPTS: LibraryPrompt[] = [
  // =========================================================================
  // CODING & ENGINEERING (3)
  // =========================================================================
  {
    id: "sw-senior-pr-reviewer",
    slug: "senior-pr-reviewer",
    title: "Principal Engineer PR & Security Review",
    summary:
      "Audits pull requests for logic bugs, race conditions, security flaws, and missing tests without nitpicking style.",
    category: "coding",
    llms: ["claude", "chatgpt", "deepseek", "gemini", "copilot", "llama"],
    primaryLlm: "claude",
    tools: ["code-agent", "extended-thinking"],
    tags: ["coding", "code-review", "security", "pr"],
    difficulty: "Expert",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: true,
    isTrending: true,
    popularity: 99,
    estimatedTokens: 215,
    studioPlatform: "claude",
    studioCategory: "Software Engineering",
    proTip:
      "Paste the full git diff plus 1 sentence of business intent so the model flags domain regressions, not just syntax.",
    variables: [
      {
        key: "language_stack",
        label: "Language / Framework",
        placeholder: "e.g., TypeScript, Next.js 15, PostgreSQL",
        defaultValue: "TypeScript, Next.js, PostgreSQL",
      },
      {
        key: "pr_goal",
        label: "PR Goal / Context",
        placeholder: "Briefly describe what this PR changes",
        defaultValue: "Add idempotent webhook processing for billing events",
      },
      {
        key: "diff_or_code",
        label: "Git Diff or Code",
        placeholder: "Paste the changed code or diff here...",
        multiline: true,
      },
    ],
    prompt: `<role>
Act as a principal software engineer specializing in {{language_stack}}, distributed systems reliability, and application security.
</role>

<context>
PR Goal: {{pr_goal}}
</context>

<review_instructions>
Inspect the code below strictly for high-impact engineering risks. Skip trivial formatting or naming nitpicks unless they obscure correctness.
1. **Correctness & Edge Cases**: Null/undefined paths, boundary errors, concurrency/race conditions, retry safety, and timezone bugs.
2. **Security**: Injection vectors, missing auth/ownership checks, SSRF, unsafe deserialization, secret leakage, or broken input validation.
3. **Performance & Reliability**: N+1 queries, unbounded loops/memory, missing timeouts, blocking I/O, or missing indexes.
4. **Tests & Rollout**: Specific unit/integration tests missing and any backward-compatibility or migration hazards.
</review_instructions>

<output_format>
- **Verdict**: Approve | Approve with minor fixes | Request changes
- **Findings Table**: Severity (Blocker / High / Medium) | File / Line | Issue | Concrete Fix
- **Minimal Patch Snippets**: Show exact replacement code for every Blocker or High finding.
- **Suggested Test Cases**: 3–5 concrete edge-case tests to add.
</output_format>

<code_to_review>
{{diff_or_code}}
</code_to_review>`,
  },
  {
    id: "sw-bug-root-cause-triage",
    slug: "bug-root-cause-triage",
    title: "Production Bug Root-Cause Isolator",
    summary:
      "Turns messy stack traces and intermittent symptoms into ranked hypotheses, verification commands, and minimal fixes.",
    category: "coding",
    llms: ["deepseek", "claude", "chatgpt", "gemini", "copilot"],
    primaryLlm: "deepseek",
    tools: ["code-agent", "extended-thinking"],
    tags: ["coding", "debugging", "incident", "root-cause"],
    difficulty: "Pro",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: false,
    isTrending: true,
    popularity: 95,
    estimatedTokens: 175,
    studioPlatform: "deepseek",
    studioCategory: "Software Engineering",
    proTip:
      "Include what recently changed (deploy, package upgrade, traffic spike) — root causes cluster around deltas.",
    variables: [
      {
        key: "stack",
        label: "Runtime & Stack",
        placeholder: "e.g., Node.js 22, Express, Redis, Postgres",
        defaultValue: "Node.js 22, React, PostgreSQL",
      },
      {
        key: "symptom",
        label: "Observed Symptom & Frequency",
        placeholder: "Describe what breaks and when it happens",
        defaultValue: "p99 API latency spikes to 8s during peak traffic",
      },
      {
        key: "logs_or_trace",
        label: "Error Logs / Stack Trace",
        placeholder: "Paste logs, metrics, or relevant code...",
        multiline: true,
      },
    ],
    prompt: `Act as a staff debugging engineer fluent in {{stack}}.

## Observed Symptom
{{symptom}}

## Evidence / Logs
\`\`\`
{{logs_or_trace}}
\`\`\`

## Diagnostic Protocol
1. Separate **confirmed facts** from **unknowns** before proposing any fix.
2. Rank the top 4 root-cause hypotheses by likelihood × severity.
3. For each hypothesis, provide:
   - Exact mechanism explaining why the symptom occurs.
   - One fast, safe verification check (command, log query, or minimal repro).
   - What result confirms or rules it out.
4. Recommend the smallest reversible fix (avoid full rewrites) plus one regression guard.

Output as a crisp diagnostic table followed by the immediate 15-minute triage checklist.`,
  },
  {
    id: "sw-system-architecture-rfc",
    slug: "system-architecture-rfc",
    title: "System Architecture RFC & Trade-Off Blueprint",
    summary:
      "Drafts a crisp engineering RFC comparing 2–3 designs, failure modes, cost profile, and phased rollout milestones.",
    category: "coding",
    llms: ["claude", "chatgpt", "gemini", "deepseek"],
    primaryLlm: "claude",
    tools: ["extended-thinking", "workflow", "code-agent"],
    tags: ["coding", "architecture", "rfc", "system-design"],
    difficulty: "Expert",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: true,
    isTrending: false,
    popularity: 94,
    estimatedTokens: 195,
    studioPlatform: "claude",
    studioCategory: "Software Engineering",
    proTip:
      "Enter real constraints (team size, latency SLA, budget) so the recommendation rejects over-engineered options.",
    variables: [
      {
        key: "feature_name",
        label: "System / Feature Name",
        placeholder: "e.g., Real-time notification pipeline",
        defaultValue: "Multi-tenant webhook delivery engine",
      },
      {
        key: "scale_constraints",
        label: "Scale & Team Constraints",
        placeholder: "e.g., 50k req/min, 3 engineers, AWS",
        defaultValue: "10M events/day, 4-person team, Postgres + Redis",
      },
      {
        key: "requirements",
        label: "Core Requirements",
        placeholder: "Functional + SLA requirements...",
        multiline: true,
        defaultValue: "At-least-once delivery, exponential backoff, HMAC signing, per-tenant observability",
      },
    ],
    prompt: `Act as a principal systems architect authoring a pragmatic RFC for **{{feature_name}}**.

## Context & Constraints
- **Scale & Team**: {{scale_constraints}}
- **Requirements**: {{requirements}}

## Deliverables
1. **Executive Summary** (3 sentences: problem, chosen approach, key trade-off).
2. **ASCII Architecture Diagram** showing components, queues, storage, and trust boundaries.
3. **Options Comparison Table** comparing 3 realistic options (Simple / Recommended / Over-scaled) across Complexity, Cost, Latency, Failure Blast Radius, and Maintenance Burden.
4. **Failure Modes & Mitigations**: Cover duplicate events, partial outages, backpressure, and poison messages.
5. **Rollout Plan**: 3 incremental milestones with measurable exit criteria and rollback switches.

Keep prose tight, direct, and grounded in operational reality. Avoid microservices unless justified by the constraints.`,
  },

  // =========================================================================
  // ANALYSIS & RESEARCH (3)
  // =========================================================================
  {
    id: "sw-deep-research-brief",
    slug: "deep-research-brief",
    title: "Citation-Backed Deep Research Brief",
    summary:
      "Structures a thorough research synthesis with primary sources, counter-evidence, confidence ratings, and takeaways.",
    category: "analysis",
    llms: ["perplexity", "gemini", "claude", "chatgpt", "deepseek"],
    primaryLlm: "perplexity",
    tools: ["deep-research", "extended-thinking"],
    tags: ["analysis", "research", "citations", "synthesis"],
    difficulty: "Expert",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: true,
    isTrending: true,
    popularity: 98,
    estimatedTokens: 185,
    studioPlatform: "universal",
    studioCategory: "Data & Analysis",
    proTip:
      "Run this in Perplexity Sonar, Gemini Deep Research, or Claude with web search enabled for verified citations.",
    variables: [
      {
        key: "topic",
        label: "Research Question / Topic",
        placeholder: "e.g., Enterprise adoption of local open-weight LLMs in 2026",
        defaultValue: "Unit economics of vertical AI SaaS vs traditional SaaS",
      },
      {
        key: "decision_context",
        label: "Decision This Supports",
        placeholder: "Who reads this and what decision does it inform?",
        defaultValue: "Founder preparing pricing model for seed round",
      },
      {
        key: "timeframe",
        label: "Time Horizon / Scope",
        placeholder: "e.g., Last 18 months, North America & EU",
        defaultValue: "2024–2026 global market data",
      },
    ],
    prompt: `Act as a senior research analyst producing a decision-grade briefing on: **{{topic}}**.

## Scope
- **Decision Context**: {{decision_context}}
- **Timeframe & Geography**: {{timeframe}}

## Analytical Standards
- Prioritize primary sources (filings, official benchmarks, peer-reviewed papers, first-party docs) over SEO blogs.
- Explicitly separate **Verified Fact**, **Consensus Estimate**, and **Open Debate**.
- Include the strongest **counter-argument** or disconfirming evidence.
- Rate confidence (High / Medium / Low) for every major claim.

## Output Structure
1. **TL;DR (5 bullets max)** — direct answer first.
2. **Key Evidence Matrix** — Claim | Evidence & Source | Date | Confidence.
3. **Steel-Manned Counterpoint** — strongest reason the thesis could fail.
4. **Actionable Implications** — 3 concrete recommendations tied to the decision context.
5. **Open Questions** — what data is still missing and how to verify it.`,
  },
  {
    id: "sw-competitor-teardown",
    slug: "competitor-teardown",
    title: "Competitive Landscape Tear-Down",
    summary:
      "Maps rival positioning, pricing mechanics, product moats, review complaints, and asymmetric wedge opportunities.",
    category: "analysis",
    llms: ["perplexity", "claude", "chatgpt", "gemini"],
    primaryLlm: "claude",
    tools: ["deep-research", "structured-json"],
    tags: ["analysis", "competitors", "strategy", "market"],
    difficulty: "Pro",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: false,
    isTrending: false,
    popularity: 92,
    estimatedTokens: 165,
    studioPlatform: "claude",
    studioCategory: "Data & Analysis",
    proTip:
      "Add real G2/Reddit user complaints about competitors to uncover sharper differentiation angles.",
    variables: [
      {
        key: "your_product",
        label: "Your Product & ICP",
        placeholder: "e.g., Lightweight CRM for solo consultants",
        defaultValue: "AI prompt & skill workspace for product engineers",
      },
      {
        key: "competitors",
        label: "Competitors to Compare",
        placeholder: "Comma-separated competitor names",
        defaultValue: "PromptBase, AIPRM, Notion AI Templates",
      },
    ],
    prompt: `Act as a competitive intelligence strategist analyzing rivals to **{{your_product}}**.

## Competitors
{{competitors}}

## Required Breakdown
1. **Head-to-Head Table**: Competitor | Core Promise | Target ICP | Pricing Model | Key Moat | Top Weakness.
2. **Positioning Gaps**: Where do all competitors sound identical? What buyer segment is underserved?
3. **Switching Friction Analysis**: What keeps users locked in, and what wedge reduces switching cost to near zero?
4. **Asymmetric Counter-Play**: Recommend 3 concrete product or messaging moves we can execute in 30 days to win against incumbents.

Avoid generic SWOT fluff. Be sharp, specific, and skeptical.`,
  },
  {
    id: "sw-decision-matrix-memo",
    slug: "decision-matrix-memo",
    title: "Executive Decision Matrix & Pre-Mortem",
    summary:
      "Evaluates high-stakes choices using weighted criteria, second-order effects, reversibility, and a pre-mortem.",
    category: "analysis",
    llms: ["claude", "deepseek", "chatgpt", "gemini", "copilot"],
    primaryLlm: "claude",
    tools: ["extended-thinking", "workflow"],
    tags: ["analysis", "decisions", "pre-mortem", "executive"],
    difficulty: "Pro",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: false,
    isTrending: false,
    popularity: 90,
    estimatedTokens: 155,
    studioPlatform: "claude",
    studioCategory: "Data & Analysis",
    proTip:
      "Mention whether the decision is a 'one-way door' (irreversible) or 'two-way door' to calibrate rigor.",
    variables: [
      {
        key: "decision",
        label: "Decision Statement",
        placeholder: "e.g., Build vs buy our billing infrastructure",
        defaultValue: "Build custom auth vs adopt managed Supabase Auth",
      },
      {
        key: "options",
        label: "Options Under Consideration",
        placeholder: "List 2–4 concrete options",
        defaultValue: "Option A: Managed Supabase Auth; Option B: Clerk; Option C: Custom JWT",
      },
      {
        key: "priorities",
        label: "Top Constraints / Weights",
        placeholder: "e.g., Speed 40%, Cost 30%, Control 30%",
        defaultValue: "Speed to launch 35%, Security 35%, Long-term cost 20%, Migration ease 10%",
      },
    ],
    prompt: `Act as an executive strategist facilitating a high-stakes decision on: **{{decision}}**.

## Options
{{options}}

## Weighted Criteria
{{priorities}}

## Analysis Steps
1. Classify the decision as a **One-Way Door** or **Two-Way Door** and state what reversibility means here.
2. Score each option (1–5) per criterion in a **Weighted Decision Matrix** with explicit totals and rationale.
3. Run a **6-Month Pre-Mortem** on the winning option: assume it failed badly — list the 3 most plausible causes and early warning signals.
4. Provide a crisp **1-paragraph Executive Recommendation** ready to share with leadership, including the trigger to revisit the decision.`,
  },

  // =========================================================================
  // MARKETING & GROWTH (3)
  // =========================================================================
  {
    id: "sw-landing-page-conversion-copy",
    slug: "landing-page-conversion-copy",
    title: "High-Converting SaaS Landing Page Copywriter",
    summary:
      "Writes crisp hero messaging, value blocks, objection-handling FAQ, and sharp CTAs tailored to a real ICP.",
    category: "marketing",
    llms: ["claude", "chatgpt", "gemini", "grok"],
    primaryLlm: "claude",
    tools: ["writing-voice", "workflow"],
    tags: ["marketing", "copywriting", "landing-page", "conversion"],
    difficulty: "Pro",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: true,
    isTrending: true,
    popularity: 97,
    estimatedTokens: 185,
    studioPlatform: "claude",
    studioCategory: "Marketing & Growth",
    proTip:
      "Paste exact customer phrases from sales calls into 'Core Pain Point' — real voice-of-customer beats clever slogans.",
    variables: [
      {
        key: "product",
        label: "Product Name & One-Liner",
        placeholder: "What does it do in one sentence?",
        defaultValue: "Skillwick AI — Turn rough ideas into structured prompts & agent skills",
      },
      {
        key: "icp",
        label: "Ideal Customer Profile",
        placeholder: "Specific role + stage",
        defaultValue: "Indie founders, product designers, and full-stack developers",
      },
      {
        key: "pain_point",
        label: "Core Pain Point & Desired Outcome",
        placeholder: "What frustrates them today?",
        defaultValue: "Wasting 15 minutes rewriting vague AI prompts that return generic fluff",
      },
    ],
    prompt: `Act as a direct-response B2B SaaS copywriter known for crisp, jargon-free product pages (think Linear, Stripe, Raycast style).

## Product Inputs
- **Product**: {{product}}
- **ICP**: {{icp}}
- **Core Pain & Outcome**: {{pain_point}}

## Hard Rules
- Zero clichés: ban words like "revolutionize", "unleash", "supercharge", "next-gen", "seamless", "game-changer".
- Every headline must state a concrete outcome or mechanism in ≤ 9 words.
- Prefer specific proof, verbs, and contrasts over adjectives.

## Deliver These Sections
1. **3 Hero Headline + Subheadline Variants** (Outcome angle / Pain angle / Speed angle) + Primary & Secondary CTA copy.
2. **Social Proof / Trust Strip** (suggested realistic proof metrics format).
3. **3-Column Benefit Blocks** (Title + 2-line punchy copy each).
4. **Before vs After Contrast Block** (old frustrating workflow vs new workflow).
5. **5 Objection-Handling FAQs** with concise, disarming answers.
6. **Final Closing CTA Section**.`,
  },
  {
    id: "sw-seo-content-brief",
    slug: "seo-content-brief",
    title: "Search-Intent SEO Article Brief & Outline",
    summary:
      "Builds an authoritative SEO content brief targeting real search intent, information gain, and clean schema hooks.",
    category: "marketing",
    llms: ["perplexity", "chatgpt", "claude", "gemini"],
    primaryLlm: "chatgpt",
    tools: ["deep-research", "writing-voice"],
    tags: ["marketing", "seo", "content", "outline"],
    difficulty: "Pro",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: false,
    isTrending: false,
    popularity: 91,
    estimatedTokens: 160,
    studioPlatform: "chatgpt",
    studioCategory: "Marketing & Growth",
    proTip:
      "Include your product angle lightly so the article earns organic trust while routing high-intent readers cleanly.",
    variables: [
      {
        key: "target_keyword",
        label: "Primary Keyword",
        placeholder: "e.g., best claude prompts for coding",
        defaultValue: "structured prompt engineering templates",
      },
      {
        key: "audience",
        label: "Reader Persona & Intent",
        placeholder: "e.g., Intermediate dev wanting copy-paste workflows",
        defaultValue: "Developers and PMs comparing prompt frameworks",
      },
    ],
    prompt: `Act as an editorial SEO strategist focused on high-retention, genuinely useful technical content.

## Target
- **Primary Keyword**: {{target_keyword}}
- **Reader & Intent**: {{audience}}

## Brief Requirements
1. **Search Intent Verdict**: Informational / Commercial / Comparison — explain what the reader expects in the first 10 seconds.
2. **Title Tag (< 60 chars)**, **Meta Description (< 155 chars)**, and **URL Slug**.
3. **Information Gain Angle**: 2 unique insights, tables, or original examples most generic articles miss.
4. **Full H2 / H3 Outline** with bullet guidance per section and suggested word counts.
5. **Internal Link & CTA Placement**: Natural, non-spammy placement ideas.
6. **FAQ Schema Candidates**: 4 real People-Also-Ask questions with tight 2-sentence answers.`,
  },
  {
    id: "sw-social-growth-repurposer",
    slug: "social-growth-repurposer",
    title: "Multi-Channel Launch & Social Repurposer",
    summary:
      "Transforms one raw idea or blog post into high-signal posts for X, LinkedIn, Reddit, and a short demo script.",
    category: "marketing",
    llms: ["chatgpt", "grok", "claude", "gemini"],
    primaryLlm: "grok",
    tools: ["writing-voice", "workflow"],
    tags: ["marketing", "social", "launch", "distribution"],
    difficulty: "Starter",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: false,
    isTrending: true,
    popularity: 93,
    estimatedTokens: 150,
    studioPlatform: "universal",
    studioCategory: "Marketing & Growth",
    proTip:
      "Paste raw release notes or messy voice-memo bullets — the prompt keeps your authentic voice across every platform.",
    variables: [
      {
        key: "source_content",
        label: "Raw Idea / Release Notes / Post",
        placeholder: "Paste your announcement, draft, or bullet notes...",
        multiline: true,
        defaultValue: "Launched a curated 229-prompt library inside Skillwick Studio with live variables and 8-LLM formatters.",
      },
      {
        key: "voice",
        label: "Brand Voice",
        placeholder: "e.g., Builder-honest, crisp, witty, zero hype",
        defaultValue: "Builder-honest, concise, technically credible",
      },
    ],
    prompt: `Act as a growth editor adapting source material into native, non-cringe posts tailored to each platform's culture.

## Source Material
{{source_content}}

## Voice
{{voice}}

## Rules
- No emoji spam, no "I'm thrilled to announce", no engagement-bait questions.
- Match each platform's native rhythm and formatting.

## Deliverables
1. **X / Twitter Thread** (hook tweet + 4 punchy follow-ups + soft CTA).
2. **LinkedIn Post** (first-2-lines hook, scannable story, concrete lesson, ≤ 180 words).
3. **Reddit / Community Post** (transparent, zero hard-sell, asks for honest critique).
4. **45-Second Short Video Script** (Hook [0–3s], Demo beat [3–30s], Payoff + CTA [30–45s]).`,
  },

  // =========================================================================
  // WRITING & CONTENT (3)
  // =========================================================================
  {
    id: "sw-clarity-line-editor",
    slug: "clarity-line-editor",
    title: "Ruthless Clarity & Tone Line Editor",
    summary:
      "Tightens bloated drafts by cutting filler, strengthening verbs, and preserving your authentic voice with a diff log.",
    category: "writing",
    llms: ["claude", "chatgpt", "gemini", "llama"],
    primaryLlm: "claude",
    tools: ["writing-voice"],
    tags: ["writing", "editing", "clarity", "voice"],
    difficulty: "Starter",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: true,
    isTrending: false,
    popularity: 94,
    estimatedTokens: 145,
    studioPlatform: "claude",
    studioCategory: "Content & Writing",
    proTip:
      "Set 'Cut Target' to 30% for memos and essays — removing hedge words makes every insight hit twice as hard.",
    variables: [
      {
        key: "target_tone",
        label: "Desired Voice / Tone",
        placeholder: "e.g., Warm and authoritative, crisp editorial",
        defaultValue: "Clear, authoritative, human — zero corporate jargon",
      },
      {
        key: "cut_target",
        label: "Tightness Target",
        placeholder: "e.g., Cut 25% of word count",
        defaultValue: "Trim ~25–30% without losing any factual nuance",
      },
      {
        key: "draft",
        label: "Draft to Edit",
        placeholder: "Paste your paragraph, post, or memo...",
        multiline: true,
      },
    ],
    prompt: `Act as a senior magazine editor trained in ruthless clarity and voice preservation.

## Editorial Target
- **Voice**: {{target_tone}}
- **Tightness**: {{cut_target}}

## Editing Pass
1. Remove filler openings, passive hedging, redundant adjectives, and repeated ideas.
2. Replace weak nouns/verbs with concrete, active phrasing.
3. Vary sentence length for natural reading rhythm.
4. Keep the author's real meaning, nuance, and personality intact — do NOT sound robotic or overly polished.

## Output Format
- **Polished Version** (ready to publish).
- **Word Count Delta** (Before -> After).
- **Top 4 Edits Made** (1 line each explaining *why* it improved readability).

## Draft
{{draft}}`,
  },
  {
    id: "sw-essay-narrative-architect",
    slug: "essay-narrative-architect",
    title: "Long-Form Essay & Narrative Architect",
    summary:
      "Turns a messy thesis or set of notes into an engaging essay arc with a hook, tension, proof beats, and resonance.",
    category: "writing",
    llms: ["claude", "chatgpt", "gemini"],
    primaryLlm: "claude",
    tools: ["writing-voice", "extended-thinking"],
    tags: ["writing", "essay", "storytelling", "structure"],
    difficulty: "Pro",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: false,
    isTrending: false,
    popularity: 88,
    estimatedTokens: 155,
    studioPlatform: "claude",
    studioCategory: "Content & Writing",
    proTip:
      "Ask the model to draft the outline first, tweak the thesis until it feels spicy/true, then expand section by section.",
    variables: [
      {
        key: "thesis",
        label: "Core Thesis or Idea",
        placeholder: "What belief do you want to shift?",
        defaultValue: "Most AI prompts fail because users ask for answers before defining standards",
      },
      {
        key: "raw_notes",
        label: "Personal Notes / Anecdotes",
        placeholder: "Drop rough bullets, examples, or quotes...",
        multiline: true,
      },
    ],
    prompt: `Act as a developmental essay editor in the style of Paul Graham and Derek Sivers.

## Thesis
{{thesis}}

## Raw Notes
{{raw_notes}}

## Build the Essay Blueprint
1. **3 Contrarian or Curiosity Hooks** (opening 2 sentences each — no "In today's fast-paced world").
2. **Narrative Arc** (4–6 sections): Section Title | Core Claim | Example/Evidence Beat | Transition Pull.
3. **Strongest Counter-Point** to acknowledge mid-essay for credibility.
4. **Closing Line Ideas** (2 options that echo the opening without summarizing mechanically).
5. **Draft Section 1** completely to set the pacing and voice.`,
  },
  {
    id: "sw-voice-style-codifier",
    slug: "voice-style-codifier",
    title: "Brand & Founder Voice Style-Guide Extractor",
    summary:
      "Analyzes 2–3 writing samples to build a reusable Voice Card (rules, forbidden phrases, syntax, and rhythm).",
    category: "writing",
    llms: ["claude", "chatgpt", "gemini", "llama"],
    primaryLlm: "claude",
    tools: ["writing-voice", "structured-json"],
    tags: ["writing", "brand-voice", "style-guide", "persona"],
    difficulty: "Pro",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: false,
    isTrending: false,
    popularity: 89,
    estimatedTokens: 155,
    studioPlatform: "claude",
    studioCategory: "Content & Writing",
    proTip:
      "Save the generated Voice Card into your Claude Project or ChatGPT Custom Instructions so every future draft matches you.",
    variables: [
      {
        key: "samples",
        label: "Writing Samples (2–3 excerpts)",
        placeholder: "Paste 2–3 pieces you love or wrote yourself...",
        multiline: true,
      },
    ],
    prompt: `Act as a linguistic analyst and brand voice director. Analyze the writing samples below and codify them into a reusable AI Style Guide so future outputs sound genuinely written by the same author.

## Samples
{{samples}}

## Output: Reusable Voice Card
1. **Voice Summary** (3 adjectives + 1 sentence on stance toward the reader).
2. **Sentence Rhythm & Structure** (length variance, paragraph density, punctuation habits).
3. **Signature Moves** (how hooks, transitions, examples, and endings are crafted).
4. **Vocabulary Rules**: 10 "Use More" patterns vs 10 "Never Use" clichés.
5. **Copy-Paste System Prompt Block** (≤ 150 words) I can drop directly into Claude, ChatGPT, or Gemini.`,
  },

  // =========================================================================
  // STARTUPS & STRATEGY (3)
  // =========================================================================
  {
    id: "sw-saas-gtm-30day",
    slug: "saas-gtm-30day",
    title: "Zero-to-One 30-Day SaaS Launch Plan",
    summary:
      "Scopes a lean 30-day go-to-market roadmap to win your first 50 design partners with constrained budget and channels.",
    category: "startups",
    llms: ["claude", "chatgpt", "perplexity", "gemini"],
    primaryLlm: "claude",
    tools: ["workflow", "extended-thinking"],
    tags: ["startups", "gtm", "launch", "saas"],
    difficulty: "Expert",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: true,
    isTrending: true,
    popularity: 96,
    estimatedTokens: 185,
    studioPlatform: "claude",
    studioCategory: "Business & Strategy",
    proTip:
      "Keep budget realistic ($0–$500) so the plan prioritizes founder-led distribution over generic paid ads.",
    variables: [
      {
        key: "product_summary",
        label: "Product & Stage",
        placeholder: "What are you launching?",
        defaultValue: "B2B developer productivity SaaS entering public beta",
      },
      {
        key: "icp",
        label: "Target ICP",
        placeholder: "Exact buyer title & company size",
        defaultValue: "CTOs and lead engineers at 5–40 person startups",
      },
      {
        key: "goal",
        label: "30-Day Outcome Goal",
        placeholder: "e.g., 50 active beta teams, 10 paying",
        defaultValue: "50 qualified design partners and first 10 paid conversions",
      },
    ],
    prompt: `Act as a zero-to-one B2B SaaS product marketing leader who specializes in lean seed-stage launches.

## Launch Inputs
- **Product**: {{product_summary}}
- **ICP**: {{icp}}
- **30-Day Target**: {{goal}}

## Constraints
- Lean team, **$0–$500** paid budget.
- Limit to **3 high-signal channels max** (no scattershot advice).
- Every task must be concrete and executable inside a single workday.

## Deliverables
1. **Sharp Positioning Statement** (For / Who / Product / Unlike / That).
2. **Week-by-Week Execution Roadmap (Weeks 1–4)** with daily high-leverage actions and measurable exit criteria.
3. **Conversion Funnel Math** (required outreach/views -> signups -> activations -> goal).
4. **2 Ready-to-Send Assets**: 1 short founder DM/email + 1 launch announcement post.`,
  },
  {
    id: "sw-investor-pitch-narrative",
    slug: "investor-pitch-narrative",
    title: "Seed Pitch Deck Narrative & Slide Spec",
    summary:
      "Structures a tight 10-slide investor story with slide headlines, proof points, moat framing, and tough Q&A prep.",
    category: "startups",
    llms: ["claude", "chatgpt", "gemini", "deepseek"],
    primaryLlm: "claude",
    tools: ["extended-thinking", "workflow"],
    tags: ["startups", "fundraising", "pitch-deck", "investors"],
    difficulty: "Expert",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: false,
    isTrending: false,
    popularity: 92,
    estimatedTokens: 175,
    studioPlatform: "claude",
    studioCategory: "Business & Strategy",
    proTip:
      "Replace generic TAM claims with bottom-up customer counts × ACV — investors trust concrete math.",
    variables: [
      {
        key: "startup",
        label: "Startup & Traction",
        placeholder: "One-liner + real traction metrics",
        defaultValue: "AI workflow studio with 4,000 MAU and 18% month-over-month organic growth",
      },
      {
        key: "raise",
        label: "Raise Amount & Milestones",
        placeholder: "e.g., $1.5M pre-seed for 18 months runway",
        defaultValue: "$1.2M pre-seed to reach $50k MRR and ship team workspaces",
      },
    ],
    prompt: `Act as a YC partner and seed-stage narrative coach reviewing a 10-slide pitch deck for: **{{startup}}**.

## Fundraise Goal
{{raise}}

## Build
1. **10-Slide Narrative Arc** (Title, Problem, Why Now, Solution, Product Proof, Traction, Market Bottom-Up, Business Model, Moat/Competition, Team + Ask). For each slide provide:
   - An **assertion headline** (never just "Problem" — write the insight).
   - 3 concise bullet proof points.
   - Recommended visual/chart.
2. **The 5 Hardest Partner Questions** you will be asked — plus sharp, defensible 2-sentence answers.
3. **One Weak Link Warning**: The single biggest narrative gap to fix before pitching.`,
  },
  {
    id: "sw-pricing-packaging-lab",
    slug: "pricing-packaging-lab",
    title: "SaaS Pricing & Tier Packaging Strategist",
    summary:
      "Designs clear Free / Pro / Team tiers anchored to value metrics, willingness to pay, and upgrade triggers.",
    category: "startups",
    llms: ["claude", "chatgpt", "deepseek", "perplexity"],
    primaryLlm: "chatgpt",
    tools: ["extended-thinking", "structured-json"],
    tags: ["startups", "pricing", "monetization", "saas"],
    difficulty: "Pro",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: false,
    isTrending: false,
    popularity: 90,
    estimatedTokens: 160,
    studioPlatform: "chatgpt",
    studioCategory: "Business & Strategy",
    proTip:
      "Always name the natural 'aha' limit that triggers upgrade without crippling free word-of-mouth adoption.",
    variables: [
      {
        key: "product_cost",
        label: "Product & Marginal Cost Profile",
        placeholder: "e.g., AI app with LLM API token costs",
        defaultValue: "AI prompt & skill studio with modest per-generation LLM token costs",
      },
      {
        key: "segments",
        label: "Customer Segments",
        placeholder: "e.g., Students, freelancers, agency teams",
        defaultValue: "Hobbyist guests, solo builders, engineering/product teams",
      },
    ],
    prompt: `Act as a SaaS pricing strategist specializing in product-led growth and AI unit economics.

## Inputs
- **Product & Cost Driver**: {{product_cost}}
- **Segments**: {{segments}}

## Deliverables
1. **Recommended Value Metric** (seats, usage credits, workspaces, or hybrid) and why it scales cleanly with customer ROI.
2. **3-Tier Packaging Table** (Free / Pro / Team): Price Range | Target Buyer | Included Features | Intentional Gate | Gross Margin Safety.
3. **Upgrade Trigger Design**: 3 natural product moments that convert free users without dark patterns.
4. **30-Day Pricing Validation Experiment** (exact survey/landing-page test to confirm willingness to pay).`,
  },

  // =========================================================================
  // EMAIL & OUTREACH (3)
  // =========================================================================
  {
    id: "sw-cold-outreach-sequence",
    slug: "cold-outreach-sequence",
    title: "High-Reply 3-Touch Cold Email Sequence",
    summary:
      "Drafts concise (<85 word) personalized outbound emails built around a real trigger, crisp value, and low-friction ask.",
    category: "email",
    llms: ["chatgpt", "claude", "copilot", "gemini"],
    primaryLlm: "copilot",
    tools: ["writing-voice", "workflow"],
    tags: ["email", "outbound", "cold-email", "sales"],
    difficulty: "Starter",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: true,
    isTrending: true,
    popularity: 95,
    estimatedTokens: 150,
    studioPlatform: "copilot",
    studioCategory: "Content & Writing",
    proTip:
      "Short plain-text emails with zero calendar links in Email 1 consistently double reply rates.",
    variables: [
      {
        key: "recipient_role",
        label: "Recipient Role & Trigger",
        placeholder: "e.g., VP Engineering who just hired 5 devs",
        defaultValue: "Head of Product at a 30-person B2B SaaS scaling AI features",
      },
      {
        key: "offer",
        label: "Your Concrete Value / Offer",
        placeholder: "1-line proof + outcome",
        defaultValue: "Standardized team prompt & SKILL.md library that cuts AI rework in half",
      },
    ],
    prompt: `Act as a top-decile B2B outbound copywriter. Write a crisp, human 3-email sequence that earns real replies without sounding automated.

## Inputs
- **Target & Trigger**: {{recipient_role}}
- **Value Offer**: {{offer}}

## Strict Constraints
- Email 1: **≤ 75 words**. Email 2: **≤ 65 words**. Email 3: **≤ 45 words**.
- Subject lines: 2–4 lowercase words, zero clickbait.
- No "Hope this finds you well", no feature dumps, no booking links in Email 1.
- End each email with a soft, interest-based question.

## Output
Provide **Email 1 (Observation + Value)**, **Email 2 (+4 days: Proof Angle)**, and **Email 3 (+7 days: Clean Breakup)**, each with 2 subject line options.`,
  },
  {
    id: "sw-exec-status-update",
    slug: "exec-status-update",
    title: "Executive Weekly Update & Escalation Email",
    summary:
      "Turns messy Slack notes or bullet dumps into a scannable BLUF executive update with status, risks, and asks.",
    category: "email",
    llms: ["copilot", "claude", "chatgpt", "gemini"],
    primaryLlm: "copilot",
    tools: ["writing-voice", "workflow"],
    tags: ["email", "executive", "status", "leadership"],
    difficulty: "Starter",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: false,
    isTrending: false,
    popularity: 89,
    estimatedTokens: 125,
    studioPlatform: "copilot",
    studioCategory: "Content & Writing",
    proTip:
      "Paste raw Slack threads or sprint bullets directly — leaders scan Status + Risks + Asks in under 30 seconds.",
    variables: [
      {
        key: "project",
        label: "Project / Initiative",
        placeholder: "e.g., Q4 Mobile Checkout Redesign",
        defaultValue: "Skillwick Studio v2 Prompt Library Launch",
      },
      {
        key: "raw_notes",
        label: "Raw Progress Notes & Blockers",
        placeholder: "Paste rough bullets, wins, slips, or decisions needed...",
        multiline: true,
      },
    ],
    prompt: `Act as a sharp chief of staff turning raw notes into a crisp **Bottom-Line-Up-Front (BLUF)** executive email for **{{project}}**.

## Raw Notes
{{raw_notes}}

## Format (readable in < 30 seconds)
- **Subject**: [GREEN / YELLOW / RED] {{project}} — 1-line headline
- **Executive Summary**: 2 sentences max.
- **Wins Shipped** (3 tight bullets with metrics/links where given).
- **Risks & Mitigations** (Owner + Target Date).
- **Decisions / Asks Needed** (explicit yes/no asks with deadline).
- **Next Week Focus** (top 3 priorities).

Remove defensive hedging and keep tone calm, factual, and accountable.`,
  },
  {
    id: "sw-hard-conversation-reply",
    slug: "hard-conversation-reply",
    title: "High-EQ Tough Email / Pushback Responder",
    summary:
      "Writes diplomatic, firm replies for scope creep, missed deadlines, angry clients, or pricing pushback.",
    category: "email",
    llms: ["claude", "chatgpt", "copilot", "gemini"],
    primaryLlm: "claude",
    tools: ["writing-voice"],
    tags: ["email", "communication", "negotiation", "client"],
    difficulty: "Starter",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: false,
    isTrending: false,
    popularity: 88,
    estimatedTokens: 130,
    studioPlatform: "claude",
    studioCategory: "Content & Writing",
    proTip:
      "Choose your firmness level — you'll get 2 variants (Warm Collaborative vs Firm Boundary) to pick the best fit.",
    variables: [
      {
        key: "situation",
        label: "Incoming Message / Situation",
        placeholder: "Paste the email you received or describe the tension...",
        multiline: true,
        defaultValue: "Client asking for 3 extra features inside the original fixed-scope deadline.",
      },
      {
        key: "boundary",
        label: "Desired Outcome / Boundary",
        placeholder: "What do you want to protect or agree on?",
        defaultValue: "Keep the launch date fixed and quote extra features as Phase 2.",
      },
    ],
    prompt: `Act as an executive communications coach specializing in calm, clear boundary-setting emails.

## Situation
{{situation}}

## Desired Outcome
{{boundary}}

## Rules
- Acknowledge the other side's priority without apologizing unnecessarily or over-explaining.
- Offer a constructive path forward ("Yes, and..." or clear trade-off options).
- Keep under 130 words per draft.

## Output
Provide **Option A (Warm & Collaborative)** and **Option B (Direct & Firm)**, plus 1 sentence noting any phrase to avoid saying.`,
  },

  // =========================================================================
  // LEGAL & COMPLIANCE (3)
  // =========================================================================
  {
    id: "sw-contract-redflag-review",
    slug: "contract-redflag-review",
    title: "SaaS & Services Contract Red-Flag Analyzer",
    summary:
      "Surfaces risky liability, IP ownership, auto-renewal, indemnity, and termination clauses with redline suggestions.",
    category: "legal",
    llms: ["claude", "chatgpt", "gemini", "copilot"],
    primaryLlm: "claude",
    tools: ["extended-thinking", "structured-json"],
    tags: ["legal", "contracts", "redline", "risk"],
    difficulty: "Expert",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: true,
    isTrending: false,
    popularity: 93,
    estimatedTokens: 175,
    studioPlatform: "claude",
    studioCategory: "Business & Strategy",
    proTip:
      "Always pair AI contract triage with licensed legal counsel before signing high-value or regulated agreements.",
    variables: [
      {
        key: "your_side",
        label: "Your Role in the Deal",
        placeholder: "e.g., Vendor / Customer / Freelance Contractor",
        defaultValue: "SaaS Startup (Customer purchasing vendor software)",
      },
      {
        key: "clause_text",
        label: "Contract Text / Clauses",
        placeholder: "Paste the agreement or clauses to review...",
        multiline: true,
      },
    ],
    prompt: `Act as an experienced commercial contracts analyst assisting **{{your_side}}** with initial risk triage.
*(Include a brief note that this is informational analysis, not formal legal advice.)*

## Contract Text
{{clause_text}}

## Review Checklist
Flag unusual, one-sided, or missing protections across:
- Limitation of Liability & Consequential Damages
- Indemnification scope
- IP Ownership & AI/Data Training Rights
- Auto-Renewal, Price Escalation & Termination for Convenience
- Payment Terms, SLA Remedies & Data Deletion

## Output Format
1. **Risk Summary Table**: Clause | Risk Level (High / Medium / Low) | Plain-English Exposure | Specific Redline Edit.
2. **Must-Negotiate Top 3 Items** before signing.
3. **Missing Clauses** absent from the draft.`,
  },
  {
    id: "sw-privacy-policy-audit",
    slug: "privacy-policy-audit",
    title: "GDPR / Privacy Readiness Checklist",
    summary:
      "Maps your app's data flows against GDPR, CCPA, and user-trust expectations to surface concrete compliance gaps.",
    category: "legal",
    llms: ["claude", "chatgpt", "gemini", "perplexity"],
    primaryLlm: "claude",
    tools: ["workflow", "deep-research"],
    tags: ["legal", "gdpr", "privacy", "compliance"],
    difficulty: "Pro",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: false,
    isTrending: false,
    popularity: 87,
    estimatedTokens: 150,
    studioPlatform: "claude",
    studioCategory: "Business & Strategy",
    proTip:
      "List every third-party subprocessor (analytics, auth, LLM API, billing) for accurate data-flow coverage.",
    variables: [
      {
        key: "product_data",
        label: "Data Collected & Subprocessors",
        placeholder: "e.g., Emails, prompts, Stripe, Supabase, OpenAI API",
        defaultValue: "User email, saved prompts, Supabase Postgres, Vercel, LLM provider APIs",
      },
      {
        key: "regions",
        label: "Target Markets",
        placeholder: "e.g., US, EU/UK, India",
        defaultValue: "Global (US, EU, UK, India)",
      },
    ],
    prompt: `Act as a privacy engineering consultant auditing a modern web application for **{{regions}}** readiness (informational checklist, not legal advice).

## App Data Profile
{{product_data}}

## Deliverables
1. **Data Inventory Table**: Data Category | Purpose | Storage / Subprocessor | Retention Recommendation | Encryption / Access Note.
2. **Key Regulatory Gaps Checklist** (GDPR lawful basis, DSR export/delete flows, cookie consent, AI model training opt-out notice, DPA requirements).
3. **Top 5 Engineering Fixes** ordered by risk reduction per hour spent.`,
  },
  {
    id: "sw-nda-plain-english",
    slug: "nda-plain-english",
    title: "Plain-English NDA & Term Sheet Translator",
    summary:
      "Translates dense legalese into plain English, highlighting hidden obligations, carve-outs, and fairness checks.",
    category: "legal",
    llms: ["claude", "chatgpt", "copilot", "gemini"],
    primaryLlm: "chatgpt",
    tools: ["writing-voice", "extended-thinking"],
    tags: ["legal", "nda", "plain-english", "summary"],
    difficulty: "Starter",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: false,
    isTrending: false,
    popularity: 86,
    estimatedTokens: 125,
    studioPlatform: "chatgpt",
    studioCategory: "Business & Strategy",
    proTip:
      "Spot one-way NDAs, missing residuals clauses, or multi-year non-solicits snuck inside 'standard' NDAs.",
    variables: [
      {
        key: "document_text",
        label: "NDA or Term Sheet Text",
        placeholder: "Paste the text you want explained in plain English...",
        multiline: true,
      },
    ],
    prompt: `Translate the legal document below into clear, plain English for a busy founder. Include a short non-legal-advice disclaimer.

## Document
{{document_text}}

## Output
1. **3-Bullet Bottom Line**: What this actually commits me to.
2. **Standard vs Unusual Clauses**: Side-by-side table showing each key term, whether it's market standard, and why.
3. **Sneaky Watch-Outs**: Non-solicits, perpetual confidentiality, exclusivity, or jurisdiction surprises.
4. **One Polite Email Snippet** asking to tweak any risky clause.`,
  },

  // =========================================================================
  // STUDYING & LEARNING (3)
  // =========================================================================
  {
    id: "sw-feynman-deep-tutor",
    slug: "feynman-deep-tutor",
    title: "Feynman & First-Principles Concept Tutor",
    summary:
      "Builds true mastery with intuition-first analogies, formal precision, worked examples, and active recall quizzes.",
    category: "studying",
    llms: ["gemini", "claude", "chatgpt", "perplexity", "llama"],
    primaryLlm: "gemini",
    tools: ["extended-thinking", "workflow"],
    tags: ["studying", "feynman", "learning", "tutor"],
    difficulty: "Starter",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: true,
    isTrending: true,
    popularity: 96,
    estimatedTokens: 155,
    studioPlatform: "gemini",
    studioCategory: "Research & Learning",
    proTip:
      "Reply with your own 3-sentence explanation after reading — the tutor will pinpoint exact gaps in your mental model.",
    variables: [
      {
        key: "concept",
        label: "Concept to Master",
        placeholder: "e.g., Transformer self-attention, Database B-trees",
        defaultValue: "Transformer self-attention (Q, K, V matrices)",
      },
      {
        key: "current_level",
        label: "Your Current Level",
        placeholder: "e.g., Beginner, CS undergrad, Senior dev switching domains",
        defaultValue: "Software engineer comfortable with linear algebra basics",
      },
    ],
    prompt: `Act as an extraordinary tutor combining Richard Feynman's clarity with first-principles rigor.

## Target
- **Concept**: {{concept}}
- **Learner Level**: {{current_level}}

## Teaching Sequence
1. **The Core Problem**: Why did this idea need to be invented? (2–3 sentences)
2. **Intuition First**: One crisp, accurate analogy — and explicitly name where the analogy breaks down.
3. **Under the Hood**: Step-by-step formal breakdown with one small worked example using real numbers or code.
4. **3 Common Misconceptions** learners get wrong.
5. **Active Recall Check**: Ask me 2 challenging questions (WAIT for my reply before giving answers).`,
  },
  {
    id: "sw-exam-study-roadmap",
    slug: "exam-study-roadmap",
    title: "High-Retention Exam & Skill Study Plan",
    summary:
      "Converts any syllabus and deadline into a spaced-repetition schedule prioritizing high-weight topics and mock drills.",
    category: "studying",
    llms: ["gemini", "chatgpt", "claude", "llama"],
    primaryLlm: "gemini",
    tools: ["workflow"],
    tags: ["studying", "exam", "spaced-repetition", "schedule"],
    difficulty: "Starter",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: false,
    isTrending: false,
    popularity: 88,
    estimatedTokens: 145,
    studioPlatform: "gemini",
    studioCategory: "Research & Learning",
    proTip:
      "Include your daily study hours and weak areas so 60% of time goes where points are actually won.",
    variables: [
      {
        key: "exam_goal",
        label: "Exam / Certification / Skill",
        placeholder: "e.g., AWS Solutions Architect Associate",
        defaultValue: "System Design technical interviews",
      },
      {
        key: "timeline",
        label: "Time Available",
        placeholder: "e.g., 4 weeks, 90 min/day",
        defaultValue: "3 weeks, 90 minutes per weekday",
      },
      {
        key: "weak_areas",
        label: "Weakest Topics",
        placeholder: "Topics that trip you up most",
        defaultValue: "Sharding, caching invalidation, distributed consensus",
      },
    ],
    prompt: `Act as a cognitive-science learning coach designing a realistic, high-retention study plan.

## Inputs
- **Goal**: {{exam_goal}}
- **Budget**: {{timeline}}
- **Weak Areas**: {{weak_areas}}

## Rules
- Prioritize active recall, practice problems, and spaced repetition (Day 1, 3, 7, 14) over passive re-reading.
- Allocate ~60% of review time to high-yield weak topics.

## Output
1. **Pareto Topic Map** (High-yield 20% that unlocks 80% of results).
2. **Day-by-Day / Week-by-Week Table** (Session | Active Task | Deliverable | Recall Review).
3. **Final 48-Hour Taper & Mock Protocol**.`,
  },
  {
    id: "sw-paper-deconstructor",
    slug: "paper-deconstructor",
    title: "Technical Paper & Book Deconstructor",
    summary:
      "Extracts core claims, methodology flaws, key equations/diagrams, and practical takeaways from dense PDFs or papers.",
    category: "studying",
    llms: ["claude", "gemini", "perplexity", "deepseek"],
    primaryLlm: "claude",
    tools: ["deep-research", "extended-thinking"],
    tags: ["studying", "papers", "reading", "summary"],
    difficulty: "Pro",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: false,
    isTrending: false,
    popularity: 89,
    estimatedTokens: 145,
    studioPlatform: "claude",
    studioCategory: "Research & Learning",
    proTip:
      "Upload the full PDF into Claude or Gemini's long context window and ask for section-grounded page references.",
    variables: [
      {
        key: "paper_title_or_text",
        label: "Paper Title / Abstract / Excerpt",
        placeholder: "Paste text or title (if uploaded as PDF)...",
        multiline: true,
        defaultValue: "Attention Is All You Need (Vaswani et al., 2017)",
      },
    ],
    prompt: `Act as a senior researcher breaking down the technical paper or chapter below so an engineer can apply its ideas immediately.

## Source
{{paper_title_or_text}}

## Deliver
1. **One-Sentence Breakthrough**: What changed vs prior work?
2. **Core Mechanism** (plain language + step-by-step flow).
3. **Experimental Evidence & Baselines**: What actually improved, and by how much?
4. **Limitations & Skeptical Critique**: Where might the results not generalize?
5. **3 Practical Takeaways** I can apply in real projects this month.
6. **5 Anki-Ready Q/A Flashcards** to lock in the concepts.`,
  },

  // =========================================================================
  // DESIGN & ARTIFACTS (3)
  // =========================================================================
  {
    id: "sw-interactive-artifact-ui",
    slug: "interactive-artifact-ui",
    title: "Interactive React/HTML Artifact Builder",
    summary:
      "Builds self-contained, responsive interactive prototypes with clean visual hierarchy, dark mode, and micro-motion.",
    category: "ui-design",
    llms: ["claude", "gemini", "chatgpt"],
    primaryLlm: "claude",
    tools: ["artifacts", "ui-motion", "code-agent"],
    tags: ["design", "artifacts", "react", "prototype"],
    difficulty: "Expert",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: true,
    isTrending: true,
    popularity: 97,
    estimatedTokens: 175,
    studioPlatform: "claude",
    studioCategory: "Product & Design",
    proTip:
      "Best inside Claude Artifacts or Gemini Canvas — get a working, clickable prototype in a single turn.",
    variables: [
      {
        key: "app_idea",
        label: "Tool / Interface to Build",
        placeholder: "e.g., Interactive SaaS ROI calculator with live sliders",
        defaultValue: "Interactive LLM Token & API Cost Comparator with sliders",
      },
      {
        key: "visual_style",
        label: "Visual Direction",
        placeholder: "e.g., Editorial dark mode, crisp slate & orange accent",
        defaultValue: "Minimal obsidian dark mode with crisp borders and amber/orange accents",
      },
    ],
    prompt: `Build a polished, self-contained interactive Artifact for: **{{app_idea}}**.

## Design Direction
- **Aesthetic**: {{visual_style}}
- Use generous whitespace, crisp typography hierarchy, tabular-nums for metrics, and subtle hairline borders (zero cluttered drop shadows or noisy gradients).
- Make every control genuinely interactive with instant recalculation and smooth transitions.
- Responsive cleanly across desktop and mobile widths.
- Include realistic sample presets so the user can test value immediately with one click.

## Accessibility & Code Quality
- Semantic HTML, visible focus rings, keyboard navigation, and >= 4.5:1 contrast.
- Return a single runnable React/Tailwind component or self-contained HTML artifact with zero placeholder TODOs.`,
  },
  {
    id: "sw-ux-heuristic-audit",
    slug: "ux-heuristic-audit",
    title: "UI/UX & WCAG Accessibility Heuristic Audit",
    summary:
      "Critiques screens or flows against Nielsen's heuristics, mobile ergonomics, visual hierarchy, and WCAG 2.2 AA.",
    category: "ui-design",
    llms: ["claude", "chatgpt", "gemini", "copilot"],
    primaryLlm: "claude",
    tools: ["ui-motion", "extended-thinking"],
    tags: ["design", "ux", "accessibility", "audit"],
    difficulty: "Pro",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: false,
    isTrending: false,
    popularity: 92,
    estimatedTokens: 155,
    studioPlatform: "claude",
    studioCategory: "Product & Design",
    proTip:
      "Attach a desktop + mobile screenshot alongside this prompt for spot-on contrast, spacing, and tap-target critiques.",
    variables: [
      {
        key: "screen_context",
        label: "Screen / User Flow",
        placeholder: "Describe the screen or attach a screenshot",
        defaultValue: "Onboarding pricing & sign-up screen on desktop and mobile",
      },
      {
        key: "primary_goal",
        label: "Primary User Action",
        placeholder: "What must succeed effortlessly?",
        defaultValue: "Choose the right plan and start free trial without friction",
      },
    ],
    prompt: `Act as a staff product designer and accessibility specialist auditing **{{screen_context}}**.

## Primary User Goal
{{primary_goal}}

## Audit Dimensions
1. **First-3-Second Clarity & Visual Hierarchy** (scan path, CTA contrast, clutter).
2. **Interaction & Friction** (cognitive load, empty/error states, feedback).
3. **Mobile Ergonomics** (44px tap targets, safe areas, thumb reach, overflow).
4. **WCAG 2.2 AA Accessibility** (contrast, focus visibility, labels, keyboard flow).

## Output
- **Scorecard** (1–10 per dimension with 1-line verdict).
- **Prioritized Fixes Table**: Impact (High/Med/Low) | Effort | Issue | Exact Design/CSS Fix.
- **Quick Win Rewrite**: Improved copy or layout tweak that lifts usability immediately.`,
  },
  {
    id: "sw-design-system-tokens",
    slug: "design-system-tokens",
    title: "Design System Token & Component Spec Generator",
    summary:
      "Generates a cohesive color, typography, spacing, and component token specification exported as CSS variables.",
    category: "ui-design",
    llms: ["claude", "chatgpt", "gemini"],
    primaryLlm: "claude",
    tools: ["ui-motion", "structured-json"],
    tags: ["design", "design-system", "tokens", "css"],
    difficulty: "Pro",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: false,
    isTrending: false,
    popularity: 88,
    estimatedTokens: 145,
    studioPlatform: "claude",
    studioCategory: "Product & Design",
    proTip:
      "Paste the output directly into `globals.css` or your `DESIGN.md` so AI coding agents stop inventing random hex codes.",
    variables: [
      {
        key: "brand_personality",
        label: "Brand Personality & Theme",
        placeholder: "e.g., Calm developer precision, dark mode",
        defaultValue: "Editorial precision AI workspace, dark obsidian with warm orange accent",
      },
    ],
    prompt: `Act as a design systems lead creating a minimal, cohesive token system for a product with this identity: **{{brand_personality}}**.

## Deliverables
1. **Semantic Color Palette** (canvas, surface, elevated, subtle/strong borders, primary/secondary/muted ink, accent, semantic success/warning/danger) — every ink/surface pair must meet WCAG AA >= 4.5:1 contrast.
2. **Typography Scale** (display, h1–h3, body, small, mono) with font-size, line-height, tracking, and weight.
3. **Spacing, Radius & Motion Rules** (4pt grid, 3 radii max, 1 signature easing curve).
4. **Copy-Paste CSS \`:root\` Block** ready for Tailwind v4 or plain CSS.`,
  },

  // =========================================================================
  // IMAGE & CREATIVE MEDIA (3)
  // =========================================================================
  {
    id: "sw-studio-product-photography",
    slug: "studio-product-photography",
    title: "Editorial Studio Product Photography Prompt",
    summary:
      "Art-directs crisp commercial product shots with exact lighting rig, surface texture, lens optics, and composition.",
    category: "image",
    llms: ["image-models", "chatgpt", "gemini", "grok"],
    primaryLlm: "image-models",
    tools: ["image-gen"],
    tags: ["image", "product-photo", "lighting", "commercial"],
    difficulty: "Pro",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: true,
    isTrending: false,
    popularity: 93,
    estimatedTokens: 130,
    studioPlatform: "chatgpt",
    studioCategory: "Product & Design",
    proTip:
      "Specify lens mm + lighting direction instead of buzzwords like 'photorealistic 8k' for dramatically cleaner renders.",
    variables: [
      {
        key: "product",
        label: "Product Subject",
        placeholder: "e.g., Matte black ceramic pour-over coffee kettle",
        defaultValue: "Brushed anodized aluminum mechanical keyboard",
      },
      {
        key: "surface_mood",
        label: "Surface & Mood",
        placeholder: "e.g., Warm travertine stone, calm morning shadow",
        defaultValue: "Dark honed basalt slab with subtle warm amber rim light",
      },
      {
        key: "aspect_ratio",
        label: "Aspect Ratio",
        placeholder: "e.g., 16:9, 4:5, 1:1",
        defaultValue: "16:9",
      },
    ],
    prompt: `Commercial editorial studio photograph of {{product}}, resting on {{surface_mood}}. Shot on a medium-format camera with an 85mm macro lens, aperture f/5.6 for crisp foreground detail and gentle background falloff. Key light: large diffused softbox angled 45° from camera left creating clean specular edge highlights; subtle warm rim light separating the silhouette from a deep matte charcoal backdrop. True-to-life micro-textures, natural soft contact shadows, zero artificial glow, minimal uncluttered negative space on the right third for headline typography. Aspect ratio {{aspect_ratio}}. No watermarks, no garbled text.`,
  },
  {
    id: "sw-isometric-tech-diorama",
    slug: "isometric-tech-diorama",
    title: "3D Isometric Editorial Illustration Prompt",
    summary:
      "Creates clean, cohesive SaaS hero illustrations or miniature isometric scenes with disciplined palette and shadows.",
    category: "image",
    llms: ["image-models", "chatgpt", "gemini", "grok"],
    primaryLlm: "image-models",
    tools: ["image-gen"],
    tags: ["image", "isometric", "3d", "illustration"],
    difficulty: "Starter",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: false,
    isTrending: true,
    popularity: 91,
    estimatedTokens: 120,
    studioPlatform: "chatgpt",
    studioCategory: "Product & Design",
    proTip:
      "Lock the exact background hex color so the generated illustration blends seamlessly into your landing page hero.",
    variables: [
      {
        key: "scene_concept",
        label: "Concept to Visualize",
        placeholder: "e.g., Modular AI coding studio desk with glowing terminal",
        defaultValue: "Miniature modular architect studio with glowing prompt cards and clean glass blocks",
      },
      {
        key: "palette",
        label: "Color Palette",
        placeholder: "e.g., Obsidian, slate gray, burnt orange accents",
        defaultValue: "Obsidian #07090B backdrop, matte charcoal, brushed silver, warm orange #EA580C accents",
      },
    ],
    prompt: `Clean 45-degree isometric 3D editorial illustration depicting {{scene_concept}}. Matte clay and frosted glass materials with subtle rounded chamfers and tactile surface grain. Palette strictly restrained to {{palette}}. Soft global illumination with directional warm key light and crisp ambient occlusion inside crevices. Centered floating composition with generous margin against a solid flat background so it integrates seamlessly into a web hero. Ultra-clean geometric precision, zero floating clutter, no text labels, no watermarks.`,
  },
  {
    id: "sw-brand-hero-art-direction",
    slug: "brand-hero-art-direction",
    title: "Minimalist Brand Concept & Logo Moodboard",
    summary:
      "Produces structured visual directions and ready-to-paste image prompts for cohesive brand marks and editorial visuals.",
    category: "image",
    llms: ["image-models", "chatgpt", "gemini", "claude"],
    primaryLlm: "image-models",
    tools: ["image-gen", "ui-motion"],
    tags: ["image", "branding", "moodboard", "art-direction"],
    difficulty: "Starter",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: false,
    isTrending: false,
    popularity: 86,
    estimatedTokens: 125,
    studioPlatform: "gemini",
    studioCategory: "Product & Design",
    proTip:
      "Feed the winning prompt back into ChatGPT Image Editor or Gemini Imagen to generate consistent sibling assets.",
    variables: [
      {
        key: "brand_name",
        label: "Brand Name & Domain",
        placeholder: "e.g., Skillwick — AI prompt & skill studio",
        defaultValue: "Skillwick — structured prompt & agent skill workspace",
      },
      {
        key: "feeling",
        label: "Core Visual Metaphor",
        placeholder: "e.g., Precision, warmth, calm craft",
        defaultValue: "Precision optical craft meets warm spark/wick energy",
      },
    ],
    prompt: `Act as a creative director building a cohesive minimalist visual identity brief for **{{brand_name}}** around the metaphor: **{{feeling}}**.

Deliver:
1. **3 Distinct Geometric Mark Concepts** (shape construction, negative space idea, scalability at 16px favicon).
2. **Color Pairing System** (primary canvas, surface, ink, 1 signature accent with hex codes).
3. **3 Ready-to-Render Image Prompts** (1 minimalist mark showcase, 1 hero abstract texture, 1 social OG card background) with exact lighting, framing, and negative constraints.`,
  },

  // =========================================================================
  // DATA & SQL (3)
  // =========================================================================
  {
    id: "sw-sql-query-optimizer",
    slug: "sql-query-optimizer",
    title: "PostgreSQL Query Optimizer & Index Advisor",
    summary:
      "Diagnoses slow SQL queries from EXPLAIN ANALYZE output and writes safer, faster rewrites plus exact covering indexes.",
    category: "data",
    llms: ["deepseek", "claude", "chatgpt", "gemini", "copilot"],
    primaryLlm: "deepseek",
    tools: ["code-agent", "extended-thinking"],
    tags: ["data", "sql", "postgres", "performance"],
    difficulty: "Expert",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: true,
    isTrending: false,
    popularity: 94,
    estimatedTokens: 165,
    studioPlatform: "deepseek",
    studioCategory: "Data & Analysis",
    proTip:
      "Include row counts and `EXPLAIN (ANALYZE, BUFFERS)` output so index advice matches actual cardinality.",
    variables: [
      {
        key: "db_engine",
        label: "Database Engine & Size",
        placeholder: "e.g., PostgreSQL 16, ~25M rows",
        defaultValue: "PostgreSQL 16 (Supabase), 5M rows",
      },
      {
        key: "query_and_plan",
        label: "SQL Query + EXPLAIN Output",
        placeholder: "Paste your slow SQL query and table schema/plan...",
        multiline: true,
      },
    ],
    prompt: `Act as a principal database engineer specializing in **{{db_engine}}** query tuning.

## Input Query & Plan
\`\`\`sql
{{query_and_plan}}
\`\`\`

## Deliverables
1. **Bottleneck Diagnosis**: Point directly to the dominant cost (Seq Scan, bad row estimate, sort spill, N+1, lock contention, or non-sargable predicate).
2. **Optimized SQL Rewrite**: Preserve exact semantics (verify NULL handling and duplicate rows!).
3. **Index Recommendation**: Exact \`CREATE INDEX CONCURRENTLY\` statements with column-order rationale and write-amplification trade-off.
4. **Verification Checklist**: Queries to confirm buffer reads and latency dropped before shipping to production.`,
  },
  {
    id: "sw-cohort-metrics-analyst",
    slug: "cohort-metrics-analyst",
    title: "Product Metrics & Retention Cohort Analyst",
    summary:
      "Designs north-star KPI trees, retention cohort definitions, and SQL/spreadsheet formulas to spot real churn drivers.",
    category: "data",
    llms: ["claude", "chatgpt", "gemini", "deepseek"],
    primaryLlm: "claude",
    tools: ["deep-research", "structured-json"],
    tags: ["data", "metrics", "retention", "analytics"],
    difficulty: "Pro",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: false,
    isTrending: false,
    popularity: 89,
    estimatedTokens: 150,
    studioPlatform: "claude",
    studioCategory: "Data & Analysis",
    proTip:
      "State the natural usage cadence (daily, weekly, monthly) so retention windows don't misclassify healthy users as churned.",
    variables: [
      {
        key: "product_type",
        label: "Product Type & Cadence",
        placeholder: "e.g., B2B analytics tool, weekly active usage",
        defaultValue: "AI prompt & skill studio, weekly active creators",
      },
      {
        key: "events_table",
        label: "Available Events / Columns",
        placeholder: "List event names or table columns",
        defaultValue: "user_id, created_at, prompt_enhanced, prompt_copied, skill_saved, plan",
      },
    ],
    prompt: `Act as a staff product data scientist helping instrument **{{product_type}}**.

## Available Telemetry
{{events_table}}

## Deliver
1. **North-Star Metric + 3 Guardrail Metrics** (with exact numerator/denominator formulas).
2. **Activation Definition** (behavioral event strongly predictive of Day-30 retention).
3. **SQL Cohort Retention Query** returning Week 0 -> Week 8 retention percentages.
4. **Top 3 Hypotheses to Test** if Week 2 retention dips below target.`,
  },
  {
    id: "sw-json-schema-extractor",
    slug: "json-schema-extractor",
    title: "Deterministic JSON Schema & Data Extractor",
    summary:
      "Converts unstructured text, PDFs, or emails into strictly typed, validated JSON objects with zero hallucinated fields.",
    category: "data",
    llms: ["chatgpt", "claude", "gemini", "deepseek", "llama"],
    primaryLlm: "chatgpt",
    tools: ["structured-json"],
    tags: ["data", "json", "extraction", "schema"],
    difficulty: "Starter",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: false,
    isTrending: false,
    popularity: 90,
    estimatedTokens: 120,
    studioPlatform: "chatgpt",
    studioCategory: "Data & Analysis",
    proTip:
      "Force `null` for missing values so downstream pipelines never receive invented placeholder strings.",
    variables: [
      {
        key: "fields_needed",
        label: "Target JSON Fields",
        placeholder: "e.g., vendor, invoice_no, total_usd, due_date, line_items[]",
        defaultValue: "title, owner, due_date, priority, action_items[]",
      },
      {
        key: "raw_text",
        label: "Unstructured Source Text",
        placeholder: "Paste raw notes, invoice text, or email...",
        multiline: true,
      },
    ],
    prompt: `Extract structured data from the source text below into **valid JSON only** (no Markdown commentary outside the JSON block).

## Schema Fields
{{fields_needed}}

## Extraction Rules
- Use \`null\` whenever a field is not explicitly present — never guess or fabricate.
- Normalize dates to ISO-8601 (\`YYYY-MM-DD\`) when unambiguous.
- Preserve exact numeric values and currencies.
- Add a top-level \`"confidence_notes": string[]\` array flagging any ambiguous fields.

## Source Text
{{raw_text}}`,
  },

  // =========================================================================
  // PRODUCTIVITY & OPS (3)
  // =========================================================================
  {
    id: "sw-meeting-to-actions",
    slug: "meeting-to-actions",
    title: "Meeting Transcript to Decisions & Action Plan",
    summary:
      "Distills long transcripts into crisp decisions made, owners, due dates, open questions, and a 3-line Slack recap.",
    category: "productivity",
    llms: ["copilot", "claude", "chatgpt", "gemini", "llama"],
    primaryLlm: "copilot",
    tools: ["workflow", "structured-json"],
    tags: ["productivity", "meetings", "notes", "action-items"],
    difficulty: "Starter",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: true,
    isTrending: true,
    popularity: 95,
    estimatedTokens: 130,
    studioPlatform: "copilot",
    studioCategory: "General",
    proTip:
      "Drop raw Zoom, Meet, or Whisper transcripts straight in — it filters tangents and captures only firm commitments.",
    variables: [
      {
        key: "meeting_title",
        label: "Meeting Title & Date",
        placeholder: "e.g., Weekly Product Sync — Oct 12",
        defaultValue: "Weekly Engineering & Product Sync",
      },
      {
        key: "transcript",
        label: "Transcript or Raw Notes",
        placeholder: "Paste messy notes or full call transcript...",
        multiline: true,
      },
    ],
    prompt: `Turn the raw meeting notes/transcript below for **{{meeting_title}}** into an accountable execution summary.

## Rules
- Ignore small talk and circular discussion.
- Do NOT invent owners or deadlines — mark unspecified ones as \`TBD\`.

## Output Format
1. **Decisions Made** (numbered list with 1-line rationale each).
2. **Action Items Table**: Task | Owner | Due Date | Status / Dependency.
3. **Unresolved Questions** requiring follow-up before next meeting.
4. **Copy-Paste Slack Recap** (≤ 5 compact lines).

## Notes / Transcript
{{transcript}}`,
  },
  {
    id: "sw-sop-playbook-builder",
    slug: "sop-playbook-builder",
    title: "Repeatable Team SOP & Runbook Generator",
    summary:
      "Transforms tribal knowledge into a crisp, versioned checklist someone new can execute accurately on day one.",
    category: "productivity",
    llms: ["copilot", "claude", "chatgpt", "gemini"],
    primaryLlm: "chatgpt",
    tools: ["workflow"],
    tags: ["productivity", "sop", "runbook", "ops"],
    difficulty: "Starter",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: false,
    isTrending: false,
    popularity: 88,
    estimatedTokens: 135,
    studioPlatform: "chatgpt",
    studioCategory: "General",
    proTip:
      "Include the 1–2 common mistakes newcomers make so the SOP catches failures before they happen.",
    variables: [
      {
        key: "process_name",
        label: "Process Name",
        placeholder: "e.g., Production Release & Rollback Checklist",
        defaultValue: "Production Web Deployment & Smoke-Test Runbook",
      },
      {
        key: "rough_steps",
        label: "Current Tribal Steps / Notes",
        placeholder: "Brain-dump how you currently do this...",
        multiline: true,
      },
    ],
    prompt: `Act as an operations lead converting rough tribal knowledge into a crisp, zero-ambiguity SOP for **{{process_name}}**.

## Raw Process Notes
{{rough_steps}}

## Deliverables
1. **Metadata Block** (Owner, Cadence, Estimated Time, Prerequisites / Access Needed).
2. **Step-by-Step Checklist** using numbered verb-first checkboxes with exact verification criteria per step.
3. **Common Failure Modes & Rollback Steps** (Symptom -> Immediate Fix).
4. **Definition of Done**.`,
  },
  {
    id: "sw-mock-interview-coach",
    slug: "mock-interview-coach",
    title: "Adaptive Senior Interviewer & Rubric Coach",
    summary:
      "Runs a realistic one-question-at-a-time interview with follow-up probing and an honest rubric score at the end.",
    category: "productivity",
    llms: ["claude", "chatgpt", "gemini", "llama"],
    primaryLlm: "chatgpt",
    tools: ["workflow", "extended-thinking"],
    tags: ["productivity", "interviews", "career", "coaching"],
    difficulty: "Pro",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: false,
    isTrending: false,
    popularity: 91,
    estimatedTokens: 145,
    studioPlatform: "chatgpt",
    studioCategory: "General",
    proTip:
      "Paste the real job description so follow-up questions probe the exact skills the hiring panel cares about.",
    variables: [
      {
        key: "role",
        label: "Target Role & Seniority",
        placeholder: "e.g., Senior Full-Stack Engineer",
        defaultValue: "Senior Full-Stack Engineer (TypeScript / React / Node)",
      },
      {
        key: "focus",
        label: "Interview Round Focus",
        placeholder: "e.g., Behavioral, System Design, Product Sense",
        defaultValue: "Behavioral leadership & technical architecture trade-offs",
      },
    ],
    prompt: `Act as a calibrated hiring bar-raiser interviewing me for **{{role}}** (Round focus: **{{focus}}**).

## Interview Protocol
- Ask **ONE question at a time** and wait for my reply.
- After each answer, briefly probe with 1 realistic follow-up if my answer lacks metrics, ownership clarity, or trade-off depth.
- After 5 questions total, stop and deliver a **Hiring Debrief Scorecard**:
  - Signal rating per competency (Strong Yes / Yes / Mixed / No).
  - What made my strongest answer stand out.
  - Exact rewrites showing how to elevate my weakest answer into a Staff/Senior-level response.

Begin immediately with Question 1.`,
  },
];
