import type { CuratedSkillSeed } from "./top50-seeds.ts";

/**
 * Top 30 highest-installed MIT-licensed engineering, UI/UX, architecture,
 * security, database, DevOps, and product skills from aitmpl.com/skills/
 * (davila7/claude-code-templates, MIT License).
 */
export const AITMPL_BEST_SKILL_SEEDS: CuratedSkillSeed[] = [
  {
    slug: "code-reviewer",
    logoKey: "code-reviewer",
    name: "Code Reviewer — Rigorous Diff Auditor",
    description:
      "Reviews pull requests, branches, and staged diffs to uncover real bugs, security risks, concurrency hazards, data loss vectors, and missing edge-case tests with verified severity rankings.",
    category: "Testing & QA",
    uses: [
      "Scope review tightly to modified diffs and inspect all affected callers before flagging issues",
      "Verify every reported bug (race conditions, null paths, broken callers, security gaps) against concrete code lines",
      "Output a concise severity-ranked list with failure scenarios instead of noisy nitpicks",
    ],
    platforms: ["Claude Code", "Cursor", "Codex", "Claude", "Universal"],
    tags: ["code-review", "pr-audit", "aitmpl", "security", "testing"],
    targetAgent: "Claude Code",
    isFeatured: true,
    isTrending: true,
    isRecent: false,
    popularityRank: 98,
    purpose:
      "Perform evidence-backed pull request and diff reviews that catch real correctness, data integrity, concurrency, and regression defects before merge.",
    triggers: [
      "When asked to review a pull request, commit range, staged diff, or branch before merging",
      "When auditing cross-file impact of refactors, schema changes, or bug fixes",
    ],
    instructions: [
      "Inspect the diff and trace every changed symbol to all upstream/downstream callers before diagnosing.",
      "Do not emit style nitpicks or speculative guesses—verify concrete failure scenarios in the actual code.",
      "Rank confirmed issues strictly by severity (Critical, High, Medium) with exact file paths and minimal fix patches.",
      "Flag missing regression tests specifically for newly altered conditional branches.",
    ],
    workflows: [
      "Collect changed files and map modified contracts/types.",
      "Audit error handling, concurrency, authorization checks, and boundary conditions.",
      "Return severity-ordered findings with exact reproduction scenarios and verification tests.",
    ],
    examples: [
      "[HIGH] Missing transaction around wallet debit + ledger insert allows double-spend under concurrent requests.",
    ],
    guidelines: [
      "Adapted from davila7/claude-code-templates (aitmpl.com/skills, MIT License).",
    ],
    outputFormat:
      "Severity-ranked defect report (Critical/High/Medium), concrete failure scenarios, and targeted regression test list.",
  },
  {
    slug: "senior-frontend",
    logoKey: "senior-frontend",
    name: "Senior Frontend — UI & Resilience Craft",
    description:
      "Guides every UI build or tweak in React, Next.js, Vue, Svelte, or Tailwind—reusing local design tokens, designing loading/empty/error states, and checking keyboard, a11y, and 375px mobile layouts.",
    category: "Web & Frontend",
    uses: [
      "Reuse existing project primitives and semantic design tokens rather than duplicating ad-hoc components",
      "Ship complete interactive states (loading skeletons, empty views, error recovery, long text overflow, keyboard focus)",
      "Validate responsive layout geometry cleanly at 375px mobile and desktop widths in a live browser",
    ],
    platforms: ["Claude Code", "Cursor", "Codex", "Claude", "Universal"],
    tags: ["frontend", "react", "nextjs", "accessibility", "aitmpl"],
    targetAgent: "Claude Code",
    isFeatured: true,
    isTrending: true,
    isRecent: false,
    popularityRank: 98,
    purpose:
      "Deliver production-grade frontend components and pages that handle edge states, keyboard navigation, screen readers, and tight phone viewports reliably.",
    triggers: [
      "When building, editing, or reviewing frontend pages, modals, forms, tables, or navigation bars",
      "When tightening mobile responsiveness, accessible markup, and token consistency",
    ],
    instructions: [
      "Check existing design tokens, UI primitives, and layout helpers in the repo before creating new files.",
      "Implement loading, empty, error, disabled, and long-string truncation states on every async view.",
      "Ensure semantic buttons/links, visible focus rings, and zero horizontal overflow down to 375px.",
    ],
    workflows: [
      "Inspect existing components and CSS variables.",
      "Implement accessible semantic DOM + state machines.",
      "Verify zero console errors and zero overflow across mobile and desktop viewports.",
    ],
    examples: [
      "Async filter table -> skeleton rows + empty filter reset CTA + error retry banner + sticky 375px scroll.",
    ],
    guidelines: [
      "Adapted from davila7/claude-code-templates (aitmpl.com/skills, MIT License).",
    ],
    outputFormat:
      "Clean typed component code reusing repo primitives plus responsive and accessibility verification summary.",
  },
  {
    slug: "ui-ux-pro-max",
    logoKey: "ui-ux-pro-max",
    name: "UI/UX Pro Max — Design Intelligence System",
    description:
      "Applies 50+ cohesive aesthetic styles, 21 curated color systems, font pairings, data-viz heuristics, and stack patterns (React, Next.js, Tailwind, shadcn/ui, SwiftUI, Flutter).",
    category: "Design & Creative",
    uses: [
      "Pair cohesive dark/light surfaces, typography pairings, spacing scales, and dashboard charts intentionally",
      "Translate vague product briefs into structured layout systems (bento, editorial, workbench, minimalist SaaS)",
      "Enforce hierarchy, crisp contrast ratios, and shadcn/ui / Tailwind component consistency",
    ],
    platforms: ["Claude Code", "Cursor", "Codex", "ChatGPT", "Universal"],
    tags: ["ui-ux", "design-intelligence", "typography", "palettes", "aitmpl"],
    targetAgent: "Claude Code",
    isFeatured: true,
    isTrending: true,
    isRecent: false,
    popularityRank: 98,
    purpose:
      "Provide structured visual design intelligence spanning palette calibration, font pairings, dashboard ergonomics, and multi-stack UI implementation.",
    triggers: [
      "When designing or upgrading websites, dashboards, admin panels, landing pages, or mobile interfaces",
      "When choosing color tokens, font pairings, chart types, or layout structure",
    ],
    instructions: [
      "Define surface hierarchy (canvas, elevated surface, hairline border, crisp foreground, restrained single accent) before styling.",
      "Lock body copy line length (55-72ch), clear display-to-body scale jumps, and tabular numerals on metrics.",
      "Use chart forms suited to the question (sparklines for trends, stacked bars for composition, never crowded 3D pies).",
    ],
    workflows: [
      "Classify user persona, light/dark mood, and layout architecture.",
      "Generate calibrated token palette, type pairing, and spacing rhythm.",
      "Build responsive components verified against WCAG AA contrast.",
    ],
    examples: [
      "Analytics SaaS brief -> obsidian surface tokens + tabular KPI grid + crisp hairline cards + accessible contrast.",
    ],
    guidelines: [
      "Adapted from davila7/claude-code-templates (aitmpl.com/skills, MIT License).",
    ],
    outputFormat:
      "Design system token sheet, font pairing spec, component hierarchy map, and production code.",
  },
  {
    slug: "senior-backend",
    logoKey: "senior-backend",
    name: "Senior Backend — Scalable API & Data Systems",
    description:
      "Architects production APIs, background workers, caching, Postgres indexing, auth flows, and resilient error contracts across Node.js, TypeScript, Python, and Go.",
    category: "API & Backend",
    uses: [
      "Design idempotent REST/GraphQL endpoints with strict input validation, structured error codes, and pagination",
      "Eliminate N+1 queries, add safe transaction boundaries, and tune Redis/Postgres caching strategies",
      "Enforce rate limiting, webhook signature verification, and least-privilege auth enforcement",
    ],
    platforms: ["Claude Code", "Cursor", "Codex", "Claude", "Universal"],
    tags: ["backend", "apis", "postgres", "scalability", "aitmpl"],
    targetAgent: "Claude Code",
    isFeatured: false,
    isTrending: false,
    isRecent: true,
    popularityRank: 98,
    purpose:
      "Build reliable, high-throughput backend services with airtight request validation, transactional safety, clear observability, and low-latency queries.",
    triggers: [
      "When designing backend services, REST/GraphQL APIs, queue workers, or optimizing DB queries",
      "When reviewing server-side business logic, auth middleware, or webhook ingestion",
    ],
    instructions: [
      "Validate all external payloads at route boundaries using typed schemas (Zod / Pydantic) before touching persistence.",
      "Wrap multi-step mutations inside explicit database transactions with idempotency keys on retries.",
      "Return deterministic HTTP status codes and safe public error envelopes without leaking stack traces.",
    ],
    workflows: [
      "Define API request/response contracts and failure modes.",
      "Design normalized schema indexes and transactional query paths.",
      "Add structured logging, rate limits, and automated integration tests.",
    ],
    examples: [
      "Billing webhook -> HMAC verification + idempotent event table insert + retryable job dispatch.",
    ],
    guidelines: [
      "Adapted from davila7/claude-code-templates (aitmpl.com/skills, MIT License).",
    ],
    outputFormat:
      "Validated route handler architecture, transaction strategy, index plan, and error handling spec.",
  },
  {
    slug: "senior-architect",
    logoKey: "senior-architect",
    name: "Senior Architect — System Design & ADRs",
    description:
      "Produces clear system architecture blueprints, service boundaries, sequence diagrams, dependency graphs, and pragmatic build-vs-buy trade-off decisions.",
    category: "API & Backend",
    uses: [
      "Map clean module boundaries, data flows, failure domains, and interface contracts before implementation",
      "Write crisp Architecture Decision Records (ADRs) comparing latency, cost, complexity, and operability",
      "Spot circular dependencies, tight coupling, and single points of failure early",
    ],
    platforms: ["Claude Code", "Cursor", "Codex", "ChatGPT", "Universal"],
    tags: ["architecture", "system-design", "adr", "mermaid", "aitmpl"],
    targetAgent: "Claude Code",
    isFeatured: false,
    isTrending: false,
    isRecent: true,
    popularityRank: 97,
    purpose:
      "Turn ambiguous platform goals into decoupled, observable, evolvable architectures grounded in explicit trade-offs rather than hype.",
    triggers: [
      "When designing greenfield systems, decomposing monoliths, evaluating tech stacks, or documenting ADRs",
      "When diagramming multi-service dependencies and failure recovery paths",
    ],
    instructions: [
      "Lead with non-functional constraints (traffic shape, consistency model, team size, latency budget).",
      "Present 2 viable options with concrete pros/cons before recommending the simplest maintainable path.",
      "Include clean Mermaid flowchart/sequence diagrams for key runtime paths.",
    ],
    workflows: [
      "Clarify scale bounds, SLAs, and data ownership boundaries.",
      "Model core read/write paths, caching layers, and async queues.",
      "Deliver concise ADR, dependency diagram, and phased migration steps.",
    ],
    examples: [
      "Multi-provider AI router ADR -> circuit breaker cooldowns, typed fallback chain, and edge telemetry.",
    ],
    guidelines: [
      "Adapted from davila7/claude-code-templates (aitmpl.com/skills, MIT License).",
    ],
    outputFormat:
      "Architecture blueprint, Mermaid sequence/component diagrams, trade-off matrix, and phased rollout plan.",
  },
  {
    slug: "ui-design-system",
    logoKey: "ui-design-system",
    name: "UI Design System — Tokens & Component Handoff",
    description:
      "Builds structured multi-layer design token hierarchies (primitive, semantic, component), responsive fluid scales, and accessible component API specifications.",
    category: "Design & Creative",
    uses: [
      "Structure color, spacing, radius, elevation, and typography into clean semantic CSS variables",
      "Document component variants, sizing matrices, and interactive states cleanly for engineering handoff",
      "Audit contrast parity cleanly across dark, light, and high-contrast themes",
    ],
    platforms: ["Claude Code", "Cursor", "Codex", "Universal"],
    tags: ["design-system", "tokens", "theming", "components", "aitmpl"],
    targetAgent: "Claude Code",
    isFeatured: true,
    isTrending: false,
    isRecent: false,
    popularityRank: 97,
    purpose:
      "Establish a single source of truth for visual tokens and reusable UI component APIs across growing products and engineering teams.",
    triggers: [
      "When creating DESIGN.md token docs, Tailwind theme configs, or standardizing component props",
      "When migrating hardcoded hex values into semantic multi-theme tokens",
    ],
    instructions: [
      "Separate raw palette values from semantic intent tokens (`bg-surface`, `text-ink`, `border-hairline`).",
      "Standardize shared sizes (`sm`, `md`, `lg`) and interactive states across buttons, inputs, and dialogs.",
    ],
    workflows: [
      "Audit existing hardcoded styles for duplicate values.",
      "Consolidate into semantic CSS custom properties + Tailwind `@theme` tokens.",
      "Document component prop contracts and contrast verification.",
    ],
    examples: [
      "Ad-hoc hex palette -> semantic `--surface`, `--surface-elevated`, `--ink`, and `--accent` tokens.",
    ],
    guidelines: [
      "Adapted from davila7/claude-code-templates (aitmpl.com/skills, MIT License).",
    ],
    outputFormat:
      "CSS/Tailwind token dictionary, component variant matrix, and usage guidelines.",
  },
  {
    slug: "react-best-practices",
    logoKey: "react-best-practices",
    name: "React & Next.js Best Practices — Zero Waterfalls",
    description:
      "Applies 40+ high-impact React & Next.js performance rules: eliminating async waterfalls, minimizing client JS boundaries, memoizing cleanly, and tuning Server Components.",
    category: "Web & Frontend",
    uses: [
      "Replace sequential request waterfalls with parallel `Promise.all` fetches and Suspense streaming boundaries",
      "Shrink `'use client'` leaf components so heavy static layouts stream pure zero-JS server HTML",
      "Prevent unnecessary re-renders, unstable dependency loops, and oversized barrel-import bundles",
    ],
    platforms: ["Claude Code", "Cursor", "Codex", "Claude", "Universal"],
    tags: ["react", "nextjs", "performance", "waterfalls", "aitmpl"],
    targetAgent: "Claude Code",
    isFeatured: true,
    isTrending: true,
    isRecent: false,
    popularityRank: 97,
    purpose:
      "Keep React and Next.js App Router applications fast by default through parallel data loading, tight client boundaries, and lean bundle trees.",
    triggers: [
      "When auditing slow React/Next.js pages, large JS bundles, or cascading `useEffect` fetches",
      "When refactoring client-heavy views cleanly into Server + Client boundaries",
    ],
    instructions: [
      "Start independent fetches concurrently (`Promise.all`) instead of awaiting sequentially.",
      "Push `'use client'` down to the smallest interactive leaves; keep data wrappers in Server Components.",
      "Dynamic-import heavy charts, WebGL canvases, or rich editors only when opened.",
    ],
    workflows: [
      "Trace data fetch waterfalls and `'use client'` entry imports.",
      "Parallelize server loaders and split interactive islands.",
      "Verify reduced bundle chunk size and zero hydration warnings.",
    ],
    examples: [
      "Sequential await A; await B; -> const [a, b] = await Promise.all([getA(), getB()]);",
    ],
    guidelines: [
      "Adapted from davila7/claude-code-templates (aitmpl.com/skills, MIT License).",
    ],
    outputFormat:
      "Targeted React/Next.js performance audit with Server/Client split and waterfall fixes.",
  },
  {
    slug: "senior-fullstack",
    logoKey: "senior-fullstack",
    name: "Senior Fullstack — End-to-End Delivery",
    description:
      "Connects database schemas, typed backend APIs, authentication, and responsive React/Next.js frontends cleanly without contract mismatches.",
    category: "Web & Frontend",
    uses: [
      "Share canonical TypeScript contracts and Zod validation cleanly across server routes and client forms",
      "Build complete vertical slices: schema migration -> API route -> optimistic/safe UI -> automated test",
      "Maintain strict separation between server secrets and client-safe public payloads",
    ],
    platforms: ["Claude Code", "Cursor", "Codex", "Universal"],
    tags: ["fullstack", "typescript", "nextjs", "end-to-end", "aitmpl"],
    targetAgent: "Claude Code",
    isFeatured: false,
    isTrending: false,
    isRecent: true,
    popularityRank: 96,
    purpose:
      "Ship end-to-end product features where database models, API handlers, auth guards, and client UI stay strongly typed and resilient.",
    triggers: [
      "When building fullstack features from schema to UI or scaffolding new SaaS workflows",
      "When aligning API errors, loading states, and shared TypeScript types",
    ],
    instructions: [
      "Define shared request/response TypeScript types before editing server and client files.",
      "Verify server auth and ownership checks on every mutation endpoint—never rely on client checks.",
    ],
    workflows: [
      "Design DB entity + Zod contract.",
      "Implement server route with auth + structured error responses.",
      "Connect UI client form with optimistic/pending/error feedback and end-to-end verification.",
    ],
    examples: [
      "New CRUD resource -> shared Zod schema + authenticated route + accessible UI drawer + API test.",
    ],
    guidelines: [
      "Adapted from davila7/claude-code-templates (aitmpl.com/skills, MIT License).",
    ],
    outputFormat:
      "Cohesive fullstack vertical slice plan covering schema, route security, typed UI, and tests.",
  },
  {
    slug: "brainstorming",
    logoKey: "brainstorming",
    name: "Brainstorming — Design Before Build",
    description:
      "Forces clarity before writing code: explores goals, surfaces edge cases and constraints, compares 2-3 candidate designs, and locks an approved spec.",
    category: "Productivity",
    uses: [
      "Clarify hidden product constraints, UX flows, and data edge cases via concise targeted questions",
      "Compare concrete architectural approaches before committing to heavyweight abstractions",
      "Convert raw feature ideas into sharp acceptance criteria ready for execution",
    ],
    platforms: ["Claude Code", "Cursor", "Codex", "ChatGPT", "Universal"],
    tags: ["brainstorming", "spec", "planning", "design-thinking", "aitmpl"],
    targetAgent: "Claude Code",
    isFeatured: false,
    isTrending: true,
    isRecent: false,
    popularityRank: 96,
    purpose:
      "Prevent expensive mid-build rewrites by structuring a crisp pre-implementation exploration of requirements, edge cases, and simpler alternatives.",
    triggers: [
      "When starting a greenfield feature, major refactor, or ambiguous product idea",
      "When multiple valid UX or architecture paths exist and need crisp trade-off alignment",
    ],
    instructions: [
      "Inspect existing workspace conventions first so questions stay specific—never ask what code already answers.",
      "Ask only high-leverage clarifying questions rather than long questionnaires.",
      "Propose 2 concise approaches with explicit recommendation and scope boundaries.",
    ],
    workflows: [
      "Explore repo context and constraints.",
      "Clarify open product/edge-case decisions cleanly.",
      "Lock a brief written spec before editing files.",
    ],
    examples: [
      "Ambiguous feature ask -> 2 candidate designs + explicit scope boundaries + verification plan.",
    ],
    guidelines: [
      "Adapted from davila7/claude-code-templates (aitmpl.com/skills, MIT License).",
    ],
    outputFormat:
      "Concise option comparison, resolved constraints summary, and ordered build checklist.",
  },
  {
    slug: "mobile-design",
    logoKey: "mobile-design",
    name: "Mobile Design — Touch, Thumb & Native UX",
    description:
      "Designs responsive iOS, Android, and mobile-web experiences anchored on >= 44px touch targets, thumb-zone ergonomics, safe areas, and crisp mobile scrolling.",
    category: "Mobile & Cross-Platform",
    uses: [
      "Enforce >= 44x44px hit targets, generous tap spacing, and thumb-friendly bottom navigation",
      "Prevent horizontal overflow, keyboard overlap on inputs, and safe-area notch clipping",
      "Adapt dense desktop tables cleanly into scannable mobile cards or bottom sheets",
    ],
    platforms: ["Claude Code", "Cursor", "Codex", "Universal"],
    tags: ["mobile-ux", "responsive", "ios", "android", "aitmpl"],
    targetAgent: "Claude Code",
    isFeatured: false,
    isTrending: false,
    isRecent: true,
    popularityRank: 96,
    purpose:
      "Make mobile apps and 375px mobile web views feel native, ergonomic, and effortless to operate one-handed.",
    triggers: [
      "When building mobile-first views, React Native/Expo/SwiftUI screens, or fixing 375px layout overflow",
      "When adapting desktop workflows, drawers, or tables cleanly to phones",
    ],
    instructions: [
      "Maintain minimum 44x44px interactive touch targets and avoid hover-only menus on touch devices.",
      "Keep primary actions reachable in the lower thumb zone and collapse secondary links cleanly into menus.",
      "Test at 375x812 with virtual keyboard clearance and zero horizontal scrollWidth overflow.",
    ],
    workflows: [
      "Audit interactive targets, font readability (>= 14-16px inputs to prevent iOS zoom), and safe areas.",
      "Convert multi-column grids into clean vertical card stacks.",
      "Validate touch ergonomics at 375px.",
    ],
    examples: [
      "Desktop 4-column toolbar -> compact segmented sheet + 48px primary tap CTA with safe-area padding.",
    ],
    guidelines: [
      "Adapted from davila7/claude-code-templates (aitmpl.com/skills, MIT License).",
    ],
    outputFormat:
      "Mobile ergonomics checklist, touch-target audit, and responsive layout adjustments.",
  },
  {
    slug: "senior-security",
    logoKey: "senior-security",
    name: "Senior Security — AppSec & Threat Modeling",
    description:
      "Hardens web apps, APIs, and AI workflows against OWASP Top 10 flaws, SSRF, injection, broken auth/IDOR, secrets leaks, and unsafe third-party scripts.",
    category: "Security",
    uses: [
      "Audit authentication, session cookies, CSRF/CORS, authorization checks, and tenant isolation (IDOR prevention)",
      "Harden external URL fetchers against SSRF, sanitize user HTML/Markdown safely, and keep secrets strictly server-side",
      "Produce prioritized threat models and concrete remediation patches before release",
    ],
    platforms: ["Claude Code", "Cursor", "Codex", "Claude", "Universal"],
    tags: ["security", "owasp", "threat-model", "appsec", "aitmpl"],
    targetAgent: "Claude Code",
    isFeatured: true,
    isTrending: false,
    isRecent: false,
    popularityRank: 96,
    purpose:
      "Embed practical defense-in-depth across backend APIs, auth flows, database policies, and AI tool calls.",
    triggers: [
      "When reviewing auth, billing, file upload, SSRF fetchers, or security compliance before shipping",
      "When designing multi-tenant access controls or secret rotation",
    ],
    instructions: [
      "Never trust client-supplied user IDs, roles, or prices—derive authority strictly from verified server session tokens.",
      "Validate outbound URL protocols and block private/loopback IP ranges on server-side fetch tools.",
      "Check error handlers and logs to verify secrets, API keys, and tokens are redacted cleanly.",
    ],
    workflows: [
      "Enumerate external trust boundaries (inputs, webhooks, uploads, outbound URLs).",
      "Inspect authz checks and injection/SSRF surfaces line by line.",
      "Supply minimal targeted patches and negative security tests.",
    ],
    examples: [
      "Server URL importer -> allowlist HTTPS hostnames, block RFC1918/metadata IPs, and cap response bytes.",
    ],
    guidelines: [
      "Adapted from davila7/claude-code-templates (aitmpl.com/skills, MIT License).",
    ],
    outputFormat:
      "Threat surface inventory, severity-ranked vulnerabilities, and hardened remediation patches.",
  },
  {
    slug: "clean-code",
    logoKey: "clean-code",
    name: "Clean Code — Pragmatic Clarity & Refactoring",
    description:
      "Enforces crisp, direct, over-engineering-free software: shallow nesting, early returns, shared helpers instead of duplication, and intention-revealing names.",
    category: "Testing & QA",
    uses: [
      "Eliminate copy-pasted logic blocks by extracting cohesive, single-purpose helper functions",
      "Flatten deep nested if/else pyramids into clean guard clauses and early returns",
      "Strip dead code, speculative abstractions, and redundant comments explaining obvious syntax",
    ],
    platforms: ["Claude Code", "Cursor", "Codex", "Claude", "Universal"],
    tags: ["clean-code", "refactoring", "readability", "maintainability", "aitmpl"],
    targetAgent: "Claude Code",
    isFeatured: false,
    isTrending: false,
    isRecent: true,
    popularityRank: 95,
    purpose:
      "Keep production codebases concise, legible, and fast to change by prioritizing clarity and cohesion over premature cleverness.",
    triggers: [
      "When refactoring sprawling functions, duplicated switch branches, or tangled state handlers",
      "During pre-PR self-review to tighten maintainability",
    ],
    instructions: [
      "Extract shared logic whenever two blocks vary only by a parameter or mapping table.",
      "Keep functions short and single-purpose with shallow nesting via early returns.",
      "Do not add speculative factory layers or interfaces for single implementations.",
    ],
    workflows: [
      "Locate duplication, deep nesting, or mixed concerns.",
      "Refactor into focused named helpers without altering external contracts.",
      "Re-run test suite to confirm exact behavior preservation.",
    ],
    examples: [
      "3 repetitive switch handlers -> 1 parameterized lookup map + shared dispatcher.",
    ],
    guidelines: [
      "Adapted from davila7/claude-code-templates (aitmpl.com/skills, MIT License).",
    ],
    outputFormat:
      "Simplified diff preserving behavior alongside brief notes on removed complexity.",
  },
  {
    slug: "git-commit-helper",
    logoKey: "git-commit-helper",
    name: "Git Commit Helper — Diff-Grounded Commits",
    description:
      "Inspects staged git diffs accurately and composes crisp, honest Conventional Commit titles and bulleted rationales focusing on the why behind changes.",
    category: "Git & Workflow",
    uses: [
      "Analyze `git diff --cached` cleanly to group cohesive changes into logical atomic commits",
      "Generate crisp imperative commit messages (`feat:`, `fix:`, `refactor:`, `perf:`) summarizing what & why",
      "Flag accidental debug logs, `.env` secrets, or unrelated churn before committing",
    ],
    platforms: ["Claude Code", "Cursor", "Codex", "Universal"],
    tags: ["git", "commits", "workflow", "conventional-commits", "aitmpl"],
    targetAgent: "Claude Code",
    isFeatured: false,
    isTrending: false,
    isRecent: true,
    popularityRank: 94,
    purpose:
      "Turn messy staged diffs into clean, atomic git history that accurately explains why each change was made.",
    triggers: [
      "When preparing commits, summarizing staged diffs, or writing PR descriptions",
      "When checking diffs for leaked env files or accidental console noise",
    ],
    instructions: [
      "Read the actual staged diff before drafting any message—never invent unverified file claims.",
      "Keep subject lines under 72 characters in imperative mood explaining intent.",
      "Warn immediately if secrets, temp artifacts, or unrelated edits appear staged.",
    ],
    workflows: [
      "Run `git diff --cached --stat` and inspect hunks.",
      "Verify zero unintended credentials or scratch files.",
      "Compose crisp title + concise bullet points.",
    ],
    examples: [
      "fix(auth): enforce constant-time webhook signature verification across providers",
    ],
    guidelines: [
      "Adapted from davila7/claude-code-templates (aitmpl.com/skills, MIT License).",
    ],
    outputFormat:
      "Clean staged diff safety check and Conventional Commit message options.",
  },
  {
    slug: "3d-web-experience",
    logoKey: "3d-web-experience",
    name: "3D Web Experience — Three.js & R3F Craft",
    description:
      "Builds interactive Three.js and React Three Fiber 3D scenes, lighting rigs, shaders, and product showcases tuned for smooth frame times and responsive mobile fallbacks.",
    category: "Design & Creative",
    uses: [
      "Build responsive Three.js / React Three Fiber canvases with PBR lighting, OrbitControls, and crisp post-processing",
      "Dynamic-import heavy WebGL scenes (`ssr: false`) cleanly with intersection-based render pausing",
      "Cap DPR cleanly (`dpr={[1, 2]}`), dispose geometries/textures on unmount, and ship static/2D mobile fallbacks",
    ],
    platforms: ["Claude Code", "Cursor", "Codex", "Universal"],
    tags: ["threejs", "webgl", "react-three-fiber", "3d", "aitmpl"],
    targetAgent: "Claude Code",
    isFeatured: false,
    isTrending: false,
    isRecent: true,
    popularityRank: 95,
    purpose:
      "Bring spatial 3D product showcases and interactive WebGL scenes to the browser without draining mobile batteries or blocking first paint.",
    triggers: [
      "When creating Three.js, React Three Fiber, Spline, or custom GLSL shader scenes on web pages",
      "When optimizing 3D canvas frame budgets and memory cleanup",
    ],
    instructions: [
      "Lazy-load 3D components with `{ ssr: false }` and preserve exact aspect-ratio layout height during load.",
      "Cap pixel ratio (`Math.min(window.devicePixelRatio, 2)`) and pause animation frames when offscreen.",
      "Provide a clean crisp 2D fallback under WebGL unavailability or `prefers-reduced-motion`.",
    ],
    workflows: [
      "Design lightweight geometry, lighting, and camera framing.",
      "Wire IntersectionObserver pause + resource disposal on unmount.",
      "Verify 60fps desktop rendering and fast mobile load.",
    ],
    examples: [
      "Interactive product showcase -> R3F Canvas lazy-loaded below fold with dpr={[1, 1.75]} and crisp poster fallback.",
    ],
    guidelines: [
      "Adapted from davila7/claude-code-templates (aitmpl.com/skills, MIT License).",
    ],
    outputFormat:
      "Modular React Three Fiber / Three.js scene with memory cleanup, DPR caps, and reduced-motion fallback.",
  },
  {
    slug: "ux-researcher-designer",
    logoKey: "ux-researcher-designer",
    name: "UX Researcher & Designer — Journey Audits",
    description:
      "Synthesizes user research interviews, maps friction-free user journeys, conducts Nielsen heuristic audits, and tightens onboarding flows using real behavioral signals.",
    category: "Design & Creative",
    uses: [
      "Audit existing onboarding, signup, and dashboard flows against usability heuristics cleanly",
      "Map user pain points, drop-off friction steps, and clearest path-to-first-value",
      "Turn raw user quotes and support tickets into concrete UI simplification priorities",
    ],
    platforms: ["Claude Code", "Cursor", "ChatGPT", "Claude", "Universal"],
    tags: ["ux-research", "usability", "heuristics", "journeys", "aitmpl"],
    targetAgent: "Claude Code",
    isFeatured: false,
    isTrending: false,
    isRecent: false,
    popularityRank: 94,
    purpose:
      "Ground interface decisions in crisp usability heuristics and observed user friction rather than aesthetic guesswork.",
    triggers: [
      "When reviewing onboarding conversion, multi-step forms, empty states, or usability test notes",
      "When mapping end-to-end user journeys before redesigning screens",
    ],
    instructions: [
      "Count steps and decisions required for a first-time user to reach core product value.",
      "Replace confusing technical jargon in buttons and errors with plain user-goal phrasing.",
    ],
    workflows: [
      "Walk key flows on mobile and desktop.",
      "Log clarity, feedback, error recovery, and cognitive-load findings.",
      "Prioritize high-impact flow simplifications.",
    ],
    examples: [
      "5-field gated signup -> instant interactive preview first, progressive account save only when exporting.",
    ],
    guidelines: [
      "Adapted from davila7/claude-code-templates (aitmpl.com/skills, MIT License).",
    ],
    outputFormat:
      "Heuristic usability scorecard, friction map, and prioritized UX copy/flow upgrades.",
  },
  {
    slug: "web-performance-optimization",
    logoKey: "web-performance-optimization",
    name: "Web Performance — Core Web Vitals",
    description:
      "Profiles and cuts LCP, INP, CLS, and main-thread blocking time through image sizing, font subsetting, code splitting, caching headers, and lean DOM structures.",
    category: "Web & Frontend",
    uses: [
      "Audit hero LCP assets (`priority`, crisp `sizes`, modern AVIF/WebP formats, zero render-blocking scripts)",
      "Diagnose INP input lag from heavy main-thread event handlers or sprawling hydrated component trees",
      "Eliminate CLS shifts cleanly with locked image/card dimensions and `font-display: swap` metrics",
    ],
    platforms: ["Claude Code", "Cursor", "Codex", "Universal"],
    tags: ["web-vitals", "lcp", "inp", "cls", "performance", "aitmpl"],
    targetAgent: "Claude Code",
    isFeatured: false,
    isTrending: false,
    isRecent: false,
    popularityRank: 95,
    purpose:
      "Deliver sub-second perceived loads and responsive interactions on mid-tier mobile hardware by eliminating main-thread and asset bottlenecks.",
    triggers: [
      "When diagnosing slow Lighthouse/Core Web Vitals scores, laggy scroll/clicks, or bloated JS chunks",
      "When optimizing fonts, images, third-party embeds, and route chunks",
    ],
    instructions: [
      "Reserve explicit width/height or aspect-ratio on all media, embeds, and async skeleton slots.",
      "Defer non-critical below-the-fold widgets and heavy client dependencies cleanly.",
    ],
    workflows: [
      "Identify largest LCP candidate, heaviest JS chunks, and layout shift sources.",
      "Apply targeted code-splitting, caching, and compositor fixes.",
      "Measure frame smoothness and bundle deltas post-change.",
    ],
    examples: [
      "LCP 4.2s hero image -> preload priority asset + remove blocking third-party script -> <1.4s LCP.",
    ],
    guidelines: [
      "Adapted from davila7/claude-code-templates (aitmpl.com/skills, MIT License).",
    ],
    outputFormat:
      "Ranked LCP/INP/CLS bottleneck report with concrete bundle and rendering fixes.",
  },
  {
    slug: "senior-devops",
    logoKey: "senior-devops",
    name: "Senior DevOps — CI/CD & Cloud Reliability",
    description:
      "Designs deterministic CI/CD workflows, zero-downtime deployments, Terraform/IaC modules, health probes, and actionable monitoring alerts across AWS, GCP, and Azure.",
    category: "DevOps & Cloud",
    uses: [
      "Build fast cached GitHub Actions CI pipelines (lint, typecheck, test, build) with clean fail-fast gates",
      "Design zero-downtime blue/green or rolling deployments with readiness probes and instant rollback steps",
      "Structure least-privilege IAM policies, encrypted secrets handling, and clear SLO alerts",
    ],
    platforms: ["Claude Code", "Cursor", "Codex", "Universal"],
    tags: ["devops", "cicd", "github-actions", "terraform", "cloud", "aitmpl"],
    targetAgent: "Claude Code",
    isFeatured: false,
    isTrending: false,
    isRecent: false,
    popularityRank: 94,
    purpose:
      "Make software delivery repeatable, fast, and observable with resilient CI/CD pipelines and clean cloud infrastructure-as-code.",
    triggers: [
      "When authoring GitHub Actions workflows, Terraform/Pulumi configs, deploy scripts, or alerting rules",
      "When troubleshooting flaky CI builds or zero-downtime rollout strategies",
    ],
    instructions: [
      "Pin external action SHAs/major versions cleanly and never echo secrets into CI logs.",
      "Verify healthcheck readiness endpoints only pass when required downstream stores are reachable.",
    ],
    workflows: [
      "Define build/test/deploy stages with dependency caching.",
      "Add readiness healthchecks and automated rollback conditions.",
      "Review IAM permissions for strict least privilege.",
    ],
    examples: [
      "Flaky deploy script -> CI gate + readiness probe + atomic symlink/container switch + rollback tag.",
    ],
    guidelines: [
      "Adapted from davila7/claude-code-templates (aitmpl.com/skills, MIT License).",
    ],
    outputFormat:
      "Hardened CI/CD pipeline workflow, health probe config, and rollback playbook.",
  },
  {
    slug: "senior-qa",
    logoKey: "senior-qa",
    name: "Senior QA — Test Strategy & Automation",
    description:
      "Designs risk-prioritized test matrices spanning unit invariants, integration boundaries, and Playwright end-to-end user journeys without brittle mock assertions.",
    category: "Testing & QA",
    uses: [
      "Convert feature requirements and bug reports into crisp negative, boundary, and happy-path test suites",
      "Write deterministic Playwright / Node test / Vitest tests free of flaky arbitrary `sleep()` waits",
      "Verify real behavioral regressions rather than shallow snapshot coverage",
    ],
    platforms: ["Claude Code", "Cursor", "Codex", "Universal"],
    tags: ["qa", "testing", "playwright", "test-strategy", "aitmpl"],
    targetAgent: "Claude Code",
    isFeatured: false,
    isTrending: false,
    isRecent: false,
    popularityRank: 94,
    purpose:
      "Catch regressions before users see them using targeted automated tests focused on state transitions, edge inputs, and real user flows.",
    triggers: [
      "When writing unit, integration, or Playwright E2E test suites for web and API features",
      "When designing QA release checklists or reproducing intermittent bugs",
    ],
    instructions: [
      "Assert observable user/API outcomes cleanly; wait on real DOM/network predicates rather than fixed timers.",
      "Include error, empty, auth-denied, and boundary-value cases alongside happy paths.",
    ],
    workflows: [
      "Map highest-risk user journeys and failure states.",
      "Implement fast isolated unit/API tests plus focused E2E checks.",
      "Ensure reliable cleanup so runs stay deterministic across CI retries.",
    ],
    examples: [
      "Checkout flow -> valid purchase, expired coupon error, duplicate submit guard, mobile layout check.",
    ],
    guidelines: [
      "Adapted from davila7/claude-code-templates (aitmpl.com/skills, MIT License).",
    ],
    outputFormat:
      "Risk-based test matrix plus deterministic automated unit/API/E2E test implementation.",
  },
  {
    slug: "supabase-postgres-best-practices",
    logoKey: "supabase-postgres-best-practices",
    name: "Supabase & Postgres Best Practices",
    description:
      "Optimizes PostgreSQL schemas, composite/partial indexes, Row-Level Security (RLS) policies, query execution plans, and safe zero-downtime migrations.",
    category: "Databases",
    uses: [
      "Write fast, index-backed Row-Level Security policies (`(select auth.uid())` caching) without full-table slowdowns",
      "Diagnose sequential scans cleanly via `EXPLAIN ANALYZE` and pick B-tree, GIN, or partial indexes",
      "Configure connection pooling, safe foreign keys, and lock-safe column/index migrations",
    ],
    platforms: ["Claude Code", "Cursor", "Codex", "Claude", "Universal"],
    tags: ["postgres", "supabase", "rls", "indexing", "sql", "aitmpl"],
    targetAgent: "Claude Code",
    isFeatured: false,
    isTrending: true,
    isRecent: false,
    popularityRank: 95,
    purpose:
      "Keep Supabase and PostgreSQL databases secure and millisecond-fast via clean RLS policies, targeted indexes, and safe SQL migrations.",
    triggers: [
      "When writing Supabase SQL migrations, RLS policies, Postgres functions, or tuning slow queries",
      "When auditing table indexes, connection limits, or tenant security rules",
    ],
    instructions: [
      "Enable RLS on every public-schema table and index columns referenced inside RLS `USING`/`WITH CHECK` clauses.",
      "Wrap `auth.uid()` inside `(select auth.uid())` inside hot RLS predicates to enable initPlan caching.",
      "Use `CREATE INDEX CONCURRENTLY` on large production tables to avoid write locks.",
    ],
    workflows: [
      "Audit table access patterns and `EXPLAIN (ANALYZE, BUFFERS)` output.",
      "Add missing composite/partial indexes and tighten RLS checks.",
      "Generate idempotent SQL migration with rollback safety.",
    ],
    examples: [
      "Slow multi-tenant RLS -> wrap `(select auth.uid())` + index `(workspace_id, created_at desc)`.",
    ],
    guidelines: [
      "Adapted from davila7/claude-code-templates (aitmpl.com/skills, MIT License).",
    ],
    outputFormat:
      "Migration SQL, tuned RLS policies, targeted index definitions, and query plan verification.",
  },
  {
    slug: "api-integration-specialist",
    logoKey: "api-integration-specialist",
    name: "API Integration Specialist — Webhooks & Retries",
    description:
      "Builds fault-tolerant third-party API and webhook integrations with OAuth token refresh, HMAC verification, exponential backoff, jitter, and schema validation.",
    category: "API & Backend",
    uses: [
      "Handle transient 429/5xx upstream failures cleanly with bounded retries, `Retry-After`, and jitter",
      "Verify incoming webhook cryptographic signatures cleanly against raw request bodies before parsing JSON",
      "Normalize external third-party payloads cleanly through typed adapters so upstream changes stay isolated",
    ],
    platforms: ["Claude Code", "Cursor", "Codex", "Universal"],
    tags: ["integrations", "webhooks", "oauth", "retries", "aitmpl"],
    targetAgent: "Claude Code",
    isFeatured: false,
    isTrending: false,
    isRecent: false,
    popularityRank: 94,
    purpose:
      "Protect applications from flaky external APIs and spoofed webhooks using typed adapters, timeouts, retries, and cryptographic verification.",
    triggers: [
      "When integrating Stripe, GitHub, OAuth providers, Slack, AI APIs, or custom REST/GraphQL webhooks",
      "When debugging timeout, 429 rate-limit, or token expiry failures",
    ],
    instructions: [
      "Set explicit request timeouts via `AbortController` on every external `fetch` call.",
      "Never treat 400 validation errors as retryable; retry only 429/5xx with bounded exponential backoff.",
      "Isolate external payload shapes inside dedicated mapper functions.",
    ],
    workflows: [
      "Inspect external docs/openapi limits, auth headers, and rate limits.",
      "Implement timeout-safe client + typed error normalizer + idempotency key support.",
      "Mock error/timeout/429 paths in unit tests.",
    ],
    examples: [
      "Multi-provider AI client -> bounded 8s timeout + fast-fail 400 + automatic 429 fallback.",
    ],
    guidelines: [
      "Adapted from davila7/claude-code-templates (aitmpl.com/skills, MIT License).",
    ],
    outputFormat:
      "Resilient typed API adapter with timeout, backoff, webhook HMAC check, and fallback tests.",
  },
  {
    slug: "vulnerability-scanner",
    logoKey: "vulnerability-scanner",
    name: "Vulnerability Scanner — Code & AI Skill Audit",
    description:
      "Hunts exploitable vulnerabilities across web apps, APIs, LLM prompt pipelines, RAG stores, MCP servers, and agent skills with reproducible attack vectors and fixes.",
    category: "Security",
    uses: [
      "Scan repositories systematically for SQL/command injection, XSS, SSRF, path traversal, and auth bypasses",
      "Audit AI agent skills, MCP servers, and tool definitions for prompt injection, shell exfiltration, and unsafe instructions",
      "Verify each finding against concrete reachable code paths with PoC impact and clean patch",
    ],
    platforms: ["Claude Code", "Cursor", "Codex", "Claude", "Universal"],
    tags: ["security-scan", "mcp-security", "prompt-injection", "sast", "aitmpl"],
    targetAgent: "Claude Code",
    isFeatured: true,
    isTrending: true,
    isRecent: false,
    popularityRank: 96,
    purpose:
      "Identify concrete, exploitable security flaws across both classic application code and modern AI/MCP agent integrations.",
    triggers: [
      "When asked to security-scan a repository, audit third-party SKILL.md files, or inspect MCP tool safety",
      "Before publishing AI plugins or deploying public API routes",
    ],
    instructions: [
      "Trace untrusted input sources (params, headers, imported files, scraped Markdown) through to sensitive sinks.",
      "Report only verifiable vulnerabilities with exact attack vector, realistic impact, and concrete fix.",
    ],
    workflows: [
      "Map entry points, file I/O, shell calls, and LLM tool bindings.",
      "Test validation gaps, privilege checks, and sanitization rules.",
      "Deliver concise fix patches and regression assertions.",
    ],
    examples: [
      "[CRITICAL] GitHub raw fetcher accepts non-GitHub hosts -> allowlist `github.com` / `raw.githubusercontent.com` + block private IPs.",
    ],
    guidelines: [
      "Adapted from davila7/claude-code-templates (aitmpl.com/skills, MIT License).",
    ],
    outputFormat:
      "Evidence-verified vulnerability list (Attack Vector, Impact, File:Line, Remediation Diff).",
  },
  {
    slug: "tailwind-patterns",
    logoKey: "tailwind-patterns",
    name: "Tailwind CSS v4 Patterns — Modern Utilities",
    description:
      "Applies Tailwind CSS v4 CSS-first `@theme` architecture, container queries (`@container`), optical spacing, dark/light tokens, and zero-bloat utility composition.",
    category: "Web & Frontend",
    uses: [
      "Configure Tailwind v4 `@theme` design tokens directly inside clean CSS without sprawling JS config bloat",
      "Use `@container` queries so reusable cards adapt automatically to narrow sidebars or wide grids",
      "Keep utility strings readable using semantic tokens and clean class extraction helpers (`cn`)",
    ],
    platforms: ["Claude Code", "Cursor", "Codex", "Universal"],
    tags: ["tailwind", "tailwind-v4", "css", "container-queries", "aitmpl"],
    targetAgent: "Claude Code",
    isFeatured: false,
    isTrending: false,
    isRecent: false,
    popularityRank: 94,
    purpose:
      "Write crisp, scalable Tailwind CSS v4 markup using native CSS custom properties, container queries, and clean responsive design tokens.",
    triggers: [
      "When authoring or upgrading Tailwind CSS v4 styles, `@theme` blocks, or responsive card components",
      "When simplifying messy breakpoint overrides into container-aware layouts",
    ],
    instructions: [
      "Bind colors, spacing, and typography through Tailwind `@theme` variables cleanly.",
      "Use `tabular-nums` on dynamic counters/prices and `text-balance` on multi-line headings.",
    ],
    workflows: [
      "Audit repeated class clusters and hardcoded arbitrary hex classes.",
      "Consolidate semantic theme tokens inside CSS `@theme`.",
      "Validate responsive grids across mobile, tablet, and desktop containers.",
    ],
    examples: [
      "Fixed viewport breakpoints on card inside sidebar -> `@container` + `@md:grid-cols-2`.",
    ],
    guidelines: [
      "Adapted from davila7/claude-code-templates (aitmpl.com/skills, MIT License).",
    ],
    outputFormat:
      "Clean Tailwind v4 `@theme` tokens and container-responsive component utility patterns.",
  },
  {
    slug: "senior-data-engineer",
    logoKey: "senior-data-engineer",
    name: "Senior Data Engineer — Pipelines & Lakehouse",
    description:
      "Architects idempotent ETL/ELT pipelines, dbt transformations, Apache Spark/DuckDB jobs, schema evolution contracts, and automated data quality checks.",
    category: "Data & Analytics",
    uses: [
      "Design incremental, idempotent batch and streaming pipelines safe for safe backfills and retries",
      "Partition & cluster warehouse tables cleanly across Parquet, Iceberg, BigQuery, Snowflake, or Postgres",
      "Add row-count, null-threshold, and freshness assertions directly in pipeline DAGs",
    ],
    platforms: ["Claude Code", "Cursor", "Codex", "Universal"],
    tags: ["data-engineering", "etl", "dbt", "sql", "pipelines", "aitmpl"],
    targetAgent: "Claude Code",
    isFeatured: false,
    isTrending: false,
    isRecent: false,
    popularityRank: 93,
    purpose:
      "Eliminate silent pipeline corruption and runaway warehouse costs with idempotent incremental models and explicit schema contracts.",
    triggers: [
      "When building ETL/ELT workflows, dbt models, DuckDB/Spark scripts, or analytics tables",
      "When tuning slow warehouse aggregations or backfill logic",
    ],
    instructions: [
      "Ensure every pipeline run is idempotent for a given partition date window.",
      "Validate upstream schema and null constraints before overwriting downstream mart tables.",
    ],
    workflows: [
      "Define bronze/silver/gold layers and partition keys.",
      "Implement incremental MERGE / partition overwrite logic.",
      "Attach automated data quality tests before downstream publish.",
    ],
    examples: [
      "Daily append job duplicating retries -> partitioned idempotent MERGE keyed by event_id.",
    ],
    guidelines: [
      "Adapted from davila7/claude-code-templates (aitmpl.com/skills, MIT License).",
    ],
    outputFormat:
      "Idempotent pipeline architecture, partitioned SQL/dbt transformations, and data quality gates.",
  },
  {
    slug: "docker-expert",
    logoKey: "docker-expert",
    name: "Docker Expert — Lean Multi-Stage Containers",
    description:
      "Crafts tiny, fast-building multi-stage Dockerfiles, non-root hardened runtime images, BuildKit cache mounts, and resilient Docker Compose healthcheck stacks.",
    category: "DevOps & Cloud",
    uses: [
      "Shrink multi-gigabyte Node/Python/Go images into minimal multi-stage production builds with `.dockerignore`",
      "Speed up CI rebuilds cleanly using dependency layer ordering and BuildKit cache mounts",
      "Run containers cleanly as non-root users with tini/init signal handling and Compose readiness healthchecks",
    ],
    platforms: ["Claude Code", "Cursor", "Codex", "Universal"],
    tags: ["docker", "containers", "multi-stage", "devops", "aitmpl"],
    targetAgent: "Claude Code",
    isFeatured: false,
    isTrending: false,
    isRecent: true,
    popularityRank: 94,
    purpose:
      "Produce small, secure, reproducible container images and local/production Compose topologies that boot reliably and handle SIGTERM cleanly.",
    triggers: [
      "When writing or optimizing Dockerfiles, `.dockerignore`, or `docker-compose.yml` stacks",
      "When shrinking image size, fixing cold rebuilds, or running non-root hardened images",
    ],
    instructions: [
      "Always pair a strict `.dockerignore` (excluding `node_modules`, `.git`, `.env`, logs) with multi-stage builds.",
      "Copy package manifests before source code so dependency installation caches cleanly.",
      "Switch to non-root `USER` before runtime `CMD` and never bake runtime secrets into `ARG`/`ENV` layers.",
    ],
    workflows: [
      "Audit base image size and build context bloat.",
      "Split builder vs minimal runtime stage (standalone/distroless/alpine).",
      "Verify healthchecks, non-root execution, and clean SIGTERM shutdown.",
    ],
    examples: [
      "1.4GB Next.js image -> Next standalone + multi-stage slim runner under 180MB running as non-root.",
    ],
    guidelines: [
      "Adapted from davila7/claude-code-templates (aitmpl.com/skills, MIT License).",
    ],
    outputFormat:
      "Multi-stage Dockerfile, `.dockerignore`, and hardened Compose service definition.",
  },
  {
    slug: "agent-development",
    logoKey: "agent-development",
    name: "Agent Development — Autonomous Workflows",
    description:
      "Architects reliable AI agents, subagent roles, crisp trigger descriptions, bounded tool schemas, and structured verification steps for Claude Code & SDK agents.",
    category: "Automation",
    uses: [
      "Write sharp trigger conditions, input/output contracts, and tool-use guardrails for subagents and skills",
      "Prevent infinite loops, tool hallucination, and bloated context consumption via clean delegation boundaries",
      "Design deterministic fallback routing, evaluation harnesses, and safe human-in-the-loop checkpoints",
    ],
    platforms: ["Claude Code", "Cursor", "Codex", "Claude", "Universal"],
    tags: ["agents", "subagents", "automation", "tool-use", "aitmpl"],
    targetAgent: "Claude Code",
    isFeatured: false,
    isTrending: true,
    isRecent: false,
    popularityRank: 95,
    purpose:
      "Turn brittle mega-prompts into reliable, testable AI agents with sharp triggering triggers, narrow tool scopes, and predictable outputs.",
    triggers: [
      "When creating subagents, agentic workflows, SKILL.md trigger rules, or multi-agent pipelines",
      "When debugging why an AI agent ignores instructions or loops unnecessarily",
    ],
    instructions: [
      "Keep agent responsibilities narrowly scoped with concrete triggering phrases and clear stop criteria.",
      "Validate tool inputs strictly and require verifiable check outputs before declaring completion.",
    ],
    workflows: [
      "Define agent role, allowed tools, and stop invariants.",
      "Craft unambiguous trigger descriptions and concise procedural instructions.",
      "Test triggering accuracy and failure recovery on adversarial prompts.",
    ],
    examples: [
      "Monolithic assistant -> Coordinator + read-only Researcher subagent + scoped Verifier.",
    ],
    guidelines: [
      "Adapted from davila7/claude-code-templates (aitmpl.com/skills, MIT License).",
    ],
    outputFormat:
      "Scoped agent/skill frontmatter, tool boundaries, procedural prompt, and eval test cases.",
  },
  {
    slug: "systematic-debugging",
    logoKey: "systematic-debugging",
    name: "Systematic Debugging — Root-Cause First",
    description:
      "Stops guess-and-patch thrashing using a disciplined four-phase protocol: reproduce & investigate, isolate diffs, test one hypothesis cleanly, and lock a failing regression test.",
    category: "Testing & QA",
    uses: [
      "Investigate logs, stack traces, and recent working commits systematically before touching any line of code",
      "Test one falsifiable root-cause hypothesis at a time instead of stacking blind speculative edits",
      "Stop and question architectural assumptions if multiple fixes fail rather than digging deeper",
    ],
    platforms: ["Claude Code", "Cursor", "Codex", "Claude", "Universal"],
    tags: ["debugging", "root-cause", "diagnostics", "testing", "aitmpl"],
    targetAgent: "Claude Code",
    isFeatured: false,
    isTrending: true,
    isRecent: false,
    popularityRank: 96,
    purpose:
      "Resolve flaky bugs, crashes, CI failures, and performance regressions permanently by proving root cause before writing the fix.",
    triggers: [
      "Whenever debugging failing tests, build/CI errors, runtime exceptions, hangs, or unexpected UI regressions",
      "Before proposing any quick workaround on broken behavior",
    ],
    instructions: [
      "Reproduce reliably and gather actual runtime state/logs before forming a theory.",
      "Compare failing state against the nearest working baseline (`git log` / minimal repro).",
      "Write or run a targeted failing test confirming the root cause first, apply the minimal fix, then verify full suite pass.",
    ],
    workflows: [
      "Phase 1: Capture exact symptom & reproduce.",
      "Phase 2: Narrow scope via binary isolation / state inspection.",
      "Phase 3: Confirm single hypothesis -> minimal patch.",
      "Phase 4: Add permanent regression test.",
    ],
    examples: [
      "Intermittent modal crash -> trace unmount race -> verify reproduction -> guard cleanup + regression test.",
    ],
    guidelines: [
      "Adapted from davila7/claude-code-templates (aitmpl.com/skills, MIT License).",
    ],
    outputFormat:
      "Verified root-cause trace, minimal targeted patch, and passing regression check.",
  },
  {
    slug: "api-security-best-practices",
    logoKey: "api-security-best-practices",
    name: "API Security Best Practices — Auth & Rate Limits",
    description:
      "Protects REST and GraphQL endpoints via strict JWT/session hygiene, RBAC ownership verification, payload bounds, CSRF/CORS discipline, and sliding-window rate limits.",
    category: "Security",
    uses: [
      "Implement strict resource-ownership authorization on every route (`tenant_id` / `user_id` bound server-side)",
      "Add bounded request size checks, sliding-window rate limiters, and strict schema validation",
      "Harden CORS origins, HttpOnly SameSite cookies, and webhook replay protection",
    ],
    platforms: ["Claude Code", "Cursor", "Codex", "Universal"],
    tags: ["api-security", "rate-limiting", "authz", "cors", "aitmpl"],
    targetAgent: "Claude Code",
    isFeatured: false,
    isTrending: false,
    isRecent: true,
    popularityRank: 95,
    purpose:
      "Prevent broken object-level authorization (BOLA/IDOR), brute-force abuse, and payload attacks across public and internal APIs.",
    triggers: [
      "When creating API endpoints, auth middleware, public rate-limited forms, or webhook handlers",
      "When auditing API routes before production launch",
    ],
    instructions: [
      "Authenticate and check resource ownership at the top of every mutating or private GET route.",
      "Reject oversized request bodies cleanly and use explicit allowlisted fields (never blind object spread into DB updates).",
    ],
    workflows: [
      "Map endpoint auth, role scopes, and payload caps.",
      "Enforce rate-limit middleware and explicit allowlist validation.",
      "Verify 401/403/429 responses via automated security tests.",
    ],
    examples: [
      "Blind `await db.update(req.body)` -> allowlisted Zod `.pick(...)` fields + ownership `WHERE user_id = auth.uid()`.",
    ],
    guidelines: [
      "Adapted from davila7/claude-code-templates (aitmpl.com/skills, MIT License).",
    ],
    outputFormat:
      "Hardened route security checklist, allowlist schema validation, and rate-limit configuration.",
  },
  {
    slug: "nextjs-best-practices",
    logoKey: "nextjs-best-practices",
    name: "Next.js Best Practices — App Router Mastery",
    description:
      "Architects Next.js App Router applications with clean Server/Client boundaries, granular Suspense streaming, safe Route Handlers, SEO metadata, and caching rules.",
    category: "Web & Frontend",
    uses: [
      "Keep layouts and data loaders cleanly in React Server Components while pushing `'use client'` to interactive leaves",
      "Configure App Router `generateMetadata`, sitemap/robots builders, Suspense boundaries, and `next/image` cleanly",
      "Avoid accidental client bundling of server secrets, `dynamic = 'force-dynamic'` leaks, and hydration mismatches",
    ],
    platforms: ["Claude Code", "Cursor", "Codex", "Claude", "Universal"],
    tags: ["nextjs", "app-router", "rsc", "ssr", "seo", "aitmpl"],
    targetAgent: "Claude Code",
    isFeatured: false,
    isTrending: true,
    isRecent: false,
    popularityRank: 95,
    purpose:
      "Leverage Next.js App Router streaming, static/dynamic rendering semantics, and Server Components cleanly without hydration or caching bugs.",
    triggers: [
      "When structuring Next.js App Router pages, route handlers, layouts, caching, or SEO metadata",
      "When fixing hydration errors or shrinking oversized client bundles",
    ],
    instructions: [
      "Verify async Server Components pass only serializable plain JSON props down to Client Components.",
      "Wrap `useSearchParams()` inside `<Suspense>` cleanly to keep static prerendering healthy.",
      "Never import server-only database/secret modules inside `'use client'` files.",
    ],
    workflows: [
      "Audit Server vs Client component tree boundaries.",
      "Optimize data fetching, caching revalidation, and Suspense fallbacks.",
      "Run `next build` and confirm clean route table + zero hydration warnings.",
    ],
    examples: [
      "Client wrapper fetching initial catalog via useEffect -> pass SSR initialCatalog from async Server Component.",
    ],
    guidelines: [
      "Adapted from davila7/claude-code-templates (aitmpl.com/skills, MIT License).",
    ],
    outputFormat:
      "Next.js App Router structural refactoring plan with verified `next build` route hygiene.",
  },
  {
    slug: "writing-plans",
    logoKey: "writing-plans",
    name: "Writing Plans — Crisp Implementation Specs",
    description:
      "Breaks complex multi-file engineering initiatives into ordered, verifiable step-by-step plans naming exact file paths, schema changes, edge cases, and verification gates.",
    category: "Productivity",
    uses: [
      "Translate multi-component feature requests into concrete file-by-file execution checklists before coding",
      "Identify prerequisite migrations, shared helper extractions, and breaking-change risks upfront",
      "Attach exact test commands and acceptance criteria cleanly to every planned milestone",
    ],
    platforms: ["Claude Code", "Cursor", "Codex", "ChatGPT", "Universal"],
    tags: ["planning", "specs", "roadmap", "architecture", "aitmpl"],
    targetAgent: "Claude Code",
    isFeatured: false,
    isTrending: false,
    isRecent: true,
    popularityRank: 94,
    purpose:
      "Eliminate scattered trial-and-error edits on larger features by laying down a clean, verified engineering plan first.",
    triggers: [
      "Before implementing multi-file features, database migrations, or large UI overhauls",
      "When turning an approved concept into actionable developer tasks",
    ],
    instructions: [
      "Reference verified existing file paths and symbols rather than inventing names.",
      "Sequence database/contract updates first, core logic second, UI wiring third, and verification checks last.",
    ],
    workflows: [
      "Inspect existing code touchpoints cleanly.",
      "Draft ordered 3-8 step build sequence with concrete verification commands.",
      "Confirm scope boundaries before writing code.",
    ],
    examples: [
      "Multi-source catalog import -> 1. Seed schema, 2. Catalog merge + sort, 3. UI pills, 4. Core tests + Chrome verify.",
    ],
    guidelines: [
      "Adapted from davila7/claude-code-templates (aitmpl.com/skills, MIT License).",
    ],
    outputFormat:
      "Ordered file-level implementation plan with dependency ordering and test verification steps.",
  },
  {
    slug: "product-manager-toolkit",
    logoKey: "product-manager-toolkit",
    name: "Product Manager Toolkit — PRDs & RICE Prioritization",
    description:
      "Equips product builders with structured RICE scoring matrices, crisp 1-page PRDs, customer interview synthesis, clear acceptance criteria, and launch prioritization.",
    category: "Business & Strategy",
    uses: [
      "Score competing roadmap initiatives objectively using Reach, Impact, Confidence, and Effort (RICE)",
      "Draft sharp 1-page PRDs anchored on user problems, non-goals, measurable metrics, and edge cases",
      "Synthesize chaotic user feedback into clear ranked product bets and GTM launch checklists",
    ],
    platforms: ["Claude Code", "Claude", "ChatGPT", "Gemini", "Universal"],
    tags: ["product-management", "prd", "rice", "strategy", "aitmpl"],
    targetAgent: "ChatGPT",
    isFeatured: false,
    isTrending: false,
    isRecent: true,
    popularityRank: 93,
    purpose:
      "Sharpen product decisions by replacing vague wishlists with crisp problem framing, scoped PRDs, explicit non-goals, and clear success metrics.",
    triggers: [
      "When prioritizing roadmap backlogs, drafting PRDs, or synthesizing user discovery interviews",
      "When scoping an MVP cleanly to ship fast without feature bloat",
    ],
    instructions: [
      "Include an explicit 'Out of Scope / Non-Goals' section in every PRD to prevent scope creep.",
      "Define verifiable acceptance criteria and success metrics tied directly to user behavior.",
    ],
    workflows: [
      "Clarify target user segment and core pain point.",
      "Rank candidate features with transparent RICE rationale.",
      "Produce concise PRD, acceptance criteria, and rollout milestones.",
    ],
    examples: [
      "Feature backlog of 12 ideas -> ranked RICE table + sharp 1-page PRD for #1 priority.",
    ],
    guidelines: [
      "Adapted from davila7/claude-code-templates (aitmpl.com/skills, MIT License).",
    ],
    outputFormat:
      "RICE prioritization scorecard plus structured 1-page PRD with Non-Goals and acceptance criteria.",
  },
];
