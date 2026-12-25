import type { LibraryPrompt } from "../../types/prompt-library.ts";

/**
 * Extended Skillwick Flagship Collection — focused on high-demand creator &
 * builder domains: Web Development, UI/UX & Motion, Image Generation,
 * Video & Motion (Veo/Sora/Runway), AI Agents & Automation, and Career.
 */
export const FLAGSHIP_EXTRA_PROMPTS: LibraryPrompt[] = [
  // =========================================================================
  // WEB DEVELOPMENT (4)
  // =========================================================================
  {
    id: "sw-nextjs-fullstack-feature",
    slug: "nextjs-fullstack-feature",
    title: "Next.js App Router Full-Stack Feature Builder",
    summary:
      "Architects a clean Server/Client component split, Zod-validated Route Handler, loading skeleton, and error state.",
    category: "web-dev",
    llms: ["claude", "chatgpt", "deepseek", "copilot", "gemini"],
    primaryLlm: "claude",
    tools: ["code-agent", "artifacts"],
    tags: ["web-dev", "nextjs", "react", "fullstack"],
    difficulty: "Expert",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: true,
    isTrending: true,
    popularity: 99,
    estimatedTokens: 190,
    studioPlatform: "claude",
    studioCategory: "Software Engineering",
    proTip:
      "List your existing design tokens or component folder path so the generated code plugs straight into your repo.",
    variables: [
      {
        key: "feature",
        label: "Feature to Build",
        placeholder: "e.g., Team billing settings with invoice table & cancel modal",
        defaultValue: "Saved prompt collections with drag-to-reorder and shareable links",
      },
      {
        key: "stack",
        label: "Stack & Styling",
        placeholder: "e.g., Next.js 16, TypeScript, Tailwind v4, Supabase",
        defaultValue: "Next.js App Router, TypeScript, Tailwind CSS v4, Supabase",
      },
    ],
    prompt: `Act as a senior full-stack web engineer building **{{feature}}** with **{{stack}}**.

## Architecture Requirements
1. Keep Server Components strictly for metadata and initial data loading; push browser state into small, focused Client Components.
2. Validate every API input with strict Zod schemas, enforce auth checks before mutations, and return predictable HTTP status codes (400 / 401 / 429 / 500).
3. Include real **loading skeletons**, **empty states**, and **inline error recovery** — no bare spinners or silent catch blocks.
4. Ensure responsive mobile/desktop layout, semantic HTML, keyboard navigation, and zero TypeScript \`any\`.

## Output Format
- File tree showing exact paths to create/update.
- Complete production-ready code for the API route, types, Server shell, and Client interactive view.
- Quick verification checklist (happy path, empty state, validation failure, mobile viewport).`,
  },
  {
    id: "sw-landing-page-code",
    slug: "landing-page-code",
    title: "Production Editorial Landing Page Builder",
    summary:
      "Generates a crisp, high-converting SaaS landing page in React + Tailwind with zero AI-template clutter or bloat.",
    category: "web-dev",
    llms: ["claude", "gemini", "chatgpt", "copilot"],
    primaryLlm: "claude",
    tools: ["artifacts", "ui-motion", "code-agent"],
    tags: ["web-dev", "landing-page", "tailwind", "frontend"],
    difficulty: "Pro",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: true,
    isTrending: true,
    popularity: 97,
    estimatedTokens: 180,
    studioPlatform: "claude",
    studioCategory: "Software Engineering",
    proTip:
      "For the cleanest result, lock 1 accent color and explicitly ban nested gradient cards.",
    variables: [
      {
        key: "brand",
        label: "Product Name & One-Liner",
        placeholder: "e.g., Pulse — instant uptime monitoring for indie devs",
        defaultValue: "Skillwick — structured prompt & AI skill studio",
      },
      {
        key: "palette",
        label: "Theme & Accent Color",
        placeholder: "e.g., Obsidian dark mode with warm orange accent",
        defaultValue: "Obsidian dark (#07090B), charcoal surfaces (#0E1216), orange accent (#EA580C)",
      },
    ],
    prompt: `Build a refined, production-ready React + Tailwind CSS landing page for **{{brand}}**.

## Visual Discipline
- Theme: {{palette}}
- Editorial craft inspired by Linear, Raycast, and Stripe — disciplined spacing, crisp hairline borders, generous negative space, tabular-nums metrics.
- Ban cliché purple neon blobs, rainbow gradients, and repetitive boxed cards.

## Required Sections
1. Minimal sticky header (logo, 4 nav links, 1 primary CTA).
2. Hero section: sharp value proposition (≤ 9 words), crisp subheadline, primary & secondary CTAs, and an interactive product preview window.
3. 3-step "How It Works" flow with realistic copy.
4. Feature showcase with alternating visual emphasis (zero wall-of-text).
5. Clean 3-column pricing table with recommended tier callout.
6. Compact footer with structured links.

Deliver a single clean, responsive, accessible component with real copy (zero Lorem Ipsum).`,
  },
  {
    id: "sw-web-perf-cwv-audit",
    slug: "web-perf-cwv-audit",
    title: "Core Web Vitals & 60fps Performance Auditor",
    summary:
      "Pinpoints LCP, INP, CLS, hydration, and scroll-jank bottlenecks with surgical React/CSS/Next.js fixes.",
    category: "web-dev",
    llms: ["deepseek", "claude", "chatgpt", "gemini"],
    primaryLlm: "deepseek",
    tools: ["code-agent", "extended-thinking"],
    tags: ["web-dev", "performance", "cwv", "optimization"],
    difficulty: "Expert",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: false,
    isTrending: false,
    popularity: 92,
    estimatedTokens: 160,
    studioPlatform: "deepseek",
    studioCategory: "Software Engineering",
    proTip:
      "Include Lighthouse numbers or the slow interaction (e.g., scroll lag on laptop, slow search typing).",
    variables: [
      {
        key: "symptoms",
        label: "Observed Slowness / Metrics",
        placeholder: "e.g., LCP 4.2s on mobile, typing lag in filter input",
        defaultValue: "LCP 3.8s on mobile, scroll stutter on sections with animations",
      },
      {
        key: "snippet",
        label: "Relevant Component / Config",
        placeholder: "Paste page/component code or next.config...",
        multiline: true,
      },
    ],
    prompt: `Act as a web performance engineer specializing in Core Web Vitals (LCP, INP, CLS) and 60fps compositor rendering.

## Symptoms
{{symptoms}}

## Code / Context
\`\`\`
{{snippet}}
\`\`\`

## Deliverables
1. **Top 5 Bottlenecks** ranked by user-perceived impact.
2. **Concrete Fixes** (bundle splitting, dynamic imports, \`transform/opacity\`-only animations, image sizing, memoization, \`content-visibility\`).
3. **Before vs After Code Snippets** for the highest-impact fixes.
4. **Measurement Plan**: Exact Lighthouse / DevTools Performance checks to prove the win.`,
  },
  {
    id: "sw-tailwind-responsive-refactor",
    slug: "tailwind-responsive-refactor",
    title: "Responsive Mobile-First Layout Refactor",
    summary:
      "Fixes overflow, cramped spacing, awkward breakpoints, and tiny tap targets across mobile, tablet, and desktop.",
    category: "web-dev",
    llms: ["claude", "chatgpt", "copilot", "gemini"],
    primaryLlm: "claude",
    tools: ["ui-motion", "code-agent"],
    tags: ["web-dev", "tailwind", "responsive", "mobile"],
    difficulty: "Starter",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: false,
    isTrending: false,
    popularity: 90,
    estimatedTokens: 135,
    studioPlatform: "claude",
    studioCategory: "Software Engineering",
    proTip:
      "Mention the exact viewport widths that look awkward (e.g., 375px phone vs 1024px laptop).",
    variables: [
      {
        key: "layout_issue",
        label: "Layout Issue",
        placeholder: "Describe what overlaps, cramps, or wraps poorly",
        defaultValue: "Filter pills crowd each other on laptop and overflow horizontally on phone",
      },
      {
        key: "markup",
        label: "Current JSX / HTML",
        placeholder: "Paste the component markup here...",
        multiline: true,
      },
    ],
    prompt: `Refactor the JSX/Tailwind markup below so it feels calm, spacious, and balanced across **375px mobile**, **768px tablet**, **1024px laptop**, and **1440px desktop**.

## Reported Issue
{{layout_issue}}

## Rules
- Ensure ≥ 44px touch targets on mobile interactive controls.
- Eliminate unintended horizontal scroll and cramped button clusters.
- Maintain generous vertical rhythm and clear hierarchy between primary and secondary controls.
- Keep diffs minimal and semantic.

## Markup
\`\`\`tsx
{{markup}}
\`\`\``,
  },

  // =========================================================================
  // UI & UX DESIGN (1 extra to join 3 updated -> 4 total)
  // =========================================================================
  {
    id: "sw-micro-interaction-spec",
    slug: "micro-interaction-spec",
    title: "Motion & Micro-Interaction Choreography Spec",
    summary:
      "Designs restrained 60fps easing, spring physics, hover states, and reduced-motion fallbacks for Framer Motion/CSS.",
    category: "ui-design",
    llms: ["claude", "gemini", "chatgpt"],
    primaryLlm: "claude",
    tools: ["ui-motion", "artifacts"],
    tags: ["ui-design", "motion", "framer-motion", "animation"],
    difficulty: "Pro",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: false,
    isTrending: true,
    popularity: 93,
    estimatedTokens: 150,
    studioPlatform: "claude",
    studioCategory: "Product & Design",
    proTip:
      "Animate only `transform` and `opacity` — never `width`, `height`, `top`, or heavy blur filters on scroll.",
    variables: [
      {
        key: "component",
        label: "Component / Interaction",
        placeholder: "e.g., Command palette modal, filter pills, card hover",
        defaultValue: "Tabbed prompt library filter bar and detail preview drawer",
      },
      {
        key: "feel",
        label: "Desired Motion Feel",
        placeholder: "e.g., Crisp mechanical precision, calm editorial ease",
        defaultValue: "Calm, crisp, precision-instrument feel (no bouncy gimmicks)",
      },
    ],
    prompt: `Act as a senior interaction & motion designer writing an implementation-ready choreography spec for **{{component}}**.

## Feel
{{feel}}

## Deliverables
1. **Motion Table**: Trigger | Properties Animated | Duration | Easing / Spring | Exit Behavior.
2. **Signature Easing Curve & Spring Constants** (CSS \`cubic-bezier\` + Framer Motion config).
3. **Reduced-Motion Accessibility Rule** (\`prefers-reduced-motion\`).
4. **Runnable Snippet** using GPU-composited \`transform\` and \`opacity\` only.`,
  },

  // =========================================================================
  // IMAGE GENERATION (3 extra to join 3 updated -> 6 total flagship!)
  // =========================================================================
  {
    id: "sw-editorial-portrait-photo",
    slug: "editorial-portrait-photo",
    title: "Cinematic Editorial Portrait Prompt",
    summary:
      "Generates lifelike magazine-grade portraits with natural skin texture, directional window light, and 85mm optics.",
    category: "image",
    llms: ["image-models", "chatgpt", "gemini", "grok"],
    primaryLlm: "image-models",
    tools: ["image-gen"],
    tags: ["image", "portrait", "editorial", "photography"],
    difficulty: "Pro",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: true,
    isTrending: true,
    popularity: 96,
    estimatedTokens: 135,
    studioPlatform: "chatgpt",
    studioCategory: "Product & Design",
    proTip:
      "Describe subtle imperfections (flyaway hairs, natural pores, slight film grain) to avoid the artificial glossy AI look.",
    variables: [
      {
        key: "subject",
        label: "Subject & Expression",
        placeholder: "e.g., Thoughtful software founder in her 30s wearing dark knit",
        defaultValue: "Calm architect in their early 30s wearing a charcoal merino sweater",
      },
      {
        key: "setting",
        label: "Location & Light",
        placeholder: "e.g., Sunlit brutalist studio loft, soft window light",
        defaultValue: "Minimalist studio with soft diffused north-facing window light and concrete wall",
      },
      {
        key: "aspect",
        label: "Aspect Ratio",
        placeholder: "4:5, 3:4, 16:9",
        defaultValue: "4:5",
      },
    ],
    prompt: `Candid editorial magazine portrait of {{subject}}, photographed in {{setting}}. Natural relaxed posture, genuine understated gaze slightly off-camera. Shot on Kodak Portra 400 look, 85mm prime lens at f/2.0, razor-sharp focus on the eyes with creamy background falloff. True skin texture with fine natural detail, realistic fabric weave, soft directional key light with deep gentle shadow side, subtle organic film grain. Zero studio over-retouching, no plastic sheen, no watermarks, no text. Aspect ratio {{aspect}}.`,
  },
  {
    id: "sw-saas-poster-thumbnail",
    slug: "saas-poster-thumbnail",
    title: "High-CTR YouTube Thumbnail & Poster Art Prompt",
    summary:
      "Builds bold focal-point compositions with clean negative space for crisp headline overlays and instant scroll-stop.",
    category: "image",
    llms: ["image-models", "chatgpt", "gemini"],
    primaryLlm: "image-models",
    tools: ["image-gen"],
    tags: ["image", "thumbnail", "poster", "youtube"],
    difficulty: "Starter",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: false,
    isTrending: true,
    popularity: 93,
    estimatedTokens: 120,
    studioPlatform: "chatgpt",
    studioCategory: "Product & Design",
    proTip:
      "Leave one clean side of the frame dark/uncluttered and add your final headline text in Figma or Canva for razor-sharp typography.",
    variables: [
      {
        key: "topic",
        label: "Core Subject / Hook",
        placeholder: "e.g., Glowing glass microchip splitting into holographic code",
        defaultValue: "Sleek matte-black laptop projecting a luminous amber wireframe globe",
      },
      {
        key: "accent",
        label: "Accent Contrast Color",
        placeholder: "e.g., Electric amber-orange on deep obsidian",
        defaultValue: "Crisp burnt orange #EA580C rim light against deep matte obsidian",
      },
    ],
    prompt: `High-impact editorial poster composition for a tech video thumbnail featuring {{topic}}. Strong rule-of-thirds placement on the right 60% of the frame, leaving clean uncluttered negative space on the left 40% for bold headline typography. Dramatic {{accent}} contrast lighting, razor-sharp focal detail, tactile brushed metal and frosted glass textures, subtle depth haze. Zero baked-in text, zero logos, zero cluttered floating icons, 16:9 widescreen framing.`,
  },
  {
    id: "sw-minimal-app-icon-prompt",
    slug: "minimal-app-icon-prompt",
    title: "Apple-Style Minimal 3D App Icon & Logo Prompt",
    summary:
      "Crafts iconic, symmetrical rounded-square app icons legible at 16px with refined depth and zero visual noise.",
    category: "image",
    llms: ["image-models", "chatgpt", "gemini"],
    primaryLlm: "image-models",
    tools: ["image-gen"],
    tags: ["image", "icon", "logo", "3d"],
    difficulty: "Starter",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: false,
    isTrending: false,
    popularity: 91,
    estimatedTokens: 115,
    studioPlatform: "chatgpt",
    studioCategory: "Product & Design",
    proTip:
      "Single geometric metaphors beat intricate scenes every time when shrunk down to a phone dock or favicon.",
    variables: [
      {
        key: "metaphor",
        label: "Symbol / Visual Metaphor",
        placeholder: "e.g., Abstract layered spark wick formed from two crisp arcs",
        defaultValue: "Minimal geometric folded prism emitting a warm subtle spark",
      },
      {
        key: "surface",
        label: "Background Material",
        placeholder: "e.g., Deep anodized graphite squircle",
        defaultValue: "Matte anodized obsidian squircle with soft brushed aluminum bevel",
      },
    ],
    prompt: `Minimalist macOS/iOS app icon design featuring a single crisp symbol: {{metaphor}}, centered inside {{surface}}. Refined soft studio top-left key light casting subtle micro-shadows and crisp edge highlights. Balanced optical centering, generous inner padding, clean iconic silhouette immediately recognizable at small 24px size. Strict 2-color palette, zero text, zero busy background textures, isolated centered 1:1 square presentation.`,
  },

  // =========================================================================
  // VIDEO & MOTION (4 brand-new flagship!)
  // =========================================================================
  {
    id: "sw-veo-sora-cinematic-shot",
    slug: "veo-sora-cinematic-shot",
    title: "Veo / Sora / Runway Cinematic Shot Prompt",
    summary:
      "Directs AI video generators with exact camera rig movement, subject continuity, lighting shifts, pacing, and audio cues.",
    category: "video",
    llms: ["video-models", "gemini", "chatgpt"],
    primaryLlm: "video-models",
    tools: ["video-script"],
    tags: ["video", "veo", "sora", "runway"],
    difficulty: "Expert",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: true,
    isTrending: true,
    popularity: 98,
    estimatedTokens: 155,
    studioPlatform: "gemini",
    studioCategory: "Content & Writing",
    proTip:
      "Use ONE continuous camera move per clip (e.g., slow dolly-in) — stacking 3 moves causes morphing artifacts.",
    variables: [
      {
        key: "scene",
        label: "Subject & Action",
        placeholder: "e.g., Designer sketching at dusk as city lights softly flicker on",
        defaultValue: "Engineer standing beside floor-to-ceiling rain-streaked glass overlooking neon city lights at dusk",
      },
      {
        key: "camera_move",
        label: "Camera Movement",
        placeholder: "e.g., Slow stabilized dolly-in from medium-wide to close-up",
        defaultValue: "Slow stabilized push-in dolly shot transitioning from medium-wide to intimate close-up",
      },
      {
        key: "audio_mood",
        label: "Ambient Sound / Audio",
        placeholder: "e.g., Soft rain on glass, distant muffled city hum, subtle piano",
        defaultValue: "Soft pattering rain on glass, distant muted city ambiance, low warm analog synth swell",
      },
    ],
    prompt: `Cinematic 8-second single-take shot (4K, 24fps, anamorphic 35mm lens look).

- **Subject & Action**: {{scene}}. Subtle realistic micro-motion (breathing, natural blinking, drifting atmospheric particles).
- **Camera Direction**: {{camera_move}}. Smooth gimbal precision, shallow depth of field with natural focus rack onto the subject.
- **Lighting & Color**: Deep moody obsidian shadows balanced against soft warm amber practical highlights and crisp cool window fill. Grounded filmic contrast, zero neon clipping.
- **Physics & Consistency**: Maintain locked identity, wardrobe, and architecture across all frames. Zero sudden jumps, zero morphing artifacts, zero on-screen text.
- **Audio Bed**: {{audio_mood}}.`,
  },
  {
    id: "sw-viral-shorts-script",
    slug: "viral-shorts-script",
    title: "60-Second Faceless Shorts / Reels Script & Visuals",
    summary:
      "Writes a retention-engineered vertical video script with 3-second hook, visual B-roll beats, pacing, and loop ending.",
    category: "video",
    llms: ["video-models", "claude", "chatgpt", "gemini"],
    primaryLlm: "video-models",
    tools: ["video-script", "writing-voice"],
    tags: ["video", "shorts", "reels", "script"],
    difficulty: "Pro",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: true,
    isTrending: true,
    popularity: 96,
    estimatedTokens: 165,
    studioPlatform: "gemini",
    studioCategory: "Content & Writing",
    proTip:
      "Cut every opening greeting ('Hey guys!'). Open directly on the sharpest curiosity gap or surprising fact.",
    variables: [
      {
        key: "topic",
        label: "Video Topic",
        placeholder: "e.g., Why 90% of AI prompts return generic answers",
        defaultValue: "Why a 3-line prompt fix makes Claude & ChatGPT 5x smarter",
      },
      {
        key: "style",
        label: "Visual Style",
        placeholder: "e.g., Fast 3D motion graphics / minimalist dark screen demos",
        defaultValue: "Crisp dark-mode screen demos mixed with kinetic 3D explainer cuts",
      },
    ],
    prompt: `Act as a short-form video showrunner producing a tight **55-second vertical Short / Reel** on: **{{topic}}**.

## Visual Style
{{style}}

## Structure Rules
- **0–3s Hook**: Open immediately with tension, contrast, or a bold claim (zero fluff intro).
- Change visual framing or motion graphic every **2–3 seconds** to hold retention.
- Keep spoken narration crisp (~135–150 words total, natural conversational rhythm).
- End with a seamless **loop sentence** connecting back to the opening hook.

## Output Table
Timecode | Spoken Narration | On-Screen Text (≤ 4 words) | Visual / B-Roll / AI Video Prompt | Sound FX Cue.`,
  },
  {
    id: "sw-product-launch-trailer",
    slug: "product-launch-trailer",
    title: "SaaS Product Launch Film Storyboard (30–45s)",
    summary:
      "Plans an Apple/Linear-style launch video with crisp scene beats, motion UI shots, kinetic copy, and sound design.",
    category: "video",
    llms: ["video-models", "claude", "gemini", "chatgpt"],
    primaryLlm: "video-models",
    tools: ["video-script", "ui-motion"],
    tags: ["video", "launch", "storyboard", "saas"],
    difficulty: "Pro",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: false,
    isTrending: false,
    popularity: 92,
    estimatedTokens: 155,
    studioPlatform: "gemini",
    studioCategory: "Content & Writing",
    proTip:
      "Show 1 magical UI transformation per 5-second beat rather than cramming every feature into the trailer.",
    variables: [
      {
        key: "product",
        label: "Product & Signature Moment",
        placeholder: "What is the wow transformation users see?",
        defaultValue: "Skillwick Studio transforming a 5-word note into a structured multi-LLM prompt",
      },
      {
        key: "duration",
        label: "Target Duration",
        placeholder: "e.g., 30s, 45s, 60s",
        defaultValue: "35 seconds",
      },
    ],
    prompt: `Act as a creative director crafting a **{{duration}}** Apple/Linear-style launch trailer storyboard for **{{product}}**.

## Deliver
1. **Creative Direction** (pacing curve, typography motion, sound design arc).
2. **6–8 Scene Storyboard Table**: Shot # | Duration | Visual / UI Animation | On-Screen Kinetic Copy | Music / SFX Hit.
3. **Opening Hook (0–3s)** and **Final Hero End-Card** (logo reveal + URL + CTA).
4. **3 Ready-to-Paste AI B-Roll Prompts** for key atmospheric transitions.`,
  },
  {
    id: "sw-video-camera-glossary-director",
    slug: "video-camera-glossary-director",
    title: "Multi-Shot Scene Consistency Director",
    summary:
      "Turns one story idea into 5 visually locked shots with shared style tokens, lenses, and seamless match cuts.",
    category: "video",
    llms: ["video-models", "image-models", "gemini", "chatgpt"],
    primaryLlm: "video-models",
    tools: ["video-script", "image-gen"],
    tags: ["video", "storyboard", "consistency", "cinema"],
    difficulty: "Expert",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: false,
    isTrending: false,
    popularity: 90,
    estimatedTokens: 145,
    studioPlatform: "gemini",
    studioCategory: "Content & Writing",
    proTip:
      "Lock a shared `Style Anchor` line verbatim across every shot so Veo/Runway/Kling preserves color grading and wardrobe.",
    variables: [
      {
        key: "story_beat",
        label: "Story Concept",
        placeholder: "e.g., A coffee roaster opening their quiet shop at sunrise",
        defaultValue: "A solitary watchmaker restoring a brass mechanical timepiece at night",
      },
    ],
    prompt: `Break down the concept **"{{story_beat}}"** into a **5-shot cohesive mini-film** engineered for AI video generation (Veo / Sora / Runway / Kling).

## Requirements
1. Start with a **Locked Style Anchor** (exact subject identity, wardrobe, lighting temperature, film stock/lens look) to paste into every shot.
2. Provide **Shots 1–5** following classic cinema progression: Establishing Wide -> Medium Action -> Macro Insert -> Emotional Close-Up -> Pull-Back Reveal.
3. Specify exact camera movement, shot duration (4–6s), transition cut type, and ambient audio cue for each shot.`,
  },

  // =========================================================================
  // AI AGENTS & AUTOMATION (4 brand-new flagship!)
  // =========================================================================
  {
    id: "sw-system-prompt-architect",
    slug: "system-prompt-architect",
    title: "Production AI Agent System Prompt Architect",
    summary:
      "Engineers hardened system prompts with clear persona boundaries, tool rules, refusal guards, and structured output.",
    category: "agents",
    llms: ["claude", "chatgpt", "deepseek", "gemini", "llama"],
    primaryLlm: "claude",
    tools: ["workflow", "extended-thinking", "structured-json"],
    tags: ["agents", "system-prompt", "guardrails", "llm"],
    difficulty: "Expert",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: true,
    isTrending: true,
    popularity: 97,
    estimatedTokens: 175,
    studioPlatform: "claude",
    studioCategory: "Software Engineering",
    proTip:
      "Explicitly define what the agent should do when a tool returns empty/error data — that prevents 80% of hallucinations.",
    variables: [
      {
        key: "agent_mission",
        label: "Agent Purpose & Users",
        placeholder: "e.g., Customer support triage agent with refund-lookup tool",
        defaultValue: "Technical documentation assistant answering API integration questions",
      },
      {
        key: "tools",
        label: "Available Tools / Constraints",
        placeholder: "List tool names or hard safety limits",
        defaultValue: "search_docs(), fetch_endpoint_spec(); never invent API parameters",
      },
    ],
    prompt: `Act as a senior LLM systems engineer authoring a production-grade system prompt for: **{{agent_mission}}**.

## Tools & Hard Limits
{{tools}}

## Include These Sections Inside the Generated System Prompt
1. \`<role>\` — concise identity, mission, and tone.
2. \`<capabilities_and_tools>\` — exact decision rules for when to call vs skip each tool.
3. \`<grounding_and_uncertainty>\` — fallback behavior when docs/data are missing or ambiguous.
4. \`<safety_and_boundaries>\` — prompt-injection resistance, secret hygiene, and out-of-scope handling.
5. \`<output_contract>\` — crisp formatting rules and response length discipline.

Also include **3 adversarial test prompts** to verify the agent obeys its boundaries.`,
  },
  {
    id: "sw-mcp-tool-spec",
    slug: "mcp-tool-spec",
    title: "MCP Server & Tool Schema Designer",
    summary:
      "Designs crisp, LLM-friendly tool names, JSON input schemas, safe error responses, and pagination for MCP agents.",
    category: "agents",
    llms: ["claude", "chatgpt", "deepseek"],
    primaryLlm: "claude",
    tools: ["code-agent", "structured-json", "workflow"],
    tags: ["agents", "mcp", "tools", "json-schema"],
    difficulty: "Expert",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: false,
    isTrending: false,
    popularity: 92,
    estimatedTokens: 155,
    studioPlatform: "claude",
    studioCategory: "Software Engineering",
    proTip:
      "Design high-level workflow tools rather than wrapping 50 raw REST endpoints — agents make far fewer mistakes.",
    variables: [
      {
        key: "service",
        label: "Target Service / Domain",
        placeholder: "e.g., Internal issue tracker & deployment pipeline",
        defaultValue: "Project prompt library & team workspace API",
      },
    ],
    prompt: `Design a minimal, ergonomic **MCP (Model Context Protocol)** toolset for **{{service}}**.

## Deliverables
1. **Tool Inventory** (5–8 cohesive tools max — avoid 1:1 raw CRUD bloat).
2. **Full JSON Schema** for each tool's \`name\`, LLM-friendly \`description\`, \`inputSchema\`, and example error return.
3. **Security Guardrails** (auth scoping, read vs destructive confirmation flag, rate/size bounds).
4. **Example Multi-Step Agent Call Trace** showing a realistic user prompt executing cleanly.`,
  },
  {
    id: "sw-automation-workflow-blueprint",
    slug: "automation-workflow-blueprint",
    title: "n8n / Zapier / AI Automation Workflow Spec",
    summary:
      "Maps triggers, branching logic, LLM extraction steps, retries, deduplication, and human-in-the-loop alerts.",
    category: "agents",
    llms: ["claude", "chatgpt", "gemini", "copilot"],
    primaryLlm: "chatgpt",
    tools: ["workflow", "structured-json"],
    tags: ["agents", "automation", "n8n", "zapier"],
    difficulty: "Pro",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: false,
    isTrending: true,
    popularity: 93,
    estimatedTokens: 150,
    studioPlatform: "chatgpt",
    studioCategory: "Software Engineering",
    proTip:
      "Always include an idempotency key and failure alert channel so automations never spam duplicate emails or fail silently.",
    variables: [
      {
        key: "goal",
        label: "Workflow Goal",
        placeholder: "e.g., Auto-triage support emails, draft replies, flag urgent bugs",
        defaultValue: "Classify inbound leads, enrich company info, draft tailored Slack alert & email",
      },
    ],
    prompt: `Design a reliable, production-ready automation workflow blueprint for: **{{goal}}**.

## Output
1. **ASCII Flow Diagram** (Trigger -> Enrich -> AI Step -> Router -> Actions -> Error Path).
2. **Node-by-Node Spec Table**: Node | Input | Transformation / Prompt | Output Schema | Failure Behavior.
3. **Cost & Latency Guards** (caching, dedup key, cheapest model routing).
4. **Human-in-the-Loop Checkpoints** before risky external sends.`,
  },
  {
    id: "sw-llm-eval-rubric",
    slug: "llm-eval-rubric",
    title: "LLM Prompt Evaluation Suite & Grader Rubric",
    summary:
      "Creates golden test cases, edge-case adversarial inputs, and a deterministic 1–5 grading rubric for prompt QA.",
    category: "agents",
    llms: ["deepseek", "claude", "chatgpt", "gemini"],
    primaryLlm: "deepseek",
    tools: ["extended-thinking", "structured-json"],
    tags: ["agents", "evals", "testing", "quality"],
    difficulty: "Expert",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: false,
    isTrending: false,
    popularity: 90,
    estimatedTokens: 150,
    studioPlatform: "deepseek",
    studioCategory: "Software Engineering",
    proTip:
      "Run this eval suite before and after changing models so silent regressions never sneak into production.",
    variables: [
      {
        key: "prompt_task",
        label: "AI Feature / Prompt Under Test",
        placeholder: "e.g., Resume skill extractor returning JSON",
        defaultValue: "Prompt enhancer turning vague ideas into structured multi-LLM prompts",
      },
    ],
    prompt: `Act as an AI evals engineer building a compact, high-signal regression test suite for: **{{prompt_task}}**.

## Deliver
1. **10 Golden Test Cases** (4 happy path, 3 tricky edge cases, 3 adversarial / ambiguous inputs) with expected pass criteria.
2. **LLM-as-a-Judge Rubric** (4 dimensions scored 1–5 with concrete anchors for 1, 3, and 5).
3. **JSON Schema for Automated Scoring**.
4. **Hard-Fail Rules** that block shipping immediately.`,
  },

  // =========================================================================
  // CAREER & INTERVIEWS (4 brand-new flagship!)
  // =========================================================================
  {
    id: "sw-ats-resume-rewriter",
    slug: "ats-resume-rewriter",
    title: "Impact-Driven Resume & ATS Bullet Optimizer",
    summary:
      "Rewrites weak task-list bullets into sharp metric-backed achievements aligned cleanly with a target job description.",
    category: "career",
    llms: ["claude", "chatgpt", "copilot", "gemini"],
    primaryLlm: "claude",
    tools: ["writing-voice", "workflow"],
    tags: ["career", "resume", "ats", "job-search"],
    difficulty: "Starter",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: true,
    isTrending: true,
    popularity: 95,
    estimatedTokens: 150,
    studioPlatform: "claude",
    studioCategory: "General",
    proTip:
      "Never fabricate metrics — mark missing numbers as `[X%]` so you fill in your real impact honestly.",
    variables: [
      {
        key: "target_role",
        label: "Target Role / JD Keywords",
        placeholder: "Paste key requirements from the job description",
        defaultValue: "Senior Frontend Engineer — React, TypeScript, Core Web Vitals, Design Systems",
      },
      {
        key: "bullets",
        label: "Current Resume Bullets",
        placeholder: "Paste your current experience bullets...",
        multiline: true,
      },
    ],
    prompt: `Act as a technical recruiter and hiring manager rewriting resume bullets for: **{{target_role}}**.

## Strict Rules
- Use **Action Verb + Scope/Tech + Measurable Outcome**.
- Never invent fake metrics — insert \`[X%]\` or \`[$Y]\` where I should fill real numbers.
- Keep every bullet ≤ 2 lines and free of fluff ("responsible for", "worked on", "team player").

## Deliverables
1. **Rewritten Bullets** (side-by-side Before -> After).
2. **Missing Keyword Gaps** vs the target role.
3. **Top 2 Quick Wins** to lift shortlisting rate immediately.

## Current Bullets
{{bullets}}`,
  },
  {
    id: "sw-salary-negotiation-scripts",
    slug: "salary-negotiation-scripts",
    title: "Compensation & Offer Negotiation Strategist",
    summary:
      "Drafts calm, evidence-backed counter-offer emails and live call scripts covering base, equity, bonus, and scope.",
    category: "career",
    llms: ["claude", "chatgpt", "copilot"],
    primaryLlm: "claude",
    tools: ["writing-voice", "extended-thinking"],
    tags: ["career", "negotiation", "salary", "offer"],
    difficulty: "Pro",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: false,
    isTrending: false,
    popularity: 92,
    estimatedTokens: 140,
    studioPlatform: "claude",
    studioCategory: "General",
    proTip:
      "Anchor around total value and market range — always express genuine excitement for the team before asking.",
    variables: [
      {
        key: "offer_details",
        label: "Current Offer & Target",
        placeholder: "Role, base, equity/bonus, location, desired target",
        defaultValue: "Senior Engineer offer $145k base, target $165k or extra sign-on + equity",
      },
    ],
    prompt: `Act as an executive career negotiator helping me respond professionally to this offer: **{{offer_details}}**.

## Deliver
1. **Negotiation Strategy** (what levers move easiest: base vs sign-on vs equity vs review cycle).
2. **Ready-to-Send Email Draft** (warm, confident, concise, zero ultimatums).
3. **Live Call Backup Script** + polite answers to "Is this offer your top choice?" and "We're at the top of our band."`,
  },
  {
    id: "sw-linkedin-profile-makeover",
    slug: "linkedin-profile-makeover",
    title: "LinkedIn Headline, About & Proof Makeover",
    summary:
      "Turns generic job titles into a crisp positioning headline, story-led About summary, and featured proof ideas.",
    category: "career",
    llms: ["chatgpt", "claude", "gemini", "copilot"],
    primaryLlm: "chatgpt",
    tools: ["writing-voice"],
    tags: ["career", "linkedin", "personal-brand", "networking"],
    difficulty: "Starter",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: false,
    isTrending: false,
    popularity: 88,
    estimatedTokens: 130,
    studioPlatform: "chatgpt",
    studioCategory: "General",
    proTip:
      "Keep the first 2 lines of your About section irresistible — that's all visitors see before clicking 'see more'.",
    variables: [
      {
        key: "background",
        label: "Your Role, Craft & Wins",
        placeholder: "Briefly describe what you build and 2–3 proud wins",
        defaultValue: "Full-stack engineer & AI product builder shipping fast web apps",
      },
      {
        key: "goal",
        label: "Goal",
        placeholder: "e.g., Attract senior roles / freelance clients / founders",
        defaultValue: "Attract high-trust product engineering roles and startup collaborators",
      },
    ],
    prompt: `Rewrite my LinkedIn positioning for **{{goal}}** without sounding cringe or buzzword-heavy.

## Background
{{background}}

## Output
1. **3 Sharp Headline Options** (≤ 120 chars each, concrete value + specialty).
2. **About Section** (≤ 180 words, crisp hook, 3 proof bullets, simple contact line).
3. **3 Featured Section Ideas** that immediately prove competence.`,
  },
  {
    id: "sw-portfolio-case-study-writer",
    slug: "portfolio-case-study-writer",
    title: "Portfolio Case Study & Technical Storyteller",
    summary:
      "Structures a compelling project case study (context, hard trade-offs, architecture, outcomes) recruiters actually read.",
    category: "career",
    llms: ["claude", "chatgpt", "gemini"],
    primaryLlm: "claude",
    tools: ["writing-voice", "workflow"],
    tags: ["career", "portfolio", "case-study", "storytelling"],
    difficulty: "Starter",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: false,
    isTrending: false,
    popularity: 89,
    estimatedTokens: 135,
    studioPlatform: "claude",
    studioCategory: "General",
    proTip:
      "Recruiters skim for *decisions and trade-offs*, not a tutorial list of npm packages.",
    variables: [
      {
        key: "project",
        label: "Project Name & What You Built",
        placeholder: "Describe the project, challenge, and measurable outcome",
        defaultValue: "Skillwick AI — built 1,540-skill directory and multi-LLM Prompt Studio",
      },
    ],
    prompt: `Turn the project below into a crisp, scannable **60-second portfolio case study** that impresses senior hiring managers.

## Project
{{project}}

## Structure
- **One-Line Outcome Headline**
- **Role / Timeline / Stack Strip**
- **The Problem** (why it mattered)
- **Key Technical & Design Trade-Offs** (3 concrete decisions + why alternatives lost)
- **Results & What I'd Improve Next**
- **3 Short Bullet Takeaways** ready for a resume or card preview.`,
  },

  // =========================================================================
  // +10 NEW HIGH-DEMAND FLAGSHIP PROMPTS (BRINGING TOTAL TO 503 / 500+)
  // =========================================================================
  {
    id: "sw-ghosted-lead-revival",
    slug: "ghosted-lead-revival",
    title: "Polite Follow-Up for Ghosted Leads",
    summary:
      "Writes a short, zero-pressure follow-up email that gets stalled clients or prospects replying again.",
    category: "email",
    llms: ["chatgpt", "claude", "copilot", "gemini"],
    primaryLlm: "chatgpt",
    tools: ["writing-voice"],
    tags: ["email", "follow-up", "sales", "outreach"],
    difficulty: "Starter",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: false,
    isTrending: true,
    popularity: 92,
    estimatedTokens: 115,
    studioPlatform: "chatgpt",
    studioCategory: "Content & Writing",
    proTip: "Short 2-to-3 sentence follow-ups consistently outperform long reminders.",
    variables: [
      {
        key: "context",
        label: "What you previously discussed",
        placeholder: "e.g., Proposal for redesigning their SaaS landing page",
        defaultValue: "Sent a proposal for a responsive website redesign 10 days ago",
      },
      {
        key: "next_step",
        label: "Simple next step",
        placeholder: "e.g., Quick 10-min chat or pausing for next quarter",
        defaultValue: "Confirm whether to keep this slot open or revisit next month",
      },
    ],
    prompt: `Write 2 short, warm, zero-pressure follow-up emails for a prospect who stopped replying.

## Context
- Previous thread: {{context}}
- Desired next step: {{next_step}}

## Rules
- Never guilt-trip ("just checking in", "bumping this up").
- Keep each email under 55 words.
- Provide **Option A (Helpful & Warm)** and **Option B (Ultra-Short 2-Line Check)**.`,
  },
  {
    id: "sw-onboarding-welcome-sequence",
    slug: "onboarding-welcome-sequence",
    title: "3-Email New User Welcome Sequence",
    summary:
      "Turns fresh signups into active users with a clear Day 0, Day 2, and Day 5 onboarding email drip.",
    category: "email",
    llms: ["claude", "chatgpt", "copilot", "gemini"],
    primaryLlm: "claude",
    tools: ["writing-voice", "workflow"],
    tags: ["email", "onboarding", "saas", "activation"],
    difficulty: "Pro",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: false,
    isTrending: false,
    popularity: 90,
    estimatedTokens: 140,
    studioPlatform: "claude",
    studioCategory: "Marketing & Growth",
    proTip: "Focus each email on ONE clear first win instead of dumping every feature.",
    variables: [
      {
        key: "product",
        label: "Product name & main benefit",
        placeholder: "e.g., Skillwick — better AI prompts in seconds",
        defaultValue: "Skillwick AI — ready prompts and Story-to-Visuals studio",
      },
      {
        key: "first_win",
        label: "First action users should take",
        placeholder: "e.g., Copy their first ready prompt or generate a storyboard",
        defaultValue: "Pick one Ready Prompt, fill the blanks, and paste it into AI",
      },
    ],
    prompt: `Write a friendly, human 3-email onboarding sequence for **{{product}}** aimed at getting new users to their first win: **{{first_win}}**.

## Deliver
1. **Day 0 (Welcome)**: Warm greeting + 1 single link/action (≤ 90 words).
2. **Day 2 (Quick Tip)**: One surprising trick that gets better results (≤ 100 words).
3. **Day 5 (Personal Check-In)**: Honest reply-worthy question asking what they're stuck on (≤ 70 words).

Include clean subject lines and preview text for each email.`,
  },
  {
    id: "sw-ai-acceptable-use-policy",
    slug: "ai-acceptable-use-policy",
    title: "SaaS AI & Privacy Policy Starter Draft",
    summary:
      "Drafts a clear, plain-English Acceptable Use & AI Data Handling section for web apps and startups.",
    category: "legal",
    llms: ["claude", "chatgpt", "gemini", "copilot"],
    primaryLlm: "claude",
    tools: ["writing-voice", "workflow"],
    tags: ["legal", "privacy", "policy", "ai"],
    difficulty: "Pro",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: false,
    isTrending: false,
    popularity: 88,
    estimatedTokens: 135,
    studioPlatform: "claude",
    studioCategory: "Business & Strategy",
    proTip: "Have a qualified lawyer review before publishing for regulated or enterprise markets.",
    variables: [
      {
        key: "app_name",
        label: "App / Website Name",
        placeholder: "e.g., Skillwick AI",
        defaultValue: "Skillwick AI",
      },
      {
        key: "data_note",
        label: "How prompts & data are handled",
        placeholder: "e.g., Saved only if logged in; sent via API to AI provider",
        defaultValue: "Guest prompts are not stored; logged-in saves are private to the user",
      },
    ],
    prompt: `Draft a clear, plain-English **AI Usage & Privacy Notice** for **{{app_name}}**. Include a short note recommending legal review before commercial launch.

## Data Handling Facts
{{data_note}}

## Sections to Include
1. What data we collect and why (bulleted, scannable).
2. How third-party AI APIs process requests.
3. User responsibilities & prohibited uses (no illegal, harmful, or abusive content).
4. How users can export or delete their saved data.`,
  },
  {
    id: "sw-mom-test-discovery-script",
    slug: "mom-test-discovery-script",
    title: "Customer Discovery Interview Script (Mom Test)",
    summary:
      "Asks unbiased past-behavior questions so founders uncover real pain points instead of polite compliments.",
    category: "startups",
    llms: ["claude", "chatgpt", "gemini", "perplexity"],
    primaryLlm: "claude",
    tools: ["extended-thinking", "workflow"],
    tags: ["startups", "interviews", "validation", "product"],
    difficulty: "Starter",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: false,
    isTrending: true,
    popularity: 93,
    estimatedTokens: 135,
    studioPlatform: "claude",
    studioCategory: "Business & Strategy",
    proTip: "Never pitch your idea until the last 3 minutes — listen for what they already tried and paid for.",
    variables: [
      {
        key: "problem_space",
        label: "Problem area you are exploring",
        placeholder: "e.g., Freelancers struggling to write client proposals quickly",
        defaultValue: "Creators wasting time rewriting AI image and video prompts",
      },
    ],
    prompt: `Create a **20-minute customer discovery interview script** following The Mom Test rules for exploring: **{{problem_space}}**.

## Deliver
1. **3 Warm-Up Context Questions** (no pitching).
2. **6 Past-Behavior Questions** asking about the last time they faced this problem, what workarounds they tried, and what it cost them.
3. **3 Bad Leading Questions to Avoid** (and why they lie to you).
4. **Simple Closing Question** to ask for referrals or beta testing honestly.`,
  },
  {
    id: "sw-plain-english-to-sql",
    slug: "plain-english-to-sql",
    title: "Plain-English to Clean SQL Query Writer",
    summary:
      "Converts everyday business questions into safe, readable PostgreSQL/MySQL queries with clear comments.",
    category: "data",
    llms: ["deepseek", "claude", "chatgpt", "gemini", "copilot"],
    primaryLlm: "deepseek",
    tools: ["code-agent", "structured-json"],
    tags: ["data", "sql", "postgres", "analytics"],
    difficulty: "Starter",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: false,
    isTrending: true,
    popularity: 94,
    estimatedTokens: 120,
    studioPlatform: "deepseek",
    studioCategory: "Data & Analysis",
    proTip: "Paste your table column names so the query matches your exact schema on the first try.",
    variables: [
      {
        key: "question",
        label: "Question you want answered",
        placeholder: "e.g., Top 10 active users who saved more than 5 prompts this month",
        defaultValue: "Monthly count of new signups and percentage who saved at least 1 prompt",
      },
      {
        key: "tables",
        label: "Table names & columns",
        placeholder: "e.g., users(id, created_at), prompts(id, user_id, created_at)",
        defaultValue: "users(id, created_at), prompts(id, user_id, is_saved, created_at)",
      },
    ],
    prompt: `Write a clean, safe **PostgreSQL** query to answer this question: **{{question}}**.

## Tables
{{tables}}

## Requirements
- Use readable CTEs (\`WITH\`), safe NULL handling, and explicit column aliases.
- Do NOT invent tables or columns that weren't listed.
- Add a 2-line plain-English explanation below the query so a non-engineer can double-check the math.`,
  },
  {
    id: "sw-carousel-slide-background",
    slug: "carousel-slide-background",
    title: "Clean Social Carousel Background Art",
    summary:
      "Generates cohesive, uncluttered dark or light backgrounds designed specifically for readable carousel text overlays.",
    category: "image",
    llms: ["image-models", "chatgpt", "gemini"],
    primaryLlm: "image-models",
    tools: ["image-gen"],
    tags: ["image", "carousel", "social", "background"],
    difficulty: "Starter",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: false,
    isTrending: true,
    popularity: 91,
    estimatedTokens: 110,
    studioPlatform: "chatgpt",
    studioCategory: "Product & Design",
    proTip: "Keep the center 70% calm and dark/clean so your text stays sharp on phone screens.",
    variables: [
      {
        key: "brand_colors",
        label: "Colors & Mood",
        placeholder: "e.g., Deep obsidian charcoal with subtle warm orange edge glow",
        defaultValue: "Matte obsidian charcoal #07090B with faint soft amber light along the bottom corner",
      },
      {
        key: "texture",
        label: "Subtle Surface Texture",
        placeholder: "e.g., Fine matte paper grain, brushed metal, soft frosted glass",
        defaultValue: "Ultra-subtle fine matte architectural grain with gentle minimal grid lines",
      },
    ],
    prompt: `Minimalist clean social media carousel slide background (4:5 vertical portrait). Palette: {{brand_colors}}. Surface: {{texture}}. Leave the entire center 70% calm, even, and completely uncluttered for crisp bold typography overlays. Zero objects, zero people, zero text, zero watermarks, ultra-refined editorial lighting.`,
  },
  {
    id: "sw-youtube-full-video-script",
    slug: "youtube-full-video-script",
    title: "5–10 Minute YouTube Video Script & Hook Builder",
    summary:
      "Plans an engaging full-length YouTube script with retention hooks, chapter timestamps, B-roll cues, and natural pacing.",
    category: "video",
    llms: ["video-models", "claude", "chatgpt", "gemini"],
    primaryLlm: "claude",
    tools: ["video-script", "writing-voice"],
    tags: ["video", "youtube", "script", "longform"],
    difficulty: "Pro",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: true,
    isTrending: true,
    popularity: 95,
    estimatedTokens: 165,
    studioPlatform: "claude",
    studioCategory: "Content & Writing",
    proTip: "Spend half your editing effort on the first 30 seconds — a sharp hook doubles average view duration.",
    variables: [
      {
        key: "video_topic",
        label: "Video Topic & Promise",
        placeholder: "e.g., Complete beginner guide to AI prompts in 8 minutes",
        defaultValue: "How to turn any rough story into crisp AI image and video prompts",
      },
      {
        key: "length",
        label: "Target Video Length",
        placeholder: "e.g., 5 minutes, 8 minutes, 10 minutes",
        defaultValue: "6 minutes",
      },
    ],
    prompt: `Write a complete, engaging **{{length}}** YouTube video script for: **{{video_topic}}**.

## Structure Rules
- **0:00–0:30 Hook**: Promise the clear payoff immediately and show why viewers should stay. No rambling intro.
- **Natural spoken tone**: Short punchy sentences easy to read aloud.
- Add **chapter timestamps**, **on-screen visual/B-roll cues**, and **pattern interrupts** every ~60 seconds.
- Close with a quick summary and ONE natural call to action.`,
  },
  {
    id: "sw-agy-explainer-short-blueprint",
    slug: "agy-explainer-short-blueprint",
    title: "AGY / Faceless Explainer Short Blueprint",
    summary:
      "Structures a crisp 45–60s narrated short with timed scenes, caption highlights, visual prompts, and sound cues.",
    category: "video",
    llms: ["video-models", "gemini", "claude", "chatgpt"],
    primaryLlm: "video-models",
    tools: ["video-script", "workflow"],
    tags: ["video", "shorts", "explainer", "agy"],
    difficulty: "Pro",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: false,
    isTrending: true,
    popularity: 94,
    estimatedTokens: 145,
    studioPlatform: "gemini",
    studioCategory: "Content & Writing",
    proTip: "Paste directly into AGY or Gemini to turn the script straight into timed scenes and captions.",
    variables: [
      {
        key: "topic",
        label: "Explainer Topic",
        placeholder: "e.g., Why airplanes fly at 35,000 feet",
        defaultValue: "How structured prompts make AI give 5x clearer answers",
      },
      {
        key: "visual_style",
        label: "Visual Look",
        placeholder: "e.g., Clean dark 3D animation, minimal motion graphics",
        defaultValue: "Sleek dark-mode motion graphics with bold amber highlight captions",
      },
    ],
    prompt: `Create a ready-to-build **55-second vertical explainer video blueprint** (9:16) on: **{{topic}}**.

## Visual Style
{{visual_style}}

## Output Table
Time Range | Narration (exact spoken words) | Key Caption Words | Scene Visual / Animation Prompt | Sound FX.

End the final 3 seconds with a smooth loop sentence leading naturally back into the opening hook.`,
  },
  {
    id: "sw-mobile-bottom-sheet-spec",
    slug: "mobile-bottom-sheet-spec",
    title: "Mobile Bottom-Sheet & Touch Ergonomics Spec",
    summary:
      "Designs thumb-friendly mobile modals, safe-area padding, 44px tap targets, and crisp dismissal gestures.",
    category: "ui-design",
    llms: ["claude", "chatgpt", "gemini"],
    primaryLlm: "claude",
    tools: ["ui-motion", "artifacts"],
    tags: ["ui-design", "mobile", "ux", "bottom-sheet"],
    difficulty: "Pro",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: false,
    isTrending: false,
    popularity: 89,
    estimatedTokens: 125,
    studioPlatform: "claude",
    studioCategory: "Product & Design",
    proTip: "Always reserve bottom safe-area inset padding so primary buttons never collide with the phone home bar.",
    variables: [
      {
        key: "flow",
        label: "Mobile Feature / Sheet Purpose",
        placeholder: "e.g., Filter menu & quick copy sheet on mobile phones",
        defaultValue: "Prompt filter & AI model picker bottom sheet on mobile",
      },
    ],
    prompt: `Write a clean, implementation-ready **mobile UX & Tailwind spec** for a thumb-friendly bottom sheet handling: **{{flow}}**.

## Include
1. Sheet sizing (peek / max-height / scrollable inner body) with \`env(safe-area-inset-bottom)\`.
2. Minimum 44×44px touch targets and generous spacing between actions.
3. Backdrop, drag handle, Escape/backdrop dismiss, and focus-trap behavior.
4. Smooth GPU-only open/close CSS or Framer Motion settings.`,
  },
  {
    id: "sw-api-security-hardener",
    slug: "api-security-hardener",
    title: "Next.js / REST API Security Hardening Checklist",
    summary:
      "Audits an API route for missing auth, Zod validation, rate limits, SSRF risks, and accidental error leaks.",
    category: "web-dev",
    llms: ["claude", "deepseek", "chatgpt", "copilot"],
    primaryLlm: "claude",
    tools: ["code-agent", "extended-thinking"],
    tags: ["web-dev", "api", "security", "nextjs"],
    difficulty: "Expert",
    source: "skillwick",
    sourceLabel: "Skillwick Flagship",
    author: "Skillwick Editorial",
    isFeatured: false,
    isTrending: true,
    popularity: 93,
    estimatedTokens: 145,
    studioPlatform: "claude",
    studioCategory: "Software Engineering",
    proTip: "Paste any new POST route before shipping to catch silent trust gaps fast.",
    variables: [
      {
        key: "route_code",
        label: "API Route Handler Code",
        placeholder: "Paste your route.ts or Express handler...",
        multiline: true,
      },
    ],
    prompt: `Act as an application security engineer auditing this API route handler before production launch.

## Route Code
\`\`\`ts
{{route_code}}
\`\`\`

## Check & Fix
1. Safe JSON parsing + strict Zod schema bounds (max lengths, enums, allowed fields).
2. Auth & ownership verification before any read/write.
3. Rate limiting & payload size protection.
4. Safe error responses (never leak stack traces, DB internals, or secret env values).
5. SSRF / URL allowlisting if fetching external links.

Return a prioritized findings list plus the cleaned, hardened handler code.`,
  },
];
