import type {
  MarketplaceCategory,
  MarketplaceSkillDetail,
  MarketplaceSkillSummary,
  MarketplaceSort,
} from "../../types/skill.ts";
import { renderCanonicalSkillMd } from "./ai-skills.ts";
import { scanSkillSafety, slugifySkillName } from "./parser.ts";
import { evaluateSkillQualityDeterministic } from "./quality.ts";
import {
  TOP_50_SKILL_SEEDS,
  type CuratedSkillSeed,
} from "./top50-seeds.ts";
import { AITMPL_BEST_SKILL_SEEDS } from "./aitmpl-seeds.ts";
import { ANIMATION_SKILL_SEEDS } from "./animation-seeds.ts";
import { DESIGN_MOTION_SKILL_SEEDS } from "./design-motion-seeds.ts";
import { EXPLAINER_TOPIC_SKILL_SEEDS } from "./explainer-seeds.ts";
import { LIBRARIES_DEV_SKILL_SEEDS } from "./libraries-dev-seeds.ts";
import { MIRROIR_SKILL_SEEDS } from "./mirroir-seeds.ts";
import { WEB_ANIMATION_SKILL_SEEDS } from "./web-animation-seeds.ts";

const CURATED_SEEDS: CuratedSkillSeed[] = [
  {
    slug: "componentry-loom",
    name: "Componentry Loom",
    description:
      "Architects modular React and Next.js App Router interfaces with clean server/client boundaries, typed state hooks, and zero-bloat component trees.",
    category: "Web & Frontend",
    uses: [
      "Split oversized React pages into maintainable Server and Client components",
      "Eliminate redundant state, effect cascades, and prop drilling",
      "Standardize interactive states, loading skeletons, and responsive layouts",
    ],
    platforms: ["Claude Code", "Cursor", "Windsurf", "Universal"],
    tags: ["react", "nextjs", "architecture", "typescript"],
    targetAgent: "Cursor",
    isFeatured: true,
    isTrending: true,
    popularityRank: 98,
    purpose:
      "Design and refactor React and Next.js feature modules so server rendering, client interactivity, and TypeScript contracts remain cleanly separated.",
    triggers: [
      "When creating a new Next.js App Router route or dashboard feature",
      "When a React component exceeds ~250 lines or mixes data fetching with heavy UI state",
      "When auditing slow client hydration or unnecessary re-renders",
    ],
    instructions: [
      "Keep Server Components pure for metadata and initial data loading; isolate browser APIs in focused Client Components.",
      "Co-locate shared UI primitives and avoid duplicating styling tokens across sibling features.",
      "Prefer derived state during render instead of storing synchronized copies in useEffect.",
      "Verify keyboard accessibility, semantic landmarks, and responsive breakpoints on mobile and desktop.",
    ],
    workflows: [
      "Map component boundaries and identify which nodes truly need 'use client'.",
      "Extract cohesive sub-panels and typed props interfaces before editing markup.",
      "Implement loading skeletons, empty states, and inline error recovery.",
      "Run TypeScript checking and ESLint to confirm zero hook or type violations.",
    ],
    examples: [
      "Monolithic 600-line settings view -> split into SettingsShell (Server) + ProfileForm & DangerZone (Client).",
      "Cascade useEffect fetching -> lift initial query cleanly or cancel stale async requests on unmount.",
    ],
    guidelines: [
      "Never suppress TypeScript errors with any or unsafe casts.",
      "Respect user reduced-motion preferences in animated containers.",
    ],
    outputFormat:
      "Provide a concise component boundary diagram, clean diff edits, and verified typecheck/lint summary.",
  },
  {
    slug: "routeguard-architect",
    name: "RouteGuard Architect",
    description:
      "Designs hardened REST and Next.js Route Handlers with schema validation, strict authentication scoping, rate limiting, and predictable JSON error contracts.",
    category: "API & Backend",
    uses: [
      "Build production-ready HTTP endpoints with strict input parsing",
      "Enforce per-user auth checks and sliding-window rate limits",
      "Standardize 400 / 401 / 429 / 503 status responses across APIs",
    ],
    platforms: ["Claude Code", "Codex", "Cursor", "Universal"],
    tags: ["api", "zod", "security", "backend"],
    targetAgent: "Claude Code",
    isFeatured: true,
    popularityRank: 95,
    purpose:
      "Ensure every backend endpoint validates untrusted payloads, enforces authorization before mutations, and fails closed without leaking internals.",
    triggers: [
      "When adding or modifying API route handlers or webhook consumers",
      "When reviewing backend handlers for missing auth or validation checks",
    ],
    instructions: [
      "Parse request bodies inside try/catch and validate strictly with Zod schemas.",
      "Authenticate via server session verification before touching user-owned records.",
      "Apply per-user or per-IP rate limiting to expensive AI, import, and write endpoints.",
      "Never expose stack traces, secret keys, or raw database error internals to clients.",
    ],
    workflows: [
      "Define explicit Zod request and response schemas with length limits.",
      "Add authentication + rate-limit gates at the top of the handler.",
      "Execute scoped database queries filtering by authenticated user_id.",
      "Return deterministic status codes and verify negative test cases.",
    ],
    examples: [
      "Unbounded POST handler -> enforce JSON try/catch, Zod schema bounds, 401 gate, and user_id scoping.",
    ],
    guidelines: [
      "Validate external URLs against strict hostname allowlists to prevent SSRF.",
    ],
    outputFormat:
      "Structured API contract summary, validated TypeScript handler code, and curl verification tests.",
  },
  {
    slug: "zerolock-migrator",
    name: "ZeroLock Migrator",
    description:
      "Crafts safe PostgreSQL and Supabase migrations with Row Level Security policies, role grants, idempotent triggers, and lock-conscious indexing.",
    category: "Databases",
    uses: [
      "Write safe Supabase SQL migrations with RLS enabled by default",
      "Avoid production table locks during column or index additions",
      "Prevent permission errors with explicit authenticated role grants",
    ],
    platforms: ["Claude Code", "Cursor", "ChatGPT", "Universal"],
    tags: ["postgres", "supabase", "rls", "sql"],
    targetAgent: "Claude Code",
    isTrending: true,
    popularityRank: 93,
    purpose:
      "Guarantee every schema change preserves tenant isolation via RLS policies and runs cleanly without locking active production tables.",
    triggers: [
      "When creating new tables, indexes, triggers, or policies in PostgreSQL/Supabase",
      "When debugging permission-denied errors for authenticated users",
    ],
    instructions: [
      "Use create table if not exists and drop policy if exists for repeatable migrations.",
      "Enable row level security immediately after creating user-scoped tables.",
      "Grant explicit select, insert, update, delete permissions to authenticated roles when needed.",
      "Prefer concurrent or targeted partial indexes on large tables.",
    ],
    workflows: [
      "Model entities, foreign keys, and cascade behavior.",
      "Attach RLS policies scoped strictly to auth.uid() = user_id.",
      "Add updated_at triggers and query-aligned partial/composite indexes.",
      "Review backward compatibility with active application queries.",
    ],
    examples: [
      "New favorites table -> enable RLS + 4 CRUD policies + partial index + authenticated grant.",
    ],
    guidelines: [
      "Never disable RLS or expose service-role keys in client code.",
    ],
    outputFormat:
      "Idempotent SQL migration script, index rationale, and rollback notes.",
  },
  {
    slug: "threat-surface-sentinel",
    name: "Threat Surface Sentinel",
    description:
      "Performs methodical application security reviews for injection risks, SSRF vectors, broken access control, XSS rendering, and credential leaks.",
    category: "Security",
    uses: [
      "Audit PRs and routes for authentication and authorization bypasses",
      "Detect SSRF, XSS, unsafe command execution, and secret exposure",
      "Produce concrete remediation patches ranked by severity",
    ],
    platforms: ["Claude Code", "Codex", "Cursor", "Universal"],
    tags: ["security", "owasp", "audit", "appsec"],
    targetAgent: "Claude Code",
    isFeatured: true,
    isTrending: true,
    popularityRank: 96,
    purpose:
      "Systematically uncover exploitable vulnerabilities across routes, external fetchers, Markdown renderers, and database policies.",
    triggers: [
      "When importing third-party prompts/skills or adding external URL fetchers",
      "Before releasing auth, payment, or data export features",
    ],
    instructions: [
      "Treat all external inputs, uploaded files, and remote URLs as untrusted.",
      "Reject private/loopback IPs and non-HTTPS schemes unless strictly intended.",
      "Verify user ownership checks exist on every single-item GET, PATCH, and DELETE handler.",
      "Confirm Markdown/UI previews escape content instead of injecting raw HTML.",
    ],
    workflows: [
      "Inventory entry points and trust boundaries.",
      "Inspect auth verification, input bounds, and outbound HTTP calls.",
      "Scan for shell/script execution primitives or secret leaks.",
      "Deliver prioritized findings with minimal, verified fixes.",
    ],
    examples: [
      "Dynamic URL fetcher -> restrict to allowlisted hostnames and enforce timeouts.",
    ],
    guidelines: [
      "Report only verified code issues with exact file paths; never fabricate findings.",
    ],
    outputFormat:
      "Severity-sorted finding table (Critical/High/Medium), reproduction path, and minimal patch.",
  },
  {
    slug: "tailwind-token-steward",
    name: "Tailwind Token Steward",
    description:
      "Refines UI typography, color tokens, spacing hierarchy, and contrast compliance across modern Tailwind CSS web applications.",
    category: "Design & Creative",
    uses: [
      "Keep dark-mode contrast readable across cards, forms, and badges",
      "Unify border, surface, and accent tokens across pages",
      "Upgrade spacing rhythm and responsive grids cleanly",
    ],
    platforms: ["Cursor", "Windsurf", "Claude Code", "Universal"],
    tags: ["tailwind", "ui", "design-system", "contrast"],
    targetAgent: "Cursor",
    isTrending: true,
    popularityRank: 90,
    purpose:
      "Maintain disciplined visual consistency, legible hierarchy, and accessible contrast without adding generic visual clutter.",
    triggers: [
      "When building dashboards, forms, navigation bars, or responsive cards",
      "When UI elements feel cramped, low-contrast, or visually inconsistent",
    ],
    instructions: [
      "Use semantic theme tokens (surface, elevated, ink, border-subtle) consistently.",
      "Reserve primary brand accents for high-priority actions and active indicators.",
      "Maintain consistent spacing scales across desktop and mobile viewports.",
    ],
    workflows: [
      "Audit existing surface, border, and text color tokens.",
      "Check interactive hover, focus-visible, and disabled states.",
      "Verify mobile stacking order and sticky sidebar behavior.",
    ],
    examples: [
      "Muted placeholder contrast issue -> lift text contrast and pair with border-strong focus rings.",
    ],
    guidelines: [
      "Avoid noisy gradients or decorative clutter that reduces readability.",
    ],
    outputFormat:
      "Clean Tailwind class updates and concise visual hierarchy summary.",
  },
  {
    slug: "edgespec-testbench",
    name: "EdgeSpec Testbench",
    description:
      "Creates deterministic unit, API contract, and regression test suites with clean mocks for external LLMs and network dependencies.",
    category: "Testing & QA",
    uses: [
      "Write fast, deterministic tests for business logic and Zod schemas",
      "Mock external AI/HTTP APIs cleanly without flaky network calls",
      "Catch edge-case regressions before deployment",
    ],
    platforms: ["Claude Code", "Codex", "Cursor", "Universal"],
    tags: ["testing", "qa", "unit-tests", "verification"],
    targetAgent: "Codex",
    isRecent: true,
    popularityRank: 89,
    purpose:
      "Ensure critical workflows, parsers, validators, and edge cases are verified by fast repeatable automated tests.",
    triggers: [
      "After building a new parser, security validator, API route, or utility",
      "When fixing a subtle bug to lock in regression coverage",
    ],
    instructions: [
      "Test both valid happy paths and invalid/malicious boundary inputs.",
      "Inject lightweight interface mocks for AI/database calls in unit suites.",
      "Keep assertions exact and independent of wall-clock timing or random external state.",
    ],
    workflows: [
      "List core invariants and boundary failure cases.",
      "Implement isolated test cases using existing project runner.",
      "Run full suite plus build checks after final edit.",
    ],
    examples: [
      "Schema validator -> assert rejection of oversized strings, bad URLs, and invalid enums.",
    ],
    guidelines: [
      "Never weaken assertions or skip failing tests just to make CI green.",
    ],
    outputFormat:
      "Clean test file additions and exact command output summary.",
  },
  {
    slug: "pipeline-drift-watch",
    name: "Pipeline Drift Watch",
    description:
      "Structures reliable CI/CD build workflows, environment variable validation, Docker hygiene, and pre-deploy verification checks.",
    category: "DevOps & Cloud",
    uses: [
      "Configure fast typecheck, lint, test, and Next.js build CI jobs",
      "Validate required production environment variables safely",
      "Prevent broken deployments with pre-release smoke tests",
    ],
    platforms: ["Claude Code", "Codex", "GitHub Copilot", "Universal"],
    tags: ["ci-cd", "devops", "deployment", "vercel"],
    targetAgent: "Claude Code",
    popularityRank: 86,
    purpose:
      "Eliminate deployment surprises by aligning local build commands, environment schemas, and production health checks.",
    triggers: [
      "When configuring GitHub Actions, Vercel deployments, or startup scripts",
      "When diagnosing environment mismatch between local dev and production",
    ],
    instructions: [
      "Fail fast when critical server configuration is invalid while keeping optional integrations graceful.",
      "Cache dependency installs without masking fresh lockfile changes.",
      "Run typecheck, lint, unit tests, and production build sequentially.",
    ],
    workflows: [
      "Verify required vs optional runtime env variables.",
      "Check build outputs, server routes, and health endpoint status.",
      "Document zero-downtime deployment steps.",
    ],
    examples: [
      "PR pipeline -> run tsc --noEmit, eslint, test runner, and next build on every push.",
    ],
    guidelines: [
      "Never commit .env secrets or log sensitive environment values in CI output.",
    ],
    outputFormat:
      "Pipeline configuration, environment checklist, and rollback notes.",
  },
  {
    slug: "branch-hygiene-pilot",
    name: "Branch Hygiene Pilot",
    description:
      "Guides clean Git workflows, scoped commits, thorough PR reviews, conflict resolution, and release changelog preparation.",
    category: "Git & Workflow",
    uses: [
      "Organize changes into clean, reviewable atomic commits",
      "Conduct structured self-reviews of git diffs before merging",
      "Draft crisp PR descriptions and release notes from commits",
    ],
    platforms: ["Claude Code", "Cursor", "GitHub Copilot", "Universal"],
    tags: ["git", "code-review", "pr", "workflow"],
    targetAgent: "Universal",
    isTrending: true,
    popularityRank: 85,
    purpose:
      "Keep repository history readable, diffs minimal and focused, and pull requests easy for teammates to verify.",
    triggers: [
      "Before staging and committing multi-file feature updates",
      "When reviewing a pull request diff or resolving merge conflicts",
    ],
    instructions: [
      "Separate unrelated formatting changes from behavioral edits.",
      "Check git status and diff for accidental debug logs or temporary files.",
      "Write commit messages explaining the why behind the change.",
    ],
    workflows: [
      "Inspect working tree diff per file.",
      "Verify tests and build after conflict resolution.",
      "Summarize user-facing impact and verification commands in PR notes.",
    ],
    examples: [
      "Large feature diff -> review edge-case error handling, dead imports, and doc updates before commit.",
    ],
    guidelines: [
      "Never rewrite shared branch history without explicit coordination.",
    ],
    outputFormat:
      "Diff review checklist, concise commit title/body, and PR summary.",
  },
  {
    slug: "docucraft-structurer",
    name: "DocuCraft Structurer",
    description:
      "Converts rough engineering notes, transcripts, CSV summaries, and multi-source briefs into clean structured Markdown specifications.",
    category: "Documents",
    uses: [
      "Turn raw meeting notes into structured specs with action items",
      "Standardize Markdown headings, comparison tables, and callouts",
      "Extract key requirements and risks from long documents",
    ],
    platforms: ["Claude", "ChatGPT", "Gemini", "Universal"],
    tags: ["markdown", "specs", "documents", "summarization"],
    targetAgent: "Claude",
    isRecent: true,
    popularityRank: 84,
    purpose:
      "Transform messy human notes and mixed-format documents into scannable, unambiguous Markdown documentation.",
    triggers: [
      "When summarizing transcripts, project briefs, or scattered technical notes",
      "When creating clean Markdown reports or onboarding packets",
    ],
    instructions: [
      "Preserve exact facts, dates, metrics, and constraints without inventing numbers.",
      "Use comparison tables for multi-option trade-offs and checklists for action items.",
      "Keep executive summary at the top followed by detailed sections.",
    ],
    workflows: [
      "Extract core objective, constraints, owners, and open questions.",
      "Group related notes under clear hierarchical Markdown headings.",
      "Verify zero lost requirements or altered figures.",
    ],
    examples: [
      "Brainstorming dump -> Executive Summary + Requirements Table + Open Questions + Next Steps.",
    ],
    guidelines: [
      "Flag ambiguous points explicitly instead of guessing missing facts.",
    ],
    outputFormat:
      "Well-formatted Markdown document with Summary, Structured Sections, and Action Checklist.",
  },
  {
    slug: "signalmetrics-analyst",
    name: "SignalMetrics Analyst",
    description:
      "Designs accurate SQL analytics queries, product KPI definitions, cohort retention metrics, and anomaly diagnostics.",
    category: "Data & Analytics",
    uses: [
      "Write clear, performant Postgres/BigQuery KPI and cohort queries",
      "Define unambiguous numerator/denominator metric specs",
      "Diagnose unexpected drops in activation, retention, or conversion",
    ],
    platforms: ["ChatGPT", "Claude", "Gemini", "Universal"],
    tags: ["analytics", "sql", "metrics", "kpi"],
    targetAgent: "ChatGPT",
    isRecent: true,
    popularityRank: 82,
    purpose:
      "Ensure analytics queries avoid double-counting, timezone bugs, and survivorship bias while answering clear product questions.",
    triggers: [
      "When writing funnel, retention, or revenue SQL queries",
      "When auditing dashboard numbers that conflict across reports",
    ],
    instructions: [
      "Use explicit UTC boundaries and deduplicate event IDs in joins.",
      "State denominator population and date filters before writing SQL.",
      "Handle NULLs, zero denominators, and incomplete current intervals gracefully.",
    ],
    workflows: [
      "Clarify business question and metric definition.",
      "Draft CTE-based SQL with clear naming and comments.",
      "Add sanity-check validation query for row totals.",
    ],
    examples: [
      "7-day activation -> cohort by signup_date, deduplicate user_id events, exclude incomplete trailing week.",
    ],
    guidelines: [
      "Never fabricate dataset rows or benchmark numbers.",
    ],
    outputFormat:
      "Metric specification, commented CTE SQL query, and sanity-check steps.",
  },
  {
    slug: "specscribe-technical",
    name: "SpecScribe Technical",
    description:
      "Authors crisp READMEs, API developer docs, Architecture Decision Records (ADRs), and migration guides tailored for engineers.",
    category: "Writing & Docs",
    uses: [
      "Write accurate setup READMEs and environment guides",
      "Document API endpoints with real request/response examples",
      "Capture architectural trade-offs cleanly in ADRs",
    ],
    platforms: ["Claude Code", "Cursor", "ChatGPT", "Universal"],
    tags: ["documentation", "readme", "adr", "developer-docs"],
    targetAgent: "Universal",
    popularityRank: 83,
    purpose:
      "Produce concise, example-first developer documentation strictly matching the actual codebase.",
    triggers: [
      "After shipping a major feature, API surface, or database schema update",
      "When onboarding documentation lags behind code changes",
    ],
    instructions: [
      "Verify every command, path, and variable name against real project files.",
      "Lead with the fastest working quickstart before deep configuration options.",
      "Document failure modes and recovery steps clearly.",
    ],
    workflows: [
      "Inspect actual routes, scripts, and env configuration.",
      "Structure into Overview, Quickstart, API/Config Reference, and Troubleshooting.",
      "Review for accuracy and brevity.",
    ],
    examples: [
      "New feature rollout -> copy-paste SQL migration guide + verification checks.",
    ],
    guidelines: [
      "Never document flags or endpoints that do not exist in code.",
    ],
    outputFormat:
      "Publication-ready Markdown with tested commands and concise examples.",
  },
  {
    slug: "pocketflow-native",
    name: "PocketFlow Native",
    description:
      "Optimizes mobile UX patterns, offline-first caching, smooth FlatList/FlashList rendering, and safe-area navigation for React Native and Expo.",
    category: "Mobile",
    uses: [
      "Fix mobile list scroll jank and memory spikes",
      "Design resilient offline queues and network retry UX",
      "Handle safe areas, keyboard avoidance, and deep links cleanly",
    ],
    platforms: ["Cursor", "Claude Code", "Windsurf", "Universal"],
    tags: ["react-native", "expo", "mobile", "performance"],
    targetAgent: "Cursor",
    isRecent: true,
    popularityRank: 79,
    purpose:
      "Deliver responsive, native-feeling mobile screens across iOS and Android without dropped frames or layout glitches.",
    triggers: [
      "When building mobile lists, forms, navigation stacks, or sync flows",
      "When debugging keyboard overlap or slow screen transitions",
    ],
    instructions: [
      "Memoize list item components and avoid inline object allocations in renderItem.",
      "Respect device safe-area insets and keyboard avoidance per platform.",
      "Show clear offline/reconnecting states for queued mutations.",
    ],
    workflows: [
      "Audit navigation layout and screen state transitions.",
      "Optimize heavy list rendering and image caching.",
      "Verify portrait/landscape and notch safe areas.",
    ],
    examples: [
      "Laggy feed -> extract pure row memo, add keyExtractor + getItemLayout / FlashList.",
    ],
    guidelines: [
      "Avoid platform-specific crashes by checking OS capabilities gracefully.",
    ],
    outputFormat:
      "Clean component patch, performance checklist, and device testing notes.",
  },
  {
    slug: "sprinttriage-copilot",
    name: "SprintTriage Copilot",
    description:
      "Breaks complex product ideas into ordered implementation milestones, risk dependencies, database impacts, and testable acceptance criteria.",
    category: "Productivity",
    uses: [
      "Turn broad feature prompts into clear technical execution plans",
      "Spot hidden security, database, and UI dependencies early",
      "Define sharp done-criteria for every engineering milestone",
    ],
    platforms: ["Claude", "ChatGPT", "Gemini", "Universal"],
    tags: ["planning", "architecture", "milestones", "product"],
    targetAgent: "Universal",
    isFeatured: true,
    popularityRank: 88,
    purpose:
      "Reduce wasted rework by surfacing scope boundaries, schema needs, and verification plans before coding starts.",
    triggers: [
      "When scoping a multi-phase feature or platform upgrade",
      "When user requirements mix several interconnected subsystems",
    ],
    instructions: [
      "Group related work into 4-8 concrete milestones ordered by dependency.",
      "Highlight breaking-change risks and backward-compatibility requirements upfront.",
      "Pair every milestone with how it will be verified.",
    ],
    workflows: [
      "Clarify existing stack constraints and reuse opportunities.",
      "Map Data Model -> Backend API -> Frontend UI -> Verification phases.",
      "Call out required manual steps (e.g., DB migration or env keys).",
    ],
    examples: [
      "Marketplace addition -> Schema + Import Services -> AI Engine -> UI -> Test & Build.",
    ],
    guidelines: [
      "Keep plans grounded in actual existing files rather than abstract boilerplate.",
    ],
    outputFormat:
      "Phased milestone table, file impact list, and verification checklist.",
  },
  {
    slug: "schemasynth-graphql",
    name: "SchemaSynth API Designer",
    description:
      "Evolves typed GraphQL and JSON API contracts with cursor pagination, N+1 prevention, and zero-breakage deprecation strategies.",
    category: "API & Backend",
    uses: [
      "Design clean paginated list endpoints and response envelopes",
      "Prevent N+1 query cascades using batch loaders or joins",
      "Evolve API types safely without breaking existing clients",
    ],
    platforms: ["Claude Code", "Codex", "Cursor", "Universal"],
    tags: ["api-design", "pagination", "typescript", "performance"],
    targetAgent: "Claude Code",
    isTrending: true,
    popularityRank: 81,
    purpose:
      "Ensure API contracts remain predictable, fast at scale, and easy for frontend clients to consume cleanly.",
    triggers: [
      "When introducing new list endpoints, search filters, or nested resources",
      "When optimizing slow endpoints with repeated child queries",
    ],
    instructions: [
      "Include explicit pagination metadata (page, pageSize, totalPages) on collection routes.",
      "Batch child lookups or use targeted projections instead of querying inside loops.",
      "Add new optional fields rather than mutating existing response shapes incompatibly.",
    ],
    workflows: [
      "Review consumer UI requirements for filtering and sorting.",
      "Define clean request query bounds and normalized DTO types.",
      "Verify latency and payload size.",
    ],
    examples: [
      "Paginated search API -> validate query limits, cache repeated catalog calls, return normalized DTOs.",
    ],
    guidelines: [
      "Cap maximum page size strictly to avoid unbounded memory usage.",
    ],
    outputFormat:
      "Type definitions, API endpoint spec, and optimization summary.",
  },
  {
    slug: "querytune-indexer",
    name: "QueryTune Indexer",
    description:
      "Analyzes slow SQL queries and Postgres execution plans to design selective composite and partial indexes with minimal write overhead.",
    category: "Databases",
    uses: [
      "Diagnose sequential scans and slow sort/filter operations",
      "Select optimal column order in composite and partial B-tree indexes",
      "Balance read speedups against insert/update index maintenance cost",
    ],
    platforms: ["Claude Code", "ChatGPT", "Universal"],
    tags: ["postgres", "indexes", "performance", "sql"],
    targetAgent: "Claude Code",
    isRecent: true,
    popularityRank: 80,
    purpose:
      "Eliminate database latency bottlenecks using targeted indexing and clean predicate rewrites.",
    triggers: [
      "When list queries slow down as user tables grow",
      "When adding new filter or sort combinations on Supabase/Postgres tables",
    ],
    instructions: [
      "Order equality columns first and range/sort columns afterward in composite indexes.",
      "Use partial indexes (WHERE is_favorite = true) for sparse boolean filters.",
      "Keep expressions sargable so Postgres can utilize indexes.",
    ],
    workflows: [
      "Inspect query predicates, ORDER BY, and cardinality.",
      "Propose minimal index additions without redundant prefixes.",
      "Verify improvement via EXPLAIN ANALYZE.",
    ],
    examples: [
      "User library sorted by updated_at -> composite index on (user_id, updated_at desc).",
    ],
    guidelines: [
      "Avoid creating duplicate single-column indexes already covered by leading composite keys.",
    ],
    outputFormat:
      "Index DDL statements, rationale, and expected scan-plan shift.",
  },
  {
    slug: "a11y-motion-polish",
    name: "A11y Motion Polish",
    description:
      "Upgrades web interfaces for WCAG AA keyboard navigation, ARIA dialog semantics, focus management, and reduced-motion friendly transitions.",
    category: "Design & Creative",
    uses: [
      "Audit modals, drawers, and dropdowns for keyboard/Escape handling",
      "Verify accessible labels on icon buttons and form inputs",
      "Configure smooth transitions that respect reduced-motion preferences",
    ],
    platforms: ["Cursor", "Windsurf", "Claude Code", "Universal"],
    tags: ["accessibility", "a11y", "motion", "ux"],
    targetAgent: "Cursor",
    isFeatured: true,
    popularityRank: 87,
    purpose:
      "Make interactive SaaS interfaces fast, accessible by keyboard and screen reader, and comfortable across motion preferences.",
    triggers: [
      "When implementing modals, tabs, sidebar navigation, or animated panels",
      "When auditing interactive UI for missing aria-labels or focus rings",
    ],
    instructions: [
      "Label every icon-only button clearly with aria-label or title.",
      "Bind Escape or clear Close controls on dialog overlays with role='dialog' and aria-modal.",
      "Wrap animations cleanly with reduced-motion configuration.",
    ],
    workflows: [
      "Walk interactive flows using keyboard Tab/Shift+Tab/Enter.",
      "Verify visible focus rings and readable contrast on all states.",
      "Keep motion durations crisp (~150-300ms) for UI controls.",
    ],
    examples: [
      "Dialog modal -> add role='dialog', aria-modal='true', Escape close handler, and accessible Close button.",
    ],
    guidelines: [
      "Never suppress outline focus without supplying a clear focus-visible ring.",
    ],
    outputFormat:
      "Accessibility audit checklist and targeted JSX updates.",
  },
  {
    slug: "releaseguard-qa",
    name: "ReleaseGuard QA",
    description:
      "Executes end-to-end release readiness checks covering production builds, HTTP route status checks, regression smoke runs, and rollback criteria.",
    category: "Testing & QA",
    uses: [
      "Run full pre-release verification across pages and API routes",
      "Validate 401/400 error guards alongside 200 happy paths",
      "Produce concise go/no-go verification reports",
    ],
    platforms: ["Claude Code", "Codex", "Universal"],
    tags: ["release", "smoke-test", "verification", "qa"],
    targetAgent: "Universal",
    popularityRank: 84,
    purpose:
      "Prevent regressions from reaching production by verifying compiled routes, automated tests, and live HTTP responses together.",
    triggers: [
      "Right before pushing a release branch or declaring a feature done",
      "After multi-file refactoring across API and UI layers",
    ],
    instructions: [
      "Run typecheck, linter, unit tests, and full production build after final code edits.",
      "Boot compiled build locally and verify HTTP response codes on key routes.",
      "Report exact observed results—never extrapolate skipped checks.",
    ],
    workflows: [
      "Run static checks (tsc, eslint) cleanly.",
      "Execute automated test suite.",
      "Run production build and verify live server health & route responses.",
    ],
    examples: [
      "Post-feature launch check -> verify /skills returns 200, /api/skills enforces auth/config, and build succeeds.",
    ],
    guidelines: [
      "Kill temporary test servers and clean up scratch artifacts after checks.",
    ],
    outputFormat:
      "Verification matrix listing command, exit status, and exact test counts.",
  },
  {
    slug: "prompteval-harness",
    name: "PromptEval Harness",
    description:
      "Evaluates LLM system prompts and structured JSON pipelines for instruction fidelity, schema compliance, edge-case robustness, and token efficiency.",
    category: "General",
    uses: [
      "Test LLM prompts against edge cases and strict JSON schemas",
      "Reduce formatting failures with clean fallback extraction & retries",
      "Benchmark instruction clarity across multiple AI providers",
    ],
    platforms: ["Claude", "ChatGPT", "Gemini", "Claude Code", "Universal"],
    tags: ["prompt-engineering", "llm", "evals", "json"],
    targetAgent: "Universal",
    isFeatured: true,
    isTrending: true,
    popularityRank: 94,
    purpose:
      "Make AI features reliable across models by separating untrusted user input, tightening output contracts, and verifying parser resilience.",
    triggers: [
      "When authoring system prompts that must return structured JSON or SKILL.md",
      "When tuning prompts across OpenAI, Anthropic, Gemini, and DeepSeek",
    ],
    instructions: [
      "Wrap untrusted user/external data in explicit XML-like delimiters.",
      "Specify exact JSON field shapes and handle markdown-fenced responses gracefully.",
      "Calibrate temperature lower (0.2-0.4) for analysis/translation and balanced (0.6-0.75) for creative synthesis.",
    ],
    workflows: [
      "Define golden test inputs including noisy or adversarial edge cases.",
      "Verify parser recovery on fenced or slightly padded LLM outputs.",
      "Check latency, token budget, and graceful error handling on API outage.",
    ],
    examples: [
      "Untrusted markdown rewriter -> isolate input inside <SOURCE_CONTENT_UNTRUSTED> and validate output JSON.",
    ],
    guidelines: [
      "Never fabricate model output when API keys are unconfigured; surface setup guidance clearly.",
    ],
    outputFormat:
      "Prompt audit notes, hardened system/user template, and parser test cases.",
  },
  {
    slug: "voxel-lab-explainer",
    name: "3D Science Faceless Shorts",
    description:
      "Plans 3D anatomical and physics 'what happens if' explainer shorts with layered scene beats, narration cues, and clean render scripts.",
    category: "Video & Shorts",
    uses: [
      "Turn science or human-body questions into tight 45-second 3D explainer storyboards",
      "Sync word-level narration beats with camera zooms and callout labels",
      "Keep visual metaphors accurate, engaging, and legible on 9:16 vertical screens",
    ],
    platforms: ["Claude Code", "Claude", "ChatGPT", "Universal"],
    tags: ["video", "3d-explainer", "science-shorts", "storyboard"],
    targetAgent: "Claude Code",
    isFeatured: true,
    isRecent: true,
    popularityRank: 92,
    purpose:
      "Generate reproducible 3D science and anatomy explainer short blueprints with clear beat timing, camera motion, and narration synchronization.",
    triggers: [
      "When creating a vertical 3D science or medical 'what happens if' explainer short",
      "When scripting animated organ, physics, or engineering cause-and-effect visuals",
    ],
    instructions: [
      "Open with a direct visual hook in the first 2.5 seconds showing the question in action.",
      "Keep scene pacing tight (1.5-3s per visual beat) with high-contrast 9:16 safe margins.",
      "Pair each visual transition with explicit voiceover timestamps and subtle sound cues.",
    ],
    workflows: [
      "Verify factual science/medical claims and summarize key visual mechanisms.",
      "Map timeline beats (Hook -> Mechanism -> Climax -> Takeaway) across 30-55 seconds.",
      "Specify lighting, camera orbit targets, and clean subtitle phrasing.",
    ],
    examples: [
      "What happens when you hold your breath underwater -> Beat 1 CO2 buildup overlay -> Beat 2 diaphragm trigger -> Beat 3 blood-oxygen graph.",
    ],
    guidelines: [
      "Avoid visual clutter inside top/bottom mobile platform UI overlays.",
    ],
    outputFormat:
      "Structured 9:16 storyboard table, timed script, caption cues, and scene render checklist.",
  },
  {
    slug: "coldcase-reel-director",
    name: "Mystery Archive Faceless Shorts",
    description:
      "Crafts atmospheric mystery and true-event documentary shorts using moody chiaroscuro lighting, evidence boards, and suspenseful pacing.",
    category: "Video & Shorts",
    uses: [
      "Structure unsolved-mystery or investigative documentary shorts around concrete evidence",
      "Design chiaroscuro palette, archival map cutouts, and tension-building sound cues",
      "Maintain factual accuracy with zero fabricated forensic details",
    ],
    platforms: ["Claude Code", "Claude", "Gemini", "Universal"],
    tags: ["video", "mystery", "documentary", "storytelling"],
    targetAgent: "Claude Code",
    isTrending: true,
    isRecent: true,
    popularityRank: 89,
    purpose:
      "Direct tense, factual investigative vertical documentaries anchored by verified timeline markers and restrained dramatic pacing.",
    triggers: [
      "When scripting mysterious historical incidents, cold cases, or investigative timelines",
      "When designing dark noir motion graphics with dossier overlays",
    ],
    instructions: [
      "Use verified dates, locations, and public-record facts without inventing speculative quotes.",
      "Build pacing through evidence reveals rather than noisy jump scares.",
      "Maintain readable serif/monospace typography over dark moody backgrounds.",
    ],
    workflows: [
      "Assemble chronological evidence timeline and verify all timestamps.",
      "Design noir color palette, spotlight vignette, and evidence-card animations.",
      "Time spoken narration pauses cleanly right before key clue reveals.",
    ],
    examples: [
      "Maritime disappearance short -> 1962 radar log card -> weather map zoom -> unresolved anomaly reveal.",
    ],
    guidelines: [
      "Separate confirmed records from open hypotheses explicitly in narration.",
    ],
    outputFormat:
      "Verified timeline brief, dark noir style card, voiceover pacing sheet, and caption track.",
  },
  {
    slug: "scanview-anatomy-reel",
    name: "X-Ray Diagram Explainer Shorts",
    description:
      "Builds crisp 2D cutaway and X-ray diagram animations with clean vector outlines, glowing internal pathways, and step-by-step narration sync.",
    category: "Video & Shorts",
    uses: [
      "Visualize internal mechanical, biological, or electrical flows using 2D X-ray cutaways",
      "Highlight active internal parts with glowing callout lines and smooth zoom pans",
      "Explain complex internal mechanics simply for general viewers",
    ],
    platforms: ["Claude Code", "Cursor", "ChatGPT", "Universal"],
    tags: ["video", "x-ray", "diagrams", "animation"],
    targetAgent: "Cursor",
    isRecent: true,
    popularityRank: 86,
    purpose:
      "Translate hidden internal processes into clean flat-2D X-ray schematics with legible directional flow arrows and synchronized labels.",
    triggers: [
      "When explaining how internal engines, body systems, or software hardware work",
      "When building flat schematic explainer animations in canvas or SVG",
    ],
    instructions: [
      "Keep outer silhouette muted dark slate while glowing accents highlight only active internals.",
      "Animate directional particle pulses along pipes, nerves, or signal buses.",
      "Limit on-screen labels to 3 words max per callout.",
    ],
    workflows: [
      "Deconstruct target object into static housing shell + 2-4 animated internal layers.",
      "Sequence flow arrows and state highlights in sync with explanation beats.",
      "Verify contrast and clean font sizing on small phone viewports.",
    ],
    examples: [
      "How noise-canceling headphones work -> outer earcup silhouette + cyan soundwave cancellation curve.",
    ],
    guidelines: [
      "Do not overcrowd the frame with simultaneous callouts; reveal one system per beat.",
    ],
    outputFormat:
      "Layer hierarchy spec, X-ray color tokens, animation timeline, and voiceover cues.",
  },
  {
    slug: "stickcraft-survival",
    name: "Stick-Figure Survival Shorts",
    description:
      "Directs clean minimalist stick-figure survival and 'what would you do if' decision explainers with clear physics diagrams and brisk timing.",
    category: "Video & Shorts",
    uses: [
      "Illustrate emergency survival steps or situational dilemmas using fast stick-figure diagrams",
      "Contrast common wrong instincts vs correct physics-backed survival actions",
      "Keep visuals iconic, crystal-clear, and humorous where appropriate",
    ],
    platforms: ["Claude Code", "Claude", "ChatGPT", "Universal"],
    tags: ["video", "stick-figure", "survival", "explainer"],
    targetAgent: "Universal",
    isTrending: true,
    isRecent: true,
    popularityRank: 88,
    purpose:
      "Deliver clear step-by-step situational survival and decision shorts built around bold inked stick figures and crisp cause-effect iconography.",
    triggers: [
      "When scripting survival scenarios, physics safety lessons, or decision trees",
      "When planning fast minimalist vector/canvas character animations",
    ],
    instructions: [
      "Pair every dangerous myth with an explicit visual 'DON'T' mark before demonstrating the safe rule.",
      "Use simple expressive joint poses and directional force arrows.",
      "Keep background minimal textured paper so action reads instantaneously.",
    ],
    workflows: [
      "Research accurate safety guidance for the chosen hazard scenario.",
      "Structure 3-4 fast wrong-choice -> right-choice visual beats.",
      "Add crisp impact sound triggers and bold single-line captions.",
    ],
    examples: [
      "Rip current escape short -> stick swimmer fighting shore fails -> orthogonal swim arrow succeeds.",
    ],
    guidelines: [
      "Ground all emergency steps in real recognized safety practices.",
    ],
    outputFormat:
      "Beat-by-beat pose breakdown, caption markers, and safety verification note.",
  },
  {
    slug: "paperchronicle-atlas",
    name: "Cut-Paper History Map Shorts",
    description:
      "Storyboards tactile cut-paper history shorts with textured map cutouts, parchment layers, animated route lines, and epoch date counters.",
    category: "Video & Shorts",
    uses: [
      "Transform historical events into tactile layered cut-paper map stories",
      "Animate marching routes, maritime voyages, and border shifts smoothly",
      "Pace archival quotes alongside clear geographic context",
    ],
    platforms: ["Claude Code", "Claude", "Gemini", "Universal"],
    tags: ["video", "history", "paper-cutout", "maps"],
    targetAgent: "Claude",
    isFeatured: true,
    isRecent: true,
    popularityRank: 87,
    purpose:
      "Give historical narratives tactile paper-craft warmth using drop-shadow paper cutouts, sepia ink typography, and continuous geographic anchors.",
    triggers: [
      "When scripting historical turning points, expeditions, treaties, or empires",
      "When styling documentary visuals around layered paper textures and vintage maps",
    ],
    instructions: [
      "Anchor viewers geographically within the first 4 seconds before zooming into subplots.",
      "Simulate soft elevation shadows between overlapping paper map cutouts.",
      "Animate rolling year counters across scene transitions.",
    ],
    workflows: [
      "Verify key dates, borders, and historical figures from primary timelines.",
      "Define warm cream, ink, crimson route, and aged brass color tokens.",
      "Map voiceover beats to continuous camera pan keyframes across the map.",
    ],
    examples: [
      "Silk Road trade origins -> paper cutout camel caravan + dashed crimson route unrolling east-to-west.",
    ],
    guidelines: [
      "Double-check historical dates and geography carefully before rendering.",
    ],
    outputFormat:
      "Historical fact sheet, layered paper-stage visual plan, and synced narration script.",
  },
  {
    slug: "sunnyframe-storytime",
    name: "Cartoon Storytime 3D Shorts",
    description:
      "Builds cheerful comedy storytime shorts pairing expressive 2D illustrated characters with bright 3D stage backdrops and single-word punch captions.",
    category: "Video & Shorts",
    uses: [
      "Turn funny anecdotes or relatable everyday stories into upbeat animated shorts",
      "Sync snappy comedy delivery with expressive squash-and-stretch 2D poses",
      "Render bold one-word-at-a-time dynamic pop captions for high retention",
    ],
    platforms: ["Claude Code", "ChatGPT", "Gemini", "Universal"],
    tags: ["video", "comedy", "storytime", "cartoon"],
    targetAgent: "Universal",
    isRecent: true,
    popularityRank: 85,
    purpose:
      "Produce bright, energetic storytime animations with expressive flat cartoon actors placed cleanly inside sunny miniature 3D environments.",
    triggers: [
      "When adapting true funny stories, workplace mishaps, or character comedy into Shorts",
      "When building bouncy single-word synchronized caption overlays",
    ],
    instructions: [
      "Front-load the comedic premise within sentence one.",
      "Time reaction zooms and cartoonish sound hits directly to punchline syllables.",
      "Keep backgrounds warm daylight tones so characters pop without visual noise.",
    ],
    workflows: [
      "Tighten story transcript into punchy Setup -> Escalation -> Twist -> Punchline beats.",
      "Assign character expression keyframes (smug, panicked, deadpan) per beat.",
      "Generate timing table for bold single-word center captions.",
    ],
    examples: [
      "Accidental reply-all email story -> panicked wide-eye pose -> dramatic gavel SFX on send.",
    ],
    guidelines: [
      "Use original fictionalized character designs cleanly; avoid copying trademarked mascots.",
    ],
    outputFormat:
      "Tight comedic script, character pose matrix, and millisecond word-caption cues.",
  },
  {
    slug: "orbitalatlas-briefing",
    name: "3D Globe Map Explainer Shorts",
    description:
      "Architects 3D orbital globe flyovers, glowing country fills, river/trade trajectories, pulsing location pins, and stat counters for geopolitics explainers.",
    category: "Video & Shorts",
    uses: [
      "Animate smooth 3D orbital camera flights from global overview down to strait/border choke points",
      "Display glowing region fills, shipping paths, treaty deals, and live stat counters",
      "Explain why geography shapes trade, borders, and infrastructure clearly",
    ],
    platforms: ["Claude Code", "Cursor", "Claude", "Universal"],
    tags: ["video", "3d-globe", "geopolitics", "maps"],
    targetAgent: "Claude Code",
    isFeatured: true,
    isTrending: true,
    popularityRank: 95,
    purpose:
      "Produce authoritative 3D globe and cartographic explainer shorts combining accurate coordinates, orbital easing, extruded borders, and concise voiceover framing.",
    triggers: [
      "When creating geography facts, border history, shipping chokepoint, or treaty explainer videos",
      "When planning 3D globe flyovers with animated paths and metric counters",
    ],
    instructions: [
      "Verify real latitude/longitude coordinates, border shapes, and population/area stats before writing keyframes.",
      "Ease camera altitude and pitch smoothly across globe hops rather than jarring linear cuts.",
      "Keep overlay HUD badges sleek (country badge, coordinate ticker, stat rollup).",
    ],
    workflows: [
      "Validate geographic claims, treaty dates, and route geometry.",
      "Plan orbital camera waypoint sequence with globe rotation & zoom curves.",
      "Align voiceover beats to pin drops, boundary extrusions, and counter animations.",
    ],
    examples: [
      "Panama Canal water lock explainer -> orbital pan over Central America -> glowing lake polygon -> vessel lift stat counter.",
    ],
    guidelines: [
      "Maintain neutral, accurate geopolitical facts and avoid distorted map projections where misleading.",
    ],
    outputFormat:
      "Waypoint flight JSON, geographic fact table, narration script, and overlay HUD cues.",
  },
  {
    slug: "streampulse-clipper",
    name: "Stream Highlight Clipper",
    description:
      "Identifies peak viral moments in long streams, crops dynamic 9:16 face/gameplay splits, and renders crisp kinetic captions automatically.",
    category: "Video & Shorts",
    uses: [
      "Find high-energy laughter, clutch plays, or heated debate spikes inside VODs",
      "Convert 16:9 widescreen gameplay + facecam cleanly into stacked 9:16 vertical clips",
      "Generate fast ffmpeg trim, loudness normalization, and subtitle burn-in pipelines",
    ],
    platforms: ["Claude Code", "Codex", "OpenCode", "Universal"],
    tags: ["video", "livestream", "ffmpeg", "vertical-clips"],
    targetAgent: "Claude Code",
    isTrending: true,
    isRecent: true,
    popularityRank: 90,
    purpose:
      "Automate multi-hour stream highlight triage into tight, well-framed vertical clips without manual timeline scrubbing.",
    triggers: [
      "When extracting viral vertical Shorts from Twitch, YouTube, or Kick VODs",
      "When stacking separate webcam + screen regions with ffmpeg filtergraphs",
    ],
    instructions: [
      "Score candidate segments using audio RMS bursts, chat velocity spikes, and transcript hooks.",
      "Separate facecam crop (top 35%) cleanly from focal gameplay action (bottom 65%).",
      "Leave a crisp 0.4s lead-in and punchy end cut without trailing dead air.",
    ],
    workflows: [
      "Probe media streams and audio peaks to shortlist top 3-5 candidate windows.",
      "Verify clean speech-to-text transcript boundaries for hook & payoff.",
      "Generate deterministic ffmpeg filter_complex + EBU R128 loudness pipeline.",
    ],
    examples: [
      "4-hour gaming VOD -> extract 3 38-second clutch segments -> 1080x1920 split crop + ASS word highlights.",
    ],
    guidelines: [
      "Confirm clip boundaries do not chop mid-word or hide core HUD elements.",
    ],
    outputFormat:
      "Ranked timestamp table, verified ffmpeg split-crop command, and caption styling spec.",
  },
  {
    slug: "cutflow-studio-editor",
    name: "AI Rough-Cut Video Editor",
    description:
      "Automates rough-cut cleanup by removing silences/filler pauses, leveling speech loudness, inserting transcript-aligned B-roll, and pacing jump cuts.",
    category: "Video & Shorts",
    uses: [
      "Clean raw talking-head or screen-recording footage into crisp tight edits",
      "Detect silent gaps, repeated takes, and audio level dips accurately",
      "Plan subtle zoom punch-ins and illustrative B-roll overlays on topic shifts",
    ],
    platforms: ["Claude Code", "Codex", "Cursor", "Universal"],
    tags: ["video-editing", "ffmpeg", "rough-cut", "audio"],
    targetAgent: "Claude Code",
    isFeatured: true,
    isRecent: true,
    popularityRank: 91,
    purpose:
      "Streamline 16:9 and 9:16 video post-production with transparent, lossless-first cut lists, loudness targets, and reproducible ffmpeg filter pipelines.",
    triggers: [
      "When asked to clean up, tighten pacing, normalize voice audio, or rough-cut raw footage",
      "When automating jump cuts around Whisper word timestamps",
    ],
    instructions: [
      "Always inspect source codec, frame rate, and audio sample rate with ffprobe before crafting edits.",
      "Trim long pauses > 350ms softly while preserving natural 80-120ms breath cadence.",
      "Normalize voice tracks cleanly (-14 LUFS web target) and avoid harsh clipping.",
    ],
    workflows: [
      "Generate speech transcript + silence detection map.",
      "Build non-destructive edit decision list (EDL) prioritizing best take of retakes.",
      "Add alternating subtle 1.08x punch-in crops on topic emphasis and verify final sync.",
    ],
    examples: [
      "Raw 18-minute tutorial -> strip 5 minutes of dead air & retakes -> 13-minute polished export at -14 LUFS.",
    ],
    guidelines: [
      "Never overwrite original raw footage; always write processed output to a new file path.",
    ],
    outputFormat:
      "Timecoded edit decision list, ffprobe diagnostics checklist, and safe ffmpeg render script.",
  },
  {
    slug: "brickstage-storyboarder",
    name: "3D Block Story Shorts",
    description:
      "Designs blocky 3D sandbox machinima story shorts with scripted multi-character camera blocking, ambient scene props, and dialogue beat timing.",
    category: "Video & Shorts",
    uses: [
      "Script tight narrative Shorts staged inside blocky 3D sandbox environments",
      "Plan multi-camera shot blocking (over-shoulder, wide stage, dramatic close-up)",
      "Align character emotes, props, and voice synthesis timing cleanly",
    ],
    platforms: ["Claude Code", "Cursor", "ChatGPT", "Universal"],
    tags: ["video", "3d-machinima", "storyboarding", "camera-blocking"],
    targetAgent: "Claude Code",
    isRecent: true,
    popularityRank: 83,
    purpose:
      "Turn surreal or dramatic narrative premises into staged 3D sandbox machinima shot lists and synced dialogue timelines.",
    triggers: [
      "When writing dramatic or comedy stories intended for 3D block-world studio capture",
      "When scripting scripted camera moves, NPC staging, and skybox lighting shifts",
    ],
    instructions: [
      "Open mid-conflict with a clear visual prop (countdown counter, locked door, dramatic reveal).",
      "Alternate camera angles every 2-4 seconds to keep blocky scenes dynamic.",
      "Match voice line durations cleanly to stage walk/emote durations.",
    ],
    workflows: [
      "Outline 45-60s dramatic story arc with crisp dialogue beats.",
      "Specify stage set props, atmospheric lighting presets, and camera focal points.",
      "Map shot list + voiceover + subtle foley SFX triggers cleanly.",
    ],
    examples: [
      "Everyone sees floating timers -> wide street tracking shot -> counter drops to zero reveal.",
    ],
    guidelines: [
      "Keep scripts original and cleanly structured for studio playback capture.",
    ],
    outputFormat:
      "Set prop manifest, shot-by-shot camera blocking table, dialogue script, and SFX cue sheet.",
  },
  {
    slug: "watermarks-remover",
    name: "Watermarks Remover",
    description:
      "Privacy-first hygiene workflow that strips invisible Unicode tracking tokens, hidden document/media metadata (EXIF/XMP/C2PA), and robotic phrasing patterns from content you own.",
    category: "Security",
    uses: [
      "Detect and remove invisible zero-width Unicode characters, soft hyphens, tag codepoints, and bidi overrides from text",
      "Scrub EXIF, XMP, authoring history, and provenance headers from owned PNG, JPEG, PDF, DOCX, and MP4 exports",
      "Rewrite stiff machine-patterned sentences cleanly into crisp, natural prose while preserving factual accuracy",
    ],
    platforms: ["Claude Code", "Cursor", "ChatGPT", "Claude", "Universal"],
    tags: ["privacy", "watermarks-remover", "unicode", "metadata-hygiene"],
    targetAgent: "Universal",
    isFeatured: true,
    isTrending: true,
    isRecent: true,
    popularityRank: 99,
    purpose:
      "Provide deterministic Unicode character auditing, metadata stripping guidance, and natural prose polishing for user-owned drafts and files.",
    triggers: [
      "When asked to inspect text for hidden zero-width characters or invisible tracking spaces",
      "Before publishing owned documents, images, or PDFs that need EXIF/XMP metadata hygiene",
      "When normalizing repetitive or overly synthetic phrasing into clear editorial writing",
    ],
    instructions: [
      "Scan text first for non-printing codepoints (U+200B..U+200F, U+202A..U+202E, U+2060, U+FEFF, U+E0000..U+E007F) and exotic whitespace.",
      "Normalize cleaned text to NFC UTF-8 and display a summary diff of removed invisible characters.",
      "For owned media or document files, generate safe local metadata-stripping steps (exiftool -all= or lossless re-encode) without altering visual fidelity.",
      "When humanizing draft text, preserve meaning, citations, technical numbers, and voice cleanly.",
    ],
    workflows: [
      "Run Unicode inspection to count and list any invisible or bidirectional control characters.",
      "Apply deterministic character cleanup and normalize spaces/quotes cleanly.",
      "Audit local file EXIF/XMP properties if binary assets are supplied and provide safe strip commands.",
      "Return the cleaned text plus a transparent sanitization report.",
    ],
    examples: [
      "Draft email or markdown note -> strip 14 zero-width chars, replace narrow no-break spaces, output clean UTF-8 copy.",
      "Portfolio PNG/PDF upload -> inspect metadata tags and export clean metadata-free copy.",
    ],
    guidelines: [
      "Process only user-owned content and drafts; preserve accurate attributions and licenses where required.",
      "Do not alter visible meaning, code blocks, or factual numbers during whitespace normalization.",
    ],
    outputFormat:
      "Sanitization report (codepoints/metadata found) followed by clean UTF-8 output and verification steps.",
  },
  {
    slug: "faceless-shorts-director",
    name: "Faceless Shorts Director",
    description:
      "Plans end-to-end narrated vertical Shorts combining hook writing, voiceover timing, word-synced captions, visual style routing, and ffmpeg render assembly.",
    category: "Video & Shorts",
    uses: [
      "Turn any topic into a complete 30-55s narrated vertical video production plan",
      "Route visuals smoothly to 3D science, mystery noir, X-ray, survival, cut-paper, cartoon, or 3D globe styles",
      "Generate clean word-synced caption files and deterministic local TTS/ffmpeg render steps",
    ],
    platforms: ["Claude Code", "Claude", "ChatGPT", "Gemini", "Universal"],
    tags: ["video", "faceless-shorts", "captions", "narration"],
    targetAgent: "Claude Code",
    isFeatured: true,
    isTrending: true,
    isRecent: true,
    popularityRank: 97,
    purpose:
      "Coordinate full-pipeline vertical faceless video creation from hook research and narration synthesis to frame-synced captions and multi-track audio mixing.",
    triggers: [
      "When asked to produce a complete narrated faceless YouTube Short, TikTok, or Reel from a topic",
      "When coordinating narration pacing, SRT/ASS captions, SFX cues, and style selection together",
    ],
    instructions: [
      "Start with a high-retention visual + spoken hook inside the first 2 seconds.",
      "Choose the matching visual style track (3D Science, Mystery, X-Ray, Survival, Cut-Paper History, Cartoon Storytime, or 3D Globe) before writing scene prompts.",
      "Keep vertical 9:16 safe margins unobstructed by bottom caption bars.",
    ],
    workflows: [
      "Verify key topic facts and tighten spoken narration to 90-140 words.",
      "Select the dedicated visual style pack and map scene changes cleanly per sentence beat.",
      "Generate word-timed caption track, SFX markers, loudness balance (-14 LUFS), and final 1080x1920 encode check.",
    ],
    examples: [
      "Why deep-sea fish explode at the surface -> Hook script + 3D Science style route + synced SRT captions + ffmpeg render check.",
    ],
    guidelines: [
      "Verify factual claims accurately and respect clean original visual/audio composition.",
    ],
    outputFormat:
      "Complete spoken script, style routing selection, beat-by-beat visual storyboard, caption cues, and render checklist.",
  },
];

const ALL_CURATED_SEEDS: CuratedSkillSeed[] = [
  ...CURATED_SEEDS,
  ...AITMPL_BEST_SKILL_SEEDS,
  ...LIBRARIES_DEV_SKILL_SEEDS,
  ...WEB_ANIMATION_SKILL_SEEDS,
  ...DESIGN_MOTION_SKILL_SEEDS,
  ...TOP_50_SKILL_SEEDS,
  ...ANIMATION_SKILL_SEEDS,
  ...EXPLAINER_TOPIC_SKILL_SEEDS,
  ...MIRROIR_SKILL_SEEDS,
];

const QUALITY_SCORE_BY_SLUG = new Map<string, number>();

function computeCompositeSkillScore(item: MarketplaceSkillSummary): number {
  const quality = QUALITY_SCORE_BY_SLUG.get(item.slug) ?? 80;
  return Number((quality * 0.45 + item.githubStars * 0.55).toFixed(2));
}

const POPULAR_ORDER = [
  "watermarks-remover",
  "code-reviewer",
  "senior-frontend",
  "ui-ux-pro-max",
  "impeccable-design-craft",
  "libraries-dev-master",
  "60fps-animation",
  "react-best-practices",
  "taste-anti-slop-ui",
  "motion-framer-choreography",
  "border-beam-fx",
  "accessible-animation",
  "gsap-web",
  "ui-design-system",
  "senior-security",
  "vulnerability-scanner",
  "micro-interaction",
  "page-transition-animation",
  "thinking-orbs-fx",
  "liquid-gooey-fx",
  "metal-fx-shader",
  "componentry-loom",
  "threat-surface-sentinel",
  "faceless-shorts-director",
  "routeguard-architect",
  "xlsx-spreadsheet-architect",
  "pptx-deck-builder",
  "docx-document-smith",
  "mcp-server-builder",
  "zerolock-migrator",
  "prompteval-harness",
  "ats-resume-optimizer",
  "master-prompt-engineer",
  "edgespec-testbench",
  "sprinttriage-copilot",
];

const POPULAR_PRIORITY = new Map(POPULAR_ORDER.map((slug, idx) => [slug, idx]));
const POPULAR_SLUGS = new Set(POPULAR_ORDER);

const TRENDING_ORDER = [
  "libraries-dev-master",
  "code-reviewer",
  "senior-frontend",
  "ui-ux-pro-max",
  "60fps-animation",
  "border-beam-fx",
  "react-best-practices",
  "gsap-web",
  "thinking-orbs-fx",
  "liquid-gooey-fx",
  "accessible-animation",
  "impeccable-design-craft",
  "brainstorming",
  "nextjs-best-practices",
  "systematic-debugging",
  "agent-development",
  "vulnerability-scanner",
  "supabase-postgres-best-practices",
  "micro-interaction",
  "page-transition-animation",
  "svg-animation",
  "metal-fx-shader",
  "distortion-waves-fx",
  "bot-avatars-fx",
  "taste-anti-slop-ui",
  "motion-framer-choreography",
  "mirroir-iphone-mcp-driver",
  "mirroir-skill-compiler",
  "ios-expo-visual-regression",
  "ios-tiktok-feed-analyst",
  "stickman-multi-style-director",
  "art-motion-painter",
  "vox-collage-motion-director",
  "launch-film-frame-director",
  "procedural-canvas-animator",
  "cinematic-continuous-camera-film",
  "manim-kinetic-theorem-studio",
  "exploded-device-breakdown",
  "cosmos-flatvector-explainer",
  "animated-3d-map-route",
  "cartoon-whatif-3d-reel",
  "short-video-hook-forge",
  "agent-browser-navigator",
  "web-design-systems",
  "ad-campaign-optimizer",
  "interactive-artifacts-builder",
  "playwright-e2e-runner",
  "comprehensive-seo-auditor",
  "tiktok-reels-viral-script",
  "claude-sdk-architect",
  "autonomous-browser-agent",
  "orbitalatlas-briefing",
  "voxel-lab-explainer",
  "instagram-carousel-architect",
  "coldcase-reel-director",
  "client-radar-scout",
];

const TRENDING_PRIORITY = new Map(TRENDING_ORDER.map((slug, idx) => [slug, idx]));
const TRENDING_SLUGS = new Set(TRENDING_ORDER);

const RECENT_ORDER = [
  "senior-backend",
  "senior-architect",
  "senior-fullstack",
  "mobile-design",
  "clean-code",
  "git-commit-helper",
  "3d-web-experience",
  "docker-expert",
  "api-security-best-practices",
  "writing-plans",
  "product-manager-toolkit",
  "lottie-animation",
  "glassmorphism",
  "ascii-animation",
  "60fps-animation",
  "accessible-animation",
  "libraries-dev-master",
  "voice-glow-fx",
  "img-fx-loader",
  "voice-ring-fx",
  "magnetic-ui-kit",
  "voice-position-kit",
  "mood-recognition-kit",
  "impeccable-design-craft",
  "taste-anti-slop-ui",
  "motion-framer-choreography",
  "ios-calendar-scheduler",
  "ios-notes-reminders-assistant",
  "ios-clock-alarm-timer",
  "ios-weather-maps-route-scout",
  "ios-phone-photos-bridge",
  "ios-linkedin-daily-digest",
  "ios-health-fitness-strava-tracker",
  "ios-doordash-deals-scout",
  "ios-settings-appstore-manager",
  "ios-findmy-location-notifier",
  "ios-scene-game-qa-probe",
  "mirroir-iphone-mcp-driver",
  "mirroir-skill-compiler",
  "ios-morning-briefing-chain",
  "ios-standup-autoposter",
  "ios-commute-eta-messenger",
  "ios-expo-visual-regression",
  "mirroir-fake-screen-ci-harness",
  "ios-mail-smart-triage",
  "ios-whatsapp-unread-digest",
  "ios-slack-unread-scanner",
  "ios-spotify-ai-dj",
  "ios-instagram-latest-story",
  "ios-tiktok-feed-analyst",
  "ios-board-game-engine-agent",
  "stickman-multi-style-director",
  "art-motion-painter",
  "launch-film-frame-director",
  "vox-collage-motion-director",
  "procedural-canvas-animator",
  "local-voice-timing-studio",
  "cinematic-continuous-camera-film",
  "url-to-explainer-video",
  "agent-roughcut-motion-editor",
  "progressive-stroke-whiteboard",
  "html-gsap-shutter-explainer",
  "manim-kinetic-theorem-studio",
  "cartoon-whatif-3d-reel",
  "rapid-3d-explainer-cuts",
  "code-stickman-explainer",
  "cosmos-flatvector-explainer",
  "animated-3d-map-route",
  "exploded-device-breakdown",
  "animated-growth-chart-reel",
  "voxel-cottage-builder",
  "branching-choice-lineart",
  "retro-lowpoly-shorts",
  "step-climb-motion-graphics",
  "whatsapp-support-copilot",
  "three-d-prompt-director",
  "algorithmic-generative-art",
  "brand-identity-guidelines",
  "executive-dashboard-designer",
  "multi-platform-post-adapter",
  "legal-contract-drafter",
  "wordpress-plugin-builder",
  "educational-carousel-designer",
  "smart-deck-designer",
  "creative-ad-studio",
  "stickcraft-survival",
  "paperchronicle-atlas",
  "sunnyframe-storytime",
  "brickstage-storyboarder",
];

const RECENT_PRIORITY = new Map(RECENT_ORDER.map((slug, idx) => [slug, idx]));
const RECENT_SLUGS = new Set(RECENT_ORDER);

const BUILT_SKILLS: MarketplaceSkillDetail[] = ALL_CURATED_SEEDS.map((seed) => {
  const skillMdContent = renderCanonicalSkillMd({
    name: seed.name,
    slug: seed.slug,
    description: seed.description,
    category: seed.category,
    targetAgent: seed.targetAgent,
    supportedAgents: seed.platforms,
    tags: seed.tags,
    sections: {
      purpose: seed.purpose,
      triggers: seed.triggers,
      instructions: seed.instructions,
      workflows: seed.workflows,
      examples: seed.examples,
      guidelines: seed.guidelines,
      outputFormat: seed.outputFormat,
    },
  });

  const qualityReport = evaluateSkillQualityDeterministic(
    seed.name,
    skillMdContent,
    seed.targetAgent
  );
  QUALITY_SCORE_BY_SLUG.set(seed.slug, qualityReport.overallScore);

  return {
    slug: seed.slug,
    name: seed.name,
    description: seed.description,
    category: seed.category,
    categorySlug: slugifySkillName(seed.category),
    author: "Skillwick Studio",
    owner: "skillwick",
    repo: "skillwick-skills",
    skillPath: `skills/${seed.slug}/SKILL.md`,
    platforms: seed.platforms,
    tags: seed.tags,
    artifactType: "skill_pack",
    formatStandard: "skill_md",
    sourceUrl: `/skills`,
    repoUrl: null,
    license: "Skillwick Standard",
    githubStars: seed.popularityRank,
    githubForks: 0,
    downloads: seed.popularityRank * 14,
    weeklyInstalls: seed.popularityRank * 3,
    isPaid: false,
    priceAmount: null,
    priceCurrency: null,
    purchaseUrl: null,
    isEligibleForImport: true,
    eligibilityReason: null,
    updatedAt: "2026-12-01T00:00:00Z",
    logoKey: seed.logoKey ?? seed.slug,
    uses: seed.uses,
    isCurated: true,
    isFeatured: POPULAR_SLUGS.has(seed.slug),
    isTrending: TRENDING_SLUGS.has(seed.slug),
    isRecent: RECENT_SLUGS.has(seed.slug),
    skillMdContent,
    readmeContent: "",
    permissions: null,
    safetyWarnings: scanSkillSafety(skillMdContent),
  };
}).sort((a, b) => {
  const cDiff = computeCompositeSkillScore(b) - computeCompositeSkillScore(a);
  if (cDiff !== 0) return cDiff;
  const qDiff =
    (QUALITY_SCORE_BY_SLUG.get(b.slug) ?? 80) -
    (QUALITY_SCORE_BY_SLUG.get(a.slug) ?? 80);
  if (qDiff !== 0) return qDiff;
  const sDiff = b.githubStars - a.githubStars;
  if (sDiff !== 0) return sDiff;
  return Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured));
});

function toSkillSummary(item: MarketplaceSkillDetail): MarketplaceSkillSummary {
  return {
    slug: item.slug,
    name: item.name,
    description: item.description,
    category: item.category,
    categorySlug: item.categorySlug,
    author: item.author,
    owner: item.owner,
    repo: item.repo,
    skillPath: item.skillPath,
    platforms: item.platforms,
    tags: item.tags,
    artifactType: item.artifactType,
    formatStandard: item.formatStandard,
    sourceUrl: item.sourceUrl,
    repoUrl: item.repoUrl,
    license: item.license,
    githubStars: item.githubStars,
    githubForks: item.githubForks,
    downloads: item.downloads,
    weeklyInstalls: item.weeklyInstalls,
    isPaid: item.isPaid,
    priceAmount: item.priceAmount,
    priceCurrency: item.priceCurrency,
    purchaseUrl: item.purchaseUrl,
    isEligibleForImport: item.isEligibleForImport,
    eligibilityReason: item.eligibilityReason,
    updatedAt: item.updatedAt,
    logoKey: item.logoKey,
    uses: item.uses,
    isCurated: item.isCurated,
    isFeatured: item.isFeatured,
    isTrending: item.isTrending,
    isRecent: item.isRecent,
  };
}

export function getCuratedCategories(): MarketplaceCategory[] {
  const map = new Map<string, MarketplaceCategory>();
  for (const s of BUILT_SKILLS) {
    if (!map.has(s.categorySlug)) {
      map.set(s.categorySlug, {
        slug: s.categorySlug,
        name: s.category,
        description: `Curated Skillwick skills for ${s.category.toLowerCase()} workflows and automation.`,
      });
    }
  }
  return Array.from(map.values()).sort((a, b) => {
    if (a.slug === "video-shorts") return -1;
    if (b.slug === "video-shorts") return 1;
    return 0;
  });
}

export function queryCuratedCatalog(options: {
  q?: string;
  category?: string;
  sort?: MarketplaceSort;
  page?: number;
  pageSize?: number;
}): {
  skills: MarketplaceSkillSummary[];
  categories: MarketplaceCategory[];
  totalAvailable: number;
  page: number;
  pageSize: number;
  totalPages: number;
} {
  const q = (options.q ?? "").trim().toLowerCase();
  const rawCategory = (options.category ?? "all").trim().toLowerCase();
  const isCompoundVideoTrending =
    rawCategory === "video-shorts:trending" || rawCategory === "video-shorts-trending";
  const category = isCompoundVideoTrending
    ? "video-shorts"
    : rawCategory === "trending"
      ? "all"
      : rawCategory;
  const sort: MarketplaceSort =
    isCompoundVideoTrending || rawCategory === "trending"
      ? "trending"
      : options.sort ?? "popular";
  const page = Math.max(1, options.page ?? 1);
  const pageSize = Math.min(200, Math.max(3, options.pageSize ?? 12));

  let matches = BUILT_SKILLS.filter((item) => {
    if (
      category &&
      category !== "all" &&
      item.categorySlug !== category &&
      item.category.toLowerCase() !== category
    ) {
      return false;
    }
    if (q) {
      const hay = [
        item.name,
        item.description,
        item.category,
        ...(item.uses ?? []),
        ...item.tags,
        ...item.platforms,
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    }
    return true;
  });

  if (sort === "all") {
    matches = [...matches].sort((a, b) => {
      const cDiff = computeCompositeSkillScore(b) - computeCompositeSkillScore(a);
      return cDiff !== 0 ? cDiff : b.githubStars - a.githubStars;
    });
  } else if (sort === "popular") {
    matches = [...matches].sort((a, b) => {
      const aRank = POPULAR_PRIORITY.get(a.slug) ?? Number.MAX_SAFE_INTEGER;
      const bRank = POPULAR_PRIORITY.get(b.slug) ?? Number.MAX_SAFE_INTEGER;
      if (aRank !== bRank) return aRank - bRank;
      const fDiff = Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured));
      if (fDiff !== 0) return fDiff;
      const cDiff = computeCompositeSkillScore(b) - computeCompositeSkillScore(a);
      return cDiff !== 0 ? cDiff : b.githubStars - a.githubStars;
    });
  } else if (sort === "trending") {
    matches = [...matches].sort((a, b) => {
      const aRank = TRENDING_PRIORITY.get(a.slug) ?? Number.MAX_SAFE_INTEGER;
      const bRank = TRENDING_PRIORITY.get(b.slug) ?? Number.MAX_SAFE_INTEGER;
      if (aRank !== bRank) return aRank - bRank;
      const tDiff = Number(Boolean(b.isTrending)) - Number(Boolean(a.isTrending));
      if (tDiff !== 0) return tDiff;
      const cDiff = computeCompositeSkillScore(b) - computeCompositeSkillScore(a);
      return cDiff !== 0 ? cDiff : b.githubStars - a.githubStars;
    });
  } else if (sort === "recent") {
    matches = [...matches].sort((a, b) => {
      const aRank = RECENT_PRIORITY.get(a.slug) ?? Number.MAX_SAFE_INTEGER;
      const bRank = RECENT_PRIORITY.get(b.slug) ?? Number.MAX_SAFE_INTEGER;
      if (aRank !== bRank) return aRank - bRank;
      const rDiff = Number(Boolean(b.isRecent)) - Number(Boolean(a.isRecent));
      if (rDiff !== 0) return rDiff;
      const cDiff = computeCompositeSkillScore(b) - computeCompositeSkillScore(a);
      return cDiff !== 0 ? cDiff : b.githubStars - a.githubStars;
    });
  }

  const totalAvailable = matches.length;
  const totalPages = Math.max(1, Math.ceil(totalAvailable / pageSize));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * pageSize;

  return {
    skills: matches.slice(start, start + pageSize).map(toSkillSummary),
    categories: getCuratedCategories(),
    totalAvailable,
    page: safePage,
    pageSize,
    totalPages,
  };
}

export function getCuratedSkillDetail(
  slug: string
): MarketplaceSkillDetail | null {
  return BUILT_SKILLS.find((s) => s.slug === slug.trim()) ?? null;
}

export function getCuratedDetailsBatch(
  slugs: string[]
): Record<string, MarketplaceSkillDetail> {
  const wanted = new Set(slugs.map((s) => s.trim()).filter(Boolean).slice(0, 24));
  const out: Record<string, MarketplaceSkillDetail> = {};
  for (const skill of BUILT_SKILLS) {
    if (wanted.has(skill.slug)) {
      out[skill.slug] = skill;
    }
  }
  return out;
}

export interface InitialCuratedHubData {
  discoverSkills: MarketplaceSkillSummary[];
  trendingSkills: MarketplaceSkillSummary[];
  recentSkills: MarketplaceSkillSummary[];
  categories: MarketplaceCategory[];
  totalAvailable: number;
  totalPages: number;
  detailsBySlug: Record<string, MarketplaceSkillDetail>;
}

export function getInitialCuratedHubData(): InitialCuratedHubData {
  const popular = queryCuratedCatalog({ sort: "popular", page: 1, pageSize: 9 });
  const trending = queryCuratedCatalog({ sort: "trending", page: 1, pageSize: 6 });
  const recent = queryCuratedCatalog({ sort: "recent", page: 1, pageSize: 6 });

  const initialSlugs = Array.from(
    new Set([
      ...popular.skills.map((s) => s.slug),
      ...trending.skills.map((s) => s.slug),
      ...recent.skills.map((s) => s.slug),
    ])
  );

  return {
    discoverSkills: popular.skills,
    trendingSkills: trending.skills,
    recentSkills: recent.skills,
    categories: popular.categories,
    totalAvailable: popular.totalAvailable,
    totalPages: popular.totalPages,
    detailsBySlug: getCuratedDetailsBatch(initialSlugs),
  };
}
