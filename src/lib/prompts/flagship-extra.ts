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
];
