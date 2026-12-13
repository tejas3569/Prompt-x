export interface UiSkillEntry {
  order: number;
  featuredRank: number | null;
  id: string;
  slug: string;
  name: string;
  owner: string;
  rawSlug: string;
  description: string;
  rawUrl: string;
  primaryTopic: string;
  primaryTopicName: string;
  topics: string[];
}

export const UI_SKILLS_DIRECTORY: UiSkillEntry[] = [
  {
    "order": 1,
    "featuredRank": null,
    "id": "addyosmani/accessibility",
    "slug": "uiskills--addyosmani--accessibility",
    "name": "Accessibility",
    "owner": "addyosmani",
    "rawSlug": "accessibility",
    "description": "Audit and improve web accessibility following WCAG 2.2 guidelines. Use when asked to \"improve accessibility\", \"a11y audit\", \"WCAG compliance\", \"screen reader support\", \"keyboard navigation\", or \"make accessible\".",
    "rawUrl": "https://raw.githubusercontent.com/addyosmani/web-quality-skills/main/skills/accessibility/SKILL.md",
    "primaryTopic": "accessibility",
    "primaryTopicName": "Accessibility",
    "topics": [
      "accessibility",
      "frontend"
    ]
  },
  {
    "order": 2,
    "featuredRank": null,
    "id": "wshobson/accessibility-compliance",
    "slug": "uiskills--wshobson--accessibility-compliance",
    "name": "Accessibility Compliance",
    "owner": "wshobson",
    "rawSlug": "accessibility-compliance",
    "description": "Build WCAG 2.2 interfaces with inclusive patterns, ARIA, and assistive-technology support.",
    "rawUrl": "https://raw.githubusercontent.com/wshobson/agents/main/plugins/ui-design/skills/accessibility-compliance/SKILL.md",
    "primaryTopic": "accessibility",
    "primaryTopicName": "Accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "order": 3,
    "featuredRank": null,
    "id": "accesslint/accessibility-diff",
    "slug": "uiskills--accesslint--accessibility-diff",
    "name": "Accessibility Diff",
    "owner": "accesslint",
    "rawSlug": "accessibility-diff",
    "description": "Regression check that diffs a live page's accessibility violations against a baseline from uncommitted changes or a branch.",
    "rawUrl": "https://raw.githubusercontent.com/AccessLint/claude-marketplace/main/plugins/accesslint/skills/accessibility-diff/SKILL.md",
    "primaryTopic": "accessibility",
    "primaryTopicName": "Accessibility",
    "topics": [
      "accessibility",
      "frontend",
      "testing"
    ]
  },
  {
    "order": 4,
    "featuredRank": null,
    "id": "addyosmani/accessibility-engineering",
    "slug": "uiskills--addyosmani--accessibility-engineering",
    "name": "Accessibility Engineering",
    "owner": "addyosmani",
    "rawSlug": "accessibility-engineering",
    "description": "Audit an existing interface for WCAG 2.2 AA and fix the violations that are found.",
    "rawUrl": "https://raw.githubusercontent.com/addyosmani/agent-skills/main/skills/accessibility-engineering/SKILL.md",
    "primaryTopic": "accessibility",
    "primaryTopicName": "Accessibility",
    "topics": [
      "accessibility",
      "frontend"
    ]
  },
  {
    "order": 5,
    "featuredRank": null,
    "id": "accesslint/accessibility-scan",
    "slug": "uiskills--accesslint--accessibility-scan",
    "name": "Accessibility Scan",
    "owner": "accesslint",
    "rawSlug": "accessibility-scan",
    "description": "Run the AccessLint rule engine against a live page and return a worklist of WCAG 2.2 violations grounded to DOM selectors and source locations.",
    "rawUrl": "https://raw.githubusercontent.com/AccessLint/claude-marketplace/main/plugins/accesslint/skills/accessibility-scan/SKILL.md",
    "primaryTopic": "accessibility",
    "primaryTopicName": "Accessibility",
    "topics": [
      "accessibility",
      "frontend",
      "testing"
    ]
  },
  {
    "order": 6,
    "featuredRank": null,
    "id": "iart-ai/accessible-animation",
    "slug": "uiskills--iart-ai--accessible-animation",
    "name": "Accessible Animation",
    "owner": "iart-ai",
    "rawSlug": "accessible-animation",
    "description": "Tiered reduced-motion patterns for CSS, GSAP, Framer Motion, Lenis, and other web animation systems.",
    "rawUrl": "https://raw.githubusercontent.com/iart-ai/web-animation-skills/main/skills/accessible-animation/SKILL.md",
    "primaryTopic": "accessibility",
    "primaryTopicName": "Accessibility",
    "topics": [
      "accessibility",
      "motion",
      "frontend"
    ]
  },
  {
    "order": 7,
    "featuredRank": null,
    "id": "pbakaus/adapt",
    "slug": "uiskills--pbakaus--adapt",
    "name": "Adapt",
    "owner": "pbakaus",
    "rawSlug": "adapt",
    "description": "Adapt designs across breakpoints, device contexts, and platform constraints with responsive interaction quality.",
    "rawUrl": "https://raw.githubusercontent.com/pbakaus/impeccable/main/skill/reference/adapt.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "systems",
      "frontend"
    ]
  },
  {
    "order": 8,
    "featuredRank": null,
    "id": "mengto/add-mouse-driven-orbit",
    "slug": "uiskills--mengto--add-mouse-driven-orbit",
    "name": "Add Mouse Driven Orbit",
    "owner": "mengto",
    "rawSlug": "add-mouse-driven-orbit",
    "description": "Add restrained mouse-driven orbit and parallax depth to a Three.js hero by damping one pointer target and splitting it across camera translation, look-at, and small object rotations. Use for passive cinematic 3D heroes, pointer-responsive scenes, organic model parallax, and interactive depth where OrbitControls would feel like a product viewer.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/add-mouse-driven-orbit/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 9,
    "featuredRank": null,
    "id": "mengto/add-shader-cursor-trail",
    "slug": "uiskills--mengto--add-shader-cursor-trail",
    "name": "Add Shader Cursor Trail",
    "owner": "mengto",
    "rawSlug": "add-shader-cursor-trail",
    "description": "Add the Shaders WebGPU mouse effect used for the Tidal Commons hero: a white twinkling halftone cursor trail driven by ChromaFlow, masked through a DotGrid, finished with chromatic ripples and film grain, and protected by static, touch, accessibility, SSR, and performance fallbacks. Use when a user asks for this shader mouse effect, a halftone cursor trail, an interactive WebGPU hero/contact background, or a reusable cursor-following shader layer in React, Next.js, Vue, Svelte, Solid, or plain web projects.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/add-shader-cursor-trail/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 10,
    "featuredRank": null,
    "id": "mengto/agency-grid-layout-minimal",
    "slug": "uiskills--mengto--agency-grid-layout-minimal",
    "name": "Agency Grid Layout Minimal",
    "owner": "mengto",
    "rawSlug": "agency-grid-layout-minimal",
    "description": "Create a minimal agency design system with a disciplined editorial grid, oversized typography, quiet uppercase utility labels, restrained image blocks, and subtle structural detail.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/agency-grid-layout-minimal/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 11,
    "featuredRank": null,
    "id": "vercel-labs/agent-browser",
    "slug": "uiskills--vercel-labs--agent-browser",
    "name": "Agent Browser",
    "owner": "vercel-labs",
    "rawSlug": "agent-browser",
    "description": "Browser automation CLI for AI agents for navigation, form actions, extraction, screenshots, QA, and app testing.",
    "rawUrl": "https://raw.githubusercontent.com/vercel-labs/agent-browser/main/skills/agent-browser/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "testing",
      "tooling"
    ]
  },
  {
    "order": 12,
    "featuredRank": null,
    "id": "coldteadotai/agent-skill",
    "slug": "uiskills--coldteadotai--agent-skill",
    "name": "Agent Skill",
    "owner": "coldteadotai",
    "rawSlug": "agent-skill",
    "description": "Package-distributed PR Lens skill for drawing code changes or systems as animated architecture and data-flow diagrams.",
    "rawUrl": "https://raw.githubusercontent.com/coldteadotai/pr-lens/main/packages/agent-skill/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "tooling",
      "visual"
    ]
  },
  {
    "order": 13,
    "featuredRank": null,
    "id": "bencium/relationship-design",
    "slug": "uiskills--bencium--relationship-design",
    "name": "Relationship Design",
    "owner": "bencium",
    "rawSlug": "relationship-design",
    "description": "Design AI-first interfaces that build ongoing relationships through memory, trust evolution, and collaborative planning, not just isolated screen interactions",
    "rawUrl": "https://raw.githubusercontent.com/bencium/bencium-marketplace/main/relationship-design/skills/relationship-design/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "visual"
    ]
  },
  {
    "order": 14,
    "featuredRank": null,
    "id": "arla6ka/ai-lights",
    "slug": "uiskills--arla6ka--ai-lights",
    "name": "AI Lights",
    "owner": "arla6ka",
    "rawSlug": "ai-lights",
    "description": "Builds a glowing UI component in React and CSS in which one body morphs between four agent-tool surfaces (a workflow chain, a progress row, a terminal and a prompt bar) and each change is announced by a pulse of rainbow light running round its rim, made from a conic gradient on registered custom properties seen through canvas-drawn, blurred stroke masks. Use when someone asks for an AI glow, a glowing border, an animated rim light, a thinking or working state for an agent UI, or a component that morphs between shapes.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/ai-lights/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 15,
    "featuredRank": null,
    "id": "mengto/align-diagonal-guides",
    "slug": "uiskills--mengto--align-diagonal-guides",
    "name": "Align Diagonal Guides",
    "owner": "mengto",
    "rawSlug": "align-diagonal-guides",
    "description": "Align vertical guide lines to responsive content edges and join them with mirrored diagonals and centered outline squares.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/align-diagonal-guides/SKILL.md",
    "primaryTopic": "visual",
    "primaryTopicName": "Visual",
    "topics": [
      "visual"
    ]
  },
  {
    "order": 16,
    "featuredRank": null,
    "id": "raphaelsalaja/alignment",
    "slug": "uiskills--raphaelsalaja--alignment",
    "name": "Alignment",
    "owner": "raphaelsalaja",
    "rawSlug": "alignment",
    "description": "Measure a live page for edges, gaps, centering, and radii that miss by a pixel or two, then judge visual weight.",
    "rawUrl": "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/alignment/SKILL.md",
    "primaryTopic": "visual",
    "primaryTopicName": "Visual",
    "topics": [
      "visual"
    ]
  },
  {
    "order": 17,
    "featuredRank": null,
    "id": "mengto/ambient-section-particles",
    "slug": "uiskills--mengto--ambient-section-particles",
    "name": "Ambient Section Particles",
    "owner": "mengto",
    "rawSlug": "ambient-section-particles",
    "description": "Add a restrained particle atmosphere inside one section with configurable shapes, density, gravity, wind, sway, rotation, recycling or settling, pointer disturbance, visibility pausing, responsive limits, and reduced-motion fallbacks. Use for petals, leaves, snow, sparks, confetti, dots, paper, icons, or brand fragments that support a section's mood without obscuring content.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/ambient-section-particles/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 18,
    "featuredRank": null,
    "id": "wheresryan22/anatomy",
    "slug": "uiskills--wheresryan22--anatomy",
    "name": "Anatomy",
    "owner": "wheresryan22",
    "rawSlug": "anatomy",
    "description": "Build crafted, highly detailed, interactive isometric SVG figures that explain a technical idea as a real physical object, with precise solid parts, four-tone shading, painter's order, a framed card with live readout, and calm eased motion—for docs, landing pages, and interactive explainers (framework-free or React/Next.js, with optional in-perspective WebGL).",
    "rawUrl": "https://raw.githubusercontent.com/wheresryan22/anatomy/main/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 19,
    "featuredRank": null,
    "id": "teddarific/anatomy-asset",
    "slug": "uiskills--teddarific--anatomy-asset",
    "name": "Anatomy Asset",
    "owner": "teddarific",
    "rawSlug": "anatomy-asset",
    "description": "Make crafted, highly detailed isometric SVG assets for landing pages, product sites, launch posts, social cards and decks — a hero object, a set of spot illustrations, a feature-tile scene — drawn as real, well-made physical things with many small precise solid parts, four-tone shading, correct painter's order and calm CSS-only ambient motion, mostly monochrome with brand accents. Use this when someone wants a nice-looking illustration, hero image, product visual, spot illustration, icon set, isometric artwork, \"Linear-style\" or \"premium\" drawing, or a visual for a section of a site, where the goal is a striking, on-brand picture rather than a diagram that explains how something works. Ships a standalone .svg that works as <img>, inline or in design tools, plus a preview page; can add WebGL shaders or the 3D mode when asked. For interactive figures that explain a technical concept with a live readout, use the anatomy skill instead.",
    "rawUrl": "https://raw.githubusercontent.com/Teddarific/skills/main/skills/anatomy-asset/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 20,
    "featuredRank": null,
    "id": "emilkowalski/animate",
    "slug": "uiskills--emilkowalski--animate",
    "name": "Animate",
    "owner": "emilkowalski",
    "rawSlug": "animate",
    "description": "Build an animation from scratch, making the decisions in the order that determines whether it feels right — should it animate at all, what purpose, which tool, which properties, which curve and duration, how it interrupts, how it exits. Writes the implementation. Use when asked to animate something, add motion, make a component feel alive, or build a transition. For critiquing existing motion use review-animations; for auditing a whole codebase use improve-animations.",
    "rawUrl": "https://raw.githubusercontent.com/emilkowalski/skills/main/skills/animate/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "motion"
    ]
  },
  {
    "order": 21,
    "featuredRank": null,
    "id": "pbakaus/animate",
    "slug": "uiskills--pbakaus--animate",
    "name": "Animate",
    "owner": "pbakaus",
    "rawSlug": "animate",
    "description": "Enhance UX with purposeful animation and micro-interactions that support usability and delight.",
    "rawUrl": "https://raw.githubusercontent.com/pbakaus/impeccable/main/skill/reference/animate.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "motion",
      "frontend"
    ]
  },
  {
    "order": 22,
    "featuredRank": null,
    "id": "raphaelsalaja/animate",
    "slug": "uiskills--raphaelsalaja--animate",
    "name": "Animate",
    "owner": "raphaelsalaja",
    "rawSlug": "animate",
    "description": "Find where content teleports between states and add the smallest motion that explains each change.",
    "rawUrl": "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/animate/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "motion"
    ]
  },
  {
    "order": 23,
    "featuredRank": null,
    "id": "mengto/animate-3d-construction",
    "slug": "uiskills--mengto--animate-3d-construction",
    "name": "Animate 3D Construction",
    "owner": "mengto",
    "rawSlug": "animate-3d-construction",
    "description": "Animate a 3D structure assembling through scaffolding and staged reveals until it matches the playable model.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/animate-3d-construction/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "3d"
    ]
  },
  {
    "order": 24,
    "featuredRank": null,
    "id": "emilkowalski/animate-expo",
    "slug": "uiskills--emilkowalski--animate-expo",
    "name": "Animate Expo",
    "owner": "emilkowalski",
    "rawSlug": "animate-expo",
    "description": "Build animations in React Native and Expo, making the decisions in the order that determines whether they feel right — should it animate, which thread it runs on, which properties, spring or timing, how the gesture hands off, how it degrades. Writes the implementation with Reanimated, Gesture Handler, Expo Router and expo-haptics. Use when animating anything in an Expo app, adding gestures, sheets, screen transitions, press feedback or haptics, or fixing motion that stutters on device. For web animation use animate.",
    "rawUrl": "https://raw.githubusercontent.com/emilkowalski/skills/main/skills/animate-expo/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "motion",
      "frontend"
    ]
  },
  {
    "order": 25,
    "featuredRank": null,
    "id": "mengto/animate-ink-landscapes",
    "slug": "uiskills--mengto--animate-ink-landscapes",
    "name": "Animate Ink Landscapes",
    "owner": "mengto",
    "rawSlug": "animate-ink-landscapes",
    "description": "Reveal a landscape drawing in irregular brush passes on scroll, then settle into the finished wash.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/animate-ink-landscapes/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 26,
    "featuredRank": null,
    "id": "mengto/animate-procedural-birds",
    "slug": "uiskills--mengto--animate-procedural-birds",
    "name": "Animate Procedural Birds",
    "owner": "mengto",
    "rawSlug": "animate-procedural-birds",
    "description": "Build a small Three.js bird with folding wings, independent head and tail motion, and grounded toes.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/animate-procedural-birds/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "3d"
    ]
  },
  {
    "order": 27,
    "featuredRank": null,
    "id": "prototyperai/animate-ui",
    "slug": "uiskills--prototyperai--animate-ui",
    "name": "Animate UI",
    "owner": "prototyperai",
    "rawSlug": "animate-ui",
    "description": "Prototyper UI animation conventions for writing, reviewing, or debugging transition code, overlay enter/exit, press feedback, and prefers-reduced-motion.",
    "rawUrl": "https://raw.githubusercontent.com/PrototyperAI/prototyper-ui/main/apps/docs/skill/animate-ui/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "motion"
    ]
  },
  {
    "order": 28,
    "featuredRank": null,
    "id": "elithrar/animated-sprites",
    "slug": "uiskills--elithrar--animated-sprites",
    "name": "Animated Sprites",
    "owner": "elithrar",
    "rawSlug": "animated-sprites",
    "description": "Create, repair, and review custom characters for 2D animation, animated sprite sheets, and custom Codex or ChatGPT pets, with consistent identity, readable motion, and timing-faithful previews.",
    "rawUrl": "https://raw.githubusercontent.com/elithrar/dotfiles/main/.agents/skills/animated-sprites/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 29,
    "featuredRank": null,
    "id": "mengto/animation-on-scroll",
    "slug": "uiskills--mengto--animation-on-scroll",
    "name": "Animation On Scroll",
    "owner": "mengto",
    "rawSlug": "animation-on-scroll",
    "description": "Use when you need scroll-driven motion that feels intentional instead of noisy or overdone.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/animation-on-scroll/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "motion",
      "frontend"
    ]
  },
  {
    "order": 30,
    "featuredRank": null,
    "id": "emilkowalski/animation-performance",
    "slug": "uiskills--emilkowalski--animation-performance",
    "name": "Animation Performance",
    "owner": "emilkowalski",
    "rawSlug": "animation-performance",
    "description": "Keep web animations inside the frame budget — animate composite-only properties, keep motion off the main thread when the page is busy, and find the cause when an animation drops frames. Covers the layout/paint/composite pipeline, cheaper property swaps, CSS vs WAAPI vs requestAnimationFrame, Framer Motion's hardware-accelerated path, React re-rendering per frame, inherited CSS variable recalculation, blur cost, and when `will-change` actually helps. Use when an animation is janky, choppy, stutters, or drops frames; when choosing which property to animate; when deciding between CSS and JS animation on performance grounds; or when reaching for `will-change` or GPU layers. For choosing easing, duration, or whether to animate at all use animate; for reviewing motion as a whole use review-animations.",
    "rawUrl": "https://raw.githubusercontent.com/emilkowalski/skills/main/skills/animation-performance/SKILL.md",
    "primaryTopic": "performance",
    "primaryTopicName": "Performance",
    "topics": [
      "performance",
      "motion",
      "frontend"
    ]
  },
  {
    "order": 31,
    "featuredRank": null,
    "id": "mengto/animation-systems",
    "slug": "uiskills--mengto--animation-systems",
    "name": "Animation Systems",
    "owner": "mengto",
    "rawSlug": "animation-systems",
    "description": "Use when building a coherent animation system instead of one-off motion tweaks.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/animation-systems/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "motion",
      "frontend"
    ]
  },
  {
    "order": 32,
    "featuredRank": null,
    "id": "emilkowalski/animation-vocabulary",
    "slug": "uiskills--emilkowalski--animation-vocabulary",
    "name": "Animation Vocabulary",
    "owner": "emilkowalski",
    "rawSlug": "animation-vocabulary",
    "description": "Sharpen motion language so animation choices feel deliberate and consistent.",
    "rawUrl": "https://raw.githubusercontent.com/emilkowalski/skills/main/skills/animation-vocabulary/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 33,
    "featuredRank": null,
    "id": "antfu/antfu",
    "slug": "uiskills--antfu--antfu",
    "name": "Antfu",
    "owner": "antfu",
    "rawSlug": "antfu",
    "description": "Anthony Fu's opinionated tooling and conventions for JavaScript/TypeScript projects.",
    "rawUrl": "https://raw.githubusercontent.com/antfu/skills/main/skills/antfu/SKILL.md",
    "primaryTopic": "performance",
    "primaryTopicName": "Performance",
    "topics": [
      "performance",
      "frontend",
      "tooling"
    ]
  },
  {
    "order": 34,
    "featuredRank": null,
    "id": "antfu/antfu-design",
    "slug": "uiskills--antfu--antfu-design",
    "name": "Antfu Design",
    "owner": "antfu",
    "rawSlug": "antfu-design",
    "description": "antfu-style design conventions, broadened. UnoCSS-first, class-based semantic tokens with dual light/dark for tooling and devtools UIs, plus design-read, anti-slop, and micro-interaction polish for landing pages and product surfaces. Use when building or refactoring any interface with UnoCSS.",
    "rawUrl": "https://raw.githubusercontent.com/antfu/design/main/skills/antfu-design/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 35,
    "featuredRank": null,
    "id": "jalaalrd/anti-ai-slop-writing",
    "slug": "uiskills--jalaalrd--anti-ai-slop-writing",
    "name": "Anti AI Slop Writing",
    "owner": "jalaalrd",
    "rawSlug": "anti-ai-slop-writing",
    "description": "Produce human-sounding text that avoids detectable AI patterns with banned vocabulary, structural variety, and voice calibration.",
    "rawUrl": "https://raw.githubusercontent.com/jalaalrd/anti-ai-slop-writing/main/skills/anti-ai-slop-writing/SKILL.md",
    "primaryTopic": "tooling",
    "primaryTopicName": "Tooling",
    "topics": [
      "tooling"
    ]
  },
  {
    "order": 36,
    "featuredRank": null,
    "id": "elithrar/anti-slop",
    "slug": "uiskills--elithrar--anti-slop",
    "name": "Anti Slop",
    "owner": "elithrar",
    "rawSlug": "anti-slop",
    "description": "Detect and remove AI writing tells from prose while preserving the author's voice in blogs, docs, emails, and reports.",
    "rawUrl": "https://raw.githubusercontent.com/elithrar/dotfiles/main/.agents/skills/anti-slop/SKILL.md",
    "primaryTopic": "tooling",
    "primaryTopicName": "Tooling",
    "topics": [
      "tooling"
    ]
  },
  {
    "order": 37,
    "featuredRank": null,
    "id": "addyosmani/api-and-interface-design",
    "slug": "uiskills--addyosmani--api-and-interface-design",
    "name": "API And Interface Design",
    "owner": "addyosmani",
    "rawSlug": "api-and-interface-design",
    "description": "Guides stable API and interface design. Use when designing APIs, module boundaries, or any public interface. Use when creating REST or GraphQL endpoints, defining type contracts between modules, or establishing boundaries between frontend and backend.",
    "rawUrl": "https://raw.githubusercontent.com/addyosmani/agent-skills/main/skills/api-and-interface-design/SKILL.md",
    "primaryTopic": "architecture",
    "primaryTopicName": "Architecture",
    "topics": [
      "architecture",
      "systems",
      "frontend"
    ]
  },
  {
    "order": 38,
    "featuredRank": null,
    "id": "dickwu/apple-design",
    "slug": "uiskills--dickwu--apple-design",
    "name": "Apple Design",
    "owner": "dickwu",
    "rawSlug": "apple-design",
    "description": "Cross-platform UI/UX design reviewer grounded in Apple's Human Interface Guidelines plus a design-craft lens for distinctive, non-templated mobile and desktop app work.",
    "rawUrl": "https://raw.githubusercontent.com/dickwu/apple-design-skill/main/SKILL.md",
    "primaryTopic": "accessibility",
    "primaryTopicName": "Accessibility",
    "topics": [
      "accessibility",
      "visual"
    ]
  },
  {
    "order": 39,
    "featuredRank": null,
    "id": "emilkowalski/apple-design",
    "slug": "uiskills--emilkowalski--apple-design",
    "name": "Apple Design",
    "owner": "emilkowalski",
    "rawSlug": "apple-design",
    "description": "Apple's approach to interface design and fluid, physical motion, translated for the web. Use when building or reviewing gesture-driven UI, spring animations, drag/swipe/sheet interactions, momentum and interruptible transitions, translucent materials and depth, typography (optical sizing, tracking, leading), reduced-motion, or the design foundations (feedback, spatial consistency, restraint) behind Apple-style interfaces.",
    "rawUrl": "https://raw.githubusercontent.com/emilkowalski/skills/main/skills/apple-design/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "motion",
      "visual"
    ]
  },
  {
    "order": 40,
    "featuredRank": null,
    "id": "justinwetch/apple-hig",
    "slug": "uiskills--justinwetch--apple-hig",
    "name": "Apple Hig",
    "owner": "justinwetch",
    "rawSlug": "apple-hig",
    "description": "Apple Human Interface Guidelines reference with platform-specific design rules, component specs, measurements, and interaction patterns for iOS, iPadOS, macOS, tvOS, visionOS, and watchOS.",
    "rawUrl": "https://raw.githubusercontent.com/justinwetch/HIGAgentSkills/main/SKILL.md",
    "primaryTopic": "accessibility",
    "primaryTopicName": "Accessibility",
    "topics": [
      "accessibility",
      "systems",
      "visual"
    ]
  },
  {
    "order": 41,
    "featuredRank": null,
    "id": "joe-bell/apple-web-app",
    "slug": "uiskills--joe-bell--apple-web-app",
    "name": "Apple Web App",
    "owner": "joe-bell",
    "rawSlug": "apple-web-app",
    "description": "Implement, debug, or audit iPhone/iPad Add to Home Screen and macOS Safari Add to Dock web app UI: safe areas, status bar, theme color, manifest, icons, splash screens, and installed navigation.",
    "rawUrl": "https://raw.githubusercontent.com/joe-bell/skills/main/skills/apple-web-app/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend"
    ]
  },
  {
    "order": 42,
    "featuredRank": null,
    "id": "appllama/appllama-app-design-skill",
    "slug": "uiskills--appllama--appllama-app-design-skill",
    "name": "Appllama App Design Skill",
    "owner": "appllama",
    "rawSlug": "appllama-app-design-skill",
    "description": "Build native-feeling, benchmark-quality mobile app screens (Expo / React Native). Use when designing or implementing any mobile UI — screens, flows, onboarding, paywalls, tab bars, sheets, settings, empty states — or when polishing motion, navigation, typography, dark mode, or perceived performance. Enforces Apple HIG fidelity, semantic colors, native controls, anti-slop discipline, navigation semantics, purposeful Reanimated motion, a full-motion simulator-verified iteration loop, and a study-real-apps-first workflow.",
    "rawUrl": "https://raw.githubusercontent.com/Appllama/appllama-skills/main/skills/appllama-app-design-skill/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "visual"
    ]
  },
  {
    "order": 43,
    "featuredRank": null,
    "id": "appllama/appllama-usage",
    "slug": "uiskills--appllama--appllama-usage",
    "name": "Appllama Usage",
    "owner": "appllama",
    "rawSlug": "appllama-usage",
    "description": "Use the Appllama MCP well: research real top-grossing mobile apps, their screens, flows, and UI elements, then build from what you learn. Load when the Appllama MCP is connected and the task involves building a mobile app or screen, researching app design patterns, studying onboarding, paywall, or feature flows, or improving an existing screen.",
    "rawUrl": "https://raw.githubusercontent.com/Appllama/appllama-skills/main/skills/appllama-usage/SKILL.md",
    "primaryTopic": "tooling",
    "primaryTopicName": "Tooling",
    "topics": [
      "tooling",
      "visual"
    ]
  },
  {
    "order": 44,
    "featuredRank": null,
    "id": "edenspiekermann/apply-design-system",
    "slug": "uiskills--edenspiekermann--apply-design-system",
    "name": "Apply Design System",
    "owner": "edenspiekermann",
    "rawSlug": "apply-design-system",
    "description": "Reconnect an existing Figma design to published design system components instead of detached layers, local wrappers, or one-off assets.",
    "rawUrl": "https://raw.githubusercontent.com/edenspiekermann/Skills/main/skills/apply-design-system/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend"
    ]
  },
  {
    "order": 45,
    "featuredRank": null,
    "id": "tt-a1i/archify",
    "slug": "uiskills--tt-a1i--archify",
    "name": "Archify",
    "owner": "tt-a1i",
    "rawSlug": "archify",
    "description": "Create polished, validated architecture, workflow, sequence, data-flow, and lifecycle/state diagrams as explorable standalone HTML with inline SVG, dark/light themes, optional trace motion, and PNG/JPEG/WebP/SVG/WebM export. Accept plain-language requirements or pasted Mermaid flowchart, sequenceDiagram, and stateDiagram input; inspect repository evidence when the diagram must reflect real code. Use when the user asks to visualize system architecture, infrastructure, cloud/security/network topology, technical workflows, API call sequences, request lifecycles, data pipelines, ETL/ELT, data lineage, state machines, or to convert/beautify Mermaid. Also use for everyday subjects with steps, parts, relationships, or states: a leave or travel plan, an application or approval process, a back-and-forth such as renting, where money or documents go, or where an application or order stands. Not for numeric charts or dashboards.",
    "rawUrl": "https://raw.githubusercontent.com/tt-a1i/archify/main/archify/SKILL.md",
    "primaryTopic": "architecture",
    "primaryTopicName": "Architecture",
    "topics": [
      "architecture",
      "frontend"
    ]
  },
  {
    "order": 46,
    "featuredRank": null,
    "id": "tt-a1i/archify-review",
    "slug": "uiskills--tt-a1i--archify-review",
    "name": "Archify Review",
    "owner": "tt-a1i",
    "rawSlug": "archify-review",
    "description": "Review Archify issues, PRs, or code through value, cost, and impact to support evidence-based maintenance decisions. Use for issue triage, change reviews, and code quality assessments.",
    "rawUrl": "https://raw.githubusercontent.com/tt-a1i/archify/main/.agents/skills/archify-review/SKILL.md",
    "primaryTopic": "architecture",
    "primaryTopicName": "Architecture",
    "topics": [
      "architecture",
      "frontend"
    ]
  },
  {
    "order": 47,
    "featuredRank": null,
    "id": "mengto/article-prompts-to-skills",
    "slug": "uiskills--mengto--article-prompts-to-skills",
    "name": "Article Prompts To Skills",
    "owner": "mengto",
    "rawSlug": "article-prompts-to-skills",
    "description": "Convert an article, tutorial, or prompt pack into focused reusable AgentSkills, one independent capability per skill, with portable instructions, example prompts, working demos, preview screenshots, validation, gallery updates, and a narrow commit. Use when the user asks to turn an article's prompts, tutorial sections, design patterns, interactions, or workflow ideas into complete skills rather than leaving them as prose.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/codex/article-prompts-to-skills/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 48,
    "featuredRank": null,
    "id": "iart-ai/ascii-animation",
    "slug": "uiskills--iart-ai--ascii-animation",
    "name": "Ascii Animation",
    "owner": "iart-ai",
    "rawSlug": "ascii-animation",
    "description": "This skill should be used when the user asks to \"make an ASCII animation\", \"build a terminal/CLI intro or loader\", \"convert an image or video to ASCII art\", \"add an ASCII shader/post-effect to a canvas or Three.js scene\", \"create retro/hacker text-character motion\", or \"animate text characters with a brightness ramp\". Covers generative ASCII fields, image/video/3D-to-ASCII, and animated character art for both web and terminal.",
    "rawUrl": "https://raw.githubusercontent.com/iart-ai/web-animation-skills/main/skills/ascii-animation/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "frontend",
      "video"
    ]
  },
  {
    "order": 49,
    "featuredRank": null,
    "id": "jdhruv14/ascii-diorama",
    "slug": "uiskills--jdhruv14--ascii-diorama",
    "name": "Ascii Diorama",
    "owner": "jdhruv14",
    "rawSlug": "ascii-diorama",
    "description": "Build tilt-shift ASCII miniatures, which are small, dense, living 3D worlds in Three.js drawn entirely as coloured monospace characters and seen from high above with the top and bottom of the view blurred like a scale model. Use when someone asks for an ASCII scene, ASCII shader or renderer, glyph-rendered or text-mode 3D, an ASCII diorama or miniature, a tilt-shift ASCII effect, or a dense little world in this style. The result is a live web page that animates and loops.",
    "rawUrl": "https://raw.githubusercontent.com/JDhruv14/ascii-diorama/main/SKILL.md",
    "primaryTopic": "3d",
    "primaryTopicName": "3D",
    "topics": [
      "3d",
      "visual"
    ]
  },
  {
    "order": 50,
    "featuredRank": null,
    "id": "mattpocock/ask-matt",
    "slug": "uiskills--mattpocock--ask-matt",
    "name": "Ask Matt",
    "owner": "mattpocock",
    "rawSlug": "ask-matt",
    "description": "Router that picks the right Matt Pocock engineering flow for the current task.",
    "rawUrl": "https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/ask-matt/SKILL.md",
    "primaryTopic": "architecture",
    "primaryTopicName": "Architecture",
    "topics": [
      "architecture",
      "frontend",
      "tooling"
    ]
  },
  {
    "order": 51,
    "featuredRank": null,
    "id": "emilkowalski/ask-sonner",
    "slug": "uiskills--emilkowalski--ask-sonner",
    "name": "Ask Sonner",
    "owner": "emilkowalski",
    "rawSlug": "ask-sonner",
    "description": "Guide to Sonner, the React toast library — install and wire up the Toaster, pick the right toast() call, promise and loading toasts, updating, dismissing and persisting toasts, styling, theming and icons, positioning and multiple toasters. Use when working with Sonner or troubleshooting it — toasts that don't appear, appear twice, lose their styles, ignore Tailwind classes, sit behind a modal, or don't follow dark mode.",
    "rawUrl": "https://raw.githubusercontent.com/emilkowalski/skills/main/skills/ask-sonner/SKILL.md",
    "primaryTopic": "shadcn-ui-development",
    "primaryTopicName": "Shadcn UI",
    "topics": [
      "shadcn-ui-development",
      "interaction",
      "frontend",
      "tooling"
    ]
  },
  {
    "order": 52,
    "featuredRank": null,
    "id": "mengto/atmosphere-background",
    "slug": "uiskills--mengto--atmosphere-background",
    "name": "Atmosphere Background",
    "owner": "mengto",
    "rawSlug": "atmosphere-background",
    "description": "Create a dark atmospheric background with drifting vertical light folds, screen-blended glow, and a concentrated luminous corner or lower-edge bloom.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/atmosphere-background/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 53,
    "featuredRank": null,
    "id": "pbakaus/audit",
    "slug": "uiskills--pbakaus--audit",
    "name": "Audit",
    "owner": "pbakaus",
    "rawSlug": "audit",
    "description": "Run technical UI quality audits across accessibility, performance, theming, responsive behavior, and anti-patterns.",
    "rawUrl": "https://raw.githubusercontent.com/pbakaus/impeccable/main/skill/reference/audit.md",
    "primaryTopic": "accessibility",
    "primaryTopicName": "Accessibility",
    "topics": [
      "accessibility",
      "performance",
      "testing"
    ]
  },
  {
    "order": 54,
    "featuredRank": null,
    "id": "raphaelsalaja/audit",
    "slug": "uiskills--raphaelsalaja--audit",
    "name": "Audit",
    "owner": "raphaelsalaja",
    "rawSlug": "audit",
    "description": "Review a change against this interface collection and return one ranked report.",
    "rawUrl": "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/audit/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems"
    ]
  },
  {
    "order": 55,
    "featuredRank": null,
    "id": "mengto/audit-ai-design-slop",
    "slug": "uiskills--mengto--audit-ai-design-slop",
    "name": "Audit AI Design Slop",
    "owner": "mengto",
    "rawSlug": "audit-ai-design-slop",
    "description": "Audit websites, apps, screenshots, mockups, and design code for harmful AI-design clichés, generic generated defaults, and established UI defects. Use when the user wants evidence-backed design feedback, an anti-slop review, or a removal-first cleanup plan without a speculative redesign.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/ui/audit-ai-design-slop/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 56,
    "featuredRank": null,
    "id": "accesslint/audit-and-fix",
    "slug": "uiskills--accesslint--audit-and-fix",
    "name": "Audit And Fix",
    "owner": "accesslint",
    "rawSlug": "audit-and-fix",
    "description": "Accessibility auditing and remediation workflow that combines detection, prioritization, and practical fixes for WCAG issues.",
    "rawUrl": "https://raw.githubusercontent.com/AccessLint/claude-marketplace/main/plugins/accesslint/skills/accessibility-audit/SKILL.md",
    "primaryTopic": "accessibility",
    "primaryTopicName": "Accessibility",
    "topics": [
      "accessibility",
      "frontend",
      "testing"
    ]
  },
  {
    "order": 57,
    "featuredRank": null,
    "id": "edenspiekermann/audit-design-system",
    "slug": "uiskills--edenspiekermann--audit-design-system",
    "name": "Audit Design System",
    "owner": "edenspiekermann",
    "rawSlug": "audit-design-system",
    "description": "Audit a Figma screen or component for design-system drift, including missing shared components, local overrides, and unbound tokens.",
    "rawUrl": "https://raw.githubusercontent.com/edenspiekermann/Skills/main/skills/audit-design-system/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend"
    ]
  },
  {
    "order": 58,
    "featuredRank": null,
    "id": "mengto/audit-reference-originality",
    "slug": "uiskills--mengto--audit-reference-originality",
    "name": "Audit Reference Originality",
    "owner": "mengto",
    "rawSlug": "audit-reference-originality",
    "description": "Audit a website or digital experience against its supplied source references for originality and plagiarism risk. Use when Codex must compare current or historical site output with reference pages, capture packs, screenshots, copy, brands, numbers, images, assets, videos, layouts, motion, or code; raise evidence-backed red flags; distinguish common visual grammar from distinctive copying; and propose concrete fixes without making unsupported legal claims.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/codex/audit-reference-originality/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 59,
    "featuredRank": null,
    "id": "mengto/audit-verify-explain-grade-5",
    "slug": "uiskills--mengto--audit-verify-explain-grade-5",
    "name": "Audit Verify Explain Grade 5",
    "owner": "mengto",
    "rawSlug": "audit-verify-explain-grade-5",
    "description": "Audit work, verify claims with concrete evidence, and explain the result in simple grade-5 language. Use when the user asks to review, audit, check, verify, explain a change, explain a fix, summarize test results, validate whether something works, or translate technical findings into plain language for non-technical readers.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/codex/audit-verify-explain-grade-5/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 60,
    "featuredRank": null,
    "id": "mengto/aura-asset-images",
    "slug": "uiskills--mengto--aura-asset-images",
    "name": "Aura Asset Images",
    "owner": "mengto",
    "rawSlug": "aura-asset-images",
    "description": "Use when you need high-quality stock-style images from Aura Assets (aura.build/assets) similar to Unsplash for design mockups and marketing: backgrounds, abstract wallpapers, architecture, portraits, and headshots. Includes a workflow for searching by tag on aura.build/assets and returns 5 real image URLs per category plus practical guidance for using different resolutions and aspect ratios.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/media/aura-asset-images/SKILL.md",
    "primaryTopic": "video",
    "primaryTopicName": "Video",
    "topics": [
      "video",
      "visual"
    ]
  },
  {
    "order": 61,
    "featuredRank": null,
    "id": "mengto/author-game-levels",
    "slug": "uiskills--mengto--author-game-levels",
    "name": "Author Game Levels",
    "owner": "mengto",
    "rawSlug": "author-game-levels",
    "description": "Author or revise readable, flat-world Three.js game levels. Use for movement and camera routes, collision and navigation, encounter zones, landmarks, objectives, pickups, motivated lighting, visibility, deterministic level data, or desktop and mobile playthrough verification.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/author-game-levels/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "visual"
    ]
  },
  {
    "order": 62,
    "featuredRank": null,
    "id": "raphaelsalaja/avatar",
    "slug": "uiskills--raphaelsalaja--avatar",
    "name": "Avatar",
    "owner": "raphaelsalaja",
    "rawSlug": "avatar",
    "description": "Draw an object as a flat character with capsule eyes and animate glance, blink, breath, pointer follow, and sleep.",
    "rawUrl": "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/avatar/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 63,
    "featuredRank": null,
    "id": "insane0777/awwwards-design-md",
    "slug": "uiskills--insane0777--awwwards-design-md",
    "name": "Awwwards Design Md",
    "owner": "insane0777",
    "rawSlug": "awwwards-design-md",
    "description": "Create an evidence-backed DESIGN.md for any public website URL. Use when asked to extract a site's design system, colors, typography, spacing, radii, shadows, components, or to generate a design.md compatible with Google's design.md format. Composes the awwwards MCP inspection and capture tools.",
    "rawUrl": "https://raw.githubusercontent.com/INSANE0777/awwwards-skills/main/skills/awwwards-design-md/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 64,
    "featuredRank": null,
    "id": "insane0777/awwwards-inspiration",
    "slug": "uiskills--insane0777--awwwards-inspiration",
    "name": "Awwwards Inspiration",
    "owner": "insane0777",
    "rawSlug": "awwwards-inspiration",
    "description": "Use when building a site that needs design references (for example \"make it feel premium\" or \"dark 3D portfolio vibes\"), when the user asks for standalone inspiration research from award-winning sites, or when setting up the awwwards-mcp local index or live-capture tooling.",
    "rawUrl": "https://raw.githubusercontent.com/INSANE0777/awwwards-skills/main/skills/awwwards-inspiration/SKILL.md",
    "primaryTopic": "visual",
    "primaryTopicName": "Visual",
    "topics": [
      "visual"
    ]
  },
  {
    "order": 65,
    "featuredRank": null,
    "id": "insane0777/awwwards-motion-study",
    "slug": "uiskills--insane0777--awwwards-motion-study",
    "name": "Awwwards Motion Study",
    "owner": "insane0777",
    "rawSlug": "awwwards-motion-study",
    "description": "Use when building a site whose reference has animation, before writing motion code and again when verifying a build. Teaches what to record from a live site, how to study the recordings frame by frame, how to turn the study into a motion inventory, and how to verify the build's motion against the reference.",
    "rawUrl": "https://raw.githubusercontent.com/INSANE0777/awwwards-skills/main/skills/awwwards-motion-study/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 66,
    "featuredRank": null,
    "id": "insane0777/awwwards-section-loop",
    "slug": "uiskills--insane0777--awwwards-section-loop",
    "name": "Awwwards Section Loop",
    "owner": "insane0777",
    "rawSlug": "awwwards-section-loop",
    "description": "Use when recreating or rebuilding a multi-section page from a reference site, section by section. Teaches the loop from page structure to per-section capture, build, geometry gate, and lock, including when a page must be treated as one unit because it shares a WebGL canvas.",
    "rawUrl": "https://raw.githubusercontent.com/INSANE0777/awwwards-skills/main/skills/awwwards-section-loop/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 67,
    "featuredRank": null,
    "id": "mengto/background-grid-webgl",
    "slug": "uiskills--mengto--background-grid-webgl",
    "name": "Background Grid Webgl",
    "owner": "mengto",
    "rawSlug": "background-grid-webgl",
    "description": "Create a perspective WebGL background grid with fading lines, subtle particle haze, slow forward drift, and gentle camera parallax.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/background-grid-webgl/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 68,
    "featuredRank": null,
    "id": "arla6ka/badge-trail",
    "slug": "uiskills--arla6ka--badge-trail",
    "name": "Badge Trail",
    "owner": "arla6ka",
    "rawSlug": "badge-trail",
    "description": "Builds a DOM pointer trail that drops tiny uppercase monospace badges of design terms behind the cursor, each on a slowly walking hue, slamming in from behind the direction of travel, holding with a faint wobble and flicking out rotated, never overlapping, with a ghost cursor that draws the trail when nobody is pointing. Use when someone asks for a cursor trail, a mouse trail of tags or labels, a playful hover effect on a hero, or stickers that follow the pointer.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/badge-trail/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 69,
    "featuredRank": null,
    "id": "mrstev3n/balise-affinity",
    "slug": "uiskills--mrstev3n--balise-affinity",
    "name": "Balise Affinity",
    "owner": "mrstev3n",
    "rawSlug": "balise-affinity",
    "description": "Audit Affinity documents: object choices, text modes, non-destructive edits, overlays, and production setup.",
    "rawUrl": "https://raw.githubusercontent.com/mrstev3n/balise-skills/main/skills/balise-affinity/SKILL.md",
    "primaryTopic": "tooling",
    "primaryTopicName": "Tooling",
    "topics": [
      "tooling",
      "visual"
    ]
  },
  {
    "order": 70,
    "featuredRank": null,
    "id": "mrstev3n/balise-affinity-mcp",
    "slug": "uiskills--mrstev3n--balise-affinity-mcp",
    "name": "Balise Affinity MCP",
    "owner": "mrstev3n",
    "rawSlug": "balise-affinity-mcp",
    "description": "Edit the open Affinity document through the Affinity MCP: layers, geometry, type, fills, exports, and a visual check.",
    "rawUrl": "https://raw.githubusercontent.com/mrstev3n/balise-skills/main/skills/balise-affinity-mcp/SKILL.md",
    "primaryTopic": "tooling",
    "primaryTopicName": "Tooling",
    "topics": [
      "tooling",
      "visual"
    ]
  },
  {
    "order": 71,
    "featuredRank": null,
    "id": "mrstev3n/balise-brand-naming",
    "slug": "uiskills--mrstev3n--balise-brand-naming",
    "name": "Balise Brand Naming",
    "owner": "mrstev3n",
    "rawSlug": "balise-brand-naming",
    "description": "Turn a fuzzy brand idea into a reasoned exploration of the name and the territory around it.",
    "rawUrl": "https://raw.githubusercontent.com/mrstev3n/balise-skills/main/skills/balise-brand-naming/SKILL.md",
    "primaryTopic": "visual",
    "primaryTopicName": "Visual",
    "topics": [
      "visual"
    ]
  },
  {
    "order": 72,
    "featuredRank": null,
    "id": "mrstev3n/balise-content-test",
    "slug": "uiskills--mrstev3n--balise-content-test",
    "name": "Balise Content Test",
    "owner": "mrstev3n",
    "rawSlug": "balise-content-test",
    "description": "Stress-test Figma screens with long text, missing values, localization, RTL, large type, and awkward media.",
    "rawUrl": "https://raw.githubusercontent.com/mrstev3n/balise-skills/main/figma-skills/balise-content-test/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction"
    ]
  },
  {
    "order": 73,
    "featuredRank": null,
    "id": "mrstev3n/balise-design-system",
    "slug": "uiskills--mrstev3n--balise-design-system",
    "name": "Balise Design System",
    "owner": "mrstev3n",
    "rawSlug": "balise-design-system",
    "description": "Shape a design system from Figma into code: tokens, themes, type scales, color ramps, and component patterns.",
    "rawUrl": "https://raw.githubusercontent.com/mrstev3n/balise-skills/main/skills/balise-design-system/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "visual"
    ]
  },
  {
    "order": 74,
    "featuredRank": null,
    "id": "mrstev3n/balise-handoff",
    "slug": "uiskills--mrstev3n--balise-handoff",
    "name": "Balise Handoff",
    "owner": "mrstev3n",
    "rawSlug": "balise-handoff",
    "description": "Prepare Figma screens and flows for implementation, with scope, source of truth, open decisions, and acceptance criteria.",
    "rawUrl": "https://raw.githubusercontent.com/mrstev3n/balise-skills/main/figma-skills/balise-handoff/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend"
    ]
  },
  {
    "order": 75,
    "featuredRank": null,
    "id": "mrstev3n/balise-idea",
    "slug": "uiskills--mrstev3n--balise-idea",
    "name": "Balise Idea",
    "owner": "mrstev3n",
    "rawSlug": "balise-idea",
    "description": "Keep an exportable visual trace of opportunities, experiments, and decisions without treating the canvas as the source of truth.",
    "rawUrl": "https://raw.githubusercontent.com/mrstev3n/balise-skills/main/figma-skills/balise-idea/SKILL.md",
    "primaryTopic": "visual",
    "primaryTopicName": "Visual",
    "topics": [
      "visual"
    ]
  },
  {
    "order": 76,
    "featuredRank": null,
    "id": "mrstev3n/balise-motion-graphic",
    "slug": "uiskills--mrstev3n--balise-motion-graphic",
    "name": "Balise Motion Graphic",
    "owner": "mrstev3n",
    "rawSlug": "balise-motion-graphic",
    "description": "Direct rendered motion graphics from brief to export: brand motion, titles, kinetic type, explainers, and loops.",
    "rawUrl": "https://raw.githubusercontent.com/mrstev3n/balise-skills/main/skills/balise-motion-graphic/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "video"
    ]
  },
  {
    "order": 77,
    "featuredRank": null,
    "id": "mrstev3n/balise-trustworthy-flows",
    "slug": "uiskills--mrstev3n--balise-trustworthy-flows",
    "name": "Balise Trustworthy Flows",
    "owner": "mrstev3n",
    "rawSlug": "balise-trustworthy-flows",
    "description": "Review consequential Figma flows such as consent, pricing, cancellation, and destructive actions for uneven or unclear choices.",
    "rawUrl": "https://raw.githubusercontent.com/mrstev3n/balise-skills/main/figma-skills/balise-trustworthy-flows/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction"
    ]
  },
  {
    "order": 78,
    "featuredRank": null,
    "id": "mrstev3n/balise-ui-states",
    "slug": "uiskills--mrstev3n--balise-ui-states",
    "name": "Balise UI States",
    "owner": "mrstev3n",
    "rawSlug": "balise-ui-states",
    "description": "Fill in missing UI states for Figma screens: empty, loading, success, error, offline, permission, and recovery.",
    "rawUrl": "https://raw.githubusercontent.com/mrstev3n/balise-skills/main/figma-skills/balise-ui-states/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction"
    ]
  },
  {
    "order": 79,
    "featuredRank": null,
    "id": "mrstev3n/balise-ux-writing",
    "slug": "uiskills--mrstev3n--balise-ux-writing",
    "name": "Balise UX Writing",
    "owner": "mrstev3n",
    "rawSlug": "balise-ux-writing",
    "description": "Reviews, rewrites, creates, harmonizes, and implements user-centered interface copy across design files, screenshots, product specifications, source code, localization catalogs, prototypes, and rendered applications. Use for buttons, navigation, forms, errors, empty states, onboarding, confirmations, settings, consent, notifications, help, and system feedback while preserving product behavior, terminology, voice, accessibility, localization, legal meaning, component structure, and implementation constraints.",
    "rawUrl": "https://raw.githubusercontent.com/mrstev3n/balise-skills/main/skills/balise-ux-writing/SKILL.md",
    "primaryTopic": "accessibility",
    "primaryTopicName": "Accessibility",
    "topics": [
      "accessibility",
      "frontend"
    ]
  },
  {
    "order": 80,
    "featuredRank": null,
    "id": "mrstev3n/balise-visual-references",
    "slug": "uiskills--mrstev3n--balise-visual-references",
    "name": "Balise Visual References",
    "owner": "mrstev3n",
    "rawSlug": "balise-visual-references",
    "description": "Collect visual references and turn them into original design principles for Figma work.",
    "rawUrl": "https://raw.githubusercontent.com/mrstev3n/balise-skills/main/figma-skills/balise-visual-references/SKILL.md",
    "primaryTopic": "visual",
    "primaryTopicName": "Visual",
    "topics": [
      "visual"
    ]
  },
  {
    "order": 81,
    "featuredRank": null,
    "id": "mrstev3n/balise-webmotion",
    "slug": "uiskills--mrstev3n--balise-webmotion",
    "name": "Balise Webmotion",
    "owner": "mrstev3n",
    "rawSlug": "balise-webmotion",
    "description": "Research and build web motion: scroll stories, page transitions, micro-interactions, and short motion prototypes.",
    "rawUrl": "https://raw.githubusercontent.com/mrstev3n/balise-skills/main/skills/balise-webmotion/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "motion"
    ]
  },
  {
    "order": 82,
    "featuredRank": null,
    "id": "nextlevelbuilder/banner-design",
    "slug": "uiskills--nextlevelbuilder--banner-design",
    "name": "Banner Design",
    "owner": "nextlevelbuilder",
    "rawSlug": "banner-design",
    "description": "Design banners for social media, ads, website heroes, creative assets, and print. Multiple art direction options with AI-generated visuals. Actions: design, create, generate banner. Platforms: Facebook, Twitter/X, LinkedIn, YouTube, Instagram, Google Display, website hero, print. Styles: minimalist, gradient, bold typography, photo-based, illustrated, geometric, retro, glassmorphism, 3D, neon, duotone, editorial, collage. Uses ui-ux-pro-max, frontend-design, ai-artist, ai-multimodal skills.",
    "rawUrl": "https://raw.githubusercontent.com/nextlevelbuilder/ui-ux-pro-max-skill/main/.claude/skills/banner-design/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 83,
    "featuredRank": null,
    "id": "ibelick/baseline-ui",
    "slug": "uiskills--ibelick--baseline-ui",
    "name": "Baseline UI",
    "owner": "ibelick",
    "rawSlug": "baseline-ui",
    "description": "Quickly deslop UI code by fixing spacing, hierarchy, typography, and small layout issues. Use when the interface needs a fast cleanup or polish pass.",
    "rawUrl": "https://raw.githubusercontent.com/ibelick/skills/main/skills/baseline-ui/SKILL.md",
    "primaryTopic": "shadcn-ui-development",
    "primaryTopicName": "Shadcn UI",
    "topics": [
      "shadcn-ui-development",
      "systems",
      "visual"
    ]
  },
  {
    "order": 84,
    "featuredRank": null,
    "id": "mengto/beam-glow-states",
    "slug": "uiskills--mengto--beam-glow-states",
    "name": "Beam Glow States",
    "owner": "mengto",
    "rawSlug": "beam-glow-states",
    "description": "Create React loading, processing, selected, current, focus, and pressed states with the border-beam package's animated edge glow. Use when a card, button, input, tab, option, task panel, or agent surface needs a restrained traveling or breathing beam; includes installation, imports, prop selection, state wiring, reduced motion, accessibility, and performance and layout guardrails.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/beam-glow-states/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 85,
    "featuredRank": null,
    "id": "mengto/beautiful-shadows",
    "slug": "uiskills--mengto--beautiful-shadows",
    "name": "Beautiful Shadows",
    "owner": "mengto",
    "rawSlug": "beautiful-shadows",
    "description": "Use when a UI needs better depth, elevation, and shadow treatment without looking muddy.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/beautiful-shadows/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 86,
    "featuredRank": null,
    "id": "bencium/bencium-controlled-ux-designer",
    "slug": "uiskills--bencium--bencium-controlled-ux-designer",
    "name": "Bencium Controlled UX Designer",
    "owner": "bencium",
    "rawSlug": "bencium-controlled-ux-designer",
    "description": "Expert UI/UX design guidance for unique, accessible interfaces. Use for visual decisions, colors, typography, layouts. Always ask before making design decisions. Use this skill when the user asks to build web components, pages, or applications.",
    "rawUrl": "https://raw.githubusercontent.com/bencium/bencium-marketplace/main/bencium-controlled-ux-designer/skills/bencium-controlled-ux-designer/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "visual"
    ]
  },
  {
    "order": 87,
    "featuredRank": null,
    "id": "bencium/bencium-impact-designer",
    "slug": "uiskills--bencium--bencium-impact-designer",
    "name": "Bencium Impact Designer",
    "owner": "bencium",
    "rawSlug": "bencium-impact-designer",
    "description": "Create distinctive, production-grade frontend interfaces with high design quality. Use this skill when the user asks to build web components, pages, or applications. Generates creative, polished code that avoids generic AI aesthetics. Based on Anthropic's Frontend Designer Skill",
    "rawUrl": "https://raw.githubusercontent.com/bencium/bencium-marketplace/main/bencium-impact-designer/skills/bencium-impact-designer/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "visual"
    ]
  },
  {
    "order": 88,
    "featuredRank": 12,
    "id": "bencium/bencium-innovative-ux-designer",
    "slug": "uiskills--bencium--bencium-innovative-ux-designer",
    "name": "Bencium Innovative UX Designer",
    "owner": "bencium",
    "rawSlug": "bencium-innovative-ux-designer",
    "description": "Create distinctive, production-grade frontend interfaces with high design quality. Use this skill when the user asks to build web components, pages, or applications. Generates creative, polished code that avoids generic AI aesthetics.",
    "rawUrl": "https://raw.githubusercontent.com/bencium/bencium-marketplace/main/bencium-innovative-ux-designer/skills/bencium-innovative-ux-designer/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 89,
    "featuredRank": null,
    "id": "addyosmani/best-practices",
    "slug": "uiskills--addyosmani--best-practices",
    "name": "Best Practices",
    "owner": "addyosmani",
    "rawSlug": "best-practices",
    "description": "Apply modern web development best practices for security, compatibility, and code quality. Use when asked to \"apply best practices\", \"security audit\", \"modernize code\", \"code quality review\", or \"check for vulnerabilities\".",
    "rawUrl": "https://raw.githubusercontent.com/addyosmani/web-quality-skills/main/skills/best-practices/SKILL.md",
    "primaryTopic": "performance",
    "primaryTopicName": "Performance",
    "topics": [
      "performance",
      "frontend"
    ]
  },
  {
    "order": 90,
    "featuredRank": null,
    "id": "jakubkrehel/better-accessibility",
    "slug": "uiskills--jakubkrehel--better-accessibility",
    "name": "Better Accessibility",
    "owner": "jakubkrehel",
    "rawSlug": "better-accessibility",
    "description": "Review and improve focus states, keyboard support, ARIA, forms, screen readers, hit areas, and motion accessibility.",
    "rawUrl": "https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/better-accessibility/SKILL.md",
    "primaryTopic": "accessibility",
    "primaryTopicName": "Accessibility",
    "topics": [
      "accessibility",
      "interaction",
      "testing"
    ]
  },
  {
    "order": 91,
    "featuredRank": null,
    "id": "jakubkrehel/better-colors",
    "slug": "uiskills--jakubkrehel--better-colors",
    "name": "Better Colors",
    "owner": "jakubkrehel",
    "rawSlug": "better-colors",
    "description": "OKLCH color space for web projects. Convert hex/rgb/hsl to oklch, generate palettes, check contrast, handle gamut boundaries, and theme with Tailwind v4. Triggers on oklch, color conversion, palette generation, contrast ratio, gamut, display p3, design tokens, hue drift, chroma, dark mode colors.",
    "rawUrl": "https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/better-colors/SKILL.md",
    "primaryTopic": "accessibility",
    "primaryTopicName": "Accessibility",
    "topics": [
      "accessibility",
      "color",
      "systems"
    ]
  },
  {
    "order": 92,
    "featuredRank": null,
    "id": "jakubkrehel/better-interface",
    "slug": "uiskills--jakubkrehel--better-interface",
    "name": "Better Interface",
    "owner": "jakubkrehel",
    "rawSlug": "better-interface",
    "description": "Run a holistic interface review across accessibility, layout, writing, typography, color, and visual polish.",
    "rawUrl": "https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/better-interface/SKILL.md",
    "primaryTopic": "accessibility",
    "primaryTopicName": "Accessibility",
    "topics": [
      "accessibility",
      "systems",
      "visual"
    ]
  },
  {
    "order": 93,
    "featuredRank": null,
    "id": "jakubkrehel/better-layout",
    "slug": "uiskills--jakubkrehel--better-layout",
    "name": "Better Layout",
    "owner": "jakubkrehel",
    "rawSlug": "better-layout",
    "description": "Improve interface structure through grouping, alignment, reading order, progressive disclosure, and adaptive responsive layouts.",
    "rawUrl": "https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/better-layout/SKILL.md",
    "primaryTopic": "architecture",
    "primaryTopicName": "Architecture",
    "topics": [
      "architecture",
      "systems",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 94,
    "featuredRank": null,
    "id": "jakubkrehel/better-motion",
    "slug": "uiskills--jakubkrehel--better-motion",
    "name": "Better Motion",
    "owner": "jakubkrehel",
    "rawSlug": "better-motion",
    "description": "Decide what should animate and build it with exact duration, easing, scale, and distance.",
    "rawUrl": "https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/better-motion/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "motion"
    ]
  },
  {
    "order": 95,
    "featuredRank": null,
    "id": "jakubkrehel/better-typography",
    "slug": "uiskills--jakubkrehel--better-typography",
    "name": "Better Typography",
    "owner": "jakubkrehel",
    "rawSlug": "better-typography",
    "description": "Web typography from choosing fonts to spacing, wrapping and accessibility. Use when picking or pairing typefaces, configuring variable fonts or OpenType features, setting up a type scale, styling text in components, truncating text, styling underlines, selection, placeholders or carets, or reviewing frontend code for typography. Triggers on typography, fonts, font formats, woff2, variable fonts, font-weight, opentype, font-feature-settings, letter-spacing, line-height, type scale, tabular numbers, text-wrap, truncation, line clamp, underlines, text-decoration, text selection, iOS input zoom, font smoothing, text contrast, measure, line length, text-box, smart punctuation, drop cap.",
    "rawUrl": "https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/better-typography/SKILL.md",
    "primaryTopic": "accessibility",
    "primaryTopicName": "Accessibility",
    "topics": [
      "accessibility",
      "typography",
      "visual"
    ]
  },
  {
    "order": 96,
    "featuredRank": 7,
    "id": "jakubkrehel/better-ui",
    "slug": "uiskills--jakubkrehel--better-ui",
    "name": "Better UI",
    "owner": "jakubkrehel",
    "rawSlug": "better-ui",
    "description": "Design engineering principles for making interfaces feel polished. Use when building UI components, reviewing frontend code, implementing animations, hover states, shadows, borders, micro-interactions, enter/exit animations, or any visual detail work. Triggers on UI polish, design details, \"make it feel better\", \"feels off\", stagger animations, border radius, optical alignment, image outlines, box shadows.",
    "rawUrl": "https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/better-ui/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "motion",
      "visual"
    ]
  },
  {
    "order": 97,
    "featuredRank": null,
    "id": "jakubkrehel/better-writing",
    "slug": "uiskills--jakubkrehel--better-writing",
    "name": "Better Writing",
    "owner": "jakubkrehel",
    "rawSlug": "better-writing",
    "description": "Improve UX writing for interface labels, errors, empty states, settings, notifications, and product voice consistency.",
    "rawUrl": "https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/better-writing/SKILL.md",
    "primaryTopic": "accessibility",
    "primaryTopicName": "Accessibility",
    "topics": [
      "accessibility",
      "frontend"
    ]
  },
  {
    "order": 98,
    "featuredRank": 18,
    "id": "mengto/black-liquid-glass",
    "slug": "uiskills--mengto--black-liquid-glass",
    "name": "Black Liquid Glass",
    "owner": "mengto",
    "rawSlug": "black-liquid-glass",
    "description": "Build near-black, scene-refracting buttons and popovers over a live WebGL hero, with locally lit borders and viscous ink.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/ui/black-liquid-glass/SKILL.md",
    "primaryTopic": "visual",
    "primaryTopicName": "Visual",
    "topics": [
      "visual"
    ]
  },
  {
    "order": 99,
    "featuredRank": null,
    "id": "stewdioai/blank-page",
    "slug": "uiskills--stewdioai--blank-page",
    "name": "Blank Page",
    "owner": "stewdioai",
    "rawSlug": "blank-page",
    "description": "Turn a one-line motion, animation, or design brief into the full prompt: a committed look grounded in five reference images, three motion references, numbered beats with a turn, and the refs and assets attached. Also tightens edit notes. Use for \"/blank-page\", \"expand this prompt\", \"make this prompt more specific\", \"what is missing from this prompt\", \"help me write the prompt for X\", or whenever a one-line animation, composition, or design brief is about to be handed to an agent.",
    "rawUrl": "https://raw.githubusercontent.com/StewdioAI/blank-page/main/skills/blank-page/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 100,
    "featuredRank": null,
    "id": "mengto/blue-cloudy-clean-modern",
    "slug": "uiskills--mengto--blue-cloudy-clean-modern",
    "name": "Blue Cloudy Clean Modern",
    "owner": "mengto",
    "rawSlug": "blue-cloudy-clean-modern",
    "description": "Create a clean modern design system with a luminous blue sky atmosphere, soft drifting cloud light, minimal white framing, and serene premium typography.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/blue-cloudy-clean-modern/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 101,
    "featuredRank": null,
    "id": "mengto/blue-laser-clean-glass-layout",
    "slug": "uiskills--mengto--blue-laser-clean-glass-layout",
    "name": "Blue Laser Clean Glass Layout",
    "owner": "mengto",
    "rawSlug": "blue-laser-clean-glass-layout",
    "description": "Create a clean dark glass layout system with a thin blue laser atmosphere, frosted premium shells, and polished dashboard structure.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/blue-laser-clean-glass-layout/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 102,
    "featuredRank": null,
    "id": "moguzbulbul/blueprint-animation",
    "slug": "uiskills--moguzbulbul--blueprint-animation",
    "name": "Blueprint Animation",
    "owner": "moguzbulbul",
    "rawSlug": "blueprint-animation",
    "description": "Blueprint animation that explains UX decisions step by step for case studies and posts, with Explain or Redesign modes on a single continuous screen.",
    "rawUrl": "https://raw.githubusercontent.com/moguzbulbul/blueprint-animation/main/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "video",
      "visual"
    ]
  },
  {
    "order": 103,
    "featuredRank": null,
    "id": "arla6ka/blur-glow",
    "slug": "uiskills--arla6ka--blur-glow",
    "name": "Blur Glow",
    "owner": "arla6ka",
    "rawSlug": "blur-glow",
    "description": "Builds a WebGL bloom effect in which a crisp rounded word sits inside a soft glow on light paper, the glow built from a downsampled multi-pass gaussian blur with variable focus and mapped through a five-stop colour ramp, the word tinted per palette and grained, cross-dissolving letter by letter into the next word and colour world, with the pointer warping the letters. Use when someone asks for glowing text, a bloom or halo around type, a gradient-mapped glow, neon on light, soft dreamy titles, a colour-cycling word, or a gaussian blur chain in WebGL.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/blur-glow/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 104,
    "featuredRank": null,
    "id": "arla6ka/blur-reveal",
    "slug": "uiskills--arla6ka--blur-reveal",
    "name": "Blur Reveal",
    "owner": "arla6ka",
    "rawSlug": "blur-reveal",
    "description": "Builds a WebGL text reveal in which a short line of type dissolves in through a soft, cloudy noise front, sharp behind the front and blurred at it, with a faint glow riding the edge, then dissolves out as the next coloured panel takes over. Use when someone asks for a blur-in text animation, a dissolve or materialise effect on a headline, a noise mask reveal, cycling slogans on coloured cards, or a shader text transition.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/blur-reveal/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 105,
    "featuredRank": null,
    "id": "pbakaus/bolder",
    "slug": "uiskills--pbakaus--bolder",
    "name": "Bolder",
    "owner": "pbakaus",
    "rawSlug": "bolder",
    "description": "Increase visual impact and personality for interfaces that feel too safe, bland, or generic.",
    "rawUrl": "https://raw.githubusercontent.com/pbakaus/impeccable/main/skill/reference/bolder.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "visual"
    ]
  },
  {
    "order": 106,
    "featuredRank": null,
    "id": "arla6ka/bond-type",
    "slug": "uiskills--arla6ka--bond-type",
    "name": "Bond Type",
    "owner": "arla6ka",
    "rawSlug": "bond-type",
    "description": "Builds a molecule-diagram type effect on Canvas 2D, in which two words in a bitmap pixel face unfold into a chain of nodes, stair-stepped pixel bonds on the face's own grid joining each letter to the next within its word, re-scatter through a random run of contour poses on measured ease tables, and fold back into plain typeset words. Use when someone asks for a molecule or chemistry-style logo animation, letters connected by lines, a pixel-font kinetic name, or a typographic node graph.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/bond-type/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 107,
    "featuredRank": null,
    "id": "mengto/book-serif-index",
    "slug": "uiskills--mengto--book-serif-index",
    "name": "Book Serif Index",
    "owner": "mengto",
    "rawSlug": "book-serif-index",
    "description": "Create an archival book-reader design system with serif-led pages, mono index navigation, aged paper surfaces, margin notes, and a premium catalog frame.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/book-serif-index/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 108,
    "featuredRank": null,
    "id": "latent-spaces/brag",
    "slug": "uiskills--latent-spaces--brag",
    "name": "Brag",
    "owner": "latent-spaces",
    "rawSlug": "brag",
    "description": "Turn a finished project into a short shareable launch video with motion, music, and copy.",
    "rawUrl": "https://raw.githubusercontent.com/latent-spaces/brag/main/skills/brag/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "frontend",
      "video"
    ]
  },
  {
    "order": 109,
    "featuredRank": null,
    "id": "latent-spaces/brag-slim",
    "slug": "uiskills--latent-spaces--brag-slim",
    "name": "Brag Slim",
    "owner": "latent-spaces",
    "rawSlug": "brag-slim",
    "description": "Turn a project directory or website URL into a short, shareable launch video with music, motion, and share copy using tools already on the machine.",
    "rawUrl": "https://raw.githubusercontent.com/latent-spaces/brag/main/skills/brag-slim/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "frontend",
      "video"
    ]
  },
  {
    "order": 110,
    "featuredRank": null,
    "id": "nextlevelbuilder/brand",
    "slug": "uiskills--nextlevelbuilder--brand",
    "name": "Brand",
    "owner": "nextlevelbuilder",
    "rawSlug": "brand",
    "description": "Brand voice, visual identity, messaging frameworks, asset management, brand consistency. Activate for branded content, tone of voice, marketing assets, brand compliance, style guides.",
    "rawUrl": "https://raw.githubusercontent.com/nextlevelbuilder/ui-ux-pro-max-skill/main/.claude/skills/brand/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 111,
    "featuredRank": null,
    "id": "fatihaydost/brand-identity",
    "slug": "uiskills--fatihaydost--brand-identity",
    "name": "Brand Identity",
    "owner": "fatihaydost",
    "rawSlug": "brand-identity",
    "description": "Brand identity sets from one brief - logo, typography and colour palette built together, measured (contrast, colour blindness, glyph coverage, font licences, small-size logo renders) and compared side by side as identity cards, shown on the user's own site, then a brand guidelines kit (PDF, logo files, tokens) for the chosen set. Use for a new brand or any part of one (logo, fonts, colours, or a mix), for refreshing an identity, or for critiquing one, even if the user only says \"branding\".",
    "rawUrl": "https://raw.githubusercontent.com/fatihaydost/brand-identity-skill/main/skills/brand-identity/SKILL.md",
    "primaryTopic": "color",
    "primaryTopicName": "Color",
    "topics": [
      "color",
      "systems",
      "typography",
      "visual"
    ]
  },
  {
    "order": 112,
    "featuredRank": null,
    "id": "wshobson/brand-landingpage",
    "slug": "uiskills--wshobson--brand-landingpage",
    "name": "Brand Landingpage",
    "owner": "wshobson",
    "rawSlug": "brand-landingpage",
    "description": "Design a landing page from a brand-identity interview: color, type, and the page structure.",
    "rawUrl": "https://raw.githubusercontent.com/wshobson/agents/main/plugins/brand-landingpage/skills/brand-landingpage/SKILL.md",
    "primaryTopic": "visual",
    "primaryTopicName": "Visual",
    "topics": [
      "visual"
    ]
  },
  {
    "order": 113,
    "featuredRank": null,
    "id": "leonxlnx/brandkit",
    "slug": "uiskills--leonxlnx--brandkit",
    "name": "Brandkit",
    "owner": "leonxlnx",
    "rawSlug": "brandkit",
    "description": "Premium brand-kit image generation skill for creating high-end brand-guidelines boards, logo systems, identity decks, and visual-world presentations. Trained for minimalist, cinematic, editorial, dark-tech, luxury, cultural, security, gaming, developer-tool, and consumer-app brand systems. Optimized for intentional logo concepting, refined composition, sparse typography, strong symbolic meaning, premium mockups, art-directed imagery, and flexible grid layouts.",
    "rawUrl": "https://raw.githubusercontent.com/Leonxlnx/imagegen-skills/main/skills/brandkit/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 114,
    "featuredRank": null,
    "id": "jakubkrehel/break",
    "slug": "uiskills--jakubkrehel--break",
    "name": "Break",
    "owner": "jakubkrehel",
    "rawSlug": "break",
    "description": "Answers \"does this survive?\" for one component. Renders it on a page in every state real use can put it in, and hands that page over as a visual report of what broke.",
    "rawUrl": "https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/break/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 115,
    "featuredRank": null,
    "id": "emilkowalski/break-ui",
    "slug": "uiskills--emilkowalski--break-ui",
    "name": "Break UI",
    "owner": "emilkowalski",
    "rawSlug": "break-ui",
    "description": "Stress-test UI with worst-case data behind a demo toggle, then report what broke and how to fix each edge case.",
    "rawUrl": "https://raw.githubusercontent.com/emilkowalski/skills/main/skills/break-ui/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "testing"
    ]
  },
  {
    "order": 116,
    "featuredRank": null,
    "id": "arla6ka/brick-reveal",
    "slug": "uiskills--arla6ka--brick-reveal",
    "name": "Brick Reveal",
    "owner": "arla6ka",
    "rawSlug": "brick-reveal",
    "description": "Builds a WebGL reveal in which a square picture, restyled in turn as studded toy bricks, voxel blocks and a flat cartoon, melts back to the plain picture in rounded merging blocks along a soft, fading trail behind the pointer, with a virtual cursor that wanders when idle, a 3D tilt toward the cursor and a glow in each style's colour. Use when someone asks for a hover reveal, a before and after image wipe, a cursor trail mask, a pixel or brick reveal effect, a style-switch image card, or a ping-pong trail shader.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/brick-reveal/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 117,
    "featuredRank": null,
    "id": "mengto/bright-green-tech-system-webgl",
    "slug": "uiskills--mengto--bright-green-tech-system-webgl",
    "name": "Bright Green Tech System Webgl",
    "owner": "mengto",
    "rawSlug": "bright-green-tech-system-webgl",
    "description": "Create a bright-green technical design system with structured split layouts, hard-framed dark surfaces, mono utility labels, and a prominent WebGL visualization zone.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/bright-green-tech-system-webgl/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 118,
    "featuredRank": null,
    "id": "luchasarie/bro",
    "slug": "uiskills--luchasarie--bro",
    "name": "Bro",
    "owner": "luchasarie",
    "rawSlug": "bro",
    "description": "Re-explain the previous assistant message in a much simpler, plain-language version when the last answer was too dense.",
    "rawUrl": "https://raw.githubusercontent.com/luchasarie/bro-skill/main/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "tooling"
    ]
  },
  {
    "order": 119,
    "featuredRank": null,
    "id": "addyosmani/browser-testing-with-devtools",
    "slug": "uiskills--addyosmani--browser-testing-with-devtools",
    "name": "Browser Testing With Devtools",
    "owner": "addyosmani",
    "rawSlug": "browser-testing-with-devtools",
    "description": "Tests in real browsers via Chrome DevTools MCP. Use when building or debugging anything that runs in a browser. Use when you need to inspect the DOM, capture console errors, analyze network requests, profile performance, or verify visual output with real runtime data. Requires the chrome-devtools MCP server to be configured.",
    "rawUrl": "https://raw.githubusercontent.com/addyosmani/agent-skills/main/skills/browser-testing-with-devtools/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "testing",
      "tooling"
    ]
  },
  {
    "order": 120,
    "featuredRank": null,
    "id": "mengto/browser-video-recording",
    "slug": "uiskills--mengto--browser-video-recording",
    "name": "Browser Video Recording",
    "owner": "mengto",
    "rawSlug": "browser-video-recording",
    "description": "Create polished 60 fps 4:3 4K browser screen-recording style videos from Codex in-app browser captures, with browser-only crop, natural macOS cursor styling, deliberate click choreography, zoom-follow framing, ffprobe/thumbnail verification, and optional native recording compatibility checks. Use when the user asks to record or re-record browser actions, show cursor clicks and zooms, make Dribbble/UI inspiration or product demo recordings, or asks whether Codex, Playwright, or an MCP can produce a natural browser demo video.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/codex/browser-video-recording/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 121,
    "featuredRank": null,
    "id": "millionco/budge",
    "slug": "uiskills--millionco--budge",
    "name": "Budge",
    "owner": "millionco",
    "rawSlug": "budge",
    "description": "Use when making single-property CSS or Tailwind visual changes in Next.js App Router projects. Presents a floating control widget for live tuning before persisting.",
    "rawUrl": "https://raw.githubusercontent.com/millionco/skills/main/skills/budge/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "tooling",
      "visual"
    ]
  },
  {
    "order": 122,
    "featuredRank": null,
    "id": "mengto/build-3d-character-selector",
    "slug": "uiskills--mengto--build-3d-character-selector",
    "name": "Build 3D Character Selector",
    "owner": "mengto",
    "rawSlug": "build-3d-character-selector",
    "description": "Prepare textured character GLBs and build a full-body selection screen with rotation, lighting, and animated swaps.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/build-3d-character-selector/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "3d"
    ]
  },
  {
    "order": 123,
    "featuredRank": null,
    "id": "mengto/build-awwwards-quality-sites",
    "slug": "uiskills--mengto--build-awwwards-quality-sites",
    "name": "Build Awwwards Quality Sites",
    "owner": "mengto",
    "rawSlug": "build-awwwards-quality-sites",
    "description": "Art-direct and implement distinctive, motion-rich marketing, editorial, portfolio, and landing websites with original reference-inspired imagery, standout heroes, GSAP choreography, one smooth-scroll engine, optional Three.js shaders, honest icon and logo sourcing, photo avatars, accessibility, and performance safeguards. Use when a user asks for an Awwwards-quality, premium, cinematic, interactive, high-concept, or motion-led website, or explicitly requests this visual and motion system.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/build-awwwards-quality-sites/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 124,
    "featuredRank": null,
    "id": "mengto/build-daily-inspiration-sites",
    "slug": "uiskills--mengto--build-daily-inspiration-sites",
    "name": "Build Daily Inspiration Sites",
    "owner": "mengto",
    "rawSlug": "build-daily-inspiration-sites",
    "description": "Turn a completed daily UI inspiration capture into exactly five original landing-page builds, one per separate Codex task, using Sites. Use when the user asks to turn the daily inspiration references, a five-item UI prompt pack, or a dated `*-ui-inspiration-capture` article into distinct HTML landing pages while changing the source brands, names, copy, people, numbers, pricing, claims, and imagery.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/codex/build-daily-inspiration-sites/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 125,
    "featuredRank": null,
    "id": "jakubkrehel/build-design",
    "slug": "uiskills--jakubkrehel--build-design",
    "name": "Build Design",
    "owner": "jakubkrehel",
    "rawSlug": "build-design",
    "description": "Builds UI from a Figma file or a design image so it matches the design, using your project's existing tokens and components.",
    "rawUrl": "https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/build-design/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 126,
    "featuredRank": null,
    "id": "arla6ka/build-design-system",
    "slug": "uiskills--arla6ka--build-design-system",
    "name": "Build Design System",
    "owner": "arla6ka",
    "rawSlug": "build-design-system",
    "description": "Use when an ask names one phase of design system work, such as \"extract tokens from the app\" or \"add states and specs to our Button\", or for an empty repo, such as \"start a design system from scratch\". A whole-app ask on a shipped app (\"we need a design system\") goes to design-system-boss when it is installed. Moving an app onto an existing system is migrate-design-system.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/skills/build-design-system/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend"
    ]
  },
  {
    "order": 127,
    "featuredRank": null,
    "id": "mengto/build-game-audio-feedback",
    "slug": "uiskills--mengto--build-game-audio-feedback",
    "name": "Build Game Audio Feedback",
    "owner": "mengto",
    "rawSlug": "build-game-audio-feedback",
    "description": "Design or implement responsive audio feedback for a Three.js or web game. Use for action sounds, combat layers, music states, spatial audio, mix priorities, mute controls, accessibility, mobile audio unlock, and audio performance.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/build-game-audio-feedback/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "visual"
    ]
  },
  {
    "order": 128,
    "featuredRank": null,
    "id": "mengto/build-game-camera-controls",
    "slug": "uiskills--mengto--build-game-camera-controls",
    "name": "Build Game Camera Controls",
    "owner": "mengto",
    "rawSlug": "build-game-camera-controls",
    "description": "Implement or tune Three.js game cameras. Use for isometric framing, follow behavior, orbit/zoom limits, occlusion, lock-on, camera shake, touch camera controls, and camera regression tests.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/build-game-camera-controls/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "visual"
    ]
  },
  {
    "order": 129,
    "featuredRank": null,
    "id": "mengto/build-game-changelog",
    "slug": "uiskills--mengto--build-game-changelog",
    "name": "Build Game Changelog",
    "owner": "mengto",
    "rawSlug": "build-game-changelog",
    "description": "Design, implement, backfill, audit, and release in-game changelogs with contiguous versioning, deployment provenance, menu-state navigation, accessible toggle, close, and Escape behavior, and responsive release-ledger UI. Use when Codex needs to add or revise a changelog or version screen in a game, reconstruct release history from deployments and Git, define version-bump rules, keep displayed versions synchronized with live builds, or test changelog mechanics across desktop and mobile.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/build-game-changelog/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "visual"
    ]
  },
  {
    "order": 130,
    "featuredRank": null,
    "id": "mengto/build-game-inventory",
    "slug": "uiskills--mengto--build-game-inventory",
    "name": "Build Game Inventory",
    "owner": "mengto",
    "rawSlug": "build-game-inventory",
    "description": "Build or repair game inventory, loot, equipment, tooltips, drag-and-drop, persistence, and progression systems. Use for item schemas, pickup flows, stack rules, equipment slots, atomic swaps, save migration, and no-loss regression testing.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/build-game-inventory/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "visual"
    ]
  },
  {
    "order": 131,
    "featuredRank": null,
    "id": "mengto/build-game-map-editor",
    "slug": "uiskills--mengto--build-game-map-editor",
    "name": "Build Game Map Editor",
    "owner": "mengto",
    "rawSlug": "build-game-map-editor",
    "description": "Build, extend, or audit production-linked browser map editors for Three.js and isometric games. Use when Codex needs to create a private director view, derive a versioned editor document from authored placements, add outliner, layer, selection, drag, snap, inspector, or camera controls, expose enemy aggro, leash, or patrol overlays, implement local draft import, export, undo, and reset, secure an editor route with IP and password sessions, or validate and release a map editor without mutating live gameplay data.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/build-game-map-editor/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "visual"
    ]
  },
  {
    "order": 132,
    "featuredRank": null,
    "id": "mengto/build-game-monster-system",
    "slug": "uiskills--mengto--build-game-monster-system",
    "name": "Build Game Monster System",
    "owner": "mengto",
    "rawSlug": "build-game-monster-system",
    "description": "Build, integrate, audit, or refactor rigged monsters for Three.js and web action games. Use for monster asset contracts, procedural or imported creature rigs, semantic joints and sockets, hurtboxes and attack volumes, combat animation states, enemy-runtime adapters, LODs, deterministic review fixtures, and validating that every monster follows one shared system.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/build-game-monster-system/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "visual"
    ]
  },
  {
    "order": 133,
    "featuredRank": null,
    "id": "mengto/build-hybrid-game-assets",
    "slug": "uiskills--mengto--build-hybrid-game-assets",
    "name": "Build Hybrid Game Assets",
    "owner": "mengto",
    "rawSlug": "build-hybrid-game-assets",
    "description": "Plan, create, integrate, or audit a hybrid asset pipeline for a Three.js or web game. Use when choosing among imported meshes, procedural 3D geometry, AI-generated reference art, 2D UI media, sprites, VFX, and performance-ready runtime asset delivery.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/build-hybrid-game-assets/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "visual"
    ]
  },
  {
    "order": 134,
    "featuredRank": null,
    "id": "mengto/build-interactive-particle-trail",
    "slug": "uiskills--mengto--build-interactive-particle-trail",
    "name": "Build Interactive Particle Trail",
    "owner": "mengto",
    "rawSlug": "build-interactive-particle-trail",
    "description": "Build a cursor or touch particle interaction that emits by distance along the traveled segment into a recycled GPU point pool, with optional keyboard-triggered bursts. Use for interactive particle trails, pollen lifted from a surface, dust disturbed by a pointer, hover particle bursts, and discrete motes whose spacing must stay consistent at different gesture speeds.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/build-interactive-particle-trail/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 135,
    "featuredRank": null,
    "id": "mengto/build-isometric-arpg",
    "slug": "uiskills--mengto--build-isometric-arpg",
    "name": "Build Isometric Arpg",
    "owner": "mengto",
    "rawSlug": "build-isometric-arpg",
    "description": "Build or extend a playable isometric action RPG in Three.js, React, or similar web technology. Use for game-loop architecture, camera and movement, zones, combat integration, content data, progression, saves, or production-ready vertical slices.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/build-isometric-arpg/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "visual"
    ]
  },
  {
    "order": 136,
    "featuredRank": null,
    "id": "humanlayer/build-iterated-agentic-loop",
    "slug": "uiskills--humanlayer--build-iterated-agentic-loop",
    "name": "Build Iterated Agentic Loop",
    "owner": "humanlayer",
    "rawSlug": "build-iterated-agentic-loop",
    "description": "Build a repo-local skill and install a matching iterated coding-agent GitHub Actions workflow, prompt, memory file, and reference templates.",
    "rawUrl": "https://raw.githubusercontent.com/humanlayer/skills/main/plugins/build-iterated-agentic-loop/skills/build-iterated-agentic-loop/SKILL.md",
    "primaryTopic": "architecture",
    "primaryTopicName": "Architecture",
    "topics": [
      "architecture",
      "systems",
      "tooling"
    ]
  },
  {
    "order": 137,
    "featuredRank": null,
    "id": "mengto/build-lens-raindrops",
    "slug": "uiskills--mengto--build-lens-raindrops",
    "name": "Build Lens Raindrops",
    "owner": "mengto",
    "rawSlug": "build-lens-raindrops",
    "description": "Add camera-space raindrops and windshield beads that bend the live scene.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/build-lens-raindrops/SKILL.md",
    "primaryTopic": "3d",
    "primaryTopicName": "3D",
    "topics": [
      "3d",
      "visual"
    ]
  },
  {
    "order": 138,
    "featuredRank": null,
    "id": "mengto/build-mobile-threejs-games",
    "slug": "uiskills--mengto--build-mobile-threejs-games",
    "name": "Build Mobile Threejs Games",
    "owner": "mengto",
    "rawSlug": "build-mobile-threejs-games",
    "description": "Build, tune, or test a Three.js game for mobile web. Use for touch movement, action controls, target selection, touch inventory, safe areas, portrait/landscape layouts, responsive HUD, battery/performance budgets, and real mobile browser QA.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/build-mobile-threejs-games/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "visual"
    ]
  },
  {
    "order": 139,
    "featuredRank": null,
    "id": "mengto/build-point-cloud-scan",
    "slug": "uiskills--mengto--build-point-cloud-scan",
    "name": "Build Point Cloud Scan",
    "owner": "mengto",
    "rawSlug": "build-point-cloud-scan",
    "description": "Animate a 3D scan from real mesh topology, with dots and wireframe traveling across the surface before it resolves.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/build-point-cloud-scan/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "3d"
    ]
  },
  {
    "order": 140,
    "featuredRank": null,
    "id": "prototyperai/build-primitive",
    "slug": "uiskills--prototyperai--build-primitive",
    "name": "Build Primitive",
    "owner": "prototyperai",
    "rawSlug": "build-primitive",
    "description": "Build foundational UI primitives from scratch with strong ARIA, keyboard, focus, and state handling.",
    "rawUrl": "https://raw.githubusercontent.com/PrototyperAI/prototyper-ui/main/apps/docs/skill/build-primitive/SKILL.md",
    "primaryTopic": "accessibility",
    "primaryTopicName": "Accessibility",
    "topics": [
      "accessibility",
      "shadcn-ui-development",
      "interaction",
      "systems",
      "frontend",
      "testing"
    ]
  },
  {
    "order": 141,
    "featuredRank": null,
    "id": "mengto/build-retrofuturistic-3d-worlds",
    "slug": "uiskills--mengto--build-retrofuturistic-3d-worlds",
    "name": "Build Retrofuturistic 3D Worlds",
    "owner": "mengto",
    "rawSlug": "build-retrofuturistic-3d-worlds",
    "description": "Build a retrofuturistic Three.js district from a road layout, period architecture, wet materials, and lighting.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/build-retrofuturistic-3d-worlds/SKILL.md",
    "primaryTopic": "3d",
    "primaryTopicName": "3D",
    "topics": [
      "3d",
      "visual"
    ]
  },
  {
    "order": 142,
    "featuredRank": null,
    "id": "mengto/build-rigged-game-assets",
    "slug": "uiskills--mengto--build-rigged-game-assets",
    "name": "Build Rigged Game Assets",
    "owner": "mengto",
    "rawSlug": "build-rigged-game-assets",
    "description": "Create, integrate, or audit production-ready rigged 3D characters and monsters with a main model, skeleton, animation library, sockets, collision contracts, separate character equipment, optimized runtime files, catalog media, and an interactive moveset inspector. Use when generating or importing FBX/GLB game actors; defining character-versus-monster asset requirements; separating swords, shields, helmets, armor, or stowed gear; adding idle, walk, run, attack, hit, dodge, block, cast, or death clips; wiring an asset into gameplay; or adding action and equipment controls plus deterministic tests to a game asset catalog.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/build-rigged-game-assets/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "visual"
    ]
  },
  {
    "order": 143,
    "featuredRank": null,
    "id": "mengto/build-threejs-enemy-systems",
    "slug": "uiskills--mengto--build-threejs-enemy-systems",
    "name": "Build Threejs Enemy Systems",
    "owner": "mengto",
    "rawSlug": "build-threejs-enemy-systems",
    "description": "Build or refactor reusable, data-driven enemy archetype and moveset systems for Three.js action games. Use for enemy content schemas, model and rig conventions, combat move timing and contact contracts, runtime state boundaries, placeholder fallbacks, deterministic fixtures, or production playthrough validation.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/build-threejs-enemy-systems/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "visual"
    ]
  },
  {
    "order": 144,
    "featuredRank": null,
    "id": "mengto/build-threejs-scroll-worlds",
    "slug": "uiskills--mengto--build-threejs-scroll-worlds",
    "name": "Build Threejs Scroll Worlds",
    "owner": "mengto",
    "rawSlug": "build-threejs-scroll-worlds",
    "description": "Build rich, scroll-controlled real-time Three.js experiences as one persistent 3D world whose camera, lighting, atmosphere, materials, objects, DOM story, and interactions evolve across authored chapters. Use for 3D scrollytelling, scroll-driven WebGL worlds, camera journeys, interactive portfolios, product stories, exhibitions, explainers, game or film microsites, spatial narratives, and multi-scene websites where native scroll should travel through one continuous place. Not limited to landing pages.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/build-threejs-scroll-worlds/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 145,
    "featuredRank": null,
    "id": "mengto/build-ultra-realistic-game-interiors",
    "slug": "uiskills--mengto--build-ultra-realistic-game-interiors",
    "name": "Build Ultra Realistic Game Interiors",
    "owner": "mengto",
    "rawSlug": "build-ultra-realistic-game-interiors",
    "description": "Build walkable photoreal interiors in Three.js that hold up when the camera moves.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/build-ultra-realistic-game-interiors/SKILL.md",
    "primaryTopic": "3d",
    "primaryTopicName": "3D",
    "topics": [
      "3d",
      "visual"
    ]
  },
  {
    "order": 146,
    "featuredRank": null,
    "id": "mengto/build-vesperfall-review-assets",
    "slug": "uiskills--mengto--build-vesperfall-review-assets",
    "name": "Build Vesperfall Review Assets",
    "owner": "mengto",
    "rawSlug": "build-vesperfall-review-assets",
    "description": "Build truthful Vesperfall asset-library review pairs from transparent PNG references and live Three.js, FBX, or img2threejs models. Use when adding a character, enemy, prop, or equipment asset to the Vesperfall catalog; creating a card-PNG plus inspector-model treatment; exposing an isolated model or moveset route; or standardizing provenance, grounding, tests, and Codex-browser validation for game art review.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/build-vesperfall-review-assets/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "visual"
    ]
  },
  {
    "order": 147,
    "featuredRank": null,
    "id": "mengto/build-wireframe-scan-reveal",
    "slug": "uiskills--mengto--build-wireframe-scan-reveal",
    "name": "Build Wireframe Scan Reveal",
    "owner": "mengto",
    "rawSlug": "build-wireframe-scan-reveal",
    "description": "Reveal Three.js geometry with an expanding world-space scan whose wire cage leads the solid surface, then burns away. Use for wireframe scanning, radial mesh reveals, survey pulses, holographic assembly, topology intros, and 3D model entrances where a plain opacity wipe does not explain the form.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/build-wireframe-scan-reveal/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 148,
    "featuredRank": null,
    "id": "heygen-com/canopy-part-title",
    "slug": "uiskills--heygen-com--canopy-part-title",
    "name": "Canopy Part Title",
    "owner": "heygen-com",
    "rawSlug": "canopy-part-title",
    "description": "Leaves sweep through the frame and part to reveal the headline. HyperFrames block, 1920×1080, 12s, 11 variables.",
    "rawUrl": "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry/blocks/canopy-part-title/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "video"
    ]
  },
  {
    "order": 149,
    "featuredRank": null,
    "id": "anthropics/canvas-design",
    "slug": "uiskills--anthropics--canvas-design",
    "name": "Canvas Design",
    "owner": "anthropics",
    "rawSlug": "canvas-design",
    "description": "Create original visual designs and art on digital canvases using design philosophy, focusing on form, space, and color.",
    "rawUrl": "https://raw.githubusercontent.com/anthropics/skills/main/skills/canvas-design/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 150,
    "featuredRank": null,
    "id": "heygen-com/captions-overlay",
    "slug": "uiskills--heygen-com--captions-overlay",
    "name": "Captions Overlay",
    "owner": "heygen-com",
    "rawSlug": "captions-overlay",
    "description": "Overlay doctrine for captions in HyperFrames videos — the caption MODEL (drop / rail / embed) and the rule that captions are an OVERLAY composited on top of the film, never a reserved bottom band you shift content up to avoid. Load when adding captions/subtitles to a talking-head or launch video, when deciding whether a phrase should be dropped, ride the verbatim rail, or be promoted to a scarce embedded climax, when laying out a composition that will carry captions (do NOT reserve a keep-out band), or when centering a composition on the true frame center under captions. Applies ON TOP of the `/hyperframes` skill's references/captions.md.",
    "rawUrl": "https://raw.githubusercontent.com/heygen-com/hyperframes/main/.agents/skills/captions-overlay/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "video"
    ]
  },
  {
    "order": 151,
    "featuredRank": null,
    "id": "nvillapiano/cc-figma-component",
    "slug": "uiskills--nvillapiano--cc-figma-component",
    "name": "Cc Figma Component",
    "owner": "nvillapiano",
    "rawSlug": "cc-figma-component",
    "description": "Generate variable-bound Figma component sets from component-contract definitions after the token collections exist.",
    "rawUrl": "https://raw.githubusercontent.com/nvillapiano/component-contracts-figma/main/skills/cc-figma-component/SKILL.md",
    "primaryTopic": "architecture",
    "primaryTopicName": "Architecture",
    "topics": [
      "architecture",
      "systems",
      "frontend"
    ]
  },
  {
    "order": 152,
    "featuredRank": null,
    "id": "nvillapiano/cc-figma-tokens",
    "slug": "uiskills--nvillapiano--cc-figma-tokens",
    "name": "Cc Figma Tokens",
    "owner": "nvillapiano",
    "rawSlug": "cc-figma-tokens",
    "description": "Build or update Figma Primitive and Semantic variable collections from component-contracts token files.",
    "rawUrl": "https://raw.githubusercontent.com/nvillapiano/component-contracts-figma/main/skills/cc-figma-tokens/SKILL.md",
    "primaryTopic": "color",
    "primaryTopicName": "Color",
    "topics": [
      "color",
      "systems",
      "frontend"
    ]
  },
  {
    "order": 153,
    "featuredRank": null,
    "id": "calicastle/chalk-logic",
    "slug": "uiskills--calicastle--chalk-logic",
    "name": "Chalk Logic",
    "owner": "calicastle",
    "rawSlug": "chalk-logic",
    "description": "Create Chalk Logic concept-led chalkboard illustrations from briefs. Use for sparse wordless chalkboard explanations, non-diagram editorial chalk compositions, or prompt-only Chalk Logic recipes.",
    "rawUrl": "https://raw.githubusercontent.com/CaliCastle/skills/main/skills/chalk-logic/SKILL.md",
    "primaryTopic": "visual",
    "primaryTopicName": "Visual",
    "topics": [
      "visual"
    ]
  },
  {
    "order": 154,
    "featuredRank": null,
    "id": "heygen-com/changelog-video",
    "slug": "uiskills--heygen-com--changelog-video",
    "name": "Changelog Video",
    "owner": "heygen-com",
    "rawSlug": "changelog-video",
    "description": "Turn a weekly changelog .md into a finished branded changelog video (square 1080, ~45-60s, Annie VO, animated brand background, mock-UI visualizations, lowkey captions). Use when the user provides a changelog/digest markdown and wants the weekly video, or says \"changelog video\". Self-contained — fonts, background, lexicon, and scripts ship in this skill.",
    "rawUrl": "https://raw.githubusercontent.com/heygen-com/hyperframes/main/.agents/skills/changelog-video/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "video"
    ]
  },
  {
    "order": 155,
    "featuredRank": null,
    "id": "mengto/character-turnaround-sheet",
    "slug": "uiskills--mengto--character-turnaround-sheet",
    "name": "Character Turnaround Sheet",
    "owner": "mengto",
    "rawSlug": "character-turnaround-sheet",
    "description": "Design an original character and the turnaround views an image-to-3D model is built from.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/character-turnaround-sheet/SKILL.md",
    "primaryTopic": "3d",
    "primaryTopicName": "3D",
    "topics": [
      "3d",
      "visual"
    ]
  },
  {
    "order": 156,
    "featuredRank": null,
    "id": "flornkm/charts",
    "slug": "uiskills--flornkm--charts",
    "name": "Charts",
    "owner": "flornkm",
    "rawSlug": "charts",
    "description": "Build custom accessible SVG charts and dashboards in React that stay legible at every width.",
    "rawUrl": "https://raw.githubusercontent.com/flornkm/skills/main/skills/charts/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 157,
    "featuredRank": null,
    "id": "arla6ka/checker-conveyor",
    "slug": "uiskills--arla6ka--checker-conveyor",
    "name": "Checker Conveyor",
    "owner": "arla6ka",
    "rawSlug": "checker-conveyor",
    "description": "Builds a Canvas 2D checkerboard in which three flat scenes replace each other by conveyor, each of nine rows sliding one full screen width on a measured whip curve a beat after the row above, so the next scene rides in from the edge seam and all, with palettes that crossfade only while the board is at rest. Use when someone asks for a checkerboard animation, a tile or pixel transition, a staggered row wipe, a conveyor or flag-wave effect, or a looping geometric background.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/checker-conveyor/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 158,
    "featuredRank": null,
    "id": "emilkowalski/choreograph",
    "slug": "uiskills--emilkowalski--choreograph",
    "name": "Choreograph",
    "owner": "emilkowalski",
    "rawSlug": "choreograph",
    "description": "Coordinate several elements that animate together — decide what moves, in what order, how much they overlap, and what stays still — so a group reads as one intentional motion instead of a pile of separate animations. Use when building or fixing a staggered list, a hero entrance, a view swap inside a container, a multi-step flow, an element leaving while its siblings close the gap, a morph between rich states, or any interaction with several moving parts (icon + background + lines, panel + content, items flying into a target). Triggers on — stagger, staggerChildren, delayChildren, animation-delay, sequence, sequencing, orchestration, choreography, cascade, wave, timeline, \"one after another\", \"at the same time\", crossfade, popLayout, mode=\"wait\", AnimatePresence mode, hero entrance, list entrance, multi-step, step transition, morph, useAnimate, Promise.all animations, \"feels mechanical\", \"feels robotic\", \"too much going on\", \"feels slow to open\".",
    "rawUrl": "https://raw.githubusercontent.com/emilkowalski/skills/main/skills/choreograph/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "motion",
      "frontend"
    ]
  },
  {
    "order": 159,
    "featuredRank": null,
    "id": "arla6ka/chroma-glow",
    "slug": "uiskills--arla6ka--chroma-glow",
    "name": "Chroma Glow",
    "owner": "arla6ka",
    "rawSlug": "chroma-glow",
    "description": "Builds a WebGL glow effect in which one bold word blooms on a coloured wall and its halo splits into a warm, a cool and a fringe copy that drift apart like light through a lens that cannot quite focus, with grain, a vignette and a pool of extra glow under the pointer. Use when someone asks for a chromatic aberration glow, an RGB split or prism fringe on text, a bloom or neon word, a glowing headline shader, or a downsample bloom in WebGL.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/chroma-glow/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 160,
    "featuredRank": null,
    "id": "mengto/cinematic-gsap-lenis-motion-system",
    "slug": "uiskills--mengto--cinematic-gsap-lenis-motion-system",
    "name": "Cinematic GSAP Lenis Motion System",
    "owner": "mengto",
    "rawSlug": "cinematic-gsap-lenis-motion-system",
    "description": "Create premium cinematic web motion systems with GSAP, ScrollTrigger, and Lenis. Use for luxury editorial websites, creative studio portfolios, Awwwards-style interactions, smooth scroll reveals, staggered text, parallax, pinned sections, magnetic hover states, custom cursors, and mouse-reactive layered movement.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/cinematic-gsap-lenis-motion-system/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 161,
    "featuredRank": null,
    "id": "mengto/cinematic-scroll-storytelling",
    "slug": "uiskills--mengto--cinematic-scroll-storytelling",
    "name": "Cinematic Scroll Storytelling",
    "owner": "mengto",
    "rawSlug": "cinematic-scroll-storytelling",
    "description": "Create cinematic scroll-driven landing pages with Lenis smooth scrolling, GSAP ScrollTrigger, scroll-linked progression, staggered text reveals, sticky card stacks, parallax backgrounds, scroll-scrubbed transitions, footer reveals, and immersive preloaders. Use when analyzing or building premium editorial scroll experiences, sticky project stacks, kinetic typography, or section-by-section storytelling.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/cinematic-scroll-storytelling/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 162,
    "featuredRank": null,
    "id": "1weiho/cinematic-shot",
    "slug": "uiskills--1weiho--cinematic-shot",
    "name": "Cinematic Shot",
    "owner": "1weiho",
    "rawSlug": "cinematic-shot",
    "description": "Shoot software UI like a film. A sequence of hero shots, each a steep, oblique, extreme close-up of the interface floating in black, with a razor-thin focal plane, a slow motivated camera drift, and UI that acts on its own, hard-cut on the action, ending on one line of copy and a still logo. Use when asked for a launch video, product film, feature trailer, teaser, promo clip, hero shot, or any \"cinematic\" footage of an app or UI. This skill covers camera, framing, light, and edit. It is stack-agnostic.",
    "rawUrl": "https://raw.githubusercontent.com/1weiho/cinematic-shot/main/skills/cinematic-shot/SKILL.md",
    "primaryTopic": "video",
    "primaryTopicName": "Video",
    "topics": [
      "video",
      "visual"
    ]
  },
  {
    "order": 163,
    "featuredRank": null,
    "id": "pbakaus/clarify",
    "slug": "uiskills--pbakaus--clarify",
    "name": "Clarify",
    "owner": "pbakaus",
    "rawSlug": "clarify",
    "description": "Improve labels, microcopy, and UX messaging so interface text is clearer and easier to act on.",
    "rawUrl": "https://raw.githubusercontent.com/pbakaus/impeccable/main/skill/reference/clarify.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "systems",
      "frontend"
    ]
  },
  {
    "order": 164,
    "featuredRank": null,
    "id": "mengto/clean-minimal-beige-light-mode",
    "slug": "uiskills--mengto--clean-minimal-beige-light-mode",
    "name": "Clean Minimal Beige Light Mode",
    "owner": "mengto",
    "rawSlug": "clean-minimal-beige-light-mode",
    "description": "Create a clean minimal beige light-mode design system with warm neutral shells, quiet process grids, restrained accent color, and elegant low-contrast structure.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/clean-minimal-beige-light-mode/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 165,
    "featuredRank": null,
    "id": "1weiho/clean-ui-shot",
    "slug": "uiskills--1weiho--clean-ui-shot",
    "name": "Clean UI Shot",
    "owner": "1weiho",
    "rawSlug": "clean-ui-shot",
    "description": "Shoot polished, framed screenshots of a web app's real UI as cropped images, the app as a rounded, shadowed window on a stage, with padding where the window edge shows and bleed where the crop cuts through. Two styles, asked up front, clean (a soft gray stage) or glass (a gradient coloured from the UI itself, with a frosted white bezel). A house style for docs pages, changelogs, landing pages, and READMEs. Use whenever the user asks for UI screenshots, docs or changelog images, \"nice\", \"framed\", \"clean\", or \"cropped\" screenshots of their app, or wants existing product screenshots refreshed because the UI changed, even if they don't name this skill or describe the style.",
    "rawUrl": "https://raw.githubusercontent.com/1weiho/cinematic-shot/main/skills/clean-ui-shot/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 166,
    "featuredRank": null,
    "id": "arla6ka/cloud-type",
    "slug": "uiskills--arla6ka--cloud-type",
    "name": "Cloud Type",
    "owner": "arla6ka",
    "rawSlug": "cloud-type",
    "description": "Builds a WebGL2 kinetic-type effect in which a line of white letters on a pale sky arrives as soft puffs of cloud, lands and sharpens one letter at a time, holds with a grainy dithered edge, then lifts away and dissolves back into cloud, with the pointer acting as a light breeze. Use when someone asks for cloud text, smoke or vapour type, text that blurs into focus, a dithered threshold edge, a staggered letter entrance, or a soft dreamy title animation in WebGL.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/cloud-type/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 167,
    "featuredRank": null,
    "id": "mengto/cobejs",
    "slug": "uiskills--mengto--cobejs",
    "name": "Cobejs",
    "owner": "mengto",
    "rawSlug": "cobejs",
    "description": "Use when building lightweight animated globe or orb visuals with Cobe.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/cobejs/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "3d",
      "visual"
    ]
  },
  {
    "order": 168,
    "featuredRank": null,
    "id": "heygen-com/code-slice-hero",
    "slug": "uiskills--heygen-com--code-slice-hero",
    "name": "Code Slice Hero",
    "owner": "heygen-com",
    "rawSlug": "code-slice-hero",
    "description": "A tiled headline surface flips cell by cell under a sweeping depth field to reveal the rear headline. HyperFrames block, 1920×1080, 8s, 18 variables.",
    "rawUrl": "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry/blocks/code-slice-hero/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "video"
    ]
  },
  {
    "order": 169,
    "featuredRank": null,
    "id": "arla6ka/code-trail",
    "slug": "uiskills--arla6ka--code-trail",
    "name": "Code Trail",
    "owner": "arla6ka",
    "rawSlug": "code-trail",
    "description": "Builds a DOM cursor trail in which short code fragments on brightly coloured bars stack into a leftward staircase that chases the pointer, each row easing toward the row above it, with an autonomous steering drift when nobody is pointing. Use when someone asks for a cursor trail, a code-themed hero, a pointer-following stack, a playful developer page header, or coloured tags that follow the mouse.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/code-trail/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 170,
    "featuredRank": null,
    "id": "mattpocock/codebase-design",
    "slug": "uiskills--mattpocock--codebase-design",
    "name": "Codebase Design",
    "owner": "mattpocock",
    "rawSlug": "codebase-design",
    "description": "Guidance for designing deep modules with small interfaces and clean seams.",
    "rawUrl": "https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/codebase-design/SKILL.md",
    "primaryTopic": "architecture",
    "primaryTopicName": "Architecture",
    "topics": [
      "architecture",
      "systems",
      "testing"
    ]
  },
  {
    "order": 171,
    "featuredRank": null,
    "id": "mengto/codex-gpt-image-2-5-flare",
    "slug": "uiskills--mengto--codex-gpt-image-2-5-flare",
    "name": "Codex Gpt Image 2 5 Flare",
    "owner": "mengto",
    "rawSlug": "codex-gpt-image-2-5-flare",
    "description": "Generate or edit artwork with built-in Codex image gen, especially transparent PNG ornaments, game sprites, emblems, and UI graphics. Use when the user requests GPT 2.5 Flare, /codex-gpt-image-2-5-flare, or this built-in transparent-asset workflow. Includes alpha verification, prompt preservation, and optional project integration.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/codex/codex-gpt-image-2-5-flare/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 172,
    "featuredRank": null,
    "id": "raphaelsalaja/color",
    "slug": "uiskills--raphaelsalaja--color",
    "name": "Color",
    "owner": "raphaelsalaja",
    "rawSlug": "color",
    "description": "Keep text and control contrast at exact ratios, route color through role tokens, and give dark mode its own palette.",
    "rawUrl": "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/color/SKILL.md",
    "primaryTopic": "accessibility",
    "primaryTopicName": "Accessibility",
    "topics": [
      "accessibility",
      "color"
    ]
  },
  {
    "order": 173,
    "featuredRank": null,
    "id": "arla6ka/color-depth",
    "slug": "uiskills--arla6ka--color-depth",
    "name": "Color Depth",
    "owner": "arla6ka",
    "rawSlug": "color-depth",
    "description": "Builds skeuomorphic CSS buttons whose depth comes only from stacked layers on one pill, a gradient body, inset shadows for the bevel and the inner glow, a brighter layer that fades in on hover and a soft bar of light along the top, in ten recipes from glossy and glowing to brushed metal, foil, inset, glass and satin. Use when someone asks for a glossy button, a 3D or tactile button, skeuomorphic UI, a glowing call to action, a glass or metal button, or button depth in CSS.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/color-depth/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 174,
    "featuredRank": null,
    "id": "pbakaus/colorize",
    "slug": "uiskills--pbakaus--colorize",
    "name": "Colorize",
    "owner": "pbakaus",
    "rawSlug": "colorize",
    "description": "Introduce strategic color systems to interfaces that feel dull, monochrome, or visually flat.",
    "rawUrl": "https://raw.githubusercontent.com/pbakaus/impeccable/main/skill/reference/colorize.md",
    "primaryTopic": "color",
    "primaryTopicName": "Color",
    "topics": [
      "color",
      "systems",
      "visual"
    ]
  },
  {
    "order": 175,
    "featuredRank": null,
    "id": "danilaa1/compact-landing",
    "slug": "uiskills--danilaa1--compact-landing",
    "name": "Compact Landing",
    "owner": "danilaa1",
    "rawSlug": "compact-landing",
    "description": "Build compact premium landing pages with clear CTA hierarchy, quiet typography, and minimal visual noise.",
    "rawUrl": "https://raw.githubusercontent.com/Danilaa1/compact-landing-skill/main/skills/compact-landing/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "typography",
      "visual"
    ]
  },
  {
    "order": 176,
    "featuredRank": null,
    "id": "mengto/company-logos",
    "slug": "uiskills--mengto--company-logos",
    "name": "Company Logos",
    "owner": "mengto",
    "rawSlug": "company-logos",
    "description": "Use when laying out logos, trust rows, or brand collections in a clean and balanced way.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/company-logos/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 177,
    "featuredRank": null,
    "id": "ibelick/component-canvas",
    "slug": "uiskills--ibelick--component-canvas",
    "name": "Component Canvas",
    "owner": "ibelick",
    "rawSlug": "component-canvas",
    "description": "Build a full-screen, interactive canvas to explore existing UI components and their variants with pan and zoom.",
    "rawUrl": "https://raw.githubusercontent.com/ibelick/skills/main/skills/component-canvas/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "systems",
      "frontend"
    ]
  },
  {
    "order": 178,
    "featuredRank": null,
    "id": "arla6ka/component-docs",
    "slug": "uiskills--arla6ka--component-docs",
    "name": "Component Docs",
    "owner": "arla6ka",
    "rawSlug": "component-docs",
    "description": "Writes one component's documentation entry from its code, stories and real call sites, in a Geist-style page order. Use for \"document the button\", \"write docs for Select\", \"what states does Toast have\", usage rules for a component, or a new or changed component. Skip foundations, overview pages and multi-component patterns. Docs for a whole design system go to design-system-boss.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/skills/component-docs/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend"
    ]
  },
  {
    "order": 179,
    "featuredRank": null,
    "id": "mengto/compose-a-woodland-landing-page",
    "slug": "uiskills--mengto--compose-a-woodland-landing-page",
    "name": "Compose A Woodland Landing Page",
    "owner": "mengto",
    "rawSlug": "compose-a-woodland-landing-page",
    "description": "Compose a botanical landing page as a field guide, alternating editorial spreads, participation cards, and live woodland views.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/compose-a-woodland-landing-page/SKILL.md",
    "primaryTopic": "visual",
    "primaryTopicName": "Visual",
    "topics": [
      "visual"
    ]
  },
  {
    "order": 180,
    "featuredRank": null,
    "id": "mengto/container-lines",
    "slug": "uiskills--mengto--container-lines",
    "name": "Container Lines",
    "owner": "mengto",
    "rawSlug": "container-lines",
    "description": "Use when using borders and container structure as part of the visual system.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/container-lines/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 181,
    "featuredRank": null,
    "id": "accesslint/contrast-checker",
    "slug": "uiskills--accesslint--contrast-checker",
    "name": "Contrast Checker",
    "owner": "accesslint",
    "rawSlug": "contrast-checker",
    "description": "Compatibility listing for contrast-checker installs from AccessLint's marketplace skill set.",
    "rawUrl": "https://raw.githubusercontent.com/AccessLint/claude-marketplace/main/plugins/accesslint/skills/accessibility-inspect/SKILL.md",
    "primaryTopic": "accessibility",
    "primaryTopicName": "Accessibility",
    "topics": [
      "accessibility",
      "color",
      "testing"
    ]
  },
  {
    "order": 182,
    "featuredRank": null,
    "id": "mengto/control-camera-lenses",
    "slug": "uiskills--mengto--control-camera-lenses",
    "name": "Control Camera Lenses",
    "owner": "mengto",
    "rawSlug": "control-camera-lenses",
    "description": "Add focal length, subject tracking, and shallow focus to a Three.js camera.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/control-camera-lenses/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "3d"
    ]
  },
  {
    "order": 183,
    "featuredRank": null,
    "id": "kelvinkn17/cool-particles",
    "slug": "uiskills--kelvinkn17--cool-particles",
    "name": "Cool Particles",
    "owner": "kelvinkn17",
    "rawSlug": "cool-particles",
    "description": "Draw objects, words, and small scenes as glowing 3D dot clouds in WebGL, with palettes, dot styles, and post effects.",
    "rawUrl": "https://raw.githubusercontent.com/kelvinkn17/skills/main/skills/cool-particles/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "3d",
      "visual"
    ]
  },
  {
    "order": 184,
    "featuredRank": null,
    "id": "raphaelsalaja/copy",
    "slug": "uiskills--raphaelsalaja--copy",
    "name": "Copy",
    "owner": "raphaelsalaja",
    "rawSlug": "copy",
    "description": "Write short, plain interface labels with one-line descriptions.",
    "rawUrl": "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/copy/SKILL.md",
    "primaryTopic": "typography",
    "primaryTopicName": "Typography",
    "topics": [
      "typography"
    ]
  },
  {
    "order": 185,
    "featuredRank": null,
    "id": "addyosmani/core-web-vitals",
    "slug": "uiskills--addyosmani--core-web-vitals",
    "name": "Core Web Vitals",
    "owner": "addyosmani",
    "rawSlug": "core-web-vitals",
    "description": "Optimize Core Web Vitals (LCP, INP, CLS) for better page experience using field and lab evidence. Use when asked to \"improve Core Web Vitals\", \"fix LCP\", \"reduce CLS\", \"optimize INP\", \"page experience optimization\", or \"fix layout shifts\".",
    "rawUrl": "https://raw.githubusercontent.com/addyosmani/web-quality-skills/main/skills/core-web-vitals/SKILL.md",
    "primaryTopic": "performance",
    "primaryTopicName": "Performance",
    "topics": [
      "performance",
      "frontend"
    ]
  },
  {
    "order": 186,
    "featuredRank": null,
    "id": "mengto/corner-diagonals",
    "slug": "uiskills--mengto--corner-diagonals",
    "name": "Corner Diagonals",
    "owner": "mengto",
    "rawSlug": "corner-diagonals",
    "description": "Apply diagonal-cut corners and chamfered edges to buttons, cards, panels, and container shells. Use when a design needs precise geometric framing, sci-fi UI surfaces, clipped-corner controls, or engineered sharp containers instead of rounded pills or plain rectangles.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/corner-diagonals/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 187,
    "featuredRank": null,
    "id": "mengto/corner-lasers",
    "slug": "uiskills--mengto--corner-lasers",
    "name": "Corner Lasers",
    "owner": "mengto",
    "rawSlug": "corner-lasers",
    "description": "Create a corner-anchored laser composition with thin beams, a bright emitter node, bloom, and atmospheric glow or fog.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/corner-lasers/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 188,
    "featuredRank": null,
    "id": "vuejs-ai/create-adaptable-composable",
    "slug": "uiskills--vuejs-ai--create-adaptable-composable",
    "name": "Create Adaptable Composable",
    "owner": "vuejs-ai",
    "rawSlug": "create-adaptable-composable",
    "description": "Create library-grade Vue composables that support plain values, refs, and getters with predictable reactivity.",
    "rawUrl": "https://raw.githubusercontent.com/vuejs-ai/skills/main/skills/create-adaptable-composable/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "tooling"
    ]
  },
  {
    "order": 189,
    "featuredRank": null,
    "id": "mengto/create-ai-avatar",
    "slug": "uiskills--mengto--create-ai-avatar",
    "name": "Create AI Avatar",
    "owner": "mengto",
    "rawSlug": "create-ai-avatar",
    "description": "Make an AI avatar of yourself that looks and sounds like you. A HeyGen digital twin trained on a couple of minutes of your own footage says lines you never recorded, in your own ElevenLabs voice, lip-synced from the audio, on the engine whose mouth moves most like yours. Covers picking and joining takes, training, consent, making the voice, rendering the same line on Avatar V, IV and III, and judging them mouth to mouth against your real footage before anything else is made. Use when someone wants a digital twin, an AI avatar or talking head of themselves or a consenting person, a HeyGen avatar from their YouTube videos or recordings, their avatar to speak in their own cloned voice, a lip-synced talking video from a photo and audio, or says their avatar looks wrong, over-acts or its mouth isn't theirs.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/media/create-ai-avatar/SKILL.md",
    "primaryTopic": "video",
    "primaryTopicName": "Video",
    "topics": [
      "video",
      "visual"
    ]
  },
  {
    "order": 190,
    "featuredRank": null,
    "id": "redongreen/create-anatomy",
    "slug": "uiskills--redongreen--create-anatomy",
    "name": "Create Anatomy",
    "owner": "redongreen",
    "rawSlug": "create-anatomy",
    "description": "Generate a visual anatomy annotation in Figma showing numbered markers on a component instance with an attribute table. Use when the user mentions anatomy, anatomy annotation, component anatomy, create anatomy, or wants to annotate a component's structural elements.",
    "rawUrl": "https://raw.githubusercontent.com/redongreen/uSpec/main/skills/create-anatomy/SKILL.md",
    "primaryTopic": "accessibility",
    "primaryTopicName": "Accessibility",
    "topics": [
      "accessibility",
      "systems",
      "frontend"
    ]
  },
  {
    "order": 191,
    "featuredRank": null,
    "id": "redongreen/create-api",
    "slug": "uiskills--redongreen--create-api",
    "name": "Create API",
    "owner": "redongreen",
    "rawSlug": "create-api",
    "description": "Write a component API spec: properties, values, defaults, and configuration examples.",
    "rawUrl": "https://raw.githubusercontent.com/redongreen/uSpec/main/skills/create-api/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend"
    ]
  },
  {
    "order": 192,
    "featuredRank": null,
    "id": "ibelick/create-canvas",
    "slug": "uiskills--ibelick--create-canvas",
    "name": "Create Canvas",
    "owner": "ibelick",
    "rawSlug": "create-canvas",
    "description": "Build a freeform canvas to explore, compare, and iterate on anything.",
    "rawUrl": "https://raw.githubusercontent.com/ibelick/skills/main/skills/create-canvas/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "systems",
      "frontend"
    ]
  },
  {
    "order": 193,
    "featuredRank": null,
    "id": "redongreen/create-color",
    "slug": "uiskills--redongreen--create-color",
    "name": "Create Color",
    "owner": "redongreen",
    "rawSlug": "create-color",
    "description": "Map a component's UI elements to color tokens in a color annotation spec.",
    "rawUrl": "https://raw.githubusercontent.com/redongreen/uSpec/main/skills/create-color/SKILL.md",
    "primaryTopic": "color",
    "primaryTopicName": "Color",
    "topics": [
      "color",
      "systems"
    ]
  },
  {
    "order": 194,
    "featuredRank": null,
    "id": "prototyperai/create-component",
    "slug": "uiskills--prototyperai--create-component",
    "name": "Create Component",
    "owner": "prototyperai",
    "rawSlug": "create-component",
    "description": "Create new Prototyper UI components from scratch, including Base UI primitives, registry entries, examples, and MDX documentation.",
    "rawUrl": "https://raw.githubusercontent.com/PrototyperAI/prototyper-ui/main/apps/docs/skill/create-component/SKILL.md",
    "primaryTopic": "architecture",
    "primaryTopicName": "Architecture",
    "topics": [
      "architecture",
      "frontend"
    ]
  },
  {
    "order": 195,
    "featuredRank": null,
    "id": "redongreen/create-component-md",
    "slug": "uiskills--redongreen--create-component-md",
    "name": "Create Component Md",
    "owner": "redongreen",
    "rawSlug": "create-component-md",
    "description": "Produce a component spec from a Figma extract, covering API, structure, color, and screen-reader behavior.",
    "rawUrl": "https://raw.githubusercontent.com/redongreen/uSpec/main/skills/create-component-md/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend"
    ]
  },
  {
    "order": 196,
    "featuredRank": null,
    "id": "ibelick/create-design-md",
    "slug": "uiskills--ibelick--create-design-md",
    "name": "Create Design Md",
    "owner": "ibelick",
    "rawSlug": "create-design-md",
    "description": "Create or update a DESIGN.md from an existing product repository or public website, with evidence-based design tokens and guidance.",
    "rawUrl": "https://raw.githubusercontent.com/ibelick/skills/main/skills/create-design-md/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "tooling",
      "visual"
    ]
  },
  {
    "order": 197,
    "featuredRank": null,
    "id": "mengto/create-game-vfx",
    "slug": "uiskills--mengto--create-game-vfx",
    "name": "Create Game Vfx",
    "owner": "mengto",
    "rawSlug": "create-game-vfx",
    "description": "Create readable, performance-safe Three.js game visual effects. Use for attacks, impacts, damage feedback, status effects, spell trails, particles, shaders, telegraphs, quality tiers, and reduced-motion alternatives.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/create-game-vfx/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "visual"
    ]
  },
  {
    "order": 198,
    "featuredRank": null,
    "id": "redongreen/create-motion",
    "slug": "uiskills--redongreen--create-motion",
    "name": "Create Motion",
    "owner": "redongreen",
    "rawSlug": "create-motion",
    "description": "Write motion specs from timeline data: what animates and which properties change.",
    "rawUrl": "https://raw.githubusercontent.com/redongreen/uSpec/main/skills/create-motion/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "motion"
    ]
  },
  {
    "order": 199,
    "featuredRank": null,
    "id": "mengto/create-photo-grid-ripples",
    "slug": "uiskills--mengto--create-photo-grid-ripples",
    "name": "Create Photo Grid Ripples",
    "owner": "mengto",
    "rawSlug": "create-photo-grid-ripples",
    "description": "Give a flat photograph depth with a warped grid, hover highlights, and a tap that scatters dots and refracts the image.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/create-photo-grid-ripples/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "visual"
    ]
  },
  {
    "order": 200,
    "featuredRank": null,
    "id": "redongreen/create-property",
    "slug": "uiskills--redongreen--create-property",
    "name": "Create Property",
    "owner": "redongreen",
    "rawSlug": "create-property",
    "description": "Annotate each configurable property axis in Figma with component instance previews.",
    "rawUrl": "https://raw.githubusercontent.com/redongreen/uSpec/main/skills/create-property/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "visual"
    ]
  },
  {
    "order": 201,
    "featuredRank": null,
    "id": "redongreen/create-structure",
    "slug": "uiskills--redongreen--create-structure",
    "name": "Create Structure",
    "owner": "redongreen",
    "rawSlug": "create-structure",
    "description": "Document component dimensions, spacing, and padding across density, size, and shape variants.",
    "rawUrl": "https://raw.githubusercontent.com/redongreen/uSpec/main/skills/create-structure/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "visual"
    ]
  },
  {
    "order": 202,
    "featuredRank": null,
    "id": "redongreen/create-voice",
    "slug": "uiskills--redongreen--create-voice",
    "name": "Create Voice",
    "owner": "redongreen",
    "rawSlug": "create-voice",
    "description": "Generate VoiceOver, TalkBack, and ARIA screen reader specs in Figma with focus order, property tables, and announcements by component state.",
    "rawUrl": "https://raw.githubusercontent.com/redongreen/uSpec/main/skills/create-voice/SKILL.md",
    "primaryTopic": "accessibility",
    "primaryTopicName": "Accessibility",
    "topics": [
      "accessibility",
      "systems",
      "frontend"
    ]
  },
  {
    "order": 203,
    "featuredRank": null,
    "id": "kemiljk/critique",
    "slug": "uiskills--kemiljk--critique",
    "name": "Critique",
    "owner": "kemiljk",
    "rawSlug": "critique",
    "description": "Critique a design and its implementation against references, and iterate when asked.",
    "rawUrl": "https://raw.githubusercontent.com/kemiljk/skills/main/routes/critique/SKILL.md",
    "primaryTopic": "visual",
    "primaryTopicName": "Visual",
    "topics": [
      "visual"
    ]
  },
  {
    "order": 204,
    "featuredRank": null,
    "id": "pbakaus/critique",
    "slug": "uiskills--pbakaus--critique",
    "name": "Critique",
    "owner": "pbakaus",
    "rawSlug": "critique",
    "description": "Evaluate design quality with structured UX scoring, persona checks, and actionable remediation guidance.",
    "rawUrl": "https://raw.githubusercontent.com/pbakaus/impeccable/main/skill/reference/critique.md",
    "primaryTopic": "testing",
    "primaryTopicName": "Testing",
    "topics": [
      "testing",
      "visual"
    ]
  },
  {
    "order": 205,
    "featuredRank": null,
    "id": "arla6ka/crystal-cluster",
    "slug": "uiskills--arla6ka--crystal-cluster",
    "name": "Crystal Cluster",
    "owner": "arla6ka",
    "rawSlug": "crystal-cluster",
    "description": "Builds a three.js scene in which a small flat-shaded crystal cluster with a constant-width gold screen-space outline floats in a rising gold beam of light, drawn in one fragment shader as soft gaussian columns with flicker, rising bands and a glow pool, over a soft glow, bobbing and leaning toward the pointer. Use when someone asks for a loot beam, a rarity glow, a legendary item reveal, a game item showcase, an outline shader in three.js, or a glowing light pillar effect.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/crystal-cluster/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 206,
    "featuredRank": null,
    "id": "mengto/css-alpha-masking",
    "slug": "uiskills--mengto--css-alpha-masking",
    "name": "CSS Alpha Masking",
    "owner": "mengto",
    "rawSlug": "css-alpha-masking",
    "description": "Apply CSS alpha masking with linear-gradient for horizontal or vertical edge fades (mask-image and -webkit-mask-image). Use when asked for alpha masks, fade edges, or CSS mask gradients.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/css-alpha-masking/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 207,
    "featuredRank": null,
    "id": "mengto/css-border-gradient",
    "slug": "uiskills--mengto--css-border-gradient",
    "name": "CSS Border Gradient",
    "owner": "mengto",
    "rawSlug": "css-border-gradient",
    "description": "Apply subtle gradient-border treatments for premium web surfaces. Use when cards, pricing panels, nav bars, modals, buttons, or hero surfaces need a refined edge highlight without a loud glow.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/css-border-gradient/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 208,
    "featuredRank": null,
    "id": "heygen-com/cuboid-carousel",
    "slug": "uiskills--heygen-com--cuboid-carousel",
    "name": "Cuboid Carousel",
    "owner": "heygen-com",
    "rawSlug": "cuboid-carousel",
    "description": "A chain of bevelled cuboids rides a travelling wave as a content carousel. HyperFrames block, 1920×1080, 6.666666666666667s, 40 variables.",
    "rawUrl": "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry/blocks/cuboid-carousel/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "video"
    ]
  },
  {
    "order": 209,
    "featuredRank": null,
    "id": "arla6ka/cursors",
    "slug": "uiskills--arla6ka--cursors",
    "name": "Cursors",
    "owner": "arla6ka",
    "rawSlug": "cursors",
    "description": "Builds a DOM multiplayer scene in which labelled collaborator cursors, each a coloured pointer arrow with a name tag and a soft colour blush, drift around a frosted-glass word on slow ellipses and scatter away from the real pointer. Use when someone asks for multiplayer cursors, live collaboration presence, fake teammates on a hero, a shared canvas feel, or a frosted glass text effect.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/cursors/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 210,
    "featuredRank": null,
    "id": "heygen-com/cut-the-curve",
    "slug": "uiskills--heygen-com--cut-the-curve",
    "name": "Cut The Curve",
    "owner": "heygen-com",
    "rawSlug": "cut-the-curve",
    "description": "The technique catalog: five velocity-matched SEAMS (zoom-through, INVERSE zoom-through, cut-the-curve, waterfall cut, rack-focus blur-cut) plus the two in-scene techniques — waterfall ENTRY (staggered arrival cascades for title cards / segment openers) and the nudge curve (slow-fast-slow three-phase group slides). Covers partial-travel (~12% of frame) velocity matching via mirrored power4 eases, the Z scale-sign rule, size-scaled blur (10px text / 18-20px full-frame), word-by-word staggered cuts, cascade pacing by element weight, and the 10/65/25 slide ratio. Read before authoring any transition, text-beat handoff, kinetic text entry, or group reposition. [depth, zoom, inverse-zoom, scale-sign, mirrored-zoom, rack-focus, pacing, velocity, cut-the-curve, waterfall, stagger, cascade, kinetic-text, title-card, segment-opener, nudge, slide, easing, group-motion, z-depth, motion-graphics, cinematic, transition, blur, directional-continuity]",
    "rawUrl": "https://raw.githubusercontent.com/heygen-com/hyperframes/main/.agents/skills/cut-the-curve/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "video"
    ]
  },
  {
    "order": 211,
    "featuredRank": null,
    "id": "mengto/daily-ui-inspiration-capture",
    "slug": "uiskills--mengto--daily-ui-inspiration-capture",
    "name": "Daily UI Inspiration Capture",
    "owner": "mengto",
    "rawSlug": "daily-ui-inspiration-capture",
    "description": "Create a recurring daily UI inspiration capture. Use when the user asks to run, refresh, package, or validate dated UI inspiration bundles, especially for `articles/YYYY-MM-DD-ui-inspiration-capture/` outputs, Framer/Dribbble landing-page inspiration, motion-study screenshots/videos, AI-builder prompts, duplicate checking, or converting a project runbook into repeatable workflow.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/codex/daily-ui-inspiration-capture/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 212,
    "featuredRank": null,
    "id": "saadeghi/daisyui",
    "slug": "uiskills--saadeghi--daisyui",
    "name": "Daisyui",
    "owner": "saadeghi",
    "rawSlug": "daisyui",
    "description": "Official daisyUI component library skill, providing docs, class names, examples and code examples to generate better daisyUI code.",
    "rawUrl": "https://raw.githubusercontent.com/saadeghi/daisyui/master/skills/daisyui/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "tooling",
      "visual"
    ]
  },
  {
    "order": 213,
    "featuredRank": null,
    "id": "saadeghi/daisyui-colors",
    "slug": "uiskills--saadeghi--daisyui-colors",
    "name": "Daisyui Colors",
    "owner": "saadeghi",
    "rawSlug": "daisyui-colors",
    "description": "Color rules and semantics for daisyUI 5 components and themes.",
    "rawUrl": "https://raw.githubusercontent.com/saadeghi/daisyui/master/skills/daisyui/colors/SKILL.md",
    "primaryTopic": "color",
    "primaryTopicName": "Color",
    "topics": [
      "color",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 214,
    "featuredRank": null,
    "id": "saadeghi/daisyui-config",
    "slug": "uiskills--saadeghi--daisyui-config",
    "name": "Daisyui Config",
    "owner": "saadeghi",
    "rawSlug": "daisyui-config",
    "description": "Configuration options and setup guidance for daisyUI 5.",
    "rawUrl": "https://raw.githubusercontent.com/saadeghi/daisyui/master/skills/daisyui/config/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend",
      "tooling"
    ]
  },
  {
    "order": 215,
    "featuredRank": null,
    "id": "saadeghi/daisyui-install",
    "slug": "uiskills--saadeghi--daisyui-install",
    "name": "Daisyui Install",
    "owner": "saadeghi",
    "rawSlug": "daisyui-install",
    "description": "Installation instructions for adding daisyUI 5 to a project.",
    "rawUrl": "https://raw.githubusercontent.com/saadeghi/daisyui/master/skills/daisyui/install/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "tooling"
    ]
  },
  {
    "order": 216,
    "featuredRank": null,
    "id": "saadeghi/daisyui-usage",
    "slug": "uiskills--saadeghi--daisyui-usage",
    "name": "Daisyui Usage",
    "owner": "saadeghi",
    "rawSlug": "daisyui-usage",
    "description": "Usage rules and conventions for building interfaces with daisyUI 5.",
    "rawUrl": "https://raw.githubusercontent.com/saadeghi/daisyui/master/skills/daisyui/usage/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 217,
    "featuredRank": null,
    "id": "mengto/dark-blue-contrasting-clean",
    "slug": "uiskills--mengto--dark-blue-contrasting-clean",
    "name": "Dark Blue Contrasting Clean",
    "owner": "mengto",
    "rawSlug": "dark-blue-contrasting-clean",
    "description": "Create a dark-blue clean design system with strong contrast, cobalt gradient feature blocks, crisp framed structure, and restrained premium glow.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/dark-blue-contrasting-clean/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 218,
    "featuredRank": null,
    "id": "mengto/dark-glass-clean-layout",
    "slug": "uiskills--mengto--dark-glass-clean-layout",
    "name": "Dark Glass Clean Layout",
    "owner": "mengto",
    "rawSlug": "dark-glass-clean-layout",
    "description": "Create a dark glass layout system with frosted premium shells, clean multi-column workspace structure, floating data cards, and restrained atmospheric depth.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/dark-glass-clean-layout/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 219,
    "featuredRank": null,
    "id": "arla6ka/dash-cascade",
    "slug": "uiskills--arla6ka--dash-cascade",
    "name": "Dash Cascade",
    "owner": "arla6ka",
    "rawSlug": "dash-cascade",
    "description": "Builds scanline lettering on Canvas 2D, in which three-letter words are drawn as rows of fat round-capped dashes that all scale about one vertical axis, so the resting state is a dotted line and every dash plays the same excursion waveform shifted by a per-letter delay law, the first letter wiping top-down, the last bottom-up and the middle pinched between them, stepped at ten frames a second in a slowly turning yellow hue field. Use when someone asks for scanline or striped type, letters that unfold from a line, a dashed or barcode-like logo animation, or a stepped retro type loop.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/dash-cascade/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 220,
    "featuredRank": null,
    "id": "arla6ka/datamosh",
    "slug": "uiskills--arla6ka--datamosh",
    "name": "Datamosh",
    "owner": "arla6ka",
    "rawSlug": "datamosh",
    "description": "Builds a Canvas 2D datamosh loop in which fixed columns of flat saturated colour fall forever, each tile stretching open through the centre of the frame and squeezing to a sliver at the edges, staggered into a zig-zag. Use when someone asks for a glitch effect, a corrupted video look, a datamosh, a pixel-sorting style background, or a loud generative colour field.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/datamosh/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 221,
    "featuredRank": null,
    "id": "raphaelsalaja/deconstruct",
    "slug": "uiskills--raphaelsalaja--deconstruct",
    "name": "Deconstruct",
    "owner": "raphaelsalaja",
    "rawSlug": "deconstruct",
    "description": "Break an animation into a state machine and a scrubbable timeline of every property.",
    "rawUrl": "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/deconstruct/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "motion"
    ]
  },
  {
    "order": 222,
    "featuredRank": null,
    "id": "raphaelsalaja/defaults",
    "slug": "uiskills--raphaelsalaja--defaults",
    "name": "Defaults",
    "owner": "raphaelsalaja",
    "rawSlug": "defaults",
    "description": "Apply house defaults for scroll edges, surfaces, type, sound, focus, forms, loading, hotkeys, and dialogs.",
    "rawUrl": "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/defaults/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems"
    ]
  },
  {
    "order": 223,
    "featuredRank": null,
    "id": "openai/define-goal",
    "slug": "uiskills--openai--define-goal",
    "name": "Define Goal",
    "owner": "openai",
    "rawSlug": "define-goal",
    "description": "Help the user define a concrete, measurable goal before starting work, especially when they ask to use the goal tool, create a goal, set an objective, clarify success criteria, or turn a fuzzy intention into a quantitative outcome. Use this skill for goal creation and goal refinement only; it does not manage durable snapshots, decision logs, or long-running execution artifacts.",
    "rawUrl": "https://raw.githubusercontent.com/openai/skills/main/skills/.curated/define-goal/SKILL.md",
    "primaryTopic": "architecture",
    "primaryTopicName": "Architecture",
    "topics": [
      "architecture",
      "tooling"
    ]
  },
  {
    "order": 224,
    "featuredRank": null,
    "id": "pbakaus/delight",
    "slug": "uiskills--pbakaus--delight",
    "name": "Delight",
    "owner": "pbakaus",
    "rawSlug": "delight",
    "description": "Add personality and memorable moments through thoughtful interaction details and emotional UX touches.",
    "rawUrl": "https://raw.githubusercontent.com/pbakaus/impeccable/main/skill/reference/delight.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "motion"
    ]
  },
  {
    "order": 225,
    "featuredRank": null,
    "id": "nextlevelbuilder/design",
    "slug": "uiskills--nextlevelbuilder--design",
    "name": "Design",
    "owner": "nextlevelbuilder",
    "rawSlug": "design",
    "description": "Comprehensive design skill: brand identity, design tokens, UI styling, logo generation (55 styles, Gemini AI), corporate identity program (50 deliverables, CIP mockups), HTML presentations (Chart.js), banner design (22 styles, social/ads/web/print), icon design (15 styles, SVG, Gemini 3.1 Pro), social photos (HTML→screenshot, multi-platform). Actions: design logo, create CIP, generate mockups, build slides, design banner, generate icon, create social photos, social media images, brand identity, design system. Platforms: Facebook, Twitter, LinkedIn, YouTube, Instagram, Pinterest, TikTok, Threads, Google Ads.",
    "rawUrl": "https://raw.githubusercontent.com/nextlevelbuilder/ui-ux-pro-max-skill/main/.claude/skills/design/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 226,
    "featuredRank": null,
    "id": "mengto/design-action-combat",
    "slug": "uiskills--mengto--design-action-combat",
    "name": "Design Action Combat",
    "owner": "mengto",
    "rawSlug": "design-action-combat",
    "description": "Design, implement, tune, or test readable tactical action combat for web games. Use for attack timing, guard and dodge windows, hit contact, posture, lock-on, weapons, boss phases, combat feedback, and deterministic combat tests.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/design-action-combat/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "visual"
    ]
  },
  {
    "order": 227,
    "featuredRank": null,
    "id": "bencium/design-audit",
    "slug": "uiskills--bencium--design-audit",
    "name": "Design Audit",
    "owner": "bencium",
    "rawSlug": "design-audit",
    "description": ">",
    "rawUrl": "https://raw.githubusercontent.com/bencium/bencium-marketplace/main/design-audit/skills/design-audit/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "visual"
    ]
  },
  {
    "order": 228,
    "featuredRank": null,
    "id": "humanlayer/design-control-loop",
    "slug": "uiskills--humanlayer--design-control-loop",
    "name": "Design Control Loop",
    "owner": "humanlayer",
    "rawSlug": "design-control-loop",
    "description": "Interview the user to design an agentic control loop tailored to their codebase, then build locally runnable components plus a scheduled coding-agent workflow.",
    "rawUrl": "https://raw.githubusercontent.com/humanlayer/skills/main/plugins/design-control-loop/skills/design-control-loop/SKILL.md",
    "primaryTopic": "architecture",
    "primaryTopicName": "Architecture",
    "topics": [
      "architecture",
      "systems",
      "tooling"
    ]
  },
  {
    "order": 229,
    "featuredRank": null,
    "id": "mengto/design-first-ui-prompting",
    "slug": "uiskills--mengto--design-first-ui-prompting",
    "name": "Design First UI Prompting",
    "owner": "mengto",
    "rawSlug": "design-first-ui-prompting",
    "description": "Use when you want to turn a product goal into a design-first UI prompt with clear layout, type, color, and constraint choices.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/ui/design-first-ui-prompting/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 230,
    "featuredRank": null,
    "id": "mengto/design-game-encounters",
    "slug": "uiskills--mengto--design-game-encounters",
    "name": "Design Game Encounters",
    "owner": "mengto",
    "rawSlug": "design-game-encounters",
    "description": "Design, implement, tune, or test Three.js action-game encounters. Use for arena layout, enemy composition, spawn pacing, objectives, boss phases, reward cadence, encounter fixtures, and difficulty validation.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/design-game-encounters/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "visual"
    ]
  },
  {
    "order": 231,
    "featuredRank": null,
    "id": "mengto/design-glass-game-hud",
    "slug": "uiskills--mengto--design-glass-game-hud",
    "name": "Design Glass Game Hud",
    "owner": "mengto",
    "rawSlug": "design-glass-game-hud",
    "description": "Design glass toolbars, inspectors, and upgrade menus over moving 3D gameplay without hiding the action.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/design-glass-game-hud/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "visual"
    ]
  },
  {
    "order": 232,
    "featuredRank": 8,
    "id": "0xdesign/design-lab",
    "slug": "uiskills--0xdesign--design-lab",
    "name": "Design Lab",
    "owner": "0xdesign",
    "rawSlug": "design-lab",
    "description": "Interactive design exploration workflow: conduct interviews, generate variants, and refine UI designs through feedback.",
    "rawUrl": "https://raw.githubusercontent.com/0xdesign/design-plugin/main/design-and-refine/skills/design-lab/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "systems",
      "visual"
    ]
  },
  {
    "order": 233,
    "featuredRank": null,
    "id": "mengto/design-neoclassical-pages",
    "slug": "uiskills--mengto--design-neoclassical-pages",
    "name": "Design Neoclassical Pages",
    "owner": "mengto",
    "rawSlug": "design-neoclassical-pages",
    "description": "Turn painted and engraved references into responsive pages with paper surfaces, editorial type, and working controls.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/design-neoclassical-pages/SKILL.md",
    "primaryTopic": "typography",
    "primaryTopicName": "Typography",
    "topics": [
      "typography",
      "visual"
    ]
  },
  {
    "order": 234,
    "featuredRank": null,
    "id": "chunkithwang/design-playful-app-icons",
    "slug": "uiskills--chunkithwang--design-playful-app-icons",
    "name": "Design Playful App Icons",
    "owner": "chunkithwang",
    "rawSlug": "design-playful-app-icons",
    "description": "Create, generate, refine, or critique bold playful app icons using a text-only visual system with measurable composition rules, compact palettes, mascot and dimensional style recipes, originality safeguards, and small-size quality checks. Use for app-icon concept development, production-ready image prompts, icon reviews, visual iteration, and iOS or Android handoff when no reference images should be bundled or required.",
    "rawUrl": "https://raw.githubusercontent.com/chunkithwang/design-playful-app-icons/main/skills/design-playful-app-icons/SKILL.md",
    "primaryTopic": "visual",
    "primaryTopicName": "Visual",
    "topics": [
      "visual"
    ]
  },
  {
    "order": 235,
    "featuredRank": null,
    "id": "superfuture/design-review",
    "slug": "uiskills--superfuture--design-review",
    "name": "Design Review",
    "owner": "superfuture",
    "rawSlug": "design-review",
    "description": "Run a sharp, prioritized design critique of a UI — a URL, a screenshot/image, or a component file — covering visual hierarchy, typography, spacing, color & contrast, motion, component states, responsiveness, accessibility, and brand consistency. Returns findings ranked from blocking to polish, each with a specific fix; can optionally apply the fixes to code. Use when the user asks to review/critique a design, page, screen, component, or screenshot, or to check craft/accessibility before shipping.",
    "rawUrl": "https://raw.githubusercontent.com/Superfuture/design-review/main/design-review/skills/design-review/SKILL.md",
    "primaryTopic": "accessibility",
    "primaryTopicName": "Accessibility",
    "topics": [
      "accessibility",
      "testing",
      "visual"
    ]
  },
  {
    "order": 236,
    "featuredRank": null,
    "id": "nextlevelbuilder/design-system",
    "slug": "uiskills--nextlevelbuilder--design-system",
    "name": "Design System",
    "owner": "nextlevelbuilder",
    "rawSlug": "design-system",
    "description": "Token architecture, component specifications, and slide generation. Three-layer tokens (primitive→semantic→component), CSS variables, spacing/typography scales, component specs, strategic slide creation. Use for design tokens, systematic design, brand-compliant presentations.",
    "rawUrl": "https://raw.githubusercontent.com/nextlevelbuilder/ui-ux-pro-max-skill/main/.claude/skills/design-system/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 237,
    "featuredRank": null,
    "id": "arla6ka/design-system-boss",
    "slug": "uiskills--arla6ka--design-system-boss",
    "name": "Design System Boss",
    "owner": "arla6ka",
    "rawSlug": "design-system-boss",
    "description": "Use for vague whole-app design system asks on an app that already ships UI, like \"our UI is a mess, fix it\", \"we need a design system\", \"we hardcode colors everywhere\", \"make the buttons consistent for an upstream PR\", \"document our whole design system\" or \"check the app before I ship\". Triages the app, then runs the design.how skills in order. One named screen goes to ui-review, one component to component-docs, an empty repo to build-design-system.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/skills/design-system-boss/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend"
    ]
  },
  {
    "order": 238,
    "featuredRank": null,
    "id": "wshobson/design-system-patterns",
    "slug": "uiskills--wshobson--design-system-patterns",
    "name": "Design System Patterns",
    "owner": "wshobson",
    "rawSlug": "design-system-patterns",
    "description": "Build a design system with tokens, theming, and component architecture.",
    "rawUrl": "https://raw.githubusercontent.com/wshobson/agents/main/plugins/ui-design/skills/design-system-patterns/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "visual"
    ]
  },
  {
    "order": 239,
    "featuredRank": null,
    "id": "leonxlnx/taste-skill",
    "slug": "uiskills--leonxlnx--taste-skill",
    "name": "Taste Skill",
    "owner": "leonxlnx",
    "rawSlug": "taste-skill",
    "description": "Senior UI/UX frontend skill that enforces anti-slop design decisions, motion quality, and architecture discipline.",
    "rawUrl": "https://raw.githubusercontent.com/Leonxlnx/taste-skill/main/skills/taste-skill/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 240,
    "featuredRank": null,
    "id": "arla6ka/design-tiles",
    "slug": "uiskills--arla6ka--design-tiles",
    "name": "Design Tiles",
    "owner": "arla6ka",
    "rawSlug": "design-tiles",
    "description": "Builds an SVG typographic bar in which each word of a lowercase sentence sits on a bold colour field made of one measured rect per letter, so the field steps to each glyph's real height, the words flying in one by one and then shuffling through a vivid palette with no two words ever sharing a colour, and hovering a word re-rolls it. Use when someone asks for highlighted words, a colour-blocked headline, a bold identity-style type bar, text on coloured tiles, or a playful word shuffle.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/design-tiles/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 241,
    "featuredRank": null,
    "id": "atharvsinh-codez/design-to-code",
    "slug": "uiskills--atharvsinh-codez--design-to-code",
    "name": "Design To Code",
    "owner": "atharvsinh-codez",
    "rawSlug": "design-to-code",
    "description": "Transforms screenshots, Figma frames, mockups, design images, and live public websites into high-fidelity, responsive, accessible, production-ready frontend code. Use when asked to recreate a website, turn an image into code, match a page, clone a design, build a Figma design, make it responsive, repair visual differences, or translate a visual reference into React, Next.js, Vue, Svelte, HTML/CSS, or an existing project's stack.",
    "rawUrl": "https://raw.githubusercontent.com/Atharvsinh-codez/skills/main/design-to-code/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 242,
    "featuredRank": null,
    "id": "kemiljk/deslop",
    "slug": "uiskills--kemiljk--deslop",
    "name": "Deslop",
    "owner": "kemiljk",
    "rawSlug": "deslop",
    "description": "Remove generic design patterns from an interface.",
    "rawUrl": "https://raw.githubusercontent.com/kemiljk/skills/main/routes/deslop/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend"
    ]
  },
  {
    "order": 243,
    "featuredRank": null,
    "id": "stephenturner/deslop",
    "slug": "uiskills--stephenturner--deslop",
    "name": "Deslop",
    "owner": "stephenturner",
    "rawSlug": "deslop",
    "description": "Remove AI writing patterns from prose so drafts, edits, and reviews sound like a specific human wrote them.",
    "rawUrl": "https://raw.githubusercontent.com/stephenturner/skill-deslop/main/SKILL.md",
    "primaryTopic": "tooling",
    "primaryTopicName": "Tooling",
    "topics": [
      "tooling"
    ]
  },
  {
    "order": 244,
    "featuredRank": null,
    "id": "microsoft/dev",
    "slug": "uiskills--microsoft--dev",
    "name": "Dev",
    "owner": "microsoft",
    "rawSlug": "dev",
    "description": "Development workflows for the playwright-cli repository, including rolling Playwright dependencies and preparing releases.",
    "rawUrl": "https://raw.githubusercontent.com/microsoft/playwright-cli/main/.claude/skills/dev/SKILL.md",
    "primaryTopic": "testing",
    "primaryTopicName": "Testing",
    "topics": [
      "testing",
      "tooling"
    ]
  },
  {
    "order": 245,
    "featuredRank": null,
    "id": "ibelick/device-frames",
    "slug": "uiskills--ibelick--device-frames",
    "name": "Device Frames",
    "owner": "ibelick",
    "rawSlug": "device-frames",
    "description": "Create device-framed screenshots, product images, videos, or live UI mockups for phones, tablets, watches, laptops, monitors, and browsers.",
    "rawUrl": "https://raw.githubusercontent.com/ibelick/skills/main/skills/device-frames/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "video",
      "visual"
    ]
  },
  {
    "order": 246,
    "featuredRank": null,
    "id": "mattpocock/diagnosing-bugs",
    "slug": "uiskills--mattpocock--diagnosing-bugs",
    "name": "Diagnosing Bugs",
    "owner": "mattpocock",
    "rawSlug": "diagnosing-bugs",
    "description": "Systematic bug diagnosis through reproduce, minimize, hypothesize, instrument, and fix.",
    "rawUrl": "https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/diagnosing-bugs/SKILL.md",
    "primaryTopic": "debugging",
    "primaryTopicName": "Debugging",
    "topics": [
      "debugging",
      "frontend",
      "testing"
    ]
  },
  {
    "order": 247,
    "featuredRank": null,
    "id": "mengto/digital-twin",
    "slug": "uiskills--mengto--digital-twin",
    "name": "Digital Twin",
    "owner": "mengto",
    "rawSlug": "digital-twin",
    "description": "Build a digital twin of yourself, meaning photoreal stills of you in your own real room, talking video clips of you, and lines in your own cloned voice, that people who know you accept as you. It's a proven workflow (160+ numbered stills over two dozen rounds, 20+ talking drafts and a voice taken from 8.7 to 9.2/10 on one creator's twin, Nov 2026). It covers consent, picking references from your own recordings, writing an identity prompt, the 4-part prompt stack on Seedream 5 Pro, your-real-room-only with the camera as the only variable, 3 images at a time, cinematic looks taken from reference videos as words, measuring face proportions, the audit and paste-back fix, an instant voice clone with an audio tag, a speaker-similarity scorer, Seedance 2.5 draft talking clips, and the traps (voice verification lockouts, iMacs, grey hair, wide mouths, other people's faces bleeding in). Use it whenever someone wants AI images, video or voice of THEMSELVES, even if they only say \"my digital twin\", \"AI headshots of me\", \"a video of me talking\", \"clone my voice\", \"make me a presenter clip\", \"an AI avatar of me\", \"me at my desk\", \"a talking-head intro without filming\" or \"creator or founder content with my face\". Only for your own face and voice, or someone who gave documented consent.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/media/digital-twin/SKILL.md",
    "primaryTopic": "video",
    "primaryTopicName": "Video",
    "topics": [
      "video",
      "visual"
    ]
  },
  {
    "order": 248,
    "featuredRank": null,
    "id": "enesozturk/dimensional-drawing",
    "slug": "uiskills--enesozturk--dimensional-drawing",
    "name": "Dimensional Drawing",
    "owner": "enesozturk",
    "rawSlug": "dimensional-drawing",
    "description": "Make an Apple-style monochrome dimensional drawing of a UI component or physical product — title-block summary plus one dense drawing sheet with variable-based dimensions. Use when asked for an anatomy, spec sheet, redline or dimensional drawing of a component.",
    "rawUrl": "https://raw.githubusercontent.com/enesozturk/dimensional-drawing/main/skills/dimensional-drawing/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 249,
    "featuredRank": null,
    "id": "enesozturk/dimensional-drawing-motion",
    "slug": "uiskills--enesozturk--dimensional-drawing-motion",
    "name": "Dimensional Drawing Motion",
    "owner": "enesozturk",
    "rawSlug": "dimensional-drawing-motion",
    "description": "Turn a finished dimensional drawing sheet into a ~10 s Apple-style motion film — lines draw themselves in, the camera pulls back, layers lift into an exploded view, the full sheet resolves. Use after the dimensional-drawing skill, or when asked to animate a spec sheet or anatomy drawing.",
    "rawUrl": "https://raw.githubusercontent.com/enesozturk/dimensional-drawing/main/skills/dimensional-drawing-motion/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "video",
      "visual"
    ]
  },
  {
    "order": 250,
    "featuredRank": null,
    "id": "pbakaus/distill",
    "slug": "uiskills--pbakaus--distill",
    "name": "Distill",
    "owner": "pbakaus",
    "rawSlug": "distill",
    "description": "Simplify noisy interfaces by removing non-essential complexity and restoring clear visual focus.",
    "rawUrl": "https://raw.githubusercontent.com/pbakaus/impeccable/main/skill/reference/distill.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "systems"
    ]
  },
  {
    "order": 251,
    "featuredRank": null,
    "id": "mengto/dither-ascii-ink-hover",
    "slug": "uiskills--mengto--dither-ascii-ink-hover",
    "name": "Dither Ascii Ink Hover",
    "owner": "mengto",
    "rawSlug": "dither-ascii-ink-hover",
    "description": "Reveal dither dots and ASCII marks under the pointer on an illustration, using intersecting CSS masks.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/dither-ascii-ink-hover/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 252,
    "featuredRank": null,
    "id": "mengto/dither-background",
    "slug": "uiskills--mengto--dither-background",
    "name": "Dither Background",
    "owner": "mengto",
    "rawSlug": "dither-background",
    "description": "Create a dark monochrome procedural background with enlarged square pixels and visible Bayer-style ordered dithering. Use when a page needs an atmospheric near-black dither field, broad organic waves or cloud masses, and restrained gray-white highlights behind framed UI, hero content, or data overlays.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/dither-background/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 253,
    "featuredRank": null,
    "id": "mengto/dither-laser-dark-mode",
    "slug": "uiskills--mengto--dither-laser-dark-mode",
    "name": "Dither Laser Dark Mode",
    "owner": "mengto",
    "rawSlug": "dither-laser-dark-mode",
    "description": "Create a dark premium design system that combines near-black surfaces, subtle ordered-dither texture, and a thin accent-colored laser atmosphere.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/dither-laser-dark-mode/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 254,
    "featuredRank": null,
    "id": "mengto/documentary-brutalist-agency",
    "slug": "uiskills--mengto--documentary-brutalist-agency",
    "name": "Documentary Brutalist Agency",
    "owner": "mengto",
    "rawSlug": "documentary-brutalist-agency",
    "description": "Create or redesign creative agency, production studio, architecture, culture, and portfolio websites with billboard typography, hard black-and-white chapters, exposed grids, documentary imagery, irregular collages, restrained parallax, brutalist navigation, and accessible FAQ controls.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/documentary-brutalist-agency/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 255,
    "featuredRank": null,
    "id": "mattpocock/domain-modeling",
    "slug": "uiskills--mattpocock--domain-modeling",
    "name": "Domain Modeling",
    "owner": "mattpocock",
    "rawSlug": "domain-modeling",
    "description": "Builds and sharpens project domain models and terminology.",
    "rawUrl": "https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/domain-modeling/SKILL.md",
    "primaryTopic": "architecture",
    "primaryTopicName": "Architecture",
    "topics": [
      "architecture",
      "systems",
      "frontend"
    ]
  },
  {
    "order": 256,
    "featuredRank": null,
    "id": "arla6ka/dot-cut",
    "slug": "uiskills--arla6ka--dot-cut",
    "name": "Dot Cut",
    "owner": "arla6ka",
    "rawSlug": "dot-cut",
    "description": "Builds a Canvas 2D field of touching circles, 42 across on a square lattice, in which a letter or a procedural pattern appears by removing circles so the background shows through, each scene arriving by its own wipe, ripple, scatter, collapse or column sweep, cells hollowing into rings, the whole field filled as one even-odd path. Use when someone asks for a dot grid, a halftone or circle mesh, negative-space or knockout typography, a dot matrix transition, a pattern of circles that morphs, or a grid that you can rub away with the cursor.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/dot-cut/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 257,
    "featuredRank": null,
    "id": "arla6ka/dot-globe",
    "slug": "uiskills--arla6ka--dot-globe",
    "name": "Dot Globe",
    "owner": "arla6ka",
    "rawSlug": "dot-globe",
    "description": "Builds a Canvas 2D row of three superquadric solids, each tiled with an 11 by 11 grid of rounded squares drawn as projected quads so they crowd, shrink and lean toward the edge, rocking in unison with a bitmap symbol painted onto the tiles that swaps as a wave and passes from globe to globe, with a rare full turn and a pointer that leans the row and opens the tiles. Use when someone asks for a tiled globe or sphere, a dot matrix on a 3D surface, a rotating icon grid, pixel symbols on a ball, or a row of 3D tile forms.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/dot-globe/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 258,
    "featuredRank": null,
    "id": "kemiljk/dxe",
    "slug": "uiskills--kemiljk--dxe",
    "name": "Dxe",
    "owner": "kemiljk",
    "rawSlug": "dxe",
    "description": "Review a repository or UI surface for design engineering quality. Use for a DXE pass or broad interface review; fix only when requested and load specialist guidance from evidence.",
    "rawUrl": "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 259,
    "featuredRank": null,
    "id": "kemiljk/ai-output-judgement",
    "slug": "uiskills--kemiljk--ai-output-judgement",
    "name": "AI Output Judgement",
    "owner": "kemiljk",
    "rawSlug": "ai-output-judgement",
    "description": "Critique generated UI, copy, or code when the user requests a quality review of AI output.",
    "rawUrl": "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-ai-output-judgement/SKILL.md",
    "primaryTopic": "tooling",
    "primaryTopicName": "Tooling",
    "topics": [
      "tooling"
    ]
  },
  {
    "order": 260,
    "featuredRank": null,
    "id": "kemiljk/dxe-ai-output-judgement",
    "slug": "uiskills--kemiljk--dxe-ai-output-judgement",
    "name": "Dxe AI Output Judgement",
    "owner": "kemiljk",
    "rawSlug": "dxe-ai-output-judgement",
    "description": "Critique generated UI, copy, or code when the user requests a quality review of AI output.",
    "rawUrl": "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-ai-output-judgement/SKILL.md",
    "primaryTopic": "tooling",
    "primaryTopicName": "Tooling",
    "topics": [
      "tooling"
    ]
  },
  {
    "order": 261,
    "featuredRank": null,
    "id": "kemiljk/android-native-ui",
    "slug": "uiskills--kemiljk--android-native-ui",
    "name": "Android Native UI",
    "owner": "kemiljk",
    "rawSlug": "android-native-ui",
    "description": "Build or review Android interfaces in Compose or Views, including Material conventions, accessibility, adaptive layout, and state.",
    "rawUrl": "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-android-native-ui/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 262,
    "featuredRank": null,
    "id": "kemiljk/dxe-android-native-ui",
    "slug": "uiskills--kemiljk--dxe-android-native-ui",
    "name": "Dxe Android Native UI",
    "owner": "kemiljk",
    "rawSlug": "dxe-android-native-ui",
    "description": "Build or review Android interfaces in Compose or Views, including Material conventions, accessibility, adaptive layout, and state.",
    "rawUrl": "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-android-native-ui/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 263,
    "featuredRank": null,
    "id": "kemiljk/apple-native-ui",
    "slug": "uiskills--kemiljk--apple-native-ui",
    "name": "Apple Native UI",
    "owner": "kemiljk",
    "rawSlug": "apple-native-ui",
    "description": "Build or review native Apple interfaces, including platform controls, accessibility, state, navigation, and macOS window behavior.",
    "rawUrl": "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-apple-native-ui/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 264,
    "featuredRank": null,
    "id": "kemiljk/dxe-apple-native-ui",
    "slug": "uiskills--kemiljk--dxe-apple-native-ui",
    "name": "Dxe Apple Native UI",
    "owner": "kemiljk",
    "rawSlug": "dxe-apple-native-ui",
    "description": "Build or review native Apple interfaces, including platform controls, accessibility, state, navigation, and macOS window behavior.",
    "rawUrl": "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-apple-native-ui/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 265,
    "featuredRank": null,
    "id": "kemiljk/design-engineering",
    "slug": "uiskills--kemiljk--design-engineering",
    "name": "Design Engineering",
    "owner": "kemiljk",
    "rawSlug": "design-engineering",
    "description": "Translate design intent into production components or improve collaboration between design and engineering.",
    "rawUrl": "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-design-engineering/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 266,
    "featuredRank": null,
    "id": "kemiljk/dxe-design-engineering",
    "slug": "uiskills--kemiljk--dxe-design-engineering",
    "name": "Dxe Design Engineering",
    "owner": "kemiljk",
    "rawSlug": "dxe-design-engineering",
    "description": "Translate design intent into production components or improve collaboration between design and engineering.",
    "rawUrl": "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-design-engineering/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 267,
    "featuredRank": null,
    "id": "kemiljk/design-for-repetition",
    "slug": "uiskills--kemiljk--design-for-repetition",
    "name": "Design For Repetition",
    "owner": "kemiljk",
    "rawSlug": "design-for-repetition",
    "description": "Improve workflows used repeatedly by examining recurring effort, waiting, setup, interruption, context retention, and expert paths. Use when an experience works once but may become tiring or inefficient in regular use.",
    "rawUrl": "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-design-for-repetition/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 268,
    "featuredRank": null,
    "id": "kemiljk/dxe-design-for-repetition",
    "slug": "uiskills--kemiljk--dxe-design-for-repetition",
    "name": "Dxe Design For Repetition",
    "owner": "kemiljk",
    "rawSlug": "dxe-design-for-repetition",
    "description": "Improve workflows used repeatedly by examining recurring effort, waiting, setup, interruption, context retention, and expert paths. Use when an experience works once but may become tiring or inefficient in regular use.",
    "rawUrl": "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-design-for-repetition/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 269,
    "featuredRank": null,
    "id": "kemiljk/design-system-evolution",
    "slug": "uiskills--kemiljk--design-system-evolution",
    "name": "Design System Evolution",
    "owner": "kemiljk",
    "rawSlug": "design-system-evolution",
    "description": "Decide how an existing design system should evolve: reuse a component, add a variant, change its API, or introduce a new pattern. Use when real design or code consumers expose a mismatch and a bounded compatibility or migration decision is needed.",
    "rawUrl": "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-design-system-evolution/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend"
    ]
  },
  {
    "order": 270,
    "featuredRank": null,
    "id": "kemiljk/dxe-design-system-evolution",
    "slug": "uiskills--kemiljk--dxe-design-system-evolution",
    "name": "Dxe Design System Evolution",
    "owner": "kemiljk",
    "rawSlug": "dxe-design-system-evolution",
    "description": "Decide how an existing design system should evolve: reuse a component, add a variant, change its API, or introduce a new pattern. Use when real design or code consumers expose a mismatch and a bounded compatibility or migration decision is needed.",
    "rawUrl": "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-design-system-evolution/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend"
    ]
  },
  {
    "order": 271,
    "featuredRank": null,
    "id": "kemiljk/dxe-fluid-design",
    "slug": "uiskills--kemiljk--dxe-fluid-design",
    "name": "Dxe Fluid Design",
    "owner": "kemiljk",
    "rawSlug": "dxe-fluid-design",
    "description": "Design or refine springs, gestures, and interruptible motion when physical continuity or direct manipulation matters.",
    "rawUrl": "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-fluid-design/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 272,
    "featuredRank": null,
    "id": "kemiljk/fluid-design",
    "slug": "uiskills--kemiljk--fluid-design",
    "name": "Fluid Design",
    "owner": "kemiljk",
    "rawSlug": "fluid-design",
    "description": "Design or refine springs, gestures, and interruptible motion when physical continuity or direct manipulation matters.",
    "rawUrl": "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-fluid-design/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 273,
    "featuredRank": null,
    "id": "kemiljk/dxe-hiring-manager-bar",
    "slug": "uiskills--kemiljk--dxe-hiring-manager-bar",
    "name": "Dxe Hiring Manager Bar",
    "owner": "kemiljk",
    "rawSlug": "dxe-hiring-manager-bar",
    "description": "Review a job-seeking portfolio against Karl Koch's hiring manager bar and recommend prioritized changes to site code and content. Use for portfolio readiness, hiring clarity, or a portfolio review with actionable implementation guidance.",
    "rawUrl": "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-hiring-manager-bar/SKILL.md",
    "primaryTopic": "tooling",
    "primaryTopicName": "Tooling",
    "topics": [
      "tooling"
    ]
  },
  {
    "order": 274,
    "featuredRank": null,
    "id": "kemiljk/hiring-manager-bar",
    "slug": "uiskills--kemiljk--hiring-manager-bar",
    "name": "Hiring Manager Bar",
    "owner": "kemiljk",
    "rawSlug": "hiring-manager-bar",
    "description": "Review a job-seeking portfolio against Karl Koch's hiring manager bar and recommend prioritized changes to site code and content. Use for portfolio readiness, hiring clarity, or a portfolio review with actionable implementation guidance.",
    "rawUrl": "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-hiring-manager-bar/SKILL.md",
    "primaryTopic": "tooling",
    "primaryTopicName": "Tooling",
    "topics": [
      "tooling"
    ]
  },
  {
    "order": 275,
    "featuredRank": null,
    "id": "kemiljk/dxe-humane-functionalism",
    "slug": "uiskills--kemiljk--dxe-humane-functionalism",
    "name": "Dxe Humane Functionalism",
    "owner": "kemiljk",
    "rawSlug": "dxe-humane-functionalism",
    "description": "Improve UI and UX through Danish functionalism. Use for a Danish functionalist design pass on a screen or flow, grounding hierarchy, interaction, human fit, and craft in actual use.",
    "rawUrl": "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-humane-functionalism/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "visual"
    ]
  },
  {
    "order": 276,
    "featuredRank": null,
    "id": "kemiljk/humane-functionalism",
    "slug": "uiskills--kemiljk--humane-functionalism",
    "name": "Humane Functionalism",
    "owner": "kemiljk",
    "rawSlug": "humane-functionalism",
    "description": "Improve UI and UX through Danish functionalism. Use for a Danish functionalist design pass on a screen or flow, grounding hierarchy, interaction, human fit, and craft in actual use.",
    "rawUrl": "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-humane-functionalism/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "visual"
    ]
  },
  {
    "order": 277,
    "featuredRank": null,
    "id": "kemiljk/dxe-intentional-craft",
    "slug": "uiskills--kemiljk--dxe-intentional-craft",
    "name": "Dxe Intentional Craft",
    "owner": "kemiljk",
    "rawSlug": "dxe-intentional-craft",
    "description": "Develop or refine design and engineering ideas through Apple's Intention film: connect a human outcome to focused scope, implementation choices, and evidence of craft. Use when this lens is requested or a substantial idea needs an experience-led direction.",
    "rawUrl": "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-intentional-craft/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "visual"
    ]
  },
  {
    "order": 278,
    "featuredRank": null,
    "id": "kemiljk/intentional-craft",
    "slug": "uiskills--kemiljk--intentional-craft",
    "name": "Intentional Craft",
    "owner": "kemiljk",
    "rawSlug": "intentional-craft",
    "description": "Develop or refine design and engineering ideas through Apple's Intention film: connect a human outcome to focused scope, implementation choices, and evidence of craft. Use when this lens is requested or a substantial idea needs an experience-led direction.",
    "rawUrl": "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-intentional-craft/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "visual"
    ]
  },
  {
    "order": 279,
    "featuredRank": null,
    "id": "kemiljk/dxe-interaction-contracts",
    "slug": "uiskills--kemiljk--dxe-interaction-contracts",
    "name": "Dxe Interaction Contracts",
    "owner": "kemiljk",
    "rawSlug": "dxe-interaction-contracts",
    "description": "Define or review the behaviour promised by an interaction before or during implementation: triggers, state changes, persistence, interruption, recovery, and acceptance checks. Use when a mockup or component leaves consequential behaviour unresolved.",
    "rawUrl": "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-interaction-contracts/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "frontend"
    ]
  },
  {
    "order": 280,
    "featuredRank": null,
    "id": "kemiljk/interaction-contracts",
    "slug": "uiskills--kemiljk--interaction-contracts",
    "name": "Interaction Contracts",
    "owner": "kemiljk",
    "rawSlug": "interaction-contracts",
    "description": "Define or review the behaviour promised by an interaction before or during implementation: triggers, state changes, persistence, interruption, recovery, and acceptance checks. Use when a mockup or component leaves consequential behaviour unresolved.",
    "rawUrl": "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-interaction-contracts/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "frontend"
    ]
  },
  {
    "order": 281,
    "featuredRank": null,
    "id": "kemiljk/dxe-interface-affordances",
    "slug": "uiskills--kemiljk--dxe-interface-affordances",
    "name": "Dxe Interface Affordances",
    "owner": "kemiljk",
    "rawSlug": "dxe-interface-affordances",
    "description": "Fix unclear interaction cues, hidden actions, weak hit targets, or mismatches between a control’s appearance and behavior.",
    "rawUrl": "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-interface-affordances/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "frontend"
    ]
  },
  {
    "order": 282,
    "featuredRank": null,
    "id": "kemiljk/interface-affordances",
    "slug": "uiskills--kemiljk--interface-affordances",
    "name": "Interface Affordances",
    "owner": "kemiljk",
    "rawSlug": "interface-affordances",
    "description": "Fix unclear interaction cues, hidden actions, weak hit targets, or mismatches between a control’s appearance and behavior.",
    "rawUrl": "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-interface-affordances/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "frontend"
    ]
  },
  {
    "order": 283,
    "featuredRank": null,
    "id": "kemiljk/dxe-interface-copy",
    "slug": "uiskills--kemiljk--dxe-interface-copy",
    "name": "Dxe Interface Copy",
    "owner": "kemiljk",
    "rawSlug": "dxe-interface-copy",
    "description": "Write the words inside an interface so each label, empty state, error, and confirmation says what happened and what to do.",
    "rawUrl": "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-interface-copy/SKILL.md",
    "primaryTopic": "typography",
    "primaryTopicName": "Typography",
    "topics": [
      "typography"
    ]
  },
  {
    "order": 284,
    "featuredRank": null,
    "id": "kemiljk/dxe-interrogate-animation",
    "slug": "uiskills--kemiljk--dxe-interrogate-animation",
    "name": "Dxe Interrogate Animation",
    "owner": "kemiljk",
    "rawSlug": "dxe-interrogate-animation",
    "description": "Diagnose a UI animation that flashes, jumps, ghosts, clips, or stalls by inspecting a recording frame by frame.",
    "rawUrl": "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-interrogate-animation/SKILL.md",
    "primaryTopic": "debugging",
    "primaryTopicName": "Debugging",
    "topics": [
      "debugging",
      "motion"
    ]
  },
  {
    "order": 285,
    "featuredRank": null,
    "id": "kemiljk/dxe-modern-css-html",
    "slug": "uiskills--kemiljk--dxe-modern-css-html",
    "name": "Dxe Modern CSS HTML",
    "owner": "kemiljk",
    "rawSlug": "dxe-modern-css-html",
    "description": "Choose native CSS and HTML features, assess browser support, or replace legacy workarounds with progressive enhancement.",
    "rawUrl": "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-modern-css-html/SKILL.md",
    "primaryTopic": "accessibility",
    "primaryTopicName": "Accessibility",
    "topics": [
      "accessibility",
      "frontend"
    ]
  },
  {
    "order": 286,
    "featuredRank": null,
    "id": "kemiljk/modern-css-html",
    "slug": "uiskills--kemiljk--modern-css-html",
    "name": "Modern CSS HTML",
    "owner": "kemiljk",
    "rawSlug": "modern-css-html",
    "description": "Choose native CSS and HTML features, assess browser support, or replace legacy workarounds with progressive enhancement.",
    "rawUrl": "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-modern-css-html/SKILL.md",
    "primaryTopic": "accessibility",
    "primaryTopicName": "Accessibility",
    "topics": [
      "accessibility",
      "frontend"
    ]
  },
  {
    "order": 287,
    "featuredRank": null,
    "id": "kemiljk/dxe-perceived-performance",
    "slug": "uiskills--kemiljk--dxe-perceived-performance",
    "name": "Dxe Perceived Performance",
    "owner": "kemiljk",
    "rawSlug": "dxe-perceived-performance",
    "description": "Make waits feel honest and short with immediate feedback, loading states, optimistic updates, and a clear failed path.",
    "rawUrl": "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-perceived-performance/SKILL.md",
    "primaryTopic": "performance",
    "primaryTopicName": "Performance",
    "topics": [
      "performance",
      "interaction"
    ]
  },
  {
    "order": 288,
    "featuredRank": null,
    "id": "kemiljk/dxe-product-delight",
    "slug": "uiskills--kemiljk--dxe-product-delight",
    "name": "Dxe Product Delight",
    "owner": "kemiljk",
    "rawSlug": "dxe-product-delight",
    "description": "Improve product care, anticipation, and useful feedback when the user asks for delight or polish.",
    "rawUrl": "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-product-delight/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "visual"
    ]
  },
  {
    "order": 289,
    "featuredRank": null,
    "id": "kemiljk/product-delight",
    "slug": "uiskills--kemiljk--product-delight",
    "name": "Product Delight",
    "owner": "kemiljk",
    "rawSlug": "product-delight",
    "description": "Improve product care, anticipation, and useful feedback when the user asks for delight or polish.",
    "rawUrl": "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-product-delight/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "visual"
    ]
  },
  {
    "order": 290,
    "featuredRank": null,
    "id": "kemiljk/dxe-prototype-to-production",
    "slug": "uiskills--kemiljk--dxe-prototype-to-production",
    "name": "Dxe Prototype To Production",
    "owner": "kemiljk",
    "rawSlug": "dxe-prototype-to-production",
    "description": "Harden an existing prototype for real use, including failure states, accessibility, security boundaries, and maintainability.",
    "rawUrl": "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-prototype-to-production/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 291,
    "featuredRank": null,
    "id": "kemiljk/prototype-to-production",
    "slug": "uiskills--kemiljk--prototype-to-production",
    "name": "Prototype To Production",
    "owner": "kemiljk",
    "rawSlug": "prototype-to-production",
    "description": "Harden an existing prototype for real use, including failure states, accessibility, security boundaries, and maintainability.",
    "rawUrl": "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-prototype-to-production/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 292,
    "featuredRank": null,
    "id": "kemiljk/dxe-real-content-design",
    "slug": "uiskills--kemiljk--dxe-real-content-design",
    "name": "Dxe Real Content Design",
    "owner": "kemiljk",
    "rawSlug": "dxe-real-content-design",
    "description": "Shape interface structure using representative content before layout decisions settle. Use when placeholders, uniform examples, incomplete records, or mixed content types may hide problems in hierarchy, comparison, navigation, or component design.",
    "rawUrl": "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-real-content-design/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 293,
    "featuredRank": null,
    "id": "kemiljk/real-content-design",
    "slug": "uiskills--kemiljk--real-content-design",
    "name": "Real Content Design",
    "owner": "kemiljk",
    "rawSlug": "real-content-design",
    "description": "Shape interface structure using representative content before layout decisions settle. Use when placeholders, uniform examples, incomplete records, or mixed content types may hide problems in hierarchy, comparison, navigation, or component design.",
    "rawUrl": "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-real-content-design/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 294,
    "featuredRank": null,
    "id": "kemiljk/dxe-semantic-html-first",
    "slug": "uiskills--kemiljk--dxe-semantic-html-first",
    "name": "Dxe Semantic HTML First",
    "owner": "kemiljk",
    "rawSlug": "dxe-semantic-html-first",
    "description": "Choose HTML semantics and accessible behavior for controls, forms, and custom interaction primitives.",
    "rawUrl": "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-semantic-html-first/SKILL.md",
    "primaryTopic": "accessibility",
    "primaryTopicName": "Accessibility",
    "topics": [
      "accessibility",
      "frontend"
    ]
  },
  {
    "order": 295,
    "featuredRank": null,
    "id": "kemiljk/semantic-html-first",
    "slug": "uiskills--kemiljk--semantic-html-first",
    "name": "Semantic HTML First",
    "owner": "kemiljk",
    "rawSlug": "semantic-html-first",
    "description": "Choose HTML semantics and accessible behavior for controls, forms, and custom interaction primitives.",
    "rawUrl": "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-semantic-html-first/SKILL.md",
    "primaryTopic": "accessibility",
    "primaryTopicName": "Accessibility",
    "topics": [
      "accessibility",
      "frontend"
    ]
  },
  {
    "order": 296,
    "featuredRank": null,
    "id": "kemiljk/dxe-software-needs-hierarchy",
    "slug": "uiskills--kemiljk--dxe-software-needs-hierarchy",
    "name": "Dxe Software Needs Hierarchy",
    "owner": "kemiljk",
    "rawSlug": "dxe-software-needs-hierarchy",
    "description": "Evaluate software through a Maslow-inspired hierarchy of user needs and prioritise improvements from basic function and trust through belonging, competence, and growth. Use when a product needs a needs-based quality review or competing improvements need ordering.",
    "rawUrl": "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-software-needs-hierarchy/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 297,
    "featuredRank": null,
    "id": "kemiljk/dxe-subtractive-design",
    "slug": "uiskills--kemiljk--dxe-subtractive-design",
    "name": "Dxe Subtractive Design",
    "owner": "kemiljk",
    "rawSlug": "dxe-subtractive-design",
    "description": "Simplify noisy interfaces and evaluate whether proposed UI additions serve a concrete user need.",
    "rawUrl": "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-subtractive-design/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 298,
    "featuredRank": null,
    "id": "kemiljk/subtractive-design",
    "slug": "uiskills--kemiljk--subtractive-design",
    "name": "Subtractive Design",
    "owner": "kemiljk",
    "rawSlug": "subtractive-design",
    "description": "Simplify noisy interfaces and evaluate whether proposed UI additions serve a concrete user need.",
    "rawUrl": "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-subtractive-design/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 299,
    "featuredRank": null,
    "id": "kemiljk/dxe-ui-motion-polish",
    "slug": "uiskills--kemiljk--dxe-ui-motion-polish",
    "name": "Dxe UI Motion Polish",
    "owner": "kemiljk",
    "rawSlug": "dxe-ui-motion-polish",
    "description": "Fix motion that feels cheap or laggy: frequency, easing, duration, scale origins, and interruptible gestures.",
    "rawUrl": "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-ui-motion-polish/SKILL.md",
    "primaryTopic": "performance",
    "primaryTopicName": "Performance",
    "topics": [
      "performance",
      "motion"
    ]
  },
  {
    "order": 300,
    "featuredRank": null,
    "id": "kemiljk/dxe-visual-hierarchy",
    "slug": "uiskills--kemiljk--dxe-visual-hierarchy",
    "name": "Dxe Visual Hierarchy",
    "owner": "kemiljk",
    "rawSlug": "dxe-visual-hierarchy",
    "description": "Decide what someone notices first: scanning order, grouping, type scale, spacing, and emphasis.",
    "rawUrl": "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-visual-hierarchy/SKILL.md",
    "primaryTopic": "visual",
    "primaryTopicName": "Visual",
    "topics": [
      "visual"
    ]
  },
  {
    "order": 301,
    "featuredRank": null,
    "id": "kemiljk/dxe-write-first-design",
    "slug": "uiskills--kemiljk--dxe-write-first-design",
    "name": "Dxe Write First Design",
    "owner": "kemiljk",
    "rawSlug": "dxe-write-first-design",
    "description": "Clarify uncertain product decisions in a short written brief before substantial design or implementation work.",
    "rawUrl": "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-write-first-design/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 302,
    "featuredRank": null,
    "id": "kemiljk/write-first-design",
    "slug": "uiskills--kemiljk--write-first-design",
    "name": "Write First Design",
    "owner": "kemiljk",
    "rawSlug": "write-first-design",
    "description": "Clarify uncertain product decisions in a short written brief before substantial design or implementation work.",
    "rawUrl": "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-write-first-design/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 303,
    "featuredRank": null,
    "id": "arla6ka/eclipse-grid",
    "slug": "uiskills--arla6ka--eclipse-grid",
    "name": "Eclipse Grid",
    "owner": "arla6ka",
    "rawSlug": "eclipse-grid",
    "description": "Builds a grid of eighty eclipses on Canvas 2D, each an opaque outlined ring over a solid disc that part along the diagonal to uncover a crescent and close again on its own phase, held at 25 frames a second, with a pointer that acts as a lamp, tilting every crescent away from it and easing nearby cells open. Use when someone asks for an eclipse or crescent pattern, a grid of circles that open and close, a hover-reactive dot field, or a print-like stepped loop.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/eclipse-grid/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 304,
    "featuredRank": null,
    "id": "mengto/editorial-portfolio-chapters",
    "slug": "uiskills--mengto--editorial-portfolio-chapters",
    "name": "Editorial Portfolio Chapters",
    "owner": "mengto",
    "rawSlug": "editorial-portfolio-chapters",
    "description": "Create or redesign creative-studio, agency, photographer, artist, and portfolio websites where project work leads the story. Use for dark editorial shells, full-bleed campaign media, color-coded case-study chapters, oversized service typography, restrained project reveals, and a decisive contact finale.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/editorial-portfolio-chapters/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 305,
    "featuredRank": null,
    "id": "mengto/editorial-service-booking",
    "slug": "uiskills--mengto--editorial-service-booking",
    "name": "Editorial Service Booking",
    "owner": "mengto",
    "rawSlug": "editorial-service-booking",
    "description": "Create or redesign appointment-based service websites for salons, barbers, spas, wellness studios, clinics, and hospitality brands. Use for warm editorial layouts, serif-led identity, documentary portrait crops, calm treatment selectors, location-aware booking, and operational states that remain elegant and trustworthy.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/editorial-service-booking/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 306,
    "featuredRank": null,
    "id": "mengto/editorial-tech",
    "slug": "uiskills--mengto--editorial-tech",
    "name": "Editorial Tech",
    "owner": "mengto",
    "rawSlug": "editorial-tech",
    "description": "Blend editorial magazine composition with precision product-tech detailing using asymmetrical grids, cinematic media bands, mono utility labels, and restrained accent color.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/editorial-tech/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 307,
    "featuredRank": null,
    "id": "kitlangton/effect",
    "slug": "uiskills--kitlangton--effect",
    "name": "Effect",
    "owner": "kitlangton",
    "rawSlug": "effect",
    "description": "Opinionated guidance for building production TypeScript applications with Effect v4, including workflows, services, layers, schemas, configuration, scheduling, caching, streams, HTTP clients, and tests.",
    "rawUrl": "https://raw.githubusercontent.com/kitlangton/skills/main/skills/effect/SKILL.md",
    "primaryTopic": "architecture",
    "primaryTopicName": "Architecture",
    "topics": [
      "architecture",
      "testing",
      "tooling"
    ]
  },
  {
    "order": 308,
    "featuredRank": null,
    "id": "mengto/elevenlabs-tts",
    "slug": "uiskills--mengto--elevenlabs-tts",
    "name": "Elevenlabs Tts",
    "owner": "mengto",
    "rawSlug": "elevenlabs-tts",
    "description": "Generate ElevenLabs text-to-speech audio from scripts or inline text using local voice profiles. Use when the user asks for ElevenLabs, text-to-speech, TTS, narration, voiceover, speech audio, or voice generation; load voice names, voice ids, emails, owners, and account-specific defaults only from local config outside the skill.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/codex/elevenlabs-tts/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 309,
    "featuredRank": null,
    "id": "coldteadotai/eli5",
    "slug": "uiskills--coldteadotai--eli5",
    "name": "Eli5",
    "owner": "coldteadotai",
    "rawSlug": "eli5",
    "description": "Explain a codebase, feature, or pull request simply as a PR Lens canvas whose walkthrough builds the picture one part at a time.",
    "rawUrl": "https://raw.githubusercontent.com/coldteadotai/pr-lens/main/skills/eli5/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "visual"
    ]
  },
  {
    "order": 310,
    "featuredRank": null,
    "id": "arla6ka/emboss",
    "slug": "uiskills--arla6ka--emboss",
    "name": "Emboss",
    "owner": "arla6ka",
    "rawSlug": "emboss",
    "description": "Builds a WebGL bevel-and-emboss effect in which words or SVG shapes are debossed into tinted plaster panels, with a height field blurred on the CPU, normals from its slope, a highlight and a shadow from one light, a real plaster texture and a grunge overlay. Use when someone asks for an emboss or deboss effect, letterpress or pressed type, a bevel and emboss shader, text carved into a wall or concrete, or a realistic relief in WebGL.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/emboss/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 311,
    "featuredRank": null,
    "id": "emilkowalski/emil-design-eng",
    "slug": "uiskills--emilkowalski--emil-design-eng",
    "name": "Emil Design Eng",
    "owner": "emilkowalski",
    "rawSlug": "emil-design-eng",
    "description": "Emil Kowalski's design-engineering philosophy for UI polish, components, animation, and production-ready frontend craft.",
    "rawUrl": "https://raw.githubusercontent.com/emilkowalski/skills/main/skills/emil-design-eng/SKILL.md",
    "primaryTopic": "visual",
    "primaryTopicName": "Visual",
    "topics": [
      "visual"
    ]
  },
  {
    "order": 312,
    "featuredRank": null,
    "id": "mengto/endless-riding-parallax",
    "slug": "uiskills--mengto--endless-riding-parallax",
    "name": "Endless Riding Parallax",
    "owner": "mengto",
    "rawSlug": "endless-riding-parallax",
    "description": "Move nearby ground quickly while a distant landscape stays slow, for rides and endless runners.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/endless-riding-parallax/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "3d"
    ]
  },
  {
    "order": 313,
    "featuredRank": null,
    "id": "mattpocock/engineering",
    "slug": "uiskills--mattpocock--engineering",
    "name": "Engineering",
    "owner": "mattpocock",
    "rawSlug": "engineering",
    "description": "Routing bundle for code work covering planning, debugging, TDD, architecture, and execution flows.",
    "rawUrl": "https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/README.md",
    "primaryTopic": "debugging",
    "primaryTopicName": "Debugging",
    "topics": [
      "debugging",
      "architecture",
      "testing",
      "tooling"
    ]
  },
  {
    "order": 314,
    "featuredRank": null,
    "id": "jakubkrehel/explain-interface",
    "slug": "uiskills--jakubkrehel--explain-interface",
    "name": "Explain Interface",
    "owner": "jakubkrehel",
    "rawSlug": "explain-interface",
    "description": "Answers how was this built about an interface. Give it a URL and name the thing you're curious about, and it reads the layers that produce the effect. Reads the whole frontend instead when you don't name a thing. From a screenshot it reconstructs rather than reads and says so.",
    "rawUrl": "https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/explain-interface/SKILL.md",
    "primaryTopic": "architecture",
    "primaryTopicName": "Architecture",
    "topics": [
      "architecture",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 315,
    "featuredRank": null,
    "id": "danny/explore-design",
    "slug": "uiskills--danny--explore-design",
    "name": "Explore Design",
    "owner": "danny",
    "rawSlug": "explore-design",
    "description": "Generate a single self-contained HTML file with several distinct visual directions side by side so the user can pick a direction.",
    "rawUrl": "https://www.danny.md/skills/explore-design/raw",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 316,
    "featuredRank": null,
    "id": "redongreen/extract-api",
    "slug": "uiskills--redongreen--extract-api",
    "name": "Extract API",
    "owner": "redongreen",
    "rawSlug": "extract-api",
    "description": "Read a component's properties and sub-components from a uSpec extract and write the normalized API JSON.",
    "rawUrl": "https://raw.githubusercontent.com/redongreen/uSpec/main/skills/extract-api/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend"
    ]
  },
  {
    "order": 317,
    "featuredRank": null,
    "id": "redongreen/extract-color",
    "slug": "uiskills--redongreen--extract-color",
    "name": "Extract Color",
    "owner": "redongreen",
    "rawSlug": "extract-color",
    "description": "Read a component's color-token mapping from a uSpec extract and write the normalized color JSON.",
    "rawUrl": "https://raw.githubusercontent.com/redongreen/uSpec/main/skills/extract-color/SKILL.md",
    "primaryTopic": "color",
    "primaryTopicName": "Color",
    "topics": [
      "color",
      "systems"
    ]
  },
  {
    "order": 318,
    "featuredRank": null,
    "id": "redongreen/extract-structure",
    "slug": "uiskills--redongreen--extract-structure",
    "name": "Extract Structure",
    "owner": "redongreen",
    "rawSlug": "extract-structure",
    "description": "Read variant axes, dimensions, and slots from a uSpec extract and write the normalized structure JSON.",
    "rawUrl": "https://raw.githubusercontent.com/redongreen/uSpec/main/skills/extract-structure/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "visual"
    ]
  },
  {
    "order": 319,
    "featuredRank": null,
    "id": "ibelick/extract-taste",
    "slug": "uiskills--ibelick--extract-taste",
    "name": "Extract Taste",
    "owner": "ibelick",
    "rawSlug": "extract-taste",
    "description": "Turn a website, image, video, or app into a live canvas of its taste: palette, fonts, type scale, signature moment, and key elements in real code.",
    "rawUrl": "https://raw.githubusercontent.com/ibelick/skills/main/skills/extract-taste/SKILL.md",
    "primaryTopic": "visual",
    "primaryTopicName": "Visual",
    "topics": [
      "visual"
    ]
  },
  {
    "order": 320,
    "featuredRank": null,
    "id": "redongreen/extract-voice",
    "slug": "uiskills--redongreen--extract-voice",
    "name": "Extract Voice",
    "owner": "redongreen",
    "rawSlug": "extract-voice",
    "description": "Read focus order and screen-reader behavior from a uSpec extract and write the normalized accessibility JSON.",
    "rawUrl": "https://raw.githubusercontent.com/redongreen/uSpec/main/skills/extract-voice/SKILL.md",
    "primaryTopic": "accessibility",
    "primaryTopicName": "Accessibility",
    "topics": [
      "accessibility",
      "systems"
    ]
  },
  {
    "order": 321,
    "featuredRank": null,
    "id": "arla6ka/fade-motion",
    "slug": "uiskills--arla6ka--fade-motion",
    "name": "Fade Motion",
    "owner": "arla6ka",
    "rawSlug": "fade-motion",
    "description": "Builds a WebGL fragment-shader effect in which a word in a bitmap pixel face trails away into light like a long exposure, the fade built from about two hundred faint overlapping copies rather than a blur, with perspective taper, a wavering tail, a hue drift along the trail and a word that turns to face the pointer. Use when someone asks for a motion trail, an echo or long-exposure text effect, light streaks behind type, a smear without blur, accumulation or afterimage type, or a glowing pixel word in WebGL.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/fade-motion/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 322,
    "featuredRank": null,
    "id": "mengto/falling-leaves",
    "slug": "uiskills--mengto--falling-leaves",
    "name": "Falling Leaves",
    "owner": "mengto",
    "rawSlug": "falling-leaves",
    "description": "Build falling leaves that read as leaves, with each one tumbling on its own axis so it presents a face, thins to an edge, and opens out again, and with its sideways slip driven by that same tumble. Covers the 2-D canvas build and the instanced-3-D variant, where leaves are recycled from, density-versus-count maths, depth layering, colour under a tone-mapped composite, reduced motion, and visibility pausing. Use for autumn maple, sakura petals, blossom, ash, snowfall shapes, or any drifting foliage where a generic particle field reads as confetti.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/falling-leaves/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 323,
    "featuredRank": null,
    "id": "diip3sh/feel",
    "slug": "uiskills--diip3sh--feel",
    "name": "Feel",
    "owner": "diip3sh",
    "rawSlug": "feel",
    "description": "Build UI interactions whose motion comes from a physical model instead of durations and easing curves. Turn a feel described in words (\"a toggle that feels heavy\", \"a drawer with a magnetic snap\", \"a card you throw into a corner\", \"a knob with heavy detents\", \"a sticky slider\") into a production component driven by mass, stiffness, damping and force fields (magnets, friction, walls), on a line, in a plane or around a dial, plus a test rig that plots position, velocity and the force field, overlays the model's prediction on the measured motion, and exports the same spring to Framer Motion, react-spring, SwiftUI, Compose or CSS linear(). Use this whenever someone asks for an animation, transition, spring, gesture, drag, flick, snap points, bottom sheet, toggle, slider, carousel or any micro-interaction that should \"feel\" a certain way, or wants to tune or explain a spring, even if they never say \"physics\".",
    "rawUrl": "https://raw.githubusercontent.com/diip3sh/feel/main/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "motion",
      "frontend"
    ]
  },
  {
    "order": 324,
    "featuredRank": null,
    "id": "heygen-com/figma",
    "slug": "uiskills--heygen-com--figma",
    "name": "Figma",
    "owner": "heygen-com",
    "rawSlug": "figma",
    "description": "Import Figma content into a HyperFrames composition — rendered assets, brand tokens, components, storyboard sections → reconstructed motion (frames read as states, not slides) (REST/CLI), connector-assisted motion when available, and shaders from a connector or native export. Use when the user pastes a figma.com link or asks to bring a Figma design, frame, logo, brand, or animation into a video/composition.",
    "rawUrl": "https://raw.githubusercontent.com/heygen-com/hyperframes/main/skills/figma/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "video"
    ]
  },
  {
    "order": 325,
    "featuredRank": null,
    "id": "figma/figma-3d-transforms",
    "slug": "uiskills--figma--figma-3d-transforms",
    "name": "Figma 3D Transforms",
    "owner": "figma",
    "rawSlug": "figma-3d-transforms",
    "description": "Add depth, perspective, tilt, isometric, and parallax transforms in Figma when a flat 2D rotation is not enough.",
    "rawUrl": "https://raw.githubusercontent.com/figma/mcp-server-guide/main/skills/figma-3d-transforms/SKILL.md",
    "primaryTopic": "3d",
    "primaryTopicName": "3D",
    "topics": [
      "3d",
      "tooling",
      "visual"
    ]
  },
  {
    "order": 326,
    "featuredRank": null,
    "id": "figma/figma-add-prototyping",
    "slug": "uiskills--figma--figma-add-prototyping",
    "name": "Figma Add Prototyping",
    "owner": "figma",
    "rawSlug": "figma-add-prototyping",
    "description": "Create, edit, or remove native Figma prototype interactions, including click-through flows, navigation, and component states.",
    "rawUrl": "https://raw.githubusercontent.com/figma/mcp-server-guide/main/skills/figma-add-prototyping/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "systems"
    ]
  },
  {
    "order": 327,
    "featuredRank": null,
    "id": "figma/figma-code-connect",
    "slug": "uiskills--figma--figma-code-connect",
    "name": "Figma Code Connect",
    "owner": "figma",
    "rawSlug": "figma-code-connect",
    "description": "Creates and maintains Figma Code Connect template files that map Figma components to code snippets. Use when the user mentions Code Connect, Figma component mapping, design-to-code translation, or asks to create/update .figma.ts or .figma.js files.",
    "rawUrl": "https://raw.githubusercontent.com/figma/mcp-server-guide/main/skills/figma-code-connect/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 328,
    "featuredRank": null,
    "id": "figma/figma-code-workflows",
    "slug": "uiskills--figma--figma-code-workflows",
    "name": "Figma Code Workflows",
    "owner": "figma",
    "rawSlug": "figma-code-workflows",
    "description": "Import or upload local HTML or project files into Figma, choose editable Design frames, runnable Code Layers or standalone Code (also known as Make), and repair imported previews. Use only when the user explicitly names editable Design layers, a runnable Code Layer, or a standalone Code/Make file, or supplies a Figma file key/link as the import destination. Generic code or code-component requests need output clarification before using this workflow.",
    "rawUrl": "https://raw.githubusercontent.com/figma/mcp-server-guide/main/skills/figma-code-workflows/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend",
      "tooling"
    ]
  },
  {
    "order": 329,
    "featuredRank": null,
    "id": "figma/figma-create-new-file",
    "slug": "uiskills--figma--figma-create-new-file",
    "name": "Figma Create New File",
    "owner": "figma",
    "rawSlug": "figma-create-new-file",
    "description": "**MANDATORY prerequisite** — you MUST invoke this skill BEFORE every `create_new_file` tool call. NEVER call `create_new_file` directly without loading this skill first. Trigger whenever the user wants a new blank Figma file — a new design, FigJam, or Slides file — or when you need a fresh file before calling `use_figma`. Usage — /figma-create-new-file [editorType] [fileName] (e.g. /figma-create-new-file figjam My Whiteboard, /figma-create-new-file slides Q3 Review)",
    "rawUrl": "https://raw.githubusercontent.com/figma/mcp-server-guide/main/skills/figma-create-new-file/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 330,
    "featuredRank": null,
    "id": "figma/figma-design-to-code",
    "slug": "uiskills--figma--figma-design-to-code",
    "name": "Figma Design To Code",
    "owner": "figma",
    "rawSlug": "figma-design-to-code",
    "description": "**MANDATORY prerequisite** — you MUST invoke this skill BEFORE calling the `get_design_context` Figma MCP tool. You MUST trigger this skill whenever the user wants to implement, build, port, or code up a Figma design as code. Example prompts (not exhaustive) are 'implement this Figma design', 'build this screen from Figma', 'turn this Figma into code', 'design to code'. This skill provides critical instructions and steps to the agent on how to correctly implement Figma designs in code and must NOT be skipped.",
    "rawUrl": "https://raw.githubusercontent.com/figma/mcp-server-guide/main/skills/figma-design-to-code/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 331,
    "featuredRank": null,
    "id": "elayadesign/figma-designer",
    "slug": "uiskills--elayadesign--figma-designer",
    "name": "Figma Designer",
    "owner": "elayadesign",
    "rawSlug": "figma-designer",
    "description": "Design inside Figma the way this designer does: real variables, text styles, auto layout and components, on a fixed visual system (Tailwind type and radius scale, spacing tokens, two-layer color tokens, button and state rules). Use this skill whenever you create, edit or review anything in a Figma file through the Figma MCP: screens, landing pages, components, mockups, design systems, tokens, or any UI. Use it even when the user doesn't name the skill and only says things like 'design a page in Figma', 'make a button component', 'mock this up' or shares a figma.com link. Load it before writing any use_figma code.",
    "rawUrl": "https://raw.githubusercontent.com/elayadesign/ai-design-skills/main/skills/figma-designer/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "tooling",
      "visual"
    ]
  },
  {
    "order": 332,
    "featuredRank": null,
    "id": "figma/figma-generate-design",
    "slug": "uiskills--figma--figma-generate-design",
    "name": "Figma Generate Design",
    "owner": "figma",
    "rawSlug": "figma-generate-design",
    "description": "Translate pages and multi-section layouts into Figma by discovering design system components, variables, and assembling screens section by section.",
    "rawUrl": "https://raw.githubusercontent.com/figma/mcp-server-guide/main/skills/figma-generate-design/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 333,
    "featuredRank": null,
    "id": "figma/figma-generate-diagram",
    "slug": "uiskills--figma--figma-generate-diagram",
    "name": "Figma Generate Diagram",
    "owner": "figma",
    "rawSlug": "figma-generate-diagram",
    "description": "MANDATORY prerequisite — load this skill BEFORE every `generate_diagram` tool call. NEVER call `generate_diagram` directly without loading this skill first. Trigger whenever the user asks to create, generate, draw, render, sketch, or build a diagram — flowchart, architecture diagram, sequence diagram, ERD or entity-relationship diagram, state diagram or state machine, gantt chart, or timeline. Also trigger when the user mentions Mermaid syntax or wants a system architecture, decision tree, dependency graph, API call flow, auth handshake, schema, or pipeline visualized in FigJam. Routes to type-specific guidance, sets universal Mermaid constraints, and tells you when to use a different diagram type or skip the tool entirely (mindmaps, pie charts, class diagrams, etc.).",
    "rawUrl": "https://raw.githubusercontent.com/figma/mcp-server-guide/main/skills/figma-generate-diagram/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 334,
    "featuredRank": null,
    "id": "figma/figma-generate-library",
    "slug": "uiskills--figma--figma-generate-library",
    "name": "Figma Generate Library",
    "owner": "figma",
    "rawSlug": "figma-generate-library",
    "description": "Build or update a professional design system in Figma from a codebase, including tokens, variant sets, theming, and component libraries.",
    "rawUrl": "https://raw.githubusercontent.com/figma/mcp-server-guide/main/skills/figma-generate-library/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend"
    ]
  },
  {
    "order": 335,
    "featuredRank": null,
    "id": "figma/figma-generative-plugins",
    "slug": "uiskills--figma--figma-generative-plugins",
    "name": "Figma Generative Plugins",
    "owner": "figma",
    "rawSlug": "figma-generative-plugins",
    "description": "Mandatory prerequisite before create_generative_plugin or update_generative_plugin. Use when creating, authoring, changing, or extending reusable generative Figma plugins with functional UI.",
    "rawUrl": "https://raw.githubusercontent.com/figma/mcp-server-guide/main/skills/figma-generative-plugins/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend",
      "tooling"
    ]
  },
  {
    "order": 336,
    "featuredRank": null,
    "id": "openai/figma-implement-design",
    "slug": "uiskills--openai--figma-implement-design",
    "name": "Figma Implement Design",
    "owner": "openai",
    "rawSlug": "figma-implement-design",
    "description": "Turn a Figma design into production UI code that matches the file.",
    "rawUrl": "https://raw.githubusercontent.com/openai/skills/main/skills/.curated/figma-implement-design/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 337,
    "featuredRank": null,
    "id": "figma/figma-implement-motion",
    "slug": "uiskills--figma--figma-implement-motion",
    "name": "Figma Implement Motion",
    "owner": "figma",
    "rawSlug": "figma-implement-motion",
    "description": "Translates Figma motion and animations into production-ready application code. Use when implementing animation/motion from a Figma design — user mentions \"implement this motion\", \"add animation from Figma\", \"animate this component\", provides a Figma URL whose node is animated, or when `get_design_context` returns motion data or instructs you to call `get_motion_context`.",
    "rawUrl": "https://raw.githubusercontent.com/figma/mcp-server-guide/main/skills/figma-implement-motion/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "frontend",
      "video"
    ]
  },
  {
    "order": 338,
    "featuredRank": null,
    "id": "figma/figma-shaders",
    "slug": "uiskills--figma--figma-shaders",
    "name": "Figma Shaders",
    "owner": "figma",
    "rawSlug": "figma-shaders",
    "description": "Mandatory prerequisite before create_shader or update_shader. Use when authoring shader effects, shader fills, custom effects, or procedural shader backgrounds in Figma Design.",
    "rawUrl": "https://raw.githubusercontent.com/figma/mcp-server-guide/main/skills/figma-shaders/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 339,
    "featuredRank": null,
    "id": "figma/figma-spec",
    "slug": "uiskills--figma--figma-spec",
    "name": "Figma Spec",
    "owner": "figma",
    "rawSlug": "figma-spec",
    "description": "This skill is required to create, read, edit, review, or comment on Figma specs. You must read it when working on a PRD, brief, RFC or any kind of document in either a standalone Figma spec or a Figma spec embedded in a Figma Design or Figjam file.",
    "rawUrl": "https://raw.githubusercontent.com/figma/mcp-server-guide/main/skills/figma-spec/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend"
    ]
  },
  {
    "order": 340,
    "featuredRank": null,
    "id": "figma/figma-swiftui",
    "slug": "uiskills--figma--figma-swiftui",
    "name": "Figma Swiftui",
    "owner": "figma",
    "rawSlug": "figma-swiftui",
    "description": "SwiftUI ↔ Figma translation. Use whenever the user mentions Swift, SwiftUI, iOS, iPhone, or iPad — in EITHER direction — translating a Figma design into SwiftUI (design → code), or pushing SwiftUI views / screens / tokens back into a Figma file (code → design). Triggers on phrases like 'implement this Figma design in SwiftUI', 'build this screen in Swift', 'push this SwiftUI view to Figma', 'mirror my Swift code in a Figma file', or whenever a Figma URL appears alongside `.swift` files / an `.xcodeproj`. Routes to a direction-specific reference doc; loads alongside `figma-use` for the code → design path.",
    "rawUrl": "https://raw.githubusercontent.com/figma/mcp-server-guide/main/skills/figma-swiftui/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 341,
    "featuredRank": null,
    "id": "figma/figma-use",
    "slug": "uiskills--figma--figma-use",
    "name": "Figma Use",
    "owner": "figma",
    "rawSlug": "figma-use",
    "description": "Mandatory prerequisite before every use_figma call — plugin API rules for creating, editing, and inspecting Figma files through MCP.",
    "rawUrl": "https://raw.githubusercontent.com/figma/mcp-server-guide/main/skills/figma-use/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend",
      "tooling"
    ]
  },
  {
    "order": 342,
    "featuredRank": null,
    "id": "figma/figma-use-figjam",
    "slug": "uiskills--figma--figma-use-figjam",
    "name": "Figma Use Figjam",
    "owner": "figma",
    "rawSlug": "figma-use-figjam",
    "description": "This skill helps agents use Figma's use_figma MCP tool in the FigJam context. Can be used alongside figma-use which has foundational context for using the use_figma tool.",
    "rawUrl": "https://raw.githubusercontent.com/figma/mcp-server-guide/main/skills/figma-use-figjam/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 343,
    "featuredRank": null,
    "id": "figma/figma-use-motion",
    "slug": "uiskills--figma--figma-use-motion",
    "name": "Figma Use Motion",
    "owner": "figma",
    "rawSlug": "figma-use-motion",
    "description": "Motion / animation context for the `use_figma` MCP tool — animating Figma nodes via manual keyframes, animation styles, easing, and timeline duration. Load alongside figma-use whenever a task involves adding, editing, or inspecting animation on a node.",
    "rawUrl": "https://raw.githubusercontent.com/figma/mcp-server-guide/main/skills/figma-use-motion/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "frontend",
      "video"
    ]
  },
  {
    "order": 344,
    "featuredRank": null,
    "id": "figma/figma-use-slides",
    "slug": "uiskills--figma--figma-use-slides",
    "name": "Figma Use Slides",
    "owner": "figma",
    "rawSlug": "figma-use-slides",
    "description": "This skill helps agents use Figma's use_figma MCP tool in the Slides context. Can be used alongside figma-use which has foundational context for using the use_figma tool.",
    "rawUrl": "https://raw.githubusercontent.com/figma/mcp-server-guide/main/skills/figma-use-slides/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 345,
    "featuredRank": null,
    "id": "figma/figma-weave-workflows",
    "slug": "uiskills--figma--figma-weave-workflows",
    "name": "Figma Weave Workflows",
    "owner": "figma",
    "rawSlug": "figma-weave-workflows",
    "description": "Wire a Figma Weave workflow graph with the right nodes, handles, and connections before it is built.",
    "rawUrl": "https://raw.githubusercontent.com/figma/mcp-server-guide/main/skills-figquery/figma-weave-workflows/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "tooling"
    ]
  },
  {
    "order": 346,
    "featuredRank": null,
    "id": "ibelick/filming-software",
    "slug": "uiskills--ibelick--filming-software",
    "name": "Filming Software",
    "owner": "ibelick",
    "rawSlug": "filming-software",
    "description": "Make a product film of software: a website or app filmed on a real screen through a real lens, as moving shots joined by hard cuts, rendered frame by frame to MP4.",
    "rawUrl": "https://raw.githubusercontent.com/ibelick/skills/main/skills/filming-software/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "video",
      "visual"
    ]
  },
  {
    "order": 347,
    "featuredRank": null,
    "id": "emilkowalski/find-animation-opportunities",
    "slug": "uiskills--emilkowalski--find-animation-opportunities",
    "name": "Find Animation Opportunities",
    "owner": "emilkowalski",
    "rawSlug": "find-animation-opportunities",
    "description": "Find high-conviction opportunities for useful interface motion while rejecting animation that adds noise or slows users down.",
    "rawUrl": "https://raw.githubusercontent.com/emilkowalski/skills/main/skills/find-animation-opportunities/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "motion"
    ]
  },
  {
    "order": 348,
    "featuredRank": null,
    "id": "mengto/fire-paper-loader",
    "slug": "uiskills--mengto--fire-paper-loader",
    "name": "Fire Paper Loader",
    "owner": "mengto",
    "rawSlug": "fire-paper-loader",
    "description": "Build a burning-paper ring loader whose GLSL flame is drawn by a Worker on an OffscreenCanvas started from the head, so a main thread blocked by the page build cannot freeze it, with a progress count, an even-paced run into the hand-off, and a clean fade to the page. Covers the ember thread and ember gradient, porous char, worker start-up, parallel shader compile with a waited 1-px warm-up draw, hand-off without a stall, reduced motion and hidden-tab behaviour. Use for a loading screen, preloader, page loader, splash, \"kindling\", burn loader, ember ring, burning paper hole, fire loader, or a loader that must keep moving while heavy JavaScript, three.js or shader builds hold the main thread.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/fire-paper-loader/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 349,
    "featuredRank": null,
    "id": "mengto/fire-smoke-skill-vfx",
    "slug": "uiskills--mengto--fire-smoke-skill-vfx",
    "name": "Fire Smoke Skill Vfx",
    "owner": "mengto",
    "rawSlug": "fire-smoke-skill-vfx",
    "description": "Build the effects of a fire skill as one visual language in Three.js. Flames that read as fire, not as orange fog or cones: ray-marched flame volumes whose turbulence rises with buoyancy (slow at the root, accelerating and stretching as it climbs) instead of scrolling, a temperature ramp from a white-hot core a little above the fuel through yellow and orange to deep red tips, broad brighter licks inside, walls of fire broken into clumps of separate tongues of very different heights with notches between them and licks that detach and go out, a fire whirl wound in helical sheets with a waist and a blue root; charcoal smoke drawn premultiplied over the frame and lit only by the fire (cauliflower billows for a burst, a thin streaked curtain off a grass-fire front, fibrous wisps off small fires, ragged hot cracks inside a burst's smoke); embers and sparks that drift on a curl field, cool from white through orange to red and fall as ash; heat haze as refraction; firelight shared with the world; a world-space heat map that makes the ground's needles smoulder as hairlines and its pockets breathe; and gentle ink impact frames limited to three flashes a second. Use for fire or flame skills, fireballs, fire waves or breath, rings of fire, fire tornadoes or whirls, burning ground, wildfire fronts, smoke columns, embers, smouldering aftermath, \"fire and smoke\", \"realistic fire\", \"flame thrower\", \"inferno\", \"burning field\" or \"skill effects only\". Includes a reusable module and a five-beat demo on a scanned CC0 burned-ground floor with failure-mode switches.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-combat/fire-smoke-skill-vfx/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "visual"
    ]
  },
  {
    "order": 350,
    "featuredRank": null,
    "id": "edenspiekermann/fix-design-system-finding",
    "slug": "uiskills--edenspiekermann--fix-design-system-finding",
    "name": "Fix Design System Finding",
    "owner": "edenspiekermann",
    "rawSlug": "fix-design-system-finding",
    "description": "Fix a specific design-system integration finding in a Figma screen or component, including missing shared components, local overrides, and unbound tokens.",
    "rawUrl": "https://raw.githubusercontent.com/edenspiekermann/Skills/main/skills/fix-design-system-finding/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 351,
    "featuredRank": null,
    "id": "emilkowalski/fix-layout-shift",
    "slug": "uiskills--emilkowalski--fix-layout-shift",
    "name": "Fix Layout Shift",
    "owner": "emilkowalski",
    "rawSlug": "fix-layout-shift",
    "description": "Find and fix layout shifts from fonts, images, arriving data, and updates after interaction, on mobile and desktop.",
    "rawUrl": "https://raw.githubusercontent.com/emilkowalski/skills/main/skills/fix-layout-shift/SKILL.md",
    "primaryTopic": "performance",
    "primaryTopicName": "Performance",
    "topics": [
      "performance",
      "visual"
    ]
  },
  {
    "order": 352,
    "featuredRank": null,
    "id": "ibelick/fixing-accessibility",
    "slug": "uiskills--ibelick--fixing-accessibility",
    "name": "Fixing Accessibility",
    "owner": "ibelick",
    "rawSlug": "fixing-accessibility",
    "description": "Audit and fix HTML accessibility issues including ARIA labels, keyboard navigation, focus management, color contrast, and form errors. Use when adding interactive controls, forms, dialogs, or reviewing WCAG compliance.",
    "rawUrl": "https://raw.githubusercontent.com/ibelick/skills/main/skills/fixing-accessibility/SKILL.md",
    "primaryTopic": "accessibility",
    "primaryTopicName": "Accessibility",
    "topics": [
      "accessibility",
      "frontend",
      "testing"
    ]
  },
  {
    "order": 353,
    "featuredRank": null,
    "id": "ibelick/fixing-metadata",
    "slug": "uiskills--ibelick--fixing-metadata",
    "name": "Fixing Metadata",
    "owner": "ibelick",
    "rawSlug": "fixing-metadata",
    "description": "Audit and fix page metadata including titles, meta descriptions, Open Graph, Twitter cards, canonical URLs, and JSON-LD structured data. Use when shipping new pages or fixing SEO and social preview issues.",
    "rawUrl": "https://raw.githubusercontent.com/ibelick/skills/main/skills/fixing-metadata/SKILL.md",
    "primaryTopic": "architecture",
    "primaryTopicName": "Architecture",
    "topics": [
      "architecture",
      "frontend",
      "tooling"
    ]
  },
  {
    "order": 354,
    "featuredRank": null,
    "id": "ibelick/fixing-motion-performance",
    "slug": "uiskills--ibelick--fixing-motion-performance",
    "name": "Fixing Motion Performance",
    "owner": "ibelick",
    "rawSlug": "fixing-motion-performance",
    "description": "Audit and fix animation performance issues including layout thrashing, compositor properties, scroll-linked motion, and blur effects. Use when animations stutter, transitions jank, or reviewing CSS/JS animation performance.",
    "rawUrl": "https://raw.githubusercontent.com/ibelick/skills/main/skills/fixing-motion-performance/SKILL.md",
    "primaryTopic": "performance",
    "primaryTopicName": "Performance",
    "topics": [
      "performance",
      "motion",
      "frontend"
    ]
  },
  {
    "order": 355,
    "featuredRank": null,
    "id": "arla6ka/flip-type",
    "slug": "uiskills--arla6ka--flip-type",
    "name": "Flip Type",
    "owner": "arla6ka",
    "rawSlug": "flip-type",
    "description": "Builds a kinetic word swap on Canvas 2D in which one bold word becomes the next letter by letter, each letter hanging, then snapping to another row on a cubic-bezier(1, 0, 0, 1) curve while its glyph flips through a few random letters, middle letters first, with a breath before the drop and a bounce on landing. Use when someone asks for a split-flap or departure-board word change, letters that shuffle into a new word, a rotating headline, or type that falls between rows.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/flip-type/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 356,
    "featuredRank": null,
    "id": "arla6ka/flood-type",
    "slug": "uiskills--arla6ka--flood-type",
    "name": "Flood Type",
    "owner": "arla6ka",
    "rawSlug": "flood-type",
    "description": "Builds a flooding wordmark on Canvas 2D, in which a two-line word falls in with each letter turning to face front, holds, then rushes at the camera to 2.2 times its size with every letter at its own heavy-tailed angle and depth until it overruns the frame, and tumbles out of the bottom, in two flat colours per word with a flat speed smear and a pointer lean during the hold. Use when someone asks for type that zooms into the camera, an exploding or flooding headline, a kinetic wordmark loop, or letters that scatter and fall.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/flood-type/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 357,
    "featuredRank": null,
    "id": "mickadesign/fluid-functionalism",
    "slug": "uiskills--mickadesign--fluid-functionalism",
    "name": "Fluid Functionalism",
    "owner": "mickadesign",
    "rawSlug": "fluid-functionalism",
    "description": "Build React UIs with the Fluid Functionalism @fluid registry: animated components, shared spring motion, and hover highlights that glide between items without layout shift.",
    "rawUrl": "https://raw.githubusercontent.com/mickadesign/fluid-functionalism/main/skills/fluid-functionalism/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "motion",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 358,
    "featuredRank": null,
    "id": "mengto/fold-origami-lettering",
    "slug": "uiskills--mengto--fold-origami-lettering",
    "name": "Fold Origami Lettering",
    "owner": "mengto",
    "rawSlug": "fold-origami-lettering",
    "description": "Turn a hero title into folded-paper lettering and animate selected facets around real creases.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/fold-origami-lettering/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "typography"
    ]
  },
  {
    "order": 359,
    "featuredRank": null,
    "id": "arla6ka/folder-embroidery",
    "slug": "uiskills--arla6ka--folder-embroidery",
    "name": "Folder Embroidery",
    "owner": "arla6ka",
    "rawSlug": "folder-embroidery",
    "description": "Builds a WebGL fragment-shader effect of overlapping embroidered word patches stitched onto fabric, each patch cut to its word's silhouette in coloured cloth with dark satin lettering and a white merrowed border, lit with a real fabric-weave bump, a puff bevel, inner and drop shadows, a hover glint across the threads and a press that pushes the patches into the cloth. Use when someone asks for embroidery, stitched or sewn text, patches or badges, a fabric or textile texture on type, a tactile craft look, or a felt or thread effect in WebGL.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/folder-embroidery/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 360,
    "featuredRank": null,
    "id": "mengto/forest-floor-specimen",
    "slug": "uiskills--mengto--forest-floor-specimen",
    "name": "Forest Floor Specimen",
    "owner": "mengto",
    "rawSlug": "forest-floor-specimen",
    "description": "Model an animated botanical study with fern fronds, a moss cushion, and grounded stones.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/forest-floor-specimen/SKILL.md",
    "primaryTopic": "3d",
    "primaryTopicName": "3D",
    "topics": [
      "3d",
      "visual"
    ]
  },
  {
    "order": 361,
    "featuredRank": null,
    "id": "raphaelsalaja/forms",
    "slug": "uiskills--raphaelsalaja--forms",
    "name": "Forms",
    "owner": "raphaelsalaja",
    "rawSlug": "forms",
    "description": "Build forms that label every field, request the right keyboard, validate on submit, and never ask twice.",
    "rawUrl": "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/forms/SKILL.md",
    "primaryTopic": "accessibility",
    "primaryTopicName": "Accessibility",
    "topics": [
      "accessibility",
      "interaction"
    ]
  },
  {
    "order": 362,
    "featuredRank": null,
    "id": "mengto/framed-grid-layout",
    "slug": "uiskills--mengto--framed-grid-layout",
    "name": "Framed Grid Layout",
    "owner": "mengto",
    "rawSlug": "framed-grid-layout",
    "description": "Create minimal framed grid layouts with thin visible boundary lines, L-shaped corner brackets, subtle diagonal line texture, and strict section alignment. Use when asked for clean, neutral, precise, structured, editorial, technical, or guide-border web layouts.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/framed-grid-layout/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 363,
    "featuredRank": null,
    "id": "mengto/framed-tech-dark-border-gradient",
    "slug": "uiskills--mengto--framed-tech-dark-border-gradient",
    "name": "Framed Tech Dark Border Gradient",
    "owner": "mengto",
    "rawSlug": "framed-tech-dark-border-gradient",
    "description": "Create a framed dark technical design system with border-gradient shells, asymmetrical grid panels, mono utility labeling, and restrained monochrome atmosphere.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/framed-tech-dark-border-gradient/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 364,
    "featuredRank": null,
    "id": "raphaelsalaja/frames",
    "slug": "uiskills--raphaelsalaja--frames",
    "name": "Frames",
    "owner": "raphaelsalaja",
    "rawSlug": "frames",
    "description": "Trace one interaction on a throttled CPU, name what drops frames, and prove the fix with a second trace.",
    "rawUrl": "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/frames/SKILL.md",
    "primaryTopic": "performance",
    "primaryTopicName": "Performance",
    "topics": [
      "performance",
      "motion"
    ]
  },
  {
    "order": 365,
    "featuredRank": 3,
    "id": "anthropics/frontend-design",
    "slug": "uiskills--anthropics--frontend-design",
    "name": "Frontend Design",
    "owner": "anthropics",
    "rawSlug": "frontend-design",
    "description": "Create distinctive, production-grade frontend interfaces with high design quality. Generates creative, polished code and UI design that avoids generic AI aesthetics.",
    "rawUrl": "https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 366,
    "featuredRank": null,
    "id": "zarazhangrui/frontend-slides",
    "slug": "uiskills--zarazhangrui--frontend-slides",
    "name": "Frontend Slides",
    "owner": "zarazhangrui",
    "rawSlug": "frontend-slides",
    "description": "Create animation-rich HTML presentations from scratch or convert PPT/PPTX files into polished web slides.",
    "rawUrl": "https://raw.githubusercontent.com/zarazhangrui/frontend-slides/main/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "video",
      "visual"
    ]
  },
  {
    "order": 367,
    "featuredRank": 15,
    "id": "addyosmani/frontend-ui-engineering",
    "slug": "uiskills--addyosmani--frontend-ui-engineering",
    "name": "Frontend UI Engineering",
    "owner": "addyosmani",
    "rawSlug": "frontend-ui-engineering",
    "description": "Frontend UI engineering guidance covering component architecture, responsive design, accessibility, and maintainable implementation patterns.",
    "rawUrl": "https://raw.githubusercontent.com/addyosmani/agent-skills/main/skills/frontend-ui-engineering/SKILL.md",
    "primaryTopic": "accessibility",
    "primaryTopicName": "Accessibility",
    "topics": [
      "accessibility",
      "systems",
      "frontend"
    ]
  },
  {
    "order": 368,
    "featuredRank": null,
    "id": "heygen-com/frost-sequence-camera-orbit",
    "slug": "uiskills--heygen-com--frost-sequence-camera-orbit",
    "name": "Frost Sequence Camera Orbit",
    "owner": "heygen-com",
    "rawSlug": "frost-sequence-camera-orbit",
    "description": "An orbiting camera follows an ice logo as it breaks apart, reforms into two text moments, and fades. HyperFrames block, 1920×1080, 22.5s, 216 variables.",
    "rawUrl": "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry/blocks/frost-sequence-camera-orbit/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "video"
    ]
  },
  {
    "order": 369,
    "featuredRank": null,
    "id": "kelvinkn17/fun-isometric",
    "slug": "uiskills--kelvinkn17--fun-isometric",
    "name": "Fun Isometric",
    "owner": "kelvinkn17",
    "rawSlug": "fun-isometric",
    "description": "Draws fun, sharp isometric stickers (flat fill, thick black outline, extruded slab side) and animates them on a library of After Effects grade keyframe presets, replayed exactly the way lottie-web plays them, so the motion is fluid character animation and never a made up wobble. Any palette (six named sets with Riso by default, two brand colours, one colour, hue shift, custom slots) and four facing directions. Produces icon modules that play live on canvas in any web app (a React component ships with the kit) and export to looping alpha video (webm, HEVC mp4) with a poster. Use for \"/fun-isometric\", \"animated sticker icons\", \"fun isometric icons\", \"Lottie style icons\", \"onboarding illustrations that move\", or any request for playful animated icons, empty state art or feature stickers.",
    "rawUrl": "https://raw.githubusercontent.com/kelvinkn17/skills/main/skills/fun-isometric/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "3d",
      "visual"
    ]
  },
  {
    "order": 370,
    "featuredRank": null,
    "id": "mengto/funky-purple-container-tech",
    "slug": "uiskills--mengto--funky-purple-container-tech",
    "name": "Funky Purple Container Tech",
    "owner": "mengto",
    "rawSlug": "funky-purple-container-tech",
    "description": "Create a dark container-led technical design system with fuchsia-purple accents, layered rounded shells, crisp frame lines, and playful futuristic focal objects.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/funky-purple-container-tech/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 371,
    "featuredRank": null,
    "id": "mengto/game-dev-character-model",
    "slug": "uiskills--mengto--game-dev-character-model",
    "name": "Game Dev Character Model",
    "owner": "mengto",
    "rawSlug": "game-dev-character-model",
    "description": "Design an original game or web character and deliver it as a textured, rigged GLB in a lit three.js viewer.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/game-dev-character-model/SKILL.md",
    "primaryTopic": "3d",
    "primaryTopicName": "3D",
    "topics": [
      "3d",
      "visual"
    ]
  },
  {
    "order": 372,
    "featuredRank": null,
    "id": "mengto/game-dev-combat-animation",
    "slug": "uiskills--mengto--game-dev-combat-animation",
    "name": "Game Dev Combat Animation",
    "owner": "mengto",
    "rawSlug": "game-dev-combat-animation",
    "description": "Build, fix and review character combat animations (melee strikes, bow shots, spell casts, skills, monster attacks, whole move sets) so they read like Diablo IV, Baldur's Gate 3 or Elden Ring and never stretch, lock, wring or break an arm, wrist or hand. A written standard with numbered rules, per-frame tests on the real skinned mesh, keys designed from upper-arm, forearm and blade intents, checks from every camera the player sees, two blind critics plus a blind A/B against the last release, and every critic claim verified against full-resolution frames and live-rig numbers. Use when creating or reworking any attack, skill or move set; when the user says arms, hands, wrists, elbows or weapons look stretched, weird, broken or wrong; when they ask for a standard, rules or tests for animations; or when they ask to score animations or get them to N out of 10.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-combat/game-dev-combat-animation/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "visual"
    ]
  },
  {
    "order": 373,
    "featuredRank": null,
    "id": "mengto/game-dev-combat-skill-polish",
    "slug": "uiskills--mengto--game-dev-combat-skill-polish",
    "name": "Game Dev Combat Skill Polish",
    "owner": "mengto",
    "rawSlug": "game-dev-combat-skill-polish",
    "description": "Score a game's combat skills and spells out of 10 with blind judges, then raise the weakest to a bar, for timing and readability (does a skill read as itself, does the blow land when it lands) and for art (detail, light, trails, impact, art direction, judged against a reference such as Diablo IV). Covers filming casts on a stopped, stepped clock, contact strips and close-ups, anonymised two-judge rounds, the levers that moved scores (hero props made from a painted concept with image-to-3D, own schedules and keyed moves, painted additive textures, camera-facing ribbons, light outside the body), the traps that cost points, asset and load budgets, and shipping each skill as its own version. Use when the user asks to score, review, improve, polish or rebuild combat skills, spells or attacks; says a skill \"doesn't make sense\", \"looks bad\" or should look like another game; names a target score; or starts a \"next skill\" thread. Project specifics (review hooks, harness settings, where each skill's code lives, scores so far) go in an optional local references/<project>.md next to this skill.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-combat/game-dev-combat-skill-polish/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "visual"
    ]
  },
  {
    "order": 374,
    "featuredRank": null,
    "id": "raphaelsalaja/gather",
    "slug": "uiskills--raphaelsalaja--gather",
    "name": "Gather",
    "owner": "raphaelsalaja",
    "rawSlug": "gather",
    "description": "Collect the user's saved references and chosen sites onto one board before a design is built.",
    "rawUrl": "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/gather/SKILL.md",
    "primaryTopic": "visual",
    "primaryTopicName": "Visual",
    "topics": [
      "visual"
    ]
  },
  {
    "order": 375,
    "featuredRank": null,
    "id": "liamgvchi/gc-minimal-zine-poster-v0-1",
    "slug": "uiskills--liamgvchi--gc-minimal-zine-poster-v0-1",
    "name": "Gc Minimal Zine Poster V0 1",
    "owner": "liamgvchi",
    "rawSlug": "gc-minimal-zine-poster-v0-1",
    "description": "Generate quiet minimal zine-style editorial poster prompts and matching raster images from themes, moods, objects, photos, or content briefs.",
    "rawUrl": "https://raw.githubusercontent.com/LiamGvchi/gc-minimal-zine-poster/main/SKILL.md",
    "primaryTopic": "color",
    "primaryTopicName": "Color",
    "topics": [
      "color",
      "typography",
      "visual"
    ]
  },
  {
    "order": 376,
    "featuredRank": null,
    "id": "google-gemini/gemini-api-dev",
    "slug": "uiskills--google-gemini--gemini-api-dev",
    "name": "Gemini API Dev",
    "owner": "google-gemini",
    "rawSlug": "gemini-api-dev",
    "description": "Write code that calls the Gemini API for text generation, chat, multimodal understanding, image and video generation, streaming, function calling, structured output, and agent workflows in Python and TypeScript.",
    "rawUrl": "https://raw.githubusercontent.com/google-gemini/gemini-skills/main/skills/gemini-api-dev/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "tooling"
    ]
  },
  {
    "order": 377,
    "featuredRank": null,
    "id": "google-gemini/gemini-live-api-dev",
    "slug": "uiskills--google-gemini--gemini-live-api-dev",
    "name": "Gemini Live API Dev",
    "owner": "google-gemini",
    "rawSlug": "gemini-live-api-dev",
    "description": "Build real-time, bidirectional streaming applications with the Gemini Live API, including WebSocket audio, video, and text, VAD, session management, and ephemeral client auth tokens.",
    "rawUrl": "https://raw.githubusercontent.com/google-gemini/gemini-skills/main/skills/gemini-live-api-dev/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "tooling"
    ]
  },
  {
    "order": 378,
    "featuredRank": null,
    "id": "google-gemini/gemini-omni-flash-api",
    "slug": "uiskills--google-gemini--gemini-omni-flash-api",
    "name": "Gemini Omni Flash API",
    "owner": "google-gemini",
    "rawSlug": "gemini-omni-flash-api",
    "description": "Generative video editing, text-to-video, image-referenced video, frame transitions, and extensions using Gemini Omni 1.1 Flash via the official google-genai SDK.",
    "rawUrl": "https://raw.githubusercontent.com/google-gemini/gemini-skills/main/skills/gemini-omni-flash-api/SKILL.md",
    "primaryTopic": "video",
    "primaryTopicName": "Video",
    "topics": [
      "video",
      "tooling"
    ]
  },
  {
    "order": 379,
    "featuredRank": null,
    "id": "memex-lab/gemini-tts",
    "slug": "uiskills--memex-lab--gemini-tts",
    "name": "Gemini Tts",
    "owner": "memex-lab",
    "rawSlug": "gemini-tts",
    "description": "Generate speech and voiceovers with Google Gemini TTS for narration, podcasts, and product video voice tracks.",
    "rawUrl": "https://raw.githubusercontent.com/memex-lab/product-launch-video-skill/main/skills/gemini-tts/SKILL.md",
    "primaryTopic": "video",
    "primaryTopicName": "Video",
    "topics": [
      "video",
      "tooling"
    ]
  },
  {
    "order": 380,
    "featuredRank": null,
    "id": "mengto/generate-ledger-logo-register",
    "slug": "uiskills--mengto--generate-ledger-logo-register",
    "name": "Generate Ledger Logo Register",
    "owner": "mengto",
    "rawSlug": "generate-ledger-logo-register",
    "description": "Generate a family of original wordmarks and present them as a printed logo register.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/generate-ledger-logo-register/SKILL.md",
    "primaryTopic": "typography",
    "primaryTopicName": "Typography",
    "topics": [
      "typography",
      "visual"
    ]
  },
  {
    "order": 381,
    "featuredRank": null,
    "id": "figma/generate-project-plan",
    "slug": "uiskills--figma--generate-project-plan",
    "name": "Generate Project Plan",
    "owner": "figma",
    "rawSlug": "generate-project-plan",
    "description": "Generate a FigJam project plan board from a PRD plus codebase context. Interactive flow: research → propose sections → per-section deep research → per-section content + block-shape proposal → create FigJam → skeleton → fill → diagrams → wrap. Each content block (section, nested section, intro callout, table, multi-column text, sticky column, diagram section, metadata strip) has its own subskill reference file. Use when the user asks for 'project plan in FigJam', 'interactive project plan', '/generate-project-plan', or provides a PRD and wants per-section confirmation on content + rendering.",
    "rawUrl": "https://raw.githubusercontent.com/figma/mcp-server-guide/main/workflow-skills/generate-project-plan/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 382,
    "featuredRank": null,
    "id": "mengto/generate-reference-inspired-brand-worlds",
    "slug": "uiskills--mengto--generate-reference-inspired-brand-worlds",
    "name": "Generate Reference Inspired Brand Worlds",
    "owner": "mengto",
    "rawSlug": "generate-reference-inspired-brand-worlds",
    "description": "Generate multiple original brand campaign worlds from a supplied visual reference while controlling how close the new work feels without copying protected signature elements. Use when a user provides a brand identity image, poster, editorial campaign, moodboard, or generated concept and asks for inspired alternatives, several distinct brands in one visual family, a closer-to-reference V2, exact wordmarks inside images, or originality-safe image-generation prompts and outputs.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/codex/generate-reference-inspired-brand-worlds/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 383,
    "featuredRank": null,
    "id": "fflurpage/generating-styleguide",
    "slug": "uiskills--fflurpage--generating-styleguide",
    "name": "Generating Styleguide",
    "owner": "fflurpage",
    "rawSlug": "generating-styleguide",
    "description": "Generate a styleguide page that shows a project’s real styles and tokens, or install a starter theme when the project has none.",
    "rawUrl": "https://raw.githubusercontent.com/fflurpage/skills/main/generating-styleguide/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "visual"
    ]
  },
  {
    "order": 384,
    "featuredRank": null,
    "id": "fflurpage/generating-uikit",
    "slug": "uiskills--fflurpage--generating-uikit",
    "name": "Generating Uikit",
    "owner": "fflurpage",
    "rawSlug": "generating-uikit",
    "description": "Generate a styled component kit and an isolated preview, or document a project's existing components and their real props.",
    "rawUrl": "https://raw.githubusercontent.com/fflurpage/skills/main/generating-uikit/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend"
    ]
  },
  {
    "order": 385,
    "featuredRank": null,
    "id": "emilkowalski/gestures",
    "slug": "uiskills--emilkowalski--gestures",
    "name": "Gestures",
    "owner": "emilkowalski",
    "rawSlug": "gestures",
    "description": "Build drag, swipe, and sheet interactions that track the finger 1:1 and stay interruptible. Use when building or fixing anything the user drags, swipes, flings, holds, or dismisses with a gesture — drawers, sheets, swipe-to-dismiss toasts and cards, drag-to-reorder, pull-to-refresh, hold-to-confirm — or when a gesture feels laggy, disconnected from the finger, jumps on release, or can't be caught mid-animation. Triggers on — gesture, drag, draggable, swipe, swipe to dismiss, fling, momentum, velocity, drawer, sheet, bottom sheet, snap points, Vaul, dragConstraints, dragElastic, dragMomentum, onDragEnd, whileDrag, useMotionValue, rubber-band, overscroll, pull to refresh, hold to delete, press and hold, touch-action, dismiss threshold, \"doesn't follow my finger\", \"jumps when I let go\", \"can't grab it mid-animation\".",
    "rawUrl": "https://raw.githubusercontent.com/emilkowalski/skills/main/skills/gestures/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "motion",
      "frontend"
    ]
  },
  {
    "order": 386,
    "featuredRank": null,
    "id": "github/gh-stack",
    "slug": "uiskills--github--gh-stack",
    "name": "Gh Stack",
    "owner": "github",
    "rawSlug": "gh-stack",
    "description": "Manage stacked branches and dependent pull requests with the gh stack GitHub CLI extension.",
    "rawUrl": "https://raw.githubusercontent.com/github/gh-stack/main/skills/gh-stack/SKILL.md",
    "primaryTopic": "code-quality",
    "primaryTopicName": "Code Quality",
    "topics": [
      "code-quality",
      "architecture",
      "tooling"
    ]
  },
  {
    "order": 387,
    "featuredRank": null,
    "id": "arla6ka/ghosty-reveal",
    "slug": "uiskills--arla6ka--ghosty-reveal",
    "name": "Ghosty Reveal",
    "owner": "arla6ka",
    "rawSlug": "ghosty-reveal",
    "description": "Builds a CSS mask reveal in which images bleed into view through a feathered, cloudy edge by sliding an oversized gradient mask across each box with mask-position, then fade back out and swap, on staggered loops over a scattered layout. Use when someone asks for a soft image reveal, a foggy or ghostly fade-in, a feathered wipe, a mask-position transition, or images that appear out of mist.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/ghosty-reveal/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 388,
    "featuredRank": null,
    "id": "mengto/glass-dark-mode-clock",
    "slug": "uiskills--mengto--glass-dark-mode-clock",
    "name": "Glass Dark Mode Clock",
    "owner": "mengto",
    "rawSlug": "glass-dark-mode-clock",
    "description": "Create a dark glass design system with frosted shells, soft beam grids, circular clock-like calibration dials, and precise sci-fi instrument framing.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/glass-dark-mode-clock/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 389,
    "featuredRank": null,
    "id": "mengto/glass-dark-ui",
    "slug": "uiskills--mengto--glass-dark-ui",
    "name": "Glass Dark UI",
    "owner": "mengto",
    "rawSlug": "glass-dark-ui",
    "description": "Build dark-mode glassmorphism interfaces with readable contrast, frosted surfaces, and gradient borders using a pseudo-element mask. Use when asked for glass cards, frosted dark hero sections, blur panels, or dark UI systems with gradient/glow borders.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/glass-dark-ui/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 390,
    "featuredRank": null,
    "id": "heygen-com/glass-shard-title",
    "slug": "uiskills--heygen-com--glass-shard-title",
    "name": "Glass Shard Title",
    "owner": "heygen-com",
    "rawSlug": "glass-shard-title",
    "description": "Glass shards fly in through fog and tile themselves into the headline. HyperFrames block, 1920×1080, 12.16s, 19 variables.",
    "rawUrl": "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry/blocks/glass-shard-title/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "video"
    ]
  },
  {
    "order": 391,
    "featuredRank": null,
    "id": "arla6ka/glass-type",
    "slug": "uiskills--arla6ka--glass-type",
    "name": "Glass Type",
    "owner": "arla6ka",
    "rawSlug": "glass-type",
    "description": "Builds a WebGL fragment-shader effect in which black serif type on white is seen through a magnifying glass lens with a sine ripple on its radius and a colour fringe at its rim, in three scenes that take turns (a line rising through an invisible lens, a hand-drawn glass ball swapping two words, and words conveying through a wave). Use when someone asks for a lens or magnifier distortion on text, a pincushion or fisheye warp, a glass ball or refraction effect, chromatic aberration on type, or kinetic serif typography in WebGL.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/glass-type/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 392,
    "featuredRank": null,
    "id": "iart-ai/glassmorphism",
    "slug": "uiskills--iart-ai--glassmorphism",
    "name": "Glassmorphism",
    "owner": "iart-ai",
    "rawSlug": "glassmorphism",
    "description": "This skill should be used when the user asks to \"add a glassmorphism effect\", \"frosted glass UI\", \"Apple liquid glass style\", \"frosted blur card\", \"translucent glass panel animation\", \"make a frosted nav bar\", \"build a glass modal/dialog\", \"animate a glass card on hover\", or \"add a refracting liquid-glass hero\". Covers frosted translucent panels with backdrop-filter blur, edge/specular highlights, SVG liquid-glass refraction, motion on hover/scroll/enter, and accessible reduced-transparency fallbacks.",
    "rawUrl": "https://raw.githubusercontent.com/iart-ai/web-animation-skills/main/skills/glassmorphism/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "frontend",
      "video"
    ]
  },
  {
    "order": 393,
    "featuredRank": null,
    "id": "arla6ka/glaze",
    "slug": "uiskills--arla6ka--glaze",
    "name": "Glaze",
    "owner": "arla6ka",
    "rawSlug": "glaze",
    "description": "Glaze design system rules for this project's UI. Use when building or changing any screen, component, form or style, when porting an existing screen onto Glaze, or when checking UI against Glaze.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/systems/glaze/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 394,
    "featuredRank": null,
    "id": "arla6ka/glitch-word",
    "slug": "uiskills--arla6ka--glitch-word",
    "name": "Glitch Word",
    "owner": "arla6ka",
    "rawSlug": "glitch-word",
    "description": "Builds a DOM glitch effect in which a word and its badge are stacked as identical copies, clipped into horizontal bands and shoved sideways in stepped Web Animations bursts, while letters flicker into lookalikes and the badge leans toward the pointer. Use when someone asks for a glitch text effect, a corrupted or broken-signal word, a tearing headline, a datamosh-style label, or a hover glitch on a button.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/glitch-word/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 395,
    "featuredRank": null,
    "id": "mengto/globe-gl",
    "slug": "uiskills--mengto--globe-gl",
    "name": "Globe Gl",
    "owner": "mengto",
    "rawSlug": "globe-gl",
    "description": "Use when implementing globe.gl (Globe.GL) for 3D globe data visualization with WebGL/ThreeJS, including setup, data layers (points, arcs, polygons, labels), and integration patterns in plain HTML or React.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/globe-gl/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 396,
    "featuredRank": null,
    "id": "mengto/globe-particles",
    "slug": "uiskills--mengto--globe-particles",
    "name": "Globe Particles",
    "owner": "mengto",
    "rawSlug": "globe-particles",
    "description": "Create a globe-like 3D particle visualization with a dense luminous spherical core and thinner orbital ring or flattened disc. Use when a design needs a premium planetary, orbital, synthesized data-globe effect rendered with real WebGL/Three.js particles, not generic starfields or full page layout changes.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/globe-particles/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 397,
    "featuredRank": null,
    "id": "mengto/gooey-blob-system",
    "slug": "uiskills--mengto--gooey-blob-system",
    "name": "Gooey Blob System",
    "owner": "mengto",
    "rawSlug": "gooey-blob-system",
    "description": "Create a gooey blob system using SVG filters where multiple shapes merge into a single fluid form. Use overlapping circles combined with a Gaussian blur and color matrix filter to produce a continuous, organic mass. The forms should visually fuse and separate based on proximity. Focus on filter-driven merging (blur + threshold effect), soft organic boundaries with no hard edges, multiple independent shapes behaving as one system, and smooth continuous motion that feels fluid and cohesive.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/gooey-blob-system/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 398,
    "featuredRank": 13,
    "id": "leonxlnx/gpt-tasteskill",
    "slug": "uiskills--leonxlnx--gpt-tasteskill",
    "name": "Gpt Tasteskill",
    "owner": "leonxlnx",
    "rawSlug": "gpt-tasteskill",
    "description": "High-agency UX/UI skill with strict layout variance, typography, and GSAP motion engineering constraints.",
    "rawUrl": "https://raw.githubusercontent.com/Leonxlnx/taste-skill-classics/main/skills/gpt-tasteskill/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend"
    ]
  },
  {
    "order": 399,
    "featuredRank": null,
    "id": "mengto/gradient-border-flashlight",
    "slug": "uiskills--mengto--gradient-border-flashlight",
    "name": "Gradient Border Flashlight",
    "owner": "mengto",
    "rawSlug": "gradient-border-flashlight",
    "description": "Light card surfaces and the nearest stretch of each gradient border as the pointer moves.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/gradient-border-flashlight/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "visual"
    ]
  },
  {
    "order": 400,
    "featuredRank": null,
    "id": "graphify-labs/graphify",
    "slug": "uiskills--graphify-labs--graphify",
    "name": "Graphify",
    "owner": "graphify-labs",
    "rawSlug": "graphify",
    "description": "any input (code, docs, papers, images) → knowledge graph → clustered communities → HTML + JSON + audit report",
    "rawUrl": "https://raw.githubusercontent.com/Graphify-Labs/graphify/main/skills/graphify/skill.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 401,
    "featuredRank": null,
    "id": "mattpocock/grill-with-docs",
    "slug": "uiskills--mattpocock--grill-with-docs",
    "name": "Grill With Docs",
    "owner": "mattpocock",
    "rawSlug": "grill-with-docs",
    "description": "Sharpens the domain model and updates supporting docs while grilling through design choices.",
    "rawUrl": "https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/grill-with-docs/SKILL.md",
    "primaryTopic": "architecture",
    "primaryTopicName": "Architecture",
    "topics": [
      "architecture",
      "systems",
      "tooling"
    ]
  },
  {
    "order": 402,
    "featuredRank": null,
    "id": "mengto/gsap",
    "slug": "uiskills--mengto--gsap",
    "name": "GSAP",
    "owner": "mengto",
    "rawSlug": "gsap",
    "description": "Use when implementing motion with GSAP and you want practical animation structure and sequencing guidance.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/gsap/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "motion",
      "frontend"
    ]
  },
  {
    "order": 403,
    "featuredRank": null,
    "id": "greensock/gsap-core",
    "slug": "uiskills--greensock--gsap-core",
    "name": "GSAP Core",
    "owner": "greensock",
    "rawSlug": "gsap-core",
    "description": "Official GSAP core API guidance for gsap.to(), from(), easing, stagger, matchMedia, and responsive or reduced-motion animation patterns.",
    "rawUrl": "https://raw.githubusercontent.com/greensock/gsap-skills/main/skills/gsap-core/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "motion",
      "frontend"
    ]
  },
  {
    "order": 404,
    "featuredRank": null,
    "id": "greensock/gsap-frameworks",
    "slug": "uiskills--greensock--gsap-frameworks",
    "name": "GSAP Frameworks",
    "owner": "greensock",
    "rawSlug": "gsap-frameworks",
    "description": "Official GSAP guidance for Vue, Nuxt, Svelte, and SvelteKit lifecycle setup, scoped selectors, and cleanup on unmount.",
    "rawUrl": "https://raw.githubusercontent.com/greensock/gsap-skills/main/skills/gsap-frameworks/SKILL.md",
    "primaryTopic": "frameworks",
    "primaryTopicName": "Frameworks",
    "topics": [
      "frameworks",
      "motion",
      "frontend"
    ]
  },
  {
    "order": 405,
    "featuredRank": null,
    "id": "greensock/gsap-performance",
    "slug": "uiskills--greensock--gsap-performance",
    "name": "GSAP Performance",
    "owner": "greensock",
    "rawSlug": "gsap-performance",
    "description": "Official GSAP performance guidance for compositor-friendly transforms, quickTo, stagger batching, and smooth 60fps animation.",
    "rawUrl": "https://raw.githubusercontent.com/greensock/gsap-skills/main/skills/gsap-performance/SKILL.md",
    "primaryTopic": "performance",
    "primaryTopicName": "Performance",
    "topics": [
      "performance",
      "motion",
      "frontend"
    ]
  },
  {
    "order": 406,
    "featuredRank": null,
    "id": "greensock/gsap-plugins",
    "slug": "uiskills--greensock--gsap-plugins",
    "name": "GSAP Plugins",
    "owner": "greensock",
    "rawSlug": "gsap-plugins",
    "description": "Official GSAP plugin guidance for Flip, Draggable, ScrollSmoother, SplitText, SVG tools, CustomEase, and gsap.registerPlugin() usage.",
    "rawUrl": "https://raw.githubusercontent.com/greensock/gsap-skills/main/skills/gsap-plugins/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "motion",
      "frontend"
    ]
  },
  {
    "order": 407,
    "featuredRank": null,
    "id": "greensock/gsap-react",
    "slug": "uiskills--greensock--gsap-react",
    "name": "GSAP React",
    "owner": "greensock",
    "rawSlug": "gsap-react",
    "description": "Official GSAP guidance for React and Next.js with useGSAP, refs, gsap.context(), contextSafe callbacks, and SSR-safe cleanup.",
    "rawUrl": "https://raw.githubusercontent.com/greensock/gsap-skills/main/skills/gsap-react/SKILL.md",
    "primaryTopic": "frameworks",
    "primaryTopicName": "Frameworks",
    "topics": [
      "frameworks",
      "motion",
      "frontend"
    ]
  },
  {
    "order": 408,
    "featuredRank": null,
    "id": "greensock/gsap-scrolltrigger",
    "slug": "uiskills--greensock--gsap-scrolltrigger",
    "name": "GSAP Scrolltrigger",
    "owner": "greensock",
    "rawSlug": "gsap-scrolltrigger",
    "description": "Official ScrollTrigger guidance for scroll-linked animation, pinning, scrub, batch triggers, and horizontal containerAnimation patterns.",
    "rawUrl": "https://raw.githubusercontent.com/greensock/gsap-skills/main/skills/gsap-scrolltrigger/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "motion",
      "frontend"
    ]
  },
  {
    "order": 409,
    "featuredRank": null,
    "id": "mengto/gsap-scrolltrigger-storytelling",
    "slug": "uiskills--mengto--gsap-scrolltrigger-storytelling",
    "name": "GSAP Scrolltrigger Storytelling",
    "owner": "mengto",
    "rawSlug": "gsap-scrolltrigger-storytelling",
    "description": "Use when building scroll-based storytelling sections with GSAP ScrollTrigger.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/gsap-scrolltrigger-storytelling/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "motion",
      "frontend"
    ]
  },
  {
    "order": 410,
    "featuredRank": null,
    "id": "greensock/gsap-timeline",
    "slug": "uiskills--greensock--gsap-timeline",
    "name": "GSAP Timeline",
    "owner": "greensock",
    "rawSlug": "gsap-timeline",
    "description": "Official GSAP timeline guidance for sequencing, position parameters, labels, nesting, and playback control with gsap.timeline().",
    "rawUrl": "https://raw.githubusercontent.com/greensock/gsap-skills/main/skills/gsap-timeline/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "frontend"
    ]
  },
  {
    "order": 411,
    "featuredRank": null,
    "id": "greensock/gsap-utils",
    "slug": "uiskills--greensock--gsap-utils",
    "name": "GSAP Utils",
    "owner": "greensock",
    "rawSlug": "gsap-utils",
    "description": "Official gsap.utils guidance for clamp, mapRange, snap, distribute, selector scoping, and other animation math helpers.",
    "rawUrl": "https://raw.githubusercontent.com/greensock/gsap-skills/main/skills/gsap-utils/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "frontend",
      "tooling"
    ]
  },
  {
    "order": 412,
    "featuredRank": null,
    "id": "iart-ai/gsap-web",
    "slug": "uiskills--iart-ai--gsap-web",
    "name": "GSAP Web",
    "owner": "iart-ai",
    "rawSlug": "gsap-web",
    "description": "GSAP guidance for code-driven web motion, including timelines, ScrollTrigger, SplitText, Flip, and smooth-scroll synchronization.",
    "rawUrl": "https://raw.githubusercontent.com/iart-ai/web-animation-skills/main/skills/gsap-web/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "motion",
      "frontend"
    ]
  },
  {
    "order": 413,
    "featuredRank": null,
    "id": "lucasmarkes/hairline-adopt",
    "slug": "uiskills--lucasmarkes--hairline-adopt",
    "name": "Hairline Adopt",
    "owner": "lucasmarkes",
    "rawSlug": "hairline-adopt",
    "description": "Use when someone has an SVG (an icon, a logo, an illustration) and wants it as a Hairline figure, or runs /hairline-adopt with a file. Reads the drawing, rebuilds its object as an isometric line figure on the engine of @lucasmarkes/hairline, and gives it a gesture that answers the pointer.",
    "rawUrl": "https://raw.githubusercontent.com/lucasmarkes/hairline/main/skills/hairline-adopt/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 414,
    "featuredRank": null,
    "id": "lucasmarkes/hairline-create",
    "slug": "uiskills--lucasmarkes--hairline-create",
    "name": "Hairline Create",
    "owner": "lucasmarkes",
    "rawSlug": "hairline-create",
    "description": "Create a new isometric Hairline line figure that answers the pointer, in the style of @lucasmarkes/hairline, as a self-contained HTML file.",
    "rawUrl": "https://raw.githubusercontent.com/lucasmarkes/hairline/main/skills/hairline-create/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 415,
    "featuredRank": null,
    "id": "nutlope/hallmark",
    "slug": "uiskills--nutlope--hallmark",
    "name": "Hallmark",
    "owner": "nutlope",
    "rawSlug": "hallmark",
    "description": "Design skill for websites and new pages that look designed, not generated. Use when the user asks to build or design something new, or names Hallmark. Never use it on an existing design unless the user names Hallmark, as in `/hallmark redesign <path>`.",
    "rawUrl": "https://raw.githubusercontent.com/nutlope/hallmark/main/skills/hallmark/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 416,
    "featuredRank": null,
    "id": "pbakaus/harden",
    "slug": "uiskills--pbakaus--harden",
    "name": "Harden",
    "owner": "pbakaus",
    "rawSlug": "harden",
    "description": "Make interfaces production-ready with robust empty states, edge cases, errors, onboarding, and i18n resilience.",
    "rawUrl": "https://raw.githubusercontent.com/pbakaus/impeccable/main/skill/reference/harden.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend",
      "testing"
    ]
  },
  {
    "order": 417,
    "featuredRank": null,
    "id": "mengto/high-contrast-skeuomorphic-clean",
    "slug": "uiskills--mengto--high-contrast-skeuomorphic-clean",
    "name": "High Contrast Skeuomorphic Clean",
    "owner": "mengto",
    "rawSlug": "high-contrast-skeuomorphic-clean",
    "description": "Create a high-contrast clean skeuomorphic design system with molded dark surfaces, crisp light separation, tactile inset depth, and restrained signal accents.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/high-contrast-skeuomorphic-clean/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 418,
    "featuredRank": null,
    "id": "leonxlnx/soft-skill",
    "slug": "uiskills--leonxlnx--soft-skill",
    "name": "Soft Skill",
    "owner": "leonxlnx",
    "rawSlug": "soft-skill",
    "description": "High-end visual design guidance for premium typography, spacing, depth, and animation systems.",
    "rawUrl": "https://raw.githubusercontent.com/Leonxlnx/taste-skill-classics/main/skills/soft-skill/SKILL.md",
    "primaryTopic": "visual",
    "primaryTopicName": "Visual",
    "topics": [
      "visual"
    ]
  },
  {
    "order": 419,
    "featuredRank": null,
    "id": "arla6ka/holo",
    "slug": "uiskills--arla6ka--holo",
    "name": "Holo",
    "owner": "arla6ka",
    "rawSlug": "holo",
    "description": "Builds a holographic card in CSS 3D in which an identity card tilts toward the pointer, a stack of rainbow foil layers above the print slides by parallax and arrives a beat after the card, a glare and sheen follow the light, and the picture tile is a hard duotone that flips its polarity past a certain tilt, in ten foil materials. Use when someone asks for a holo or holographic card, a foil effect, a tilting 3D card, a trading-card shine, an ID or membership card, or iridescent CSS.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/holo/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 420,
    "featuredRank": null,
    "id": "mengto/horizontal-scroll-scenes",
    "slug": "uiskills--mengto--horizontal-scroll-scenes",
    "name": "Horizontal Scroll Scenes",
    "owner": "mengto",
    "rawSlug": "horizontal-scroll-scenes",
    "description": "Build scene-by-scene chapters that advance left to right on one fixed stage while the user scrolls vertically, with native scroll as the only input. One pure function turns scrollY into scene, dwell and move, so forward, reverse, scrollbar drags, fast skips and reload at depth all land on the right frame. Covers dwell versus transition budgets, a burn-wipe or pan between scenes, chapter index and progress UI, glide-to-scene links that skip intermediate scenes, keyboard and reduced-motion behaviour. Use for horizontal scrollytelling, multi-scene product tours, \"scroll down to travel sideways\", chapter carousels driven by the wheel, or any piece where a wheel-jacked slider keeps breaking on touch, keys, refresh or back.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/horizontal-scroll-scenes/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 421,
    "featuredRank": null,
    "id": "mengto/hover-particle-dissolve",
    "slug": "uiskills--mengto--hover-particle-dissolve",
    "name": "Hover Particle Dissolve",
    "owner": "mengto",
    "rawSlug": "hover-particle-dissolve",
    "description": "Break a hovered 3D surface into grains around the pointer hit, then reassemble it.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/hover-particle-dissolve/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "motion",
      "3d"
    ]
  },
  {
    "order": 422,
    "featuredRank": null,
    "id": "arla6ka/hover-video",
    "slug": "uiskills--arla6ka--hover-video",
    "name": "Hover Video",
    "owner": "arla6ka",
    "rawSlug": "hover-video",
    "description": "Builds a React hover-video button, a pill that on hover hides and plays a short transparent clip of its own label turning into puffy, glossy 3D letters, rewinding a reversed clip from the same point on leave, with a springy playback rate, a slight lean toward the pointer and a press pop. Use when someone asks for a video hover effect on a button, an inflating or 3D text button, a playful microinteraction, a generated-video button, or a call to action that animates on hover.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/hover-video/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 423,
    "featuredRank": null,
    "id": "mengto/html-demo",
    "slug": "uiskills--mengto--html-demo",
    "name": "HTML Demo",
    "owner": "mengto",
    "rawSlug": "html-demo",
    "description": "Show an app working on a web page by drawing it live in HTML instead of recording it. A Mac-style window plays the app step by step, and every frame is a pure function of one clock, View(t), drawn on a fixed 1200 × 750 stage that one CSS scale fits to any width. The pointer is scripted, labels and pictures come from the real app, a steps bar sits under the window, it plays only while on screen, and reduced motion gets designed end frames. Use when someone wants a product demo, an animated app window or hero, a feature walkthrough, \"the UI animated and simulated in HTML\", \"like a screen recording but HTML\", an interactive product tour on a landing or download page, or wants to replace screen recordings, GIFs or MP4s of their UI with crisp live HTML. Also use to build many such windows at once with helper agents, or to scrub, freeze and screenshot them.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/html-demo/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 424,
    "featuredRank": null,
    "id": "mengto/html-explainer-video",
    "slug": "uiskills--mengto--html-explainer-video",
    "name": "HTML Explainer Video",
    "owner": "mengto",
    "rawSlug": "html-explainer-video",
    "description": "Turn a product, a feature or an idea into a finished one-minute explainer video in any look: a script (hook, benefit, quick tutorial, try it), a voice whose words are the clock, HTML scenes drawn from that one clock and rendered frame by frame at 2×, and an edit in Fil's video editor over MCP with captions, music, sound effects and chapters. The look is an input, read from the person's site or a named style, so the same film can wear any type, colour, corners and motion. The shape is an input (4:3, 16:9, 1:1, 9:16). No camera by default: a voice-led film whose scenes fill the frame; ask for a camera and it adds record slots, layouts by keyframes and a teleprompter. Use when someone wants an explainer, a feature video, a product walkthrough, an onboarding video, a how-it-works video or a launch video, wants one in their own brand, or wants it without filming anything.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/media/html-explainer-video/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "video"
    ]
  },
  {
    "order": 425,
    "featuredRank": null,
    "id": "mengto/html-reel",
    "slug": "uiskills--mengto--html-reel",
    "name": "HTML Reel",
    "owner": "mengto",
    "rawSlug": "html-reel",
    "description": "Turn a tweet, a video, a YouTube video or a landing page into a 9:16 reel (Instagram Reels, TikTok, Shorts) that says what the source says and looks like it, with every cut on a word. Read the source (its words, its media, its measured fonts and colours), pick a structure (a promo, a showcase, \"found this\", an explainer, before and after), write the script in the creator's voice from the source's own facts, make the voice with timestamps (their cloned ElevenLabs voice), then build the picture from HTML scenes drawn from one clock (window.__frame(t)) in the source's look, opening on its cover (the hook's best moment as the first frame), its demo video framed and cut to words, and assemble it in Fil's video editor over MCP. The creator is in it from the first draft as a placeholder in the camera layouts (a backlit studio silhouette) (full frame, a bubble, half the frame), swapped for their phone takes when they record, and everything retimed to their own words by word anchors, t = W(τ); a reel can also be faceless. Use when someone wants a reel, a short or a vertical video from a post, a thread, a launch, a landing page, a demo video or a YouTube video, \"a reel like this one\", or a talking-head promo cut to their own delivery.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/media/html-reel/SKILL.md",
    "primaryTopic": "video",
    "primaryTopicName": "Video",
    "topics": [
      "video",
      "visual"
    ]
  },
  {
    "order": 426,
    "featuredRank": null,
    "id": "mengto/html-to-interaction-prompts",
    "slug": "uiskills--mengto--html-to-interaction-prompts",
    "name": "HTML To Interaction Prompts",
    "owner": "mengto",
    "rawSlug": "html-to-interaction-prompts",
    "description": "Convert a supplied HTML page or generated HTML reference into a screenshot-backed article containing multiple reusable interaction prompts. Use when the user provides an HTML file, exported page, generated-page.html, or local/live reference and asks to extract animation/interactions, create prompts, capture screenshots for each prompt, add them to an article, or commit the resulting article/assets.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/codex/html-to-interaction-prompts/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 427,
    "featuredRank": null,
    "id": "petergyang/human-review",
    "slug": "uiskills--petergyang--human-review",
    "name": "Human Review",
    "owner": "petergyang",
    "rawSlug": "human-review",
    "description": "Open HTML, Markdown, or localhost pages in the browser so the user can edit text directly, leave anchored comments, and send all feedback back in one batch.",
    "rawUrl": "https://raw.githubusercontent.com/petergyang/human-review/main/src/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "tooling"
    ]
  },
  {
    "order": 428,
    "featuredRank": null,
    "id": "aashaexo/humanize",
    "slug": "uiskills--aashaexo--humanize",
    "name": "Humanize",
    "owner": "aashaexo",
    "rawSlug": "humanize",
    "description": "Remove signs of AI-generated writing from prose and audit docs folders for slop across content, language, style, and rhetoric.",
    "rawUrl": "https://raw.githubusercontent.com/aashaexo/soundshuman/main/SKILL.md",
    "primaryTopic": "tooling",
    "primaryTopicName": "Tooling",
    "topics": [
      "tooling"
    ]
  },
  {
    "order": 429,
    "featuredRank": null,
    "id": "aboudjem/humanizer",
    "slug": "uiskills--aboudjem--humanizer",
    "name": "Humanizer",
    "owner": "aboudjem",
    "rawSlug": "humanizer",
    "description": "Detect 53 AI writing patterns and rewrite text in five voice profiles, with optional scoring and in-place Markdown editing.",
    "rawUrl": "https://raw.githubusercontent.com/Aboudjem/humanizer-skill/main/skills/humanizer/SKILL.md",
    "primaryTopic": "tooling",
    "primaryTopicName": "Tooling",
    "topics": [
      "tooling"
    ]
  },
  {
    "order": 430,
    "featuredRank": null,
    "id": "blader/humanizer",
    "slug": "uiskills--blader--humanizer",
    "name": "Humanizer",
    "owner": "blader",
    "rawSlug": "humanizer",
    "description": "Rewrite AI-sounding text so it reads naturally without changing meaning, based on Wikipedia's signs of AI writing.",
    "rawUrl": "https://raw.githubusercontent.com/blader/humanizer/main/SKILL.md",
    "primaryTopic": "tooling",
    "primaryTopicName": "Tooling",
    "topics": [
      "tooling"
    ]
  },
  {
    "order": 431,
    "featuredRank": null,
    "id": "heygen-com/hyperframes",
    "slug": "uiskills--heygen-com--hyperframes",
    "name": "Hyperframes",
    "owner": "heygen-com",
    "rawSlug": "hyperframes",
    "description": "Entry point for creating, editing, animating, or rendering video and motion graphics with HyperFrames HTML compositions.",
    "rawUrl": "https://raw.githubusercontent.com/heygen-com/hyperframes/main/skills/hyperframes/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "frontend",
      "video"
    ]
  },
  {
    "order": 432,
    "featuredRank": null,
    "id": "heygen-com/hyperframes-cli",
    "slug": "uiskills--heygen-com--hyperframes-cli",
    "name": "Hyperframes Cli",
    "owner": "heygen-com",
    "rawSlug": "hyperframes-cli",
    "description": "Use the HyperFrames CLI development loop: init, add, catalog, capture, lint, check, snapshot, compare, grade-compare, preview, play, present, beats, keyframes, single or batch render, publish, cloud, cloudrun, feedback, lambda, doctor, browser, info, upgrade, skills, compositions, timeline, history, clean, docs, benchmark, telemetry, transcribe, auth, tts, and remove-background. Also use when diagnosing build or render failures. validate, inspect, and layout are deprecated aliases; use check. Covers local, HeyGen-hosted cloud, AWS Lambda, and Google Cloud Run rendering.",
    "rawUrl": "https://raw.githubusercontent.com/heygen-com/hyperframes/main/skills/hyperframes-cli/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "video"
    ]
  },
  {
    "order": 433,
    "featuredRank": null,
    "id": "heygen-com/hyperframes-registry",
    "slug": "uiskills--heygen-com--hyperframes-registry",
    "name": "Hyperframes Registry",
    "owner": "heygen-com",
    "rawSlug": "hyperframes-registry",
    "description": "Search, install, and wire registry blocks and components into HyperFrames compositions. Use BEFORE hand-building any named visual — whenever a brief, a user, or a storyboard names a look, effect, treatment, or transition such as CRT scanlines, glitch, chromatic aberration, film grain, a shimmer sweep, a chart, a code or terminal window, a map, or a confetti burst — because roughly 400 hosted items already cover many of them and the search ranks all of them with nothing installed, no project, and no account. Also use when running hyperframes add or hyperframes catalog, installing one item or every block matching a tag, wiring an installed item into index.html, or working with hyperframes.json. Covers discovery, install locations, block sub-composition wiring, component snippet merging, and authoring a new block or component to contribute upstream (idea → scaffold → validate → PR).",
    "rawUrl": "https://raw.githubusercontent.com/heygen-com/hyperframes/main/skills/hyperframes-registry/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "video"
    ]
  },
  {
    "order": 434,
    "featuredRank": null,
    "id": "ayghri/i-have-adhd",
    "slug": "uiskills--ayghri--i-have-adhd",
    "name": "I Have Adhd",
    "owner": "ayghri",
    "rawSlug": "i-have-adhd",
    "description": "Shape output for a reader with ADHD by leading with the next action, numbering steps, suppressing tangents, and making progress visible.",
    "rawUrl": "https://raw.githubusercontent.com/ayghri/i-have-adhd/main/skills/i-have-adhd/SKILL.md",
    "primaryTopic": "tooling",
    "primaryTopicName": "Tooling",
    "topics": [
      "tooling"
    ]
  },
  {
    "order": 435,
    "featuredRank": null,
    "id": "mengto/ice-frost-skill-vfx",
    "slug": "uiskills--mengto--ice-frost-skill-vfx",
    "name": "Ice Frost Skill Vfx",
    "owner": "mengto",
    "rawSlug": "ice-frost-skill-vfx",
    "description": "Build the effects of an ice and frost skill as one visual language in Three.js. Frost that grows like real frost, not a painted fern: a dendritic tree grown on the CPU from a seed point, stems racing outward with barbs and sub-barbs that compete for space in one time-ordered queue, side branches leaned toward their tips, baked into a distance field so the shader draws hairline feathers growing out from the seed with a bright tip, rime, crystal glints and a contact shadow. Faceted ice spikes built from half-spaces and ray-traced against their own planes (Snell, Fresnel, total internal reflection, Beer-Lambert blue, trapped bubbles, a fracture network, frosted edges) that erupt along the frost line, crack along visible planes and shatter into convex pieces that tumble, land on a face and rest, with snow lumps and ice chips settled into the crust. A low freezing mist marched as wind-stretched banks that churn in place and part around the ice, a blizzard column of powder on helical strands with a fibrous veil, glinting diamond dust, and a scanned snow floor with dunes, broken crust, a raking moon with self-shadow and two populations of glints. Use for ice or frost skills, frost novas, ice spikes or walls, glacial eruptions, shattering ice, blizzards, snow devils, freezing mist, frozen ground, \"ice and frost\", \"frost creep\", \"ice shards\", \"realistic ice\" or \"skill effects only\". Includes two reusable modules and a five-beat demo on a scanned CC0 snow floor with a failure-mode switch.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-combat/ice-frost-skill-vfx/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "visual"
    ]
  },
  {
    "order": 436,
    "featuredRank": null,
    "id": "raphaelsalaja/icons",
    "slug": "uiskills--raphaelsalaja--icons",
    "name": "Icons",
    "owner": "raphaelsalaja",
    "rawSlug": "icons",
    "description": "Draw missing icons in the set's existing style, built so they can morph, and show the set on one sheet.",
    "rawUrl": "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/icons/SKILL.md",
    "primaryTopic": "visual",
    "primaryTopicName": "Visual",
    "topics": [
      "visual"
    ]
  },
  {
    "order": 437,
    "featuredRank": null,
    "id": "raphaelsalaja/iconset",
    "slug": "uiskills--raphaelsalaja--iconset",
    "name": "Iconset",
    "owner": "raphaelsalaja",
    "rawSlug": "iconset",
    "description": "Redraw an icon library from references, a chosen style, and shared parts.",
    "rawUrl": "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/iconset/SKILL.md",
    "primaryTopic": "visual",
    "primaryTopicName": "Visual",
    "topics": [
      "visual"
    ]
  },
  {
    "order": 438,
    "featuredRank": null,
    "id": "mengto/illustration-bold-pop",
    "slug": "uiskills--mengto--illustration-bold-pop",
    "name": "Illustration Bold Pop",
    "owner": "mengto",
    "rawSlug": "illustration-bold-pop",
    "description": "Draws hand-authored SVG spot illustrations in a bold pop-geometric style for design and coding scenes. Identifying traits: a thick navy outline on every shape, solid navy extrusions that always step down-right, saturated flat fills (hot pink, lemon, aqua, violet, mint, lime) textured with navy hatching and dots, and a dense overlapping cluster of chunky props (browser windows, pinwheel tiles, iso cubes, lightning bolts) around one slim cartoon character. Covers palette, line weights, extrusion and union-outline techniques, a JS helper for the repeated marks, characters and hands, composition and a render-and-critique loop. Use when someone asks for bold pop, pop geometric, retro pop, memphis-style, navy-outline, chunky outlined or loud colourful illustrations, or for empty states, onboarding, 404 or error pages, blog headers, feature spots and marketing cards in that look.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/illustration/illustration-bold-pop/SKILL.md",
    "primaryTopic": "visual",
    "primaryTopicName": "Visual",
    "topics": [
      "visual"
    ]
  },
  {
    "order": 439,
    "featuredRank": null,
    "id": "mengto/illustration-flat",
    "slug": "uiskills--mengto--illustration-flat",
    "name": "Illustration Flat",
    "owner": "mengto",
    "rawSlug": "illustration-flat",
    "description": "Draws flat vector illustrations as SVG cards (480x360): slim, long-limbed people acting out one design or coding moment with one hero prop. Identified by no outlines on big shapes, thin white fold strokes as the only shading, navy only for hair, sneakers and a few hairlines, small heads (about 1:7) with big hands and white sneakers, and sparse floating confetti with no ground line, in lavender, indigo, sunshine yellow, coral and mint. Covers the measured palette, stroke numbers, character construction (tapered limbs, separated fingers, thumb side), poses, props, composition and a tested parts kit. Use when asked for flat illustrations, flat vector people, outline-free or no-outline characters, modern or corporate flat art, empty states, onboarding screens, 404 or error pages, coming-soon pages, blog headers, feature spots or marketing cards.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/illustration/illustration-flat/SKILL.md",
    "primaryTopic": "visual",
    "primaryTopicName": "Visual",
    "topics": [
      "visual"
    ]
  },
  {
    "order": 440,
    "featuredRank": null,
    "id": "mengto/illustration-flat-with-black",
    "slug": "uiskills--mengto--illustration-flat-with-black",
    "name": "Illustration Flat With Black",
    "owner": "mengto",
    "rawSlug": "illustration-flat-with-black",
    "description": "Draws flat vector spot illustrations of tall, long-legged people doing design and coding things, with solid black as a main colour. Traits: no outlines on coloured fills; black as big solid shapes (hair, trousers, shoes, devices) and as thin detail lines; denim blue, leaf green, sun yellow and tomato red on cream skin; dot eyes, round glasses and blush; big shoes on one thin black ground line; two stars and two plus-sparkles as the only decor. Covers palette, line weights, characters, heads, hands, props, composition and a parts helper for limbs, shoes, heads, hands and paper props. Use when someone asks for flat illustration with black, flat people or character illustration, friendly product or SaaS illustration, or art for empty states, onboarding, 404 and error pages, blog headers, feature spots, marketing cards or app screens in this style.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/illustration/illustration-flat-with-black/SKILL.md",
    "primaryTopic": "visual",
    "primaryTopicName": "Visual",
    "topics": [
      "visual"
    ]
  },
  {
    "order": 441,
    "featuredRank": null,
    "id": "mengto/illustration-framed-panel",
    "slug": "uiskills--mengto--illustration-framed-panel",
    "name": "Illustration Framed Panel",
    "owner": "mengto",
    "rawSlug": "illustration-framed-panel",
    "description": "Draws original design-and-coding scenes as SVG cards (480x360) in a framed-panel cartoon style. Identifying traits are a soft pastel card with a periwinkle-violet panel framed in thin navy, outline-only clouds and a pale lavender floor band with dashes inside it; L-shaped corner brackets outside two corners; white speech bubbles, UI cards and bushes that break out over the frame edge; and a semi-real character with a thin navy outline (1.25 px), muted flat fills, navy hair with violet highlights, blush and short paired hatch marks. Covers people working with laptops, screens, UI parts and devices. Use when someone asks for a framed panel, window-frame or picture-frame illustration, pastel violet cartoon, outlined flat character scene, empty-state, onboarding or 404 art, a blog header, a feature spot, a support, about or team page illustration, or a marketing card with a person.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/illustration/illustration-framed-panel/SKILL.md",
    "primaryTopic": "visual",
    "primaryTopicName": "Visual",
    "topics": [
      "visual"
    ]
  },
  {
    "order": 442,
    "featuredRank": null,
    "id": "mengto/illustration-grainy-gouache",
    "slug": "uiskills--mengto--illustration-grainy-gouache",
    "name": "Illustration Grainy Gouache",
    "owner": "mengto",
    "rawSlug": "illustration-grainy-gouache",
    "description": "Draws original cosy animal scenes as hand-authored SVG cards (480x360) in a grainy gouache, risograph-like style. Identifying traits are flat shapes with no outlines on a hot-pink card; soft 3-4 stop gradient shading on every rounded form, darker toward edges and base; a fine dark multiply grain that gathers at each shape's edges; a chalky purple-pink shadow pooled under the group; and big glossy eyes with cream star highlights, framed by grained autumn leaves and sparse cream sparkles. It covers design and coding moments with one cute animal at a laptop, monitor, desk, window, mug or book stack. Use when someone asks for grainy, gouache, riso, risograph, textured, cosy, cozy, autumn, hygge, storybook or children's-book style animal art, or for an empty state, onboarding step, 404 page, blog header, feature spot or marketing card with a warm handmade feel.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/illustration/illustration-grainy-gouache/SKILL.md",
    "primaryTopic": "visual",
    "primaryTopicName": "Visual",
    "topics": [
      "visual"
    ]
  },
  {
    "order": 443,
    "featuredRank": null,
    "id": "mengto/illustration-halftone-line",
    "slug": "uiskills--mengto--illustration-halftone-line",
    "name": "Illustration Halftone Line",
    "owner": "mengto",
    "rawSlug": "illustration-halftone-line",
    "description": "Draws hand-authored SVG spot illustrations in a halftone line style for design and coding scenes. Identifying traits are a confident black line with a slight hand wobble and contours left open, grey tones made only of fine halftone dots clipped to shapes, a few solid black masses (hair, leaves, a bag, a black tee), warm off-white paper and no colour at all. Covers the two-ink palette, line weights, the open-contour and stipple techniques, a seeded compiler that turns tone tags into dot fills, rubbery long-limbed characters and expressive hands, doodles, floor pools and a render-and-critique loop. Use when someone asks for halftone, stipple, dotted, risograph-like, newsprint, black-and-white, monochrome line, editorial line or zine-style illustrations, or for empty states, onboarding, 404 pages, blog headers, feature spots and marketing cards in that look.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/illustration/illustration-halftone-line/SKILL.md",
    "primaryTopic": "visual",
    "primaryTopicName": "Visual",
    "topics": [
      "visual"
    ]
  },
  {
    "order": 444,
    "featuredRank": null,
    "id": "mengto/illustration-ink-sketch",
    "slug": "uiskills--mengto--illustration-ink-sketch",
    "name": "Illustration Ink Sketch",
    "owner": "mengto",
    "rawSlug": "illustration-ink-sketch",
    "description": "Draws hand-inked cartoon critters and living objects as SVG cards (480x360), each acting out a coding or design idea. Identified by thick black brush-pen outlines that swell and taper and break into separate strokes, loose marker-and-watercolour fills that slip past the line, diagonal hatching instead of solid shadow, huge googly eyes with two specular dots, and stray ink hairs and flecks, in tomato red, leaf green, sunflower yellow, sky blue and teal on white. Covers palette, brush numbers, mascot construction (eyes, blush, mouths, 3-finger hands), props, ground patches and a tested, seeded brush kit. Use when asked for ink sketch, hand-drawn, brush pen, sketchy, doodle, marker or watercolour-cartoon illustrations, googly-eyed mascots or critters, playful empty states, onboarding, 404 or error pages, loading states, blog headers, feature spots or marketing cards.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/illustration/illustration-ink-sketch/SKILL.md",
    "primaryTopic": "visual",
    "primaryTopicName": "Visual",
    "topics": [
      "visual"
    ]
  },
  {
    "order": 445,
    "featuredRank": null,
    "id": "mengto/illustration-isometric-mono",
    "slug": "uiskills--mengto--illustration-isometric-mono",
    "name": "Illustration Isometric Mono",
    "owner": "mengto",
    "rawSlug": "illustration-isometric-mono",
    "description": "Draws true-isometric diorama illustrations of developer and design workspaces in one green ramp, generated as SVG with a bundled scene kit. Traits: one rounded off-white slab with a faceted bevelled edge; every face filled by the way it faces (top lightest, right darkest) from five greens; 0.9 deep-green outlines on every edge; dense fine repeated detail (rack units, ribs, vents, keys, code lines); soft green shadows and glows on the slab. Covers projection, shading, line weights, object vocabulary, layout and the iso.mjs kit (racks, databases, laptops, containers, cards, badges, books, plants, cables, status tower). Use when someone asks for isometric illustration, an iso scene, 2.5D tech art, monochrome or green isometric art, a server room, dev stack or cloud picture, or art for empty states, onboarding, 404 pages, blog headers, feature spots or marketing cards in this style.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/illustration/illustration-isometric-mono/SKILL.md",
    "primaryTopic": "visual",
    "primaryTopicName": "Visual",
    "topics": [
      "visual"
    ]
  },
  {
    "order": 446,
    "featuredRank": 17,
    "id": "mengto/illustration-isometric-v2",
    "slug": "uiskills--mengto--illustration-isometric-v2",
    "name": "Illustration Isometric V2",
    "owner": "mengto",
    "rawSlug": "illustration-isometric-v2",
    "description": "Draw isometric technical cutaways of real mechanisms for articles and product explainers, with fine lines and a single working color.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/illustration/illustration-isometric-v2/SKILL.md",
    "primaryTopic": "visual",
    "primaryTopicName": "Visual",
    "topics": [
      "visual"
    ]
  },
  {
    "order": 447,
    "featuredRank": null,
    "id": "mengto/illustration-line-interior",
    "slug": "uiskills--mengto--illustration-line-interior",
    "name": "Illustration Line Interior",
    "owner": "mengto",
    "rawSlug": "illustration-line-interior",
    "description": "Draws original hand-written SVG spot scenes in the Line interior style, wide airy rooms or terraces where slim, realistic people do design and coding work. A thin uniform indigo outline (1.4 px at 480 wide) runs around mostly white fills. Sparse flat accents (teal, sage, coral, mustard, lavender, peach wood) cover under 7% of the card. Pale lavender 1 px background decor (brick clusters, pendant lamps, framed posters) sits behind, and a long floor line with end dashes runs under it all. Covers the palette, line weights, heads and hands from a parts toolkit, composition and a render-critique loop. Use when asked for line-art, thin-line or outline illustrations, indigo line art, office, desk, home-workspace, remote-work or team scenes, or interior spot illustrations for empty states, onboarding screens, 404 pages, blog headers, feature spots, landing sections or marketing cards.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/illustration/illustration-line-interior/SKILL.md",
    "primaryTopic": "visual",
    "primaryTopicName": "Visual",
    "topics": [
      "visual"
    ]
  },
  {
    "order": 448,
    "featuredRank": null,
    "id": "mengto/illustration-one-line",
    "slug": "uiskills--mengto--illustration-one-line",
    "name": "Illustration One Line",
    "owner": "mengto",
    "rawSlug": "illustration-one-line",
    "description": "Draws original hand-written SVG spot illustrations in the One-line style, joyful action figures doing design and coding work. One continuous uniform black line (2.3 px at 480 wide) loops and doubles back to draw the whole figure. Flat coral, periwinkle and white patches sit behind the line, wobbly and deliberately knocked 2–6 px out of register like a misprinted riso. Tops carry coral stripe lines, and there is no ground plane, only a squiggle, a curl or a few speed strokes, all on warm beige paper. Covers the palette, a route-building toolkit (tube limbs, hand and shoe loops, wobble patches, masks), poses, composition and a render-critique loop. Use when asked for one-line, single-line, continuous-line, misregistered, riso-style or playful doodle illustrations, for empty states, onboarding, 404 pages, blog headers, feature spots, launch announcements or marketing cards.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/illustration/illustration-one-line/SKILL.md",
    "primaryTopic": "visual",
    "primaryTopicName": "Visual",
    "topics": [
      "visual"
    ]
  },
  {
    "order": 449,
    "featuredRank": null,
    "id": "mengto/illustration-outlined-cartoon",
    "slug": "uiskills--mengto--illustration-outlined-cartoon",
    "name": "Illustration Outlined Cartoon",
    "owner": "mengto",
    "rawSlug": "illustration-outlined-cartoon",
    "description": "Draws original hand-authored SVG spot illustrations in an outlined cartoon style for design and coding subjects. Identifying traits: a warm near-black ink outline on every flat fill in three weights (2.5 / 2 / 1.5 px), tapered ink slivers for folds, brows and finger splits, big-headed characters with huge white eyes, thick brows, open smiles and pink blush, blob hair with white highlight dashes, and a small decor set of \"+\" sparkle crosses, outline rings, squares and coloured dots on a transparent card. Covers one character with one hero prop, gripping and holding hands, sneakers, clothing folds and UI props. Use when someone asks for an outlined, inked, comic, sticker or doodle-style cartoon, a friendly character or mascot, or a spot illustration for an empty state, onboarding, 404 or error page, success state, blog header, feature spot or marketing card.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/illustration/illustration-outlined-cartoon/SKILL.md",
    "primaryTopic": "visual",
    "primaryTopicName": "Visual",
    "topics": [
      "visual"
    ]
  },
  {
    "order": 450,
    "featuredRank": null,
    "id": "mengto/illustration-teal-spot",
    "slug": "uiskills--mengto--illustration-teal-spot",
    "name": "Illustration Teal Spot",
    "owner": "mengto",
    "rawSlug": "illustration-teal-spot",
    "description": "Draws original spot illustrations of one hero object as SVG cards (480x360) in a teal-on-white style. Identifying traits are a single object in a fixed oblique 3/4 view showing top, front and right faces; white main faces with teal only on side faces and accents; thin dark-teal outlines on every edge; a hard, unblurred deep-teal drop shadow pushed down-right; and two to four small floating extras (coins, tilted UI cards, badges) with their own hard shadows, plus 4-point sparkles. No people. Covers design and coding concepts as objects: keyboards, databases, git graphs, inboxes, devices. Use when someone asks for a teal spot, teal icon illustration, isometric spot object, 3D line spot, empty-state art, onboarding step art, a 404 or error spot, a feature spot, a blog header object, a marketing card or a product icon scene in teal, mint or green-teal.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/illustration/illustration-teal-spot/SKILL.md",
    "primaryTopic": "visual",
    "primaryTopicName": "Visual",
    "topics": [
      "visual"
    ]
  },
  {
    "order": 451,
    "featuredRank": null,
    "id": "mengto/illustration-two-colour-brush",
    "slug": "uiskills--mengto--illustration-two-colour-brush",
    "name": "Illustration Two Colour Brush",
    "owner": "mengto",
    "rawSlug": "illustration-two-colour-brush",
    "description": "Draws original design and coding scenes as hand-authored SVG cards (480x360) in a two-colour brush-marker style. Identifying traits: thick wobbly black marker lines with blobby ends, built as filled ribbons; one second ink, mint green, in flat blocks that slip 2-10 px off the line like a misregistered print; solid black hair, trousers and shoes with mint highlight dashes; and a crinkly squiggle camo on cream areas, all on warm cream paper. Characters are chunky, with profile heads, big noses, dot eyes, big hands and feet. It covers people coding, thinking, carrying and resting with laptops, mugs, chairs and rubber ducks. Use when someone asks for brush, marker, felt-tip, two-colour, duotone, riso-print, zine, mint-and-black or doodle illustrations, or for empty states, onboarding, 404 pages, blog headers, feature spots or marketing cards with a bold hand-made look.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/illustration/illustration-two-colour-brush/SKILL.md",
    "primaryTopic": "visual",
    "primaryTopicName": "Visual",
    "topics": [
      "visual"
    ]
  },
  {
    "order": 452,
    "featuredRank": null,
    "id": "mengto/illustration-vintage-emblem",
    "slug": "uiskills--mengto--illustration-vintage-emblem",
    "name": "Illustration Vintage Emblem",
    "owner": "mengto",
    "rawSlug": "illustration-vintage-emblem",
    "description": "Draws original hand-authored SVG badge illustrations in a vintage emblem style for design and coding subjects. Identifying traits: a seven-colour screen-print palette (green-black ink, cream, terracotta, sand, tan, pale, a touch of teal) with no gradients; one chunky hero object in thick 3.6 px ink outlines, shaded with woodcut gouges and lit with pale streaks; a terracotta sun disc behind it, cut free by a 7.5 px cream keyline; a hard horizontal edge slicing the scene into a dark splash band with cream droplets punched out; a heavy condensed wordmark over a letterspaced serif tagline. Covers lockups, hero objects, gulls, splash bands and lettering. Use when someone asks for a vintage emblem, retro badge, crest, logo-style, screen-print, poster, sticker, patch or merch-style illustration, or a badge card for a team, event, release, empty state, 404 page, blog header or marketing card.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/illustration/illustration-vintage-emblem/SKILL.md",
    "primaryTopic": "visual",
    "primaryTopicName": "Visual",
    "topics": [
      "visual"
    ]
  },
  {
    "order": 453,
    "featuredRank": null,
    "id": "mengto/image-first-grid-layout",
    "slug": "uiskills--mengto--image-first-grid-layout",
    "name": "Image First Grid Layout",
    "owner": "mengto",
    "rawSlug": "image-first-grid-layout",
    "description": "Create an image-led grid design system with full-bleed photography, structural guide lines, anchored content blocks, and restrained technical overlays.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/image-first-grid-layout/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 454,
    "featuredRank": null,
    "id": "arla6ka/image-galaxy",
    "slug": "uiskills--arla6ka--image-galaxy",
    "name": "Image Galaxy",
    "owner": "arla6ka",
    "rawSlug": "image-galaxy",
    "description": "Builds a DOM and CSS 3D image field in which small square photographs drift vertically forever under one perspective, each at its own depth and parallax speed, scaling up as they descend, fading with depth and wrapping from one edge to the other, fed by page scroll and a drag. Use when someone asks for floating images, a parallax photo field, a drifting gallery background, an infinite image stream, or a depth field of thumbnails.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/image-galaxy/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 455,
    "featuredRank": null,
    "id": "arla6ka/image-sphere",
    "slug": "uiskills--arla6ka--image-sphere",
    "name": "Image Sphere",
    "owner": "arla6ka",
    "rawSlug": "image-sphere",
    "description": "Builds a three.js image sphere in which photos sit as camera-facing planes scattered over an invisible sphere that drifts on its own, spins with flick momentum when dragged, enlarges the photo under the pointer and glides a clicked photo to the centre as a lightbox while the rest dim. Use when someone asks for a 3D image sphere, a spinning photo globe, a draggable gallery in three.js, an orbiting image cloud, or a billboard sprite gallery with a lightbox.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/image-sphere/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 456,
    "featuredRank": null,
    "id": "mengto/image-to-3d-character",
    "slug": "uiskills--mengto--image-to-3d-character",
    "name": "Image To 3D Character",
    "owner": "mengto",
    "rawSlug": "image-to-3d-character",
    "description": "Turn an approved character image into a textured, grounded, rigged character with an idle.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/image-to-3d-character/SKILL.md",
    "primaryTopic": "3d",
    "primaryTopicName": "3D",
    "topics": [
      "3d",
      "visual"
    ]
  },
  {
    "order": 457,
    "featuredRank": null,
    "id": "leonxlnx/image-to-code-skill",
    "slug": "uiskills--leonxlnx--image-to-code-skill",
    "name": "Image To Code Skill",
    "owner": "leonxlnx",
    "rawSlug": "image-to-code-skill",
    "description": "Elite website image-to-code skill for Codex. For visually important web tasks, it must first generate the design image(s) itself, deeply analyze them, then implement the website to match them as closely as possible. In Codex, it must prefer large, readable, section-specific images instead of tiny compressed boards, generate fresh standalone images for sections or detail views instead of cropping old ones, avoid lazy under-generation, avoid cards-inside-cards-inside-cards UI, and keep the hero clean, spacious, readable, and visible on a small laptop.",
    "rawUrl": "https://raw.githubusercontent.com/Leonxlnx/imagegen-skills/main/skills/image-to-code/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 458,
    "featuredRank": null,
    "id": "mengto/image-to-code",
    "slug": "uiskills--mengto--image-to-code",
    "name": "Image To Code",
    "owner": "mengto",
    "rawSlug": "image-to-code",
    "description": "Generate a design image, study it, and implement the page so the built site matches that image.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/image-to-code/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 459,
    "featuredRank": null,
    "id": "mengto/image-to-rigged-character",
    "slug": "uiskills--mengto--image-to-rigged-character",
    "name": "Image To Rigged Character",
    "owner": "mengto",
    "rawSlug": "image-to-rigged-character",
    "description": "Turn front and back character views into a textured rig that plays idle, walk, and run.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/image-to-rigged-character/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "3d"
    ]
  },
  {
    "order": 460,
    "featuredRank": null,
    "id": "leonxlnx/imagegen-frontend-mobile",
    "slug": "uiskills--leonxlnx--imagegen-frontend-mobile",
    "name": "Imagegen Frontend Mobile",
    "owner": "leonxlnx",
    "rawSlug": "imagegen-frontend-mobile",
    "description": "Elite mobile app image-generation skill for creating premium, app-native screen concepts and flows. Designed for iOS, Android, and cross-platform mobile products. Prioritizes clean hierarchy, comfortably readable text, strong multi-screen consistency, controlled color palettes, non-generic creative direction, textured surfaces, image-led composition, tasteful custom iconography, and clean phone mockup framing. By default, screens should be shown inside a subtle premium iPhone or similar phone mockup with a visible frame, while the main focus stays on the app content itself. This skill generates images only. It does not write code.",
    "rawUrl": "https://raw.githubusercontent.com/Leonxlnx/imagegen-skills/main/skills/imagegen-frontend-mobile/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 461,
    "featuredRank": null,
    "id": "leonxlnx/imagegen-frontend-web",
    "slug": "uiskills--leonxlnx--imagegen-frontend-web",
    "name": "Imagegen Frontend Web",
    "owner": "leonxlnx",
    "rawSlug": "imagegen-frontend-web",
    "description": "Elite frontend image-direction skill for generating premium, conversion-aware website design references. CRITICAL OUTPUT RULE — generate ONE separate horizontal image FOR EVERY section. A landing page with 8 sections produces 8 images. Never compress multiple sections into one image. Enforces composition variety (not always left-text / right-image), background-image freedom, varied CTAs, varied hero scales (giant / mid / mini minimalist), narrative concept spine, second-read moments, and a single consistent palette across all images. Optimized for landing pages, marketing sites, and product comps that developers or coding models can accurately recreate.",
    "rawUrl": "https://raw.githubusercontent.com/Leonxlnx/imagegen-skills/main/skills/imagegen-frontend-web/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 462,
    "featuredRank": 11,
    "id": "pbakaus/impeccable",
    "slug": "uiskills--pbakaus--impeccable",
    "name": "Impeccable",
    "owner": "pbakaus",
    "rawSlug": "impeccable",
    "description": "Flagship design skill for production-grade, anti-generic frontend interfaces with strong craft and consistency.",
    "rawUrl": "https://raw.githubusercontent.com/pbakaus/impeccable/main/skill/SKILL.src.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "visual"
    ]
  },
  {
    "order": 463,
    "featuredRank": null,
    "id": "mengto/implement-fog-of-war",
    "slug": "uiskills--mengto--implement-fog-of-war",
    "name": "Implement Fog Of War",
    "owner": "mengto",
    "rawSlug": "implement-fog-of-war",
    "description": "Implement, tune, debug, or validate soft wall-aware fog of war and gameplay perception in Three.js action games. Use for orthographic or isometric visibility masks, obstacle-aware line of sight, player and enemy vision ranges, hidden-enemy targeting rules, fog shader artifacts such as spokes or seams, mobile ray budgets, lifecycle and menu-state integration, and deterministic fog-of-war tests.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/codex/implement-fog-of-war/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 464,
    "featuredRank": 6,
    "id": "shadcn/improve",
    "slug": "uiskills--shadcn--improve",
    "name": "Improve",
    "owner": "shadcn",
    "rawSlug": "improve",
    "description": "Survey any codebase as a senior advisor and produce prioritized, self-contained implementation plans for OTHER models/agents to execute. Strictly read-only on source code — never implements, fixes, or refactors anything itself. Use when asked to audit a codebase, find improvement opportunities (bugs, security, performance, test coverage, tech debt, migrations, DX), suggest features or take the project next, or generate handoff plans for another agent to implement.",
    "rawUrl": "https://raw.githubusercontent.com/shadcn/improve/main/skills/improve/SKILL.md",
    "primaryTopic": "code-quality",
    "primaryTopicName": "Code Quality",
    "topics": [
      "code-quality",
      "architecture",
      "testing"
    ]
  },
  {
    "order": 465,
    "featuredRank": 4,
    "id": "emilkowalski/improve-animations",
    "slug": "uiskills--emilkowalski--improve-animations",
    "name": "Improve Animations",
    "owner": "emilkowalski",
    "rawSlug": "improve-animations",
    "description": "Survey a codebase's animation and motion code as a senior motion advisor, then produce prioritized audit and self-contained implementation plans. Read-only on source code - it plans improvements, it does not apply them. Use when the user asks to improve animations, audit motion, make an app feel better, or wants a roadmap of animation fixes rather than a review of a single diff.",
    "rawUrl": "https://raw.githubusercontent.com/emilkowalski/skills/main/skills/improve-animations/SKILL.md",
    "primaryTopic": "performance",
    "primaryTopicName": "Performance",
    "topics": [
      "performance",
      "motion",
      "testing"
    ]
  },
  {
    "order": 466,
    "featuredRank": null,
    "id": "humanlayer/improve-claude-md",
    "slug": "uiskills--humanlayer--improve-claude-md",
    "name": "Improve Claude Md",
    "owner": "humanlayer",
    "rawSlug": "improve-claude-md",
    "description": "Improve a CLAUDE.md file using `<important if>` blocks to improve instruction adherence and reduce ignored context.",
    "rawUrl": "https://raw.githubusercontent.com/humanlayer/skills/main/plugins/improve-claude-md/skills/improve-claude-md/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "tooling"
    ]
  },
  {
    "order": 467,
    "featuredRank": null,
    "id": "mattpocock/improve-codebase-architecture",
    "slug": "uiskills--mattpocock--improve-codebase-architecture",
    "name": "Improve Codebase Architecture",
    "owner": "mattpocock",
    "rawSlug": "improve-codebase-architecture",
    "description": "Scans a codebase for deepening opportunities and turns them into a prioritized visual report.",
    "rawUrl": "https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/improve-codebase-architecture/SKILL.md",
    "primaryTopic": "architecture",
    "primaryTopicName": "Architecture",
    "topics": [
      "architecture",
      "systems",
      "testing"
    ]
  },
  {
    "order": 468,
    "featuredRank": 5,
    "id": "millionco/improve-react",
    "slug": "uiskills--millionco--improve-react",
    "name": "Improve React",
    "owner": "millionco",
    "rawSlug": "improve-react",
    "description": "Survey a React codebase using React Doctor's findings, then produce prioritized audits and self-contained implementation plans without modifying source code.",
    "rawUrl": "https://raw.githubusercontent.com/millionco/react-doctor/main/skills/improve-react/SKILL.md",
    "primaryTopic": "code-quality",
    "primaryTopicName": "Code Quality",
    "topics": [
      "code-quality",
      "architecture",
      "performance",
      "frontend"
    ]
  },
  {
    "order": 469,
    "featuredRank": null,
    "id": "millionco/improve-threejs",
    "slug": "uiskills--millionco--improve-threejs",
    "name": "Improve Threejs",
    "owner": "millionco",
    "rawSlug": "improve-threejs",
    "description": "Audit Three.js and React Three Fiber scenes for frame cost, GPU leaks, scene-graph mistakes, and visual defects such as z-fighting or a wrong color space.",
    "rawUrl": "https://raw.githubusercontent.com/millionco/react-doctor/main/skills/improve-threejs/SKILL.md",
    "primaryTopic": "performance",
    "primaryTopicName": "Performance",
    "topics": [
      "performance",
      "3d"
    ]
  },
  {
    "order": 470,
    "featuredRank": 2,
    "id": "ibelick/improve-ui",
    "slug": "uiskills--ibelick--improve-ui",
    "name": "Improve UI",
    "owner": "ibelick",
    "rawSlug": "improve-ui",
    "description": "Audit an existing product surface against its own design evidence, identify verified UI problems, and write self-contained implementation plans for another agent without modifying product source.",
    "rawUrl": "https://raw.githubusercontent.com/ibelick/skills/main/skills/improve-ui/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 471,
    "featuredRank": null,
    "id": "leonxlnx/brutalist-skill",
    "slug": "uiskills--leonxlnx--brutalist-skill",
    "name": "Brutalist Skill",
    "owner": "leonxlnx",
    "rawSlug": "brutalist-skill",
    "description": "Raw, mechanical interface direction mixing Swiss print structure with terminal-inspired brutalist aesthetics.",
    "rawUrl": "https://raw.githubusercontent.com/Leonxlnx/taste-skill-classics/main/skills/brutalist-skill/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "visual"
    ]
  },
  {
    "order": 472,
    "featuredRank": null,
    "id": "mengto/ink-brush-heading",
    "slug": "uiskills--mengto--ink-brush-heading",
    "name": "Ink Brush Heading",
    "owner": "mengto",
    "rawSlug": "ink-brush-heading",
    "description": "Create hand-painted dry-brush ink headings for the web, with transparent brush artwork and accessible HTML text.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/ink-brush-heading/SKILL.md",
    "primaryTopic": "typography",
    "primaryTopicName": "Typography",
    "topics": [
      "typography",
      "visual"
    ]
  },
  {
    "order": 473,
    "featuredRank": null,
    "id": "arla6ka/ink-flood",
    "slug": "uiskills--arla6ka--ink-flood",
    "name": "Ink Flood",
    "owner": "arla6ka",
    "rawSlug": "ink-flood",
    "description": "Builds a seamless two-colour Canvas 2D loop in which a round pen writes a thick cursive scribble whose width breathes with the stroke, the scribble floods the frame by zooming and swelling at once, and its ink becomes the background the next mirrored scribble is drawn on, all driven by swappable scene data under a fixed halftone screen. Use when someone asks for a scribble or handwriting animation, an ink or paint flood transition, a colour-swap loop, a pen drawing effect, a halftone print texture, or a looping brush stroke.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/ink-flood/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 474,
    "featuredRank": 14,
    "id": "wshobson/interaction-design",
    "slug": "uiskills--wshobson--interaction-design",
    "name": "Interaction Design",
    "owner": "wshobson",
    "rawSlug": "interaction-design",
    "description": "Design and implement microinteractions, motion design, transitions, and user feedback patterns for delightful user experiences.",
    "rawUrl": "https://raw.githubusercontent.com/wshobson/agents/main/plugins/ui-design/skills/interaction-design/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "motion",
      "visual"
    ]
  },
  {
    "order": 475,
    "featuredRank": null,
    "id": "millionco/interactive-hit-areas",
    "slug": "uiskills--millionco--interactive-hit-areas",
    "name": "Interactive Hit Areas",
    "owner": "millionco",
    "rawSlug": "interactive-hit-areas",
    "description": "Use when interactive elements with visual spacing between them need hover or click to respond across the whole region with no dead zones.",
    "rawUrl": "https://raw.githubusercontent.com/millionco/skills/main/skills/interactive-hit-areas/SKILL.md",
    "primaryTopic": "accessibility",
    "primaryTopicName": "Accessibility",
    "topics": [
      "accessibility",
      "interaction",
      "frontend"
    ]
  },
  {
    "order": 476,
    "featuredRank": null,
    "id": "mengto/interactive-topography",
    "slug": "uiskills--mengto--interactive-topography",
    "name": "Interactive Topography",
    "owner": "mengto",
    "rawSlug": "interactive-topography",
    "description": "Draw elevation contours and a raised relief with year changes, hover highlights, and a seismic wave.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/interactive-topography/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "3d",
      "visual"
    ]
  },
  {
    "order": 477,
    "featuredRank": 10,
    "id": "dammyjay93/interface-design",
    "slug": "uiskills--dammyjay93--interface-design",
    "name": "Interface Design",
    "owner": "dammyjay93",
    "rawSlug": "interface-design",
    "description": "Specialized skill for interface design: dashboards, admin panels, and SaaS apps. Focused on craft and consistency.",
    "rawUrl": "https://raw.githubusercontent.com/Dammyjay93/interface-design/main/.claude/skills/interface-design/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "systems",
      "visual"
    ]
  },
  {
    "order": 478,
    "featuredRank": null,
    "id": "jakubkrehel/interface-review",
    "slug": "uiskills--jakubkrehel--interface-review",
    "name": "Interface Review",
    "owner": "jakubkrehel",
    "rawSlug": "interface-review",
    "description": "Interface review of a change rather than a screen: uncommitted work, the current branch, or a pull request. Covers interface quality, not correctness, tests, or security.",
    "rawUrl": "https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/interface-review/SKILL.md",
    "primaryTopic": "code-quality",
    "primaryTopicName": "Code Quality",
    "topics": [
      "code-quality",
      "testing",
      "visual"
    ]
  },
  {
    "order": 479,
    "featuredRank": null,
    "id": "emilkowalski/interrupt-ui",
    "slug": "uiskills--emilkowalski--interrupt-ui",
    "name": "Interrupt UI",
    "owner": "emilkowalski",
    "rawSlug": "interrupt-ui",
    "description": "Make every animation interruptible: interrupt each one halfway, find the ones that jump, restart, ignore clicks, or block the page, and fix the cause.",
    "rawUrl": "https://raw.githubusercontent.com/emilkowalski/skills/main/skills/interrupt-ui/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "motion"
    ]
  },
  {
    "order": 480,
    "featuredRank": null,
    "id": "mengto/iterate-until-verified",
    "slug": "uiskills--mengto--iterate-until-verified",
    "name": "Iterate Until Verified",
    "owner": "mengto",
    "rawSlug": "iterate-until-verified",
    "description": "Apply a prompt-agnostic execution and verification loop to any substantial task while preserving the original request. Use when the user asks to fan out work, use subagents or independent reviewers, loop until done, benchmark against references, apply a harsh critic, compare candidates blind, improve an existing prompt with verification, or continue until explicit quality gates pass.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/codex/iterate-until-verified/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 481,
    "featuredRank": null,
    "id": "raphaelsalaja/keyboard",
    "slug": "uiskills--raphaelsalaja--keyboard",
    "name": "Keyboard",
    "owner": "raphaelsalaja",
    "rawSlug": "keyboard",
    "description": "Walk a live page with the keyboard only and report controls that cannot be reached, seen, or operated.",
    "rawUrl": "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/keyboard/SKILL.md",
    "primaryTopic": "accessibility",
    "primaryTopicName": "Accessibility",
    "topics": [
      "accessibility",
      "interaction"
    ]
  },
  {
    "order": 482,
    "featuredRank": null,
    "id": "arla6ka/kinetic-typography",
    "slug": "uiskills--arla6ka--kinetic-typography",
    "name": "Kinetic Typography",
    "owner": "arla6ka",
    "rawSlug": "kinetic-typography",
    "description": "Builds a Canvas 2D kinetic type effect in which one heavy serif letter is cut into a grid of tiles that each copy from a source offset by two crossing sine waves, so the letter ripples like cloth, composited in duotone with a chromatic fringe on the warped edges, depth shading and a grain veil. Use when someone asks for a letter that ripples, a tile warp or displacement effect on type, a glitchy animated monogram, or a playful kinetic typography hero.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/kinetic-typography/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 483,
    "featuredRank": null,
    "id": "raphaelsalaja/lab",
    "slug": "uiskills--raphaelsalaja--lab",
    "name": "Lab",
    "owner": "raphaelsalaja",
    "rawSlug": "lab",
    "description": "Build a temporary page that shows every variant and state of real components, each linked to its source.",
    "rawUrl": "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/lab/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend"
    ]
  },
  {
    "order": 484,
    "featuredRank": null,
    "id": "mengto/landing-page",
    "slug": "uiskills--mengto--landing-page",
    "name": "Landing Page",
    "owner": "mengto",
    "rawSlug": "landing-page",
    "description": "Use when designing or implementing a landing page with strong hierarchy, conversion flow, and visual pacing.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/landing-page/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 485,
    "featuredRank": null,
    "id": "elayadesign/landing-page-design",
    "slug": "uiskills--elayadesign--landing-page-design",
    "name": "Landing Page Design",
    "owner": "elayadesign",
    "rawSlug": "landing-page-design",
    "description": "Build high-converting landing pages with intake questions, page structure, conversion copy, SEO, and a disciplined visual system.",
    "rawUrl": "https://raw.githubusercontent.com/elayadesign/ai-design-skills/main/skills/landing-page-design/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 486,
    "featuredRank": null,
    "id": "pbakaus/layout",
    "slug": "uiskills--pbakaus--layout",
    "name": "Layout",
    "owner": "pbakaus",
    "rawSlug": "layout",
    "description": "Fix spacing, composition, and hierarchy rhythm when UI layout feels crowded, flat, or misaligned.",
    "rawUrl": "https://raw.githubusercontent.com/pbakaus/impeccable/main/skill/reference/layout.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "visual"
    ]
  },
  {
    "order": 487,
    "featuredRank": null,
    "id": "emilkowalski/learn-taste",
    "slug": "uiskills--emilkowalski--learn-taste",
    "name": "Learn Taste",
    "owner": "emilkowalski",
    "rawSlug": "learn-taste",
    "description": "Turn design corrections from a session into explicit rules, with the reason for each one, in DESIGN.md, a project skill, or a lint check.",
    "rawUrl": "https://raw.githubusercontent.com/emilkowalski/skills/main/skills/learn-taste/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend"
    ]
  },
  {
    "order": 488,
    "featuredRank": null,
    "id": "joe-bell/letterboxd-diary",
    "slug": "uiskills--joe-bell--letterboxd-diary",
    "name": "Letterboxd Diary",
    "owner": "joe-bell",
    "rawSlug": "letterboxd-diary",
    "description": "Fetch recently watched films from a Letterboxd member diary RSS feed and render them as a compact markdown list.",
    "rawUrl": "https://raw.githubusercontent.com/joe-bell/skills/main/skills/letterboxd-diary/SKILL.md",
    "primaryTopic": "tooling",
    "primaryTopicName": "Tooling",
    "topics": [
      "tooling"
    ]
  },
  {
    "order": 489,
    "featuredRank": null,
    "id": "larashero3-dotcom/lieflat-charts",
    "slug": "uiskills--larashero3-dotcom--lieflat-charts",
    "name": "Lieflat Charts",
    "owner": "larashero3-dotcom",
    "rawSlug": "lieflat-charts",
    "description": "Template-driven data visualization and standalone HTML report generation using Lupi, Basics, Glance, Maps, and Interactive gallery patterns with Mono or semantic color presets.",
    "rawUrl": "https://raw.githubusercontent.com/larashero3-dotcom/lieflat-charts/main/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 490,
    "featuredRank": null,
    "id": "mengto/light-a-threejs-workspace",
    "slug": "uiskills--mengto--light-a-threejs-workspace",
    "name": "Light A Threejs Workspace",
    "owner": "mengto",
    "rawSlug": "light-a-threejs-workspace",
    "description": "Build a procedural desk interior with furniture, blinds, and coupled daylight presets.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/light-a-threejs-workspace/SKILL.md",
    "primaryTopic": "3d",
    "primaryTopicName": "3D",
    "topics": [
      "3d",
      "visual"
    ]
  },
  {
    "order": 491,
    "featuredRank": null,
    "id": "mengto/light-mode-paper-technical",
    "slug": "uiskills--mengto--light-mode-paper-technical",
    "name": "Light Mode Paper Technical",
    "owner": "mengto",
    "rawSlug": "light-mode-paper-technical",
    "description": "Create a light-mode technical design system with warm paper surfaces, dark outer framing, subtle diagonal texture, precise bracketed geometry, and restrained accent signals.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/light-mode-paper-technical/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 492,
    "featuredRank": null,
    "id": "mengto/light-threejs-backgrounds",
    "slug": "uiskills--mengto--light-threejs-backgrounds",
    "name": "Light Threejs Backgrounds",
    "owner": "mengto",
    "rawSlug": "light-threejs-backgrounds",
    "description": "Build a Three.js background with directional light, atmospheric depth, and restrained pointer parallax while keeping foreground text and controls readable.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/light-threejs-backgrounds/SKILL.md",
    "primaryTopic": "visual",
    "primaryTopicName": "Visual",
    "topics": [
      "visual"
    ]
  },
  {
    "order": 493,
    "featuredRank": null,
    "id": "mengto/lightning-energy-skill-vfx",
    "slug": "uiskills--mengto--lightning-energy-skill-vfx",
    "name": "Lightning Energy Skill Vfx",
    "owner": "mengto",
    "rawSlug": "lightning-energy-skill-vfx",
    "description": "Build the effects of a close-combat energy skill as one visual language in Three.js. Lightning that reads as lightning, dynamic but never in your face: trees of strips (trunk, forks of forks, hair-fine branchlets) with a fine white core in a violet-blue glow, each channel reaching out as a stepped leader, flaring as it connects, holding its shape and fading through an afterglow, one discharge at a time; a storm-cloud orb (a lit billow surface that churns in place, 10-15 plasma-globe arcs from a small white core to its inner wall, crawlers on the rim, a hairline fresnel); ground strikes that flash when the leader arrives, crawl along the stone's own cracks and reflect in wet stone (the demo's floor is a scanned CC0 texture); a torn black shadow with dry-brush edges that hangs off the orb and streams behind it, air bursts felt as refraction, orange sparks, fractured rocks that land or float in a storm domain, and impact frames that hold, invert in two-tone ink with tapered speed lines, shake and bend the lens, limited to three flashes a second. Use for anime or dark-fantasy skill effects, lightning or thunder fists, plasma or energy balls, charge-ups, dashes with shadow trails, ground strikes, storm or domain rings, ultimates, hit-stop, impact frames, negative flashes, screen shake, \"black lightning\", \"thunderstorm fist\", \"realistic lightning\", \"afterimage\" or \"skill effects only\". Includes a reusable module and a five-beat demo with failure-mode switches.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-combat/lightning-energy-skill-vfx/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "visual"
    ]
  },
  {
    "order": 494,
    "featuredRank": null,
    "id": "arla6ka/lime",
    "slug": "uiskills--arla6ka--lime",
    "name": "Lime",
    "owner": "arla6ka",
    "rawSlug": "lime",
    "description": "Lime design system rules for this project's UI. Use when building or changing any screen, component, form or style, when porting an existing screen onto Lime, or when checking UI against Lime.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/systems/lime/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 495,
    "featuredRank": null,
    "id": "tjcages/linear-discipline",
    "slug": "uiskills--tjcages--linear-discipline",
    "name": "Linear Discipline",
    "owner": "tjcages",
    "rawSlug": "linear-discipline",
    "description": "Keep Linear tracking honest during development with search-before-create, lifecycle updates, and close-the-loop discipline.",
    "rawUrl": "https://raw.githubusercontent.com/tjcages/linear/main/skills/linear-discipline/SKILL.md",
    "primaryTopic": "code-quality",
    "primaryTopicName": "Code Quality",
    "topics": [
      "code-quality",
      "tooling"
    ]
  },
  {
    "order": 496,
    "featuredRank": null,
    "id": "tjcages/linear-finish-install",
    "slug": "uiskills--tjcages--linear-finish-install",
    "name": "Linear Finish Install",
    "owner": "tjcages",
    "rawSlug": "linear-finish-install",
    "description": "Complete Linear tracking installation by writing always-on rules and verifying Linear MCP authentication.",
    "rawUrl": "https://raw.githubusercontent.com/tjcages/linear/main/skills/linear-finish-install/SKILL.md",
    "primaryTopic": "architecture",
    "primaryTopicName": "Architecture",
    "topics": [
      "architecture",
      "tooling"
    ]
  },
  {
    "order": 497,
    "featuredRank": null,
    "id": "tjcages/linear-methodology",
    "slug": "uiskills--tjcages--linear-methodology",
    "name": "Linear Methodology",
    "owner": "tjcages",
    "rawSlug": "linear-methodology",
    "description": "Route Linear tracking work through a methodology for setting up, syncing, monitoring, and maintaining honest project data.",
    "rawUrl": "https://raw.githubusercontent.com/tjcages/linear/main/skills/linear-methodology/SKILL.md",
    "primaryTopic": "architecture",
    "primaryTopicName": "Architecture",
    "topics": [
      "architecture",
      "tooling"
    ]
  },
  {
    "order": 498,
    "featuredRank": null,
    "id": "tjcages/linear-monitor",
    "slug": "uiskills--tjcages--linear-monitor",
    "name": "Linear Monitor",
    "owner": "tjcages",
    "rawSlug": "linear-monitor",
    "description": "Health-check Linear projects for slipping dates, stale in-progress work, orphan issues, and tracking anti-patterns.",
    "rawUrl": "https://raw.githubusercontent.com/tjcages/linear/main/skills/linear-monitor/SKILL.md",
    "primaryTopic": "architecture",
    "primaryTopicName": "Architecture",
    "topics": [
      "architecture",
      "testing",
      "tooling"
    ]
  },
  {
    "order": 499,
    "featuredRank": null,
    "id": "tjcages/linear-setup",
    "slug": "uiskills--tjcages--linear-setup",
    "name": "Linear Setup",
    "owner": "tjcages",
    "rawSlug": "linear-setup",
    "description": "Bootstrap or extend Linear project tracking with evidence-based backfill, milestones, dependencies, and repository discipline.",
    "rawUrl": "https://raw.githubusercontent.com/tjcages/linear/main/skills/linear-setup/SKILL.md",
    "primaryTopic": "architecture",
    "primaryTopicName": "Architecture",
    "topics": [
      "architecture",
      "systems",
      "tooling"
    ]
  },
  {
    "order": 500,
    "featuredRank": null,
    "id": "tjcages/linear-sync",
    "slug": "uiskills--tjcages--linear-sync",
    "name": "Linear Sync",
    "owner": "tjcages",
    "rawSlug": "linear-sync",
    "description": "Audit and rescue an existing Linear project by reconciling its issues, milestones, dependencies, and tracking protocol with repository reality.",
    "rawUrl": "https://raw.githubusercontent.com/tjcages/linear/main/skills/linear-sync/SKILL.md",
    "primaryTopic": "debugging",
    "primaryTopicName": "Debugging",
    "topics": [
      "debugging",
      "architecture",
      "tooling"
    ]
  },
  {
    "order": 501,
    "featuredRank": null,
    "id": "accesslint/link-purpose",
    "slug": "uiskills--accesslint--link-purpose",
    "name": "Link Purpose",
    "owner": "accesslint",
    "rawSlug": "link-purpose",
    "description": "Compatibility listing for link-purpose installs from AccessLint's marketplace skill set.",
    "rawUrl": "https://raw.githubusercontent.com/AccessLint/claude-marketplace/main/plugins/accesslint/skills/accessibility-inspect/SKILL.md",
    "primaryTopic": "accessibility",
    "primaryTopicName": "Accessibility",
    "topics": [
      "accessibility",
      "interaction",
      "testing"
    ]
  },
  {
    "order": 502,
    "featuredRank": null,
    "id": "arla6ka/liquid-metal",
    "slug": "uiskills--arla6ka--liquid-metal",
    "name": "Liquid Metal",
    "owner": "arla6ka",
    "rawSlug": "liquid-metal",
    "description": "Builds a WebGL fragment-shader effect that renders one bold word as flowing polished liquid metal on near-black, by blurring the word into a rounded height field and env-mapping its normals through a five-stop matcap-style ramp with a bright horizon band, with a pointer-driven reflection tilt, twinkling sparks on the ridges and eight colourways that crossfade on click. Use when someone asks for mirror-finish or metallic text, a liquid metal or mercury effect, a matcap or environment-mapped shader on type, a shiny 3D-looking title without 3D, or a reflective logo treatment in WebGL.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/liquid-metal/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 503,
    "featuredRank": null,
    "id": "mengto/liquid-metal-border",
    "slug": "uiskills--mengto--liquid-metal-border",
    "name": "Liquid Metal Border",
    "owner": "mengto",
    "rawSlug": "liquid-metal-border",
    "description": "Add and tune animated liquid-metal WebGL borders with the React `metal-fx` package. Use when buttons, icon controls, chips, tabs, cards, or selected surfaces need a metallic active, selected, hover, focus, or premium border; when implementing the MetalFx component from metal.jakubantalik.com; or when troubleshooting its presets, themes, strength, glow, reflections, sizing, radius, animation, accessibility, SSR, or performance.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/liquid-metal-border/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 504,
    "featuredRank": null,
    "id": "arla6ka/liquid-ui",
    "slug": "uiskills--arla6ka--liquid-ui",
    "name": "Liquid UI",
    "owner": "arla6ka",
    "rawSlug": "liquid-ui",
    "description": "Builds fused UI cards in React and SVG, in which rounded boxes are joined by the smooth union of their signed-distance fields, traced into one path by marching squares and Chaikin smoothing and drawn behind real DOM content, so where two cards meet the corner curves inward, with one blend knob from crisp inverse-rounded joints to gooey metaballs. Use when someone asks for gooey or liquid UI, fused cards, inverse rounded corners, a metaball interface, a blob tab attached to a card, or morphing UI shapes.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/liquid-ui/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 505,
    "featuredRank": null,
    "id": "iart-ai/lottie-animation",
    "slug": "uiskills--iart-ai--lottie-animation",
    "name": "Lottie Animation",
    "owner": "iart-ai",
    "rawSlug": "lottie-animation",
    "description": "Lottie and dotLottie integration guidance for playback control, interactivity, runtime theming, and cross-platform export workflows.",
    "rawUrl": "https://raw.githubusercontent.com/iart-ai/web-animation-skills/main/skills/lottie-animation/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "frontend",
      "tooling"
    ]
  },
  {
    "order": 506,
    "featuredRank": null,
    "id": "arla6ka/loud-burst",
    "slug": "uiskills--arla6ka--loud-burst",
    "name": "Loud Burst",
    "owner": "arla6ka",
    "rawSlug": "loud-burst",
    "description": "Builds an exploding-word type loop on Canvas 2D, in which a short sentence types itself onto paper word by word with an oversized landing, a squash and a blurred last word, then one word heats to a scheme ink, trembles and bursts, its glyphs scanned into horizontal ink runs that each morph into a tapered dart flying along measured keyframe paths while crossfading between real print inks, with a shockwave, flecks, a camera kick and the side words thrown out, a new sentence and palette every loop. Use when someone asks for an exploding word, text that bursts into confetti or strokes, a punchy kinetic sentence, or a typographic explosion.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/loud-burst/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 507,
    "featuredRank": null,
    "id": "arla6ka/make-font",
    "slug": "uiskills--arla6ka--make-font",
    "name": "Make Font",
    "owner": "arla6ka",
    "rawSlug": "make-font",
    "description": "Build an open-license font from reference typefaces, with web files and a specimen, without copying outlines from the references.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/skills/make-font/SKILL.md",
    "primaryTopic": "typography",
    "primaryTopicName": "Typography",
    "topics": [
      "typography"
    ]
  },
  {
    "order": 508,
    "featuredRank": null,
    "id": "jakubkrehel/make-interfaces-feel-better",
    "slug": "uiskills--jakubkrehel--make-interfaces-feel-better",
    "name": "Make Interfaces Feel Better",
    "owner": "jakubkrehel",
    "rawSlug": "make-interfaces-feel-better",
    "description": "Design engineering principles for making interfaces feel polished, with focus on micro-interactions, typography, and visual details.",
    "rawUrl": "https://raw.githubusercontent.com/jakubkrehel/make-interfaces-feel-better/main/skills/make-interfaces-feel-better/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "visual"
    ]
  },
  {
    "order": 509,
    "featuredRank": null,
    "id": "arla6ka/make-logo",
    "slug": "uiskills--arla6ka--make-logo",
    "name": "Make Logo",
    "owner": "arla6ka",
    "rawSlug": "make-logo",
    "description": "Design original logo marks and wordmarks from reference proportions, and deliver a book of directions.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/skills/make-logo/SKILL.md",
    "primaryTopic": "visual",
    "primaryTopicName": "Visual",
    "topics": [
      "visual"
    ]
  },
  {
    "order": 510,
    "featuredRank": null,
    "id": "arla6ka/make-motion",
    "slug": "uiskills--arla6ka--make-motion",
    "name": "Make Motion",
    "owner": "arla6ka",
    "rawSlug": "make-motion",
    "description": "Script and build a product motion film in Remotion, with music made in code, and deliver an MP4.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/skills/make-motion/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "video"
    ]
  },
  {
    "order": 511,
    "featuredRank": null,
    "id": "mengto/marquee-loop",
    "slug": "uiskills--mengto--marquee-loop",
    "name": "Marquee Loop",
    "owner": "mengto",
    "rawSlug": "marquee-loop",
    "description": "Use when building looping marquees that need steady rhythm, spacing, and performance awareness.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/marquee-loop/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "motion",
      "frontend"
    ]
  },
  {
    "order": 512,
    "featuredRank": null,
    "id": "mengto/masked-reveal",
    "slug": "uiskills--mengto--masked-reveal",
    "name": "Masked Reveal",
    "owner": "mengto",
    "rawSlug": "masked-reveal",
    "description": "Use when revealing content with masked motion, clipped transitions, or layered entrances.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/masked-reveal/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 513,
    "featuredRank": null,
    "id": "raphaelsalaja/match",
    "slug": "uiskills--raphaelsalaja--match",
    "name": "Match",
    "owner": "raphaelsalaja",
    "rawSlug": "match",
    "description": "Rebuild a named reference from its real source and computed values, then compare the two side by side.",
    "rawUrl": "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/match/SKILL.md",
    "primaryTopic": "visual",
    "primaryTopicName": "Visual",
    "topics": [
      "visual"
    ]
  },
  {
    "order": 514,
    "featuredRank": null,
    "id": "mengto/matterjs",
    "slug": "uiskills--mengto--matterjs",
    "name": "Matterjs",
    "owner": "mengto",
    "rawSlug": "matterjs",
    "description": "Use when building physics-driven interactions and layout behaviors with Matter.js.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/matterjs/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "motion",
      "frontend"
    ]
  },
  {
    "order": 515,
    "featuredRank": null,
    "id": "heygen-com/media-use",
    "slug": "uiskills--heygen-com--media-use",
    "name": "Media Use",
    "owner": "heygen-com",
    "rawSlug": "media-use",
    "description": "Agent Media OS for a HyperFrames project. Resolve BGM, SFX, image, icon, brand logo, voice, color grade, or LUT into a frozen local file or paste-ready block + ledger record (one verb, `resolve`); generate via TTS / music / image models when the catalog misses; produce voiceover, transcription, captions, and background removal through one shared audio engine; operate on media (cut / reframe / transform); and reuse assets across projects. Also use for vague feedback that real footage looks dark, flat, boring, should feel retro/camcorder/print/ASCII, needs privacy, or needs a media reveal. When the host app provides its own music or sound-effect tools, use those for music and sound effects; `resolve --type bgm|sfx` needs the heygen CLI. When `HEYGEN_API_BASE` is set, HeyGen calls go through that host with no CLI sign-in.",
    "rawUrl": "https://raw.githubusercontent.com/heygen-com/hyperframes/main/skills/media-use/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "video"
    ]
  },
  {
    "order": 516,
    "featuredRank": null,
    "id": "mengto/mesh-gradient-dark-blue-clean",
    "slug": "uiskills--mengto--mesh-gradient-dark-blue-clean",
    "name": "Mesh Gradient Dark Blue Clean",
    "owner": "mengto",
    "rawSlug": "mesh-gradient-dark-blue-clean",
    "description": "Create a futuristic, premium, clean dark-blue mesh-gradient design system across background rendering, hero shell, navigation, floating nodes, framed sections, CTAs, and motion. Use when the interface needs a near-black navy foundation, procedural blue mesh atmosphere, disciplined minimal structure, and infrastructural or planetary depth.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/mesh-gradient-dark-blue-clean/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 517,
    "featuredRank": null,
    "id": "iart-ai/micro-interaction",
    "slug": "uiskills--iart-ai--micro-interaction",
    "name": "Micro Interaction",
    "owner": "iart-ai",
    "rawSlug": "micro-interaction",
    "description": "UI motion guidance for hover and press feedback, toggles, toasts, drawers, modals, list transitions, and shared-element interactions.",
    "rawUrl": "https://raw.githubusercontent.com/iart-ai/web-animation-skills/main/skills/micro-interaction/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "motion",
      "frontend"
    ]
  },
  {
    "order": 518,
    "featuredRank": null,
    "id": "arla6ka/migrate-design-system",
    "slug": "uiskills--arla6ka--migrate-design-system",
    "name": "Migrate Design System",
    "owner": "arla6ka",
    "rawSlug": "migrate-design-system",
    "description": "Use when an app has to move onto a design system that already exists, such as \"migrate the app to our design system\", \"move every screen onto the new components\", a rollout, or an adoption audit. When design-system-boss is installed and nobody has checked the system's specs, the boss triages first, since a migration copies a weak system's gaps everywhere. Not for making the system.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/skills/migrate-design-system/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend"
    ]
  },
  {
    "order": 519,
    "featuredRank": null,
    "id": "shadcn-ui/migrate-radix-to-base",
    "slug": "uiskills--shadcn-ui--migrate-radix-to-base",
    "name": "Migrate Radix To Base",
    "owner": "shadcn-ui",
    "rawSlug": "migrate-radix-to-base",
    "description": "Migrate React projects and shadcn components from Radix UI to Base UI, handling route objects, consumer props, and progressive wrapper migration.",
    "rawUrl": "https://raw.githubusercontent.com/shadcn-ui/ui/main/skills/migrate-radix-to-base/SKILL.md",
    "primaryTopic": "shadcn-ui-development",
    "primaryTopicName": "Shadcn UI",
    "topics": [
      "shadcn-ui-development",
      "systems",
      "frontend",
      "tooling"
    ]
  },
  {
    "order": 520,
    "featuredRank": null,
    "id": "leonxlnx/minimalist-skill",
    "slug": "uiskills--leonxlnx--minimalist-skill",
    "name": "Minimalist Skill",
    "owner": "leonxlnx",
    "rawSlug": "minimalist-skill",
    "description": "Editorial minimal interfaces with monochrome palettes, typographic contrast, and restrained visuals.",
    "rawUrl": "https://raw.githubusercontent.com/Leonxlnx/taste-skill-classics/main/skills/minimalist-skill/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "visual"
    ]
  },
  {
    "order": 521,
    "featuredRank": null,
    "id": "arla6ka/misprint-type",
    "slug": "uiskills--arla6ka--misprint-type",
    "name": "Misprint Type",
    "owner": "arla6ka",
    "rawSlug": "misprint-type",
    "description": "Builds a screen-print misregistration effect on Canvas 2D, in which a white fill print, a wider black outline print and a holographic foil print of the same word never line up, float as planes that tilt with the pointer and re-print to a new offset every few seconds, with squeegee streaks, pinholes and paper grain, and a press-and-hold that pulls the prints into register. Use when someone asks for a misprint or off-register look, screen-print type, a holographic foil text effect, or a tactile hero headline.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/misprint-type/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 522,
    "featuredRank": null,
    "id": "wshobson/mobile-android-design",
    "slug": "uiskills--wshobson--mobile-android-design",
    "name": "Mobile Android Design",
    "owner": "wshobson",
    "rawSlug": "mobile-android-design",
    "description": "Design native Android UI with Material Design 3 and Jetpack Compose patterns.",
    "rawUrl": "https://raw.githubusercontent.com/wshobson/agents/main/plugins/ui-design/skills/mobile-android-design/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 523,
    "featuredRank": null,
    "id": "wshobson/mobile-ios-design",
    "slug": "uiskills--wshobson--mobile-ios-design",
    "name": "Mobile IOS Design",
    "owner": "wshobson",
    "rawSlug": "mobile-ios-design",
    "description": "Design native iOS UI with the Human Interface Guidelines and SwiftUI patterns.",
    "rawUrl": "https://raw.githubusercontent.com/wshobson/agents/main/plugins/ui-design/skills/mobile-ios-design/SKILL.md",
    "primaryTopic": "visual",
    "primaryTopicName": "Visual",
    "topics": [
      "visual"
    ]
  },
  {
    "order": 524,
    "featuredRank": null,
    "id": "emilkowalski/mobile-native",
    "slug": "uiskills--emilkowalski--mobile-native",
    "name": "Mobile Native",
    "owner": "emilkowalski",
    "rawSlug": "mobile-native",
    "description": "Make a web app feel native on a phone with CSS and meta-tag fixes for touch, viewport, scroll, safe areas, inputs, and PWA polish on real hardware.",
    "rawUrl": "https://raw.githubusercontent.com/emilkowalski/skills/main/skills/mobile-native/SKILL.md",
    "primaryTopic": "performance",
    "primaryTopicName": "Performance",
    "topics": [
      "performance",
      "interaction",
      "frontend"
    ]
  },
  {
    "order": 525,
    "featuredRank": null,
    "id": "mengto/model-procedural-3d-cars",
    "slug": "uiskills--mengto--model-procedural-3d-cars",
    "name": "Model Procedural 3D Cars",
    "owner": "mengto",
    "rawSlug": "model-procedural-3d-cars",
    "description": "Model a playable car fleet in Three.js from front, side, and rear references on one measured chassis.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/model-procedural-3d-cars/SKILL.md",
    "primaryTopic": "3d",
    "primaryTopicName": "3D",
    "topics": [
      "3d",
      "visual"
    ]
  },
  {
    "order": 526,
    "featuredRank": null,
    "id": "mengto/model-threejs-control-icons",
    "slug": "uiskills--mengto--model-threejs-control-icons",
    "name": "Model Threejs Control Icons",
    "owner": "mengto",
    "rawSlug": "model-threejs-control-icons",
    "description": "Model and light small Three.js objects for interface controls and a dense icon atlas.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/model-threejs-control-icons/SKILL.md",
    "primaryTopic": "3d",
    "primaryTopicName": "3D",
    "topics": [
      "3d",
      "visual"
    ]
  },
  {
    "order": 527,
    "featuredRank": null,
    "id": "vercel-labs/modern-web-guidance",
    "slug": "uiskills--vercel-labs--modern-web-guidance",
    "name": "Modern Web Guidance",
    "owner": "vercel-labs",
    "rawSlug": "modern-web-guidance",
    "description": "Apply modern web platform guidance, then check the built page for layout shift, reduced motion, color scheme, and dialog focus.",
    "rawUrl": "https://raw.githubusercontent.com/vercel-labs/agent-browser/main/skill-data/modern-web-guidance/SKILL.md",
    "primaryTopic": "accessibility",
    "primaryTopicName": "Accessibility",
    "topics": [
      "accessibility",
      "frontend"
    ]
  },
  {
    "order": 528,
    "featuredRank": null,
    "id": "mengto/moss-glass-controls",
    "slug": "uiskills--mengto--moss-glass-controls",
    "name": "Moss Glass Controls",
    "owner": "mengto",
    "rawSlug": "moss-glass-controls",
    "description": "Build dark glass action pills and cards with an inset rim and a highlight that travels the edge on hover.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/ui/moss-glass-controls/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "visual"
    ]
  },
  {
    "order": 529,
    "featuredRank": null,
    "id": "raphaelsalaja/motion",
    "slug": "uiskills--raphaelsalaja--motion",
    "name": "Motion",
    "owner": "raphaelsalaja",
    "rawSlug": "motion",
    "description": "Apply house motion: what animates, easing, duration, springs, gestures, exits, motion blur, and reduced motion.",
    "rawUrl": "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/motion/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion"
    ]
  },
  {
    "order": 530,
    "featuredRank": null,
    "id": "danny/motion-ad",
    "slug": "uiskills--danny--motion-ad",
    "name": "Motion Ad",
    "owner": "danny",
    "rawSlug": "motion-ad",
    "description": "Produce short motion-graphics video ads for any product as rendered MP4s, with GSAP-driven HTML beats and frame-by-frame capture.",
    "rawUrl": "https://www.danny.md/skills/motion-ad/raw",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "frontend",
      "video"
    ]
  },
  {
    "order": 531,
    "featuredRank": null,
    "id": "insane0777/motion-authoring",
    "slug": "uiskills--insane0777--motion-authoring",
    "name": "Motion Authoring",
    "owner": "insane0777",
    "rawSlug": "motion-authoring",
    "description": "Use when a converted project needs its motion authored: turning a motion manifest and inert skeletons into real per-section motion with a parity check. Covers timeline topology, intent mapping, reduced motion, and the verification gate.",
    "rawUrl": "https://raw.githubusercontent.com/INSANE0777/awwwards-skills/main/skills/motion-authoring/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "frontend"
    ]
  },
  {
    "order": 532,
    "featuredRank": null,
    "id": "heygen-com/motion-doctrine",
    "slug": "uiskills--heygen-com--motion-doctrine",
    "name": "Motion Doctrine",
    "owner": "heygen-com",
    "rawSlug": "motion-doctrine",
    "description": "GATEWAY — load FIRST before composing any HyperFrames animation or video. The high-level motion law that makes a multi-scene video feel like ONE continuous camera move instead of a stack of independently-animated slides. Covers the vector law (how you exit determines how you enter, incl. the Z scale-sign rule), the film's current, carrier elements, causal motion, the Seam Gate (build-gate enforcement), the ban on idle wobble (motion must PERFORM, not breathe), stillness-before-climax, and the sustained-motion routes. Routes to the low-level technique skills (cut-the-curve — the full catalog incl. waterfall entry + nudge curve, oversized-cursor, seam-craft). These rules SUPERSEDE generic / upstream motion guidance. [continuity, direction, vector, momentum, seam, transition, ease, performance, idle-motion, narrative-motion, film-grammar]",
    "rawUrl": "https://raw.githubusercontent.com/heygen-com/hyperframes/main/.agents/skills/motion-doctrine/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "video"
    ]
  },
  {
    "order": 533,
    "featuredRank": null,
    "id": "humanlayer/narrow-react-prop-types",
    "slug": "uiskills--humanlayer--narrow-react-prop-types",
    "name": "Narrow React Prop Types",
    "owner": "humanlayer",
    "rawSlug": "narrow-react-prop-types",
    "description": "Narrow React component prop types to match live code paths instead of widened story, mock, or test contracts.",
    "rawUrl": "https://raw.githubusercontent.com/humanlayer/skills/main/plugins/narrow-react-prop-types/skills/narrow-react-prop-types/SKILL.md",
    "primaryTopic": "code-quality",
    "primaryTopicName": "Code Quality",
    "topics": [
      "code-quality",
      "frontend",
      "testing"
    ]
  },
  {
    "order": 534,
    "featuredRank": null,
    "id": "elithrar/neo-industrial-design",
    "slug": "uiskills--elithrar--neo-industrial-design",
    "name": "Neo Industrial Design",
    "owner": "elithrar",
    "rawSlug": "neo-industrial-design",
    "description": "Design or restyle web interfaces in a neo-industrial or editorial-brutalist style with engineered typography, grid discipline, and physically composed layouts.",
    "rawUrl": "https://raw.githubusercontent.com/elithrar/dotfiles/main/.agents/skills/neo-industrial-design/SKILL.md",
    "primaryTopic": "typography",
    "primaryTopicName": "Typography",
    "topics": [
      "typography",
      "visual"
    ]
  },
  {
    "order": 535,
    "featuredRank": null,
    "id": "mengto/neoclassical-ledger-ui",
    "slug": "uiskills--mengto--neoclassical-ledger-ui",
    "name": "Neoclassical Ledger UI",
    "owner": "mengto",
    "rawSlug": "neoclassical-ledger-ui",
    "description": "Design parchment editorial interfaces with neoclassical paintings, ledger type, and printed rules.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/neoclassical-ledger-ui/SKILL.md",
    "primaryTopic": "typography",
    "primaryTopicName": "Typography",
    "topics": [
      "typography",
      "visual"
    ]
  },
  {
    "order": 536,
    "featuredRank": null,
    "id": "mengto/nested-container-clean-agency",
    "slug": "uiskills--mengto--nested-container-clean-agency",
    "name": "Nested Container Clean Agency",
    "owner": "mengto",
    "rawSlug": "nested-container-clean-agency",
    "description": "Create a clean agency design system built from nested containers, with an outer editorial shell, inset dark feature blocks, rounded premium cards, and restrained accent color.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/nested-container-clean-agency/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 537,
    "featuredRank": null,
    "id": "mengto/nested-container-frames",
    "slug": "uiskills--mengto--nested-container-frames",
    "name": "Nested Container Frames",
    "owner": "mengto",
    "rawSlug": "nested-container-frames",
    "description": "Create a container-in-container layout system using nested frames. Use an outer centered container with visible vertical boundary lines and corner markers. Inside, place inner containers inset from the edges, each with its own background and rounded frame. Technique: outer container defines global bounds, inner containers use padding to create inset spacing, layered frames (border + background) to separate levels, and consistent spacing between outer frame and inner blocks.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/nested-container-frames/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 538,
    "featuredRank": null,
    "id": "vercel/next-bundle-optimizer",
    "slug": "uiskills--vercel--next-bundle-optimizer",
    "name": "Next Bundle Optimizer",
    "owner": "vercel",
    "rawSlug": "next-bundle-optimizer",
    "description": "Audit and reduce the JavaScript a Next.js route sends on first load.",
    "rawUrl": "https://raw.githubusercontent.com/vercel/next.js/canary/skills/next-bundle-optimizer/SKILL.md",
    "primaryTopic": "performance",
    "primaryTopicName": "Performance",
    "topics": [
      "performance"
    ]
  },
  {
    "order": 539,
    "featuredRank": null,
    "id": "vercel/next-cache-components",
    "slug": "uiskills--vercel--next-cache-components",
    "name": "Next Cache Components",
    "owner": "vercel",
    "rawSlug": "next-cache-components",
    "description": "Enable Cache Components in a Next.js app and resolve blocking routes surfaced during adoption.",
    "rawUrl": "https://raw.githubusercontent.com/vercel/next.js/canary/skills/next-cache-components-adoption/SKILL.md",
    "primaryTopic": "frameworks",
    "primaryTopicName": "Frameworks",
    "topics": [
      "frameworks",
      "performance",
      "frontend"
    ]
  },
  {
    "order": 540,
    "featuredRank": null,
    "id": "vercel/next-cache-components-optimizer",
    "slug": "uiskills--vercel--next-cache-components-optimizer",
    "name": "Next Cache Components Optimizer",
    "owner": "vercel",
    "rawSlug": "next-cache-components-optimizer",
    "description": "Drive a Next.js route to instant navigation under Cache Components using a failing Playwright test and an agentic fix loop.",
    "rawUrl": "https://raw.githubusercontent.com/vercel/next.js/canary/skills/next-cache-components-optimizer/SKILL.md",
    "primaryTopic": "frameworks",
    "primaryTopicName": "Frameworks",
    "topics": [
      "frameworks",
      "performance",
      "testing"
    ]
  },
  {
    "order": 541,
    "featuredRank": null,
    "id": "vercel/next-partial-prefetching-adoption",
    "slug": "uiskills--vercel--next-partial-prefetching-adoption",
    "name": "Next Partial Prefetching Adoption",
    "owner": "vercel",
    "rawSlug": "next-partial-prefetching-adoption",
    "description": "Turn on Partial Prefetching in a Next.js app and work through the adoption.",
    "rawUrl": "https://raw.githubusercontent.com/vercel/next.js/canary/skills/next-partial-prefetching-adoption/SKILL.md",
    "primaryTopic": "performance",
    "primaryTopicName": "Performance",
    "topics": [
      "performance"
    ]
  },
  {
    "order": 542,
    "featuredRank": null,
    "id": "vercel/next-partial-prefetching-optimizer",
    "slug": "uiskills--vercel--next-partial-prefetching-optimizer",
    "name": "Next Partial Prefetching Optimizer",
    "owner": "vercel",
    "rawSlug": "next-partial-prefetching-optimizer",
    "description": "Trim what a Next.js client navigation prefetches before the click.",
    "rawUrl": "https://raw.githubusercontent.com/vercel/next.js/canary/skills/next-partial-prefetching-optimizer/SKILL.md",
    "primaryTopic": "performance",
    "primaryTopicName": "Performance",
    "topics": [
      "performance"
    ]
  },
  {
    "order": 543,
    "featuredRank": null,
    "id": "vercel/next-performance",
    "slug": "uiskills--vercel--next-performance",
    "name": "Next Performance",
    "owner": "vercel",
    "rawSlug": "next-performance",
    "description": "Diagnose a slow Next.js app before changing it: slow routes, heavy client JavaScript, and slow startup or navigation.",
    "rawUrl": "https://raw.githubusercontent.com/vercel/next.js/canary/skills/next-performance/SKILL.md",
    "primaryTopic": "performance",
    "primaryTopicName": "Performance",
    "topics": [
      "performance"
    ]
  },
  {
    "order": 544,
    "featuredRank": null,
    "id": "antfu/nitro",
    "slug": "uiskills--antfu--nitro",
    "name": "Nitro",
    "owner": "antfu",
    "rawSlug": "nitro",
    "description": "Nitro is the framework-agnostic server toolkit (powering Nuxt) for building and deploying web servers anywhere. Use when working with nitro.config, server routes/event handlers, route rules, caching, storage, tasks, websockets, or deploying to Node/Bun/Deno/Cloudflare/Vercel.",
    "rawUrl": "https://raw.githubusercontent.com/antfu/skills/main/skills/nitro/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 545,
    "featuredRank": null,
    "id": "mengto/no-ai-design-slop",
    "slug": "uiskills--mengto--no-ai-design-slop",
    "name": "No AI Design Slop",
    "owner": "mengto",
    "rawSlug": "no-ai-design-slop",
    "description": "Prevent and remove generic AI-generated design defaults, incoherent visual choices, and established UI defects while creating, revising, or reviewing websites, apps, screenshots, mockups, and design code. Use as a passive quality gate during UI work or for an explicit anti-slop cleanup; preserve the chosen art direction instead of forcing a neutral redesign.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/ui/no-ai-design-slop/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 546,
    "featuredRank": null,
    "id": "petergyang/no-ai-slop",
    "slug": "uiskills--petergyang--no-ai-slop",
    "name": "No AI Slop",
    "owner": "petergyang",
    "rawSlug": "no-ai-slop",
    "description": "Edit drafts into sharper, more human writing while preserving personal voice, or detect AI-slop patterns without rewriting.",
    "rawUrl": "https://raw.githubusercontent.com/petergyang/no-ai-slop/main/skills/no-ai-slop/SKILL.md",
    "primaryTopic": "tooling",
    "primaryTopicName": "Tooling",
    "topics": [
      "tooling"
    ]
  },
  {
    "order": 547,
    "featuredRank": null,
    "id": "mengto/number-details",
    "slug": "uiskills--mengto--number-details",
    "name": "Number Details",
    "owner": "mengto",
    "rawSlug": "number-details",
    "description": "Add decorative 01, 02, 03 numeric detail markers.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/number-details/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 548,
    "featuredRank": null,
    "id": "antfu/nuxt",
    "slug": "uiskills--antfu--nuxt",
    "name": "Nuxt",
    "owner": "antfu",
    "rawSlug": "nuxt",
    "description": "Nuxt full-stack Vue framework guidance for SSR, auto-imports, file-based routing, and server routes.",
    "rawUrl": "https://raw.githubusercontent.com/antfu/skills/main/skills/nuxt/SKILL.md",
    "primaryTopic": "frameworks",
    "primaryTopicName": "Frameworks",
    "topics": [
      "frameworks",
      "performance",
      "frontend"
    ]
  },
  {
    "order": 549,
    "featuredRank": null,
    "id": "oil-oil/oil-motion-effect",
    "slug": "uiskills--oil-oil--oil-motion-effect",
    "name": "Oil Motion Effect",
    "owner": "oil-oil",
    "rawSlug": "oil-motion-effect",
    "description": "Design and tune interface motion for press, toggles, overlays, page transitions, lists, and scroll, then check the feel frame by frame.",
    "rawUrl": "https://raw.githubusercontent.com/oil-oil/oil-ui/main/skills/oil-motion-effect/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "motion"
    ]
  },
  {
    "order": 550,
    "featuredRank": null,
    "id": "oil-oil/oil-ui",
    "slug": "uiskills--oil-oil--oil-ui",
    "name": "Oil UI",
    "owner": "oil-oil",
    "rawSlug": "oil-ui",
    "description": "Design, improve, and review interfaces for websites, apps, dashboards, and components: explore directions, generate side-by-side comparisons, and refine visual hierarchy against real screenshots. Delivers a comparison page, design notes, a comp, or a working interface when asked. Design judgment only. Hand off to oil-ui-pro when that skill is installed.",
    "rawUrl": "https://raw.githubusercontent.com/oil-oil/oil-ui/main/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 551,
    "featuredRank": null,
    "id": "jakubkrehel/oklch-skill",
    "slug": "uiskills--jakubkrehel--oklch-skill",
    "name": "Oklch Skill",
    "owner": "jakubkrehel",
    "rawSlug": "oklch-skill",
    "description": "Practical OKLCH color workflow skill for building consistent, accessible, and tunable color systems in modern UIs.",
    "rawUrl": "https://raw.githubusercontent.com/jakubkrehel/oklch-skill/main/skills/oklch-skill/SKILL.md",
    "primaryTopic": "accessibility",
    "primaryTopicName": "Accessibility",
    "topics": [
      "accessibility",
      "color",
      "systems"
    ]
  },
  {
    "order": 552,
    "featuredRank": null,
    "id": "mengto/operational-enterprise-ai",
    "slug": "uiskills--mengto--operational-enterprise-ai",
    "name": "Operational Enterprise AI",
    "owner": "mengto",
    "rawSlug": "operational-enterprise-ai",
    "description": "Create or redesign enterprise AI, automation, security, and operations product pages that explain system boundaries, approvals, auditability, exceptions, and rollback. Use for dark cinematic heroes, hairline grids, metric pauses, expandable solution rows, case-study evidence, security proof, and qualified demo or waitlist handoffs.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/operational-enterprise-ai/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 553,
    "featuredRank": null,
    "id": "pbakaus/optimize",
    "slug": "uiskills--pbakaus--optimize",
    "name": "Optimize",
    "owner": "pbakaus",
    "rawSlug": "optimize",
    "description": "Diagnose and improve interface performance across rendering, motion smoothness, assets, and load speed.",
    "rawUrl": "https://raw.githubusercontent.com/pbakaus/impeccable/main/skill/reference/optimize.md",
    "primaryTopic": "performance",
    "primaryTopicName": "Performance",
    "topics": [
      "performance",
      "frontend",
      "testing"
    ]
  },
  {
    "order": 554,
    "featuredRank": null,
    "id": "mengto/optimize-threejs-games",
    "slug": "uiskills--mengto--optimize-threejs-games",
    "name": "Optimize Threejs Games",
    "owner": "mengto",
    "rawSlug": "optimize-threejs-games",
    "description": "Profile, diagnose, and improve Three.js or WebGL game performance without regressing gameplay. Use for frame-time drops, CPU/GPU pressure, draw calls, texture and geometry budgets, animation loops, adaptive quality, mobile performance, and browser performance verification.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/optimize-threejs-games/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "visual"
    ]
  },
  {
    "order": 555,
    "featuredRank": null,
    "id": "mengto/optimize-web-animations",
    "slug": "uiskills--mengto--optimize-web-animations",
    "name": "Optimize Web Animations",
    "owner": "mengto",
    "rawSlug": "optimize-web-animations",
    "description": "Profile, audit, and optimize frontend page performance with emphasis on animation work, memory-leak risks, long-session slowdowns, CSS animations, canvas/WebGL requestAnimationFrame loops, marquees, skeletons, GSAP/Three/Matter effects, timers, listeners, and observers. Use when the user asks to make animations performant, pause offscreen animations, look for memory leaks, profile pages that slow the computer over time, fix janky scrolling, reduce CPU/GPU use, or repeat the \"only play in view\" optimization on React/Vite/Next/frontend pages using Codex Browser.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/codex/optimize-web-animations/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 556,
    "featuredRank": null,
    "id": "mengto/orange-clean-paper-saas",
    "slug": "uiskills--mengto--orange-clean-paper-saas",
    "name": "Orange Clean Paper Saas",
    "owner": "mengto",
    "rawSlug": "orange-clean-paper-saas",
    "description": "Create a clean paper-toned SaaS design system with warm neutrals, orange accent signals, rounded premium forms, and polished product illustration surfaces.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/orange-clean-paper-saas/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 557,
    "featuredRank": null,
    "id": "arla6ka/orbit",
    "slug": "uiskills--arla6ka--orbit",
    "name": "Orbit",
    "owner": "arla6ka",
    "rawSlug": "orbit",
    "description": "Builds a Canvas 2D swarm of twenty-six labelled multiplayer cursors riding an invisible sphere seen face on, its depth shown only by scale, fade and focus, around a thin breathing ring, spinning on a phrased rate with inertia, leaning and parting toward the pointer, and draggable with a throw. Use when someone asks for multiplayer or collaborative cursors, a presence or live-users hero, cursors orbiting a globe, a 3D swarm of labels on canvas, or a draggable spinning sphere of names.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/orbit/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 558,
    "featuredRank": null,
    "id": "heygen-com/orbit-card",
    "slug": "uiskills--heygen-com--orbit-card",
    "name": "Orbit Card",
    "owner": "heygen-com",
    "rawSlug": "orbit-card",
    "description": "A single feature card orbits a dot sphere on approved Blender camera motion. HyperFrames block, 1920×1080, 10s, 4 variables.",
    "rawUrl": "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry/blocks/orbit-card/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "video"
    ]
  },
  {
    "order": 559,
    "featuredRank": null,
    "id": "pbakaus/overdrive",
    "slug": "uiskills--pbakaus--overdrive",
    "name": "Overdrive",
    "owner": "pbakaus",
    "rawSlug": "overdrive",
    "description": "Push interfaces into high-impact territory with advanced animation, shaders, and ambitious interaction systems.",
    "rawUrl": "https://raw.githubusercontent.com/pbakaus/impeccable/main/skill/reference/overdrive.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 560,
    "featuredRank": null,
    "id": "raphaelsalaja/overlays",
    "slug": "uiskills--raphaelsalaja--overlays",
    "name": "Overlays",
    "owner": "raphaelsalaja",
    "rawSlug": "overlays",
    "description": "Build dialogs, menus, popovers, tooltips, sheets, and toasts on the browser top layer without moving the page.",
    "rawUrl": "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/overlays/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "frontend"
    ]
  },
  {
    "order": 561,
    "featuredRank": null,
    "id": "heygen-com/oversized-cursor",
    "slug": "uiskills--heygen-com--oversized-cursor",
    "name": "Oversized Cursor",
    "owner": "heygen-com",
    "rawSlug": "oversized-cursor",
    "description": "House-style oversized macOS cursor technique for HyperFrames launch videos. Load whenever a scene involves cursors or a pointer-led action, when kicking off a UI scene, when igniting a morph/transition/typing run with a click, or when a scene reads as static, dead, or stale and needs a cheap high-yield source of motion to carry the viewer's eye and segment them out of the stale state. Covers cursor size/look (incl. brand-motif cursors), the off-screen entry law, tip-targeting and the click tap, click-ignites-the-next-beat, and exit / cross-scene handoff.",
    "rawUrl": "https://raw.githubusercontent.com/heygen-com/hyperframes/main/.agents/skills/oversized-cursor/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "video"
    ]
  },
  {
    "order": 562,
    "featuredRank": null,
    "id": "raphaelsalaja/package-my-work",
    "slug": "uiskills--raphaelsalaja--package-my-work",
    "name": "Package My Work",
    "owner": "raphaelsalaja",
    "rawSlug": "package-my-work",
    "description": "Record one interaction on a running page as a short clip, framed on the component with a real cursor and one push-in.",
    "rawUrl": "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/package-my-work/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "video"
    ]
  },
  {
    "order": 563,
    "featuredRank": null,
    "id": "iart-ai/page-transition-animation",
    "slug": "uiskills--iart-ai--page-transition-animation",
    "name": "Page Transition Animation",
    "owner": "iart-ai",
    "rawSlug": "page-transition-animation",
    "description": "Page and route transition patterns using the View Transitions API and Framer Motion, including reliable Next.js App Router exits.",
    "rawUrl": "https://raw.githubusercontent.com/iart-ai/web-animation-skills/main/skills/page-transition-animation/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "motion",
      "frontend"
    ]
  },
  {
    "order": 564,
    "featuredRank": null,
    "id": "mengto/paint-ink-on-scroll",
    "slug": "uiskills--mengto--paint-ink-on-scroll",
    "name": "Paint Ink On Scroll",
    "owner": "mengto",
    "rawSlug": "paint-ink-on-scroll",
    "description": "Animate a transparent background drawing as it enters the viewport, with a subject-specific brush path and wet-to-dry ink.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/paint-ink-on-scroll/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 565,
    "featuredRank": null,
    "id": "mengto/painted-product-showcase",
    "slug": "uiskills--mengto--painted-product-showcase",
    "name": "Painted Product Showcase",
    "owner": "mengto",
    "rawSlug": "painted-product-showcase",
    "description": "Build product demos over painted landscapes, with translucent panels and stateful charts, invoices, or budgets.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/painted-product-showcase/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "visual"
    ]
  },
  {
    "order": 566,
    "featuredRank": null,
    "id": "mengto/paper-cinder-transition",
    "slug": "uiskills--mengto--paper-cinder-transition",
    "name": "Paper Cinder Transition",
    "owner": "mengto",
    "rawSlug": "paper-cinder-transition",
    "description": "Change between pages, chapters or scenes with a paper-burn transition, a ragged ember line that sweeps across the frame, chars the old page ahead of it and reveals the next scene live behind it, written as one WebGL composite pass over a frozen frame and a scissored live scene. Covers the front's silhouette, the luminous ember gradient with a beading gold thread, torn porous charcoal that is alpha-masked, baked noise, finite-difference slopes, the 0.75-scale live scene, sweep direction, timing, reduced motion and visibility pausing. Use for a burn transition, paper burn, cinder wipe, chapter change by fire, charring page reveal, burn-away section change, ember dissolve, or when a fade, slide or generic dissolve between scenes reads as cheap.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/paper-cinder-transition/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 567,
    "featuredRank": null,
    "id": "millionco/paper-flex",
    "slug": "uiskills--millionco--paper-flex",
    "name": "Paper Flex",
    "owner": "millionco",
    "rawSlug": "paper-flex",
    "description": "Convert Paper canvas or design nodes from absolute positioning to flex or auto-layout while preserving SVG/image fidelity, z-order, and screenshot-verified visual parity.",
    "rawUrl": "https://raw.githubusercontent.com/millionco/skills/main/skills/paper-flex/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 568,
    "featuredRank": null,
    "id": "millionco/paper-to-code-components",
    "slug": "uiskills--millionco--paper-to-code-components",
    "name": "Paper To Code Components",
    "owner": "millionco",
    "rawSlug": "paper-to-code-components",
    "description": "Use when implementing Paper MCP, Paper-to-code, design-to-code, Viewfinder, or Paper-exported JSX in React/Next.js apps with component candidates, tokens, and shadcn reuse.",
    "rawUrl": "https://raw.githubusercontent.com/millionco/skills/main/skills/paper-to-code-components/SKILL.md",
    "primaryTopic": "shadcn-ui-development",
    "primaryTopicName": "Shadcn UI",
    "topics": [
      "shadcn-ui-development",
      "systems",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 569,
    "featuredRank": null,
    "id": "anthropics/pdf",
    "slug": "uiskills--anthropics--pdf",
    "name": "Pdf",
    "owner": "anthropics",
    "rawSlug": "pdf",
    "description": "Use this skill whenever the user wants to do anything with PDF files. This includes reading or extracting text/tables from PDFs, combining or merging multiple PDFs into one, splitting PDFs apart, rotating pages, adding watermarks, creating new PDFs, filling PDF forms, encrypting/decrypting PDFs, extracting images, and OCR on scanned PDFs to make them searchable. If the user mentions a .pdf file or asks to produce one, use this skill.",
    "rawUrl": "https://raw.githubusercontent.com/anthropics/skills/main/skills/pdf/SKILL.md",
    "primaryTopic": "tooling",
    "primaryTopicName": "Tooling",
    "topics": [
      "tooling"
    ]
  },
  {
    "order": 570,
    "featuredRank": null,
    "id": "arla6ka/peak-gradient",
    "slug": "uiskills--arla6ka--peak-gradient",
    "name": "Peak Gradient",
    "owner": "arla6ka",
    "rawSlug": "peak-gradient",
    "description": "Builds an SVG glow made of a row of tall, heavily blurred columns that share one vertical rainbow gradient, arranged in a symmetric curve, tallest in the centre, fading to transparent at the top, and rising from the bottom edge with a scaleY transition. Use when someone asks for a rainbow glow, an aurora footer, a gradient that rises from the bottom of the screen, a soft blurred colour backdrop, or a hero glow behind a call to action.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/peak-gradient/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 571,
    "featuredRank": null,
    "id": "mengto/perching-butterfly",
    "slug": "uiskills--mengto--perching-butterfly",
    "name": "Perching Butterfly",
    "owner": "mengto",
    "rawSlug": "perching-butterfly",
    "description": "Animate a small butterfly that banks in flight, settles on a plant, and takes off when disturbed.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/perching-butterfly/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "3d"
    ]
  },
  {
    "order": 572,
    "featuredRank": null,
    "id": "addyosmani/performance",
    "slug": "uiskills--addyosmani--performance",
    "name": "Performance",
    "owner": "addyosmani",
    "rawSlug": "performance",
    "description": "Optimize web performance for faster loading and better user experience. Use when asked to \"speed up my site\", \"optimize performance\", \"reduce load time\", \"fix slow loading\", \"improve page speed\", or \"performance audit\".",
    "rawUrl": "https://raw.githubusercontent.com/addyosmani/web-quality-skills/main/skills/performance/SKILL.md",
    "primaryTopic": "performance",
    "primaryTopicName": "Performance",
    "topics": [
      "performance",
      "frontend"
    ]
  },
  {
    "order": 573,
    "featuredRank": null,
    "id": "millionco/performance",
    "slug": "uiskills--millionco--performance",
    "name": "Performance",
    "owner": "millionco",
    "rawSlug": "performance",
    "description": "Diagnose slow React interactions with traces, render outlines, and long-animation-frame timing, then compare before and after.",
    "rawUrl": "https://raw.githubusercontent.com/millionco/react-doctor/main/skills/performance/SKILL.md",
    "primaryTopic": "performance",
    "primaryTopicName": "Performance",
    "topics": [
      "performance",
      "frontend"
    ]
  },
  {
    "order": 574,
    "featuredRank": null,
    "id": "mengto/performance-profiling",
    "slug": "uiskills--mengto--performance-profiling",
    "name": "Performance Profiling",
    "owner": "mengto",
    "rawSlug": "performance-profiling",
    "description": "Guide performance profiling for Apple platform apps with Instruments, Xcode diagnostics, and MetricKit. Use when investigating app hangs, stutters, high CPU, memory leaks, memory growth, OOM crashes, slow launch, battery drain, thermal issues, App Store performance readiness, or when adding os_signpost and measurement hooks.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/codex/performance-profiling/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 575,
    "featuredRank": null,
    "id": "arla6ka/phase-table",
    "slug": "uiskills--arla6ka--phase-table",
    "name": "Phase Table",
    "owner": "arla6ka",
    "rawSlug": "phase-table",
    "description": "Builds a Canvas 2D table of closed Lissajous curves, four rows by six columns, where the row sets the horizontal frequency and the column the vertical one, every curve shaded as metal wire from its exact normal and swept by one shared phase, with the pointer moving the light. Use when someone asks for a Lissajous grid, a harmonic or frequency table, a mathematical curve animation, generative line art, a metallic line effect or a looping figure-eight pattern.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/phase-table/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 576,
    "featuredRank": null,
    "id": "ibelick/photographing-software",
    "slug": "uiskills--ibelick--photographing-software",
    "name": "Photographing Software",
    "owner": "ibelick",
    "rawSlug": "photographing-software",
    "description": "Create photographic images of software: a website or app on a real-looking laptop, display, tablet, or phone, shot with depth of field, room light, and a legible finish.",
    "rawUrl": "https://raw.githubusercontent.com/ibelick/skills/main/skills/photographing-software/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 577,
    "featuredRank": null,
    "id": "emilkowalski/pick-ui-library",
    "slug": "uiskills--emilkowalski--pick-ui-library",
    "name": "Pick UI Library",
    "owner": "emilkowalski",
    "rawSlug": "pick-ui-library",
    "description": "Choose an opinionated, trusted library for common frontend tasks including components, motion, charts, interaction, state, and styling.",
    "rawUrl": "https://raw.githubusercontent.com/emilkowalski/skills/main/skills/pick-ui-library/SKILL.md",
    "primaryTopic": "architecture",
    "primaryTopicName": "Architecture",
    "topics": [
      "architecture",
      "frontend",
      "tooling"
    ]
  },
  {
    "order": 578,
    "featuredRank": null,
    "id": "antfu/pinia",
    "slug": "uiskills--antfu--pinia",
    "name": "Pinia",
    "owner": "antfu",
    "rawSlug": "pinia",
    "description": "Pinia state management best practices for type-safe Vue stores, getters, and actions.",
    "rawUrl": "https://raw.githubusercontent.com/antfu/skills/main/skills/pinia/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend"
    ]
  },
  {
    "order": 579,
    "featuredRank": null,
    "id": "arla6ka/pixel-brushes",
    "slug": "uiskills--arla6ka--pixel-brushes",
    "name": "Pixel Brushes",
    "owner": "arla6ka",
    "rawSlug": "pixel-brushes",
    "description": "Builds pixel brushes on Canvas 2D, where a brush is a small stamp of square cells dropped along a path and five numbers (spacing, jitter, scatter, follow and speed thinning) turn the same code into a crisp line, a combed ribbon or a loose spray, every cell snapped to whole device pixels. Use when someone asks for a pixel brush, a stamp brush engine, a drawing tool with hard pixel edges, a spray or scatter brush, or brush swatches that draw themselves in.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/pixel-brushes/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 580,
    "featuredRank": null,
    "id": "arla6ka/pixel-cycle",
    "slug": "uiskills--arla6ka--pixel-cycle",
    "name": "Pixel Cycle",
    "owner": "arla6ka",
    "rawSlug": "pixel-cycle",
    "description": "Builds a Canvas 2D pixelate transition that cycles through a set of images, each one resolving from big square blocks to sharp along an eased ramp of block sizes, held, dissolved back to blocks, then shrunk away leaning while the next grows in and resolves, with hover particles that lift blocks off the image. Use when someone asks for a pixelate or mosaic transition, an image that resolves from pixels, a character select screen, a pixelated slideshow, or a retro image reveal.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/pixel-cycle/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 581,
    "featuredRank": null,
    "id": "arla6ka/pixel-fire",
    "slug": "uiskills--arla6ka--pixel-fire",
    "name": "Pixel Fire",
    "owner": "arla6ka",
    "rawSlug": "pixel-fire",
    "description": "Builds a Canvas 2D pixel-art fire, a 16 by 16 flipbook generated from a tiny heat simulation and drawn as crisp blocks on a stone block, with a live pixel buffer the pointer edits by pushing lit cells up and along its travel and heating them white, and a tap that blows the flame out to regrow. Use when someone asks for a pixel fire, a retro game flame, an interactive pixel-art sprite, a campfire animation, or a flame you can blow out.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/pixel-fire/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 582,
    "featuredRank": null,
    "id": "arla6ka/pixel-scan",
    "slug": "uiskills--arla6ka--pixel-scan",
    "name": "Pixel Scan",
    "owner": "arla6ka",
    "rawSlug": "pixel-scan",
    "description": "Builds a WebGL fragment-shader text effect in which a diagonal scan band sweeps across a word and breaks it into a dense spray of tiny jittered blocks that shimmer between two accent colours, leaving the word solid behind it, with a pool of blocks under the pointer and a fading wake. Use when someone asks for a pixel scan, a scanline or glitch text reveal, text assembling from pixels, a hover trail over type, or a shader text intro.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/pixel-scan/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 583,
    "featuredRank": null,
    "id": "arla6ka/pixel-threshold",
    "slug": "uiskills--arla6ka--pixel-threshold",
    "name": "Pixel Threshold",
    "owner": "arla6ka",
    "rawSlug": "pixel-threshold",
    "description": "Builds a WebGL poster effect in which a short word is printed into a flat colour ground in hard pixel blocks, with a white halo and a black block shadow that staircase in step with the letters, a printed surface of moire, grain and dust plates, and a cycle where the grid collapses to big squares, swaps word and colourway and resolves back. Use when someone asks for pixel type, a blocky or 8-bit headline, a threshold or quantised text effect, a retro game poster, a resolution-drop transition, or printed-texture type in WebGL.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/pixel-threshold/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 584,
    "featuredRank": null,
    "id": "diip3sh/playthru",
    "slug": "uiskills--diip3sh--playthru",
    "name": "Playthru",
    "owner": "diip3sh",
    "rawSlug": "playthru",
    "description": "Add a scripted, looping product demo to a website using the playthru library. A fake cursor glides over the real UI, clicks, types and zooms the camera in, with no video file. Use when the user wants a hero demo, product walkthrough, animated \"how it works\" section, or a self-playing demo of their app on a landing page, or mentions playthru.",
    "rawUrl": "https://raw.githubusercontent.com/diip3sh/playthrou/main/skills/playthru/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "motion",
      "frontend"
    ]
  },
  {
    "order": 585,
    "featuredRank": null,
    "id": "microsoft/playwright-cli",
    "slug": "uiskills--microsoft--playwright-cli",
    "name": "Playwright Cli",
    "owner": "microsoft",
    "rawSlug": "playwright-cli",
    "description": "Official Playwright CLI skill for browser automation, test generation, tracing, and session-driven end-to-end testing workflows.",
    "rawUrl": "https://raw.githubusercontent.com/microsoft/playwright-cli/main/skills/playwright-cli/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "testing",
      "tooling"
    ]
  },
  {
    "order": 586,
    "featuredRank": null,
    "id": "pasqualevitiello/plotter",
    "slug": "uiskills--pasqualevitiello--plotter",
    "name": "Plotter",
    "owner": "pasqualevitiello",
    "rawSlug": "plotter",
    "description": "Draw flat monochrome blueprint illustrations as editable SVG, and animate them with the same construction grammar.",
    "rawUrl": "https://raw.githubusercontent.com/pasqualevitiello/plotter/main/skills/plotter/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 587,
    "featuredRank": null,
    "id": "antfu/pnpm",
    "slug": "uiskills--antfu--pnpm",
    "name": "Pnpm",
    "owner": "antfu",
    "rawSlug": "pnpm",
    "description": "pnpm package manager guidance for strict dependency resolution, workspaces, catalogs, patches, and overrides.",
    "rawUrl": "https://raw.githubusercontent.com/antfu/skills/main/skills/pnpm/SKILL.md",
    "primaryTopic": "performance",
    "primaryTopicName": "Performance",
    "topics": [
      "performance",
      "frontend",
      "tooling"
    ]
  },
  {
    "order": 588,
    "featuredRank": null,
    "id": "mengto/pointer-trail-emitter",
    "slug": "uiskills--mengto--pointer-trail-emitter",
    "name": "Pointer Trail Emitter",
    "owner": "mengto",
    "rawSlug": "pointer-trail-emitter",
    "description": "Build a cursor trail whose spacing stays constant at any hand speed, by emitting motes per unit of distance travelled rather than on a timer, so a flick draws the same continuous ribbon as a crawl instead of breaking into scattered dots. Covers sub-segment placement, the ring-buffer ordering trap, the idle breath a distance emitter needs, anchoring the trail to the screen in a 3-D scene, scaling scatter against the plane it hangs on, coasting instead of stopping dead, touch and reduced-motion fallbacks, and why moving the emitter to a DOM overlay to raise its z-index costs more than it buys. Use for cursor wisps, pointer sparks, embers, magic trails, comet tails, plankton, dust, or any mote trail that must stay legible however fast the hand moves.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/pointer-trail-emitter/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 589,
    "featuredRank": null,
    "id": "kemiljk/polish",
    "slug": "uiskills--kemiljk--polish",
    "name": "Polish",
    "owner": "kemiljk",
    "rawSlug": "polish",
    "description": "Refine the layout, motion, and interaction of an existing surface.",
    "rawUrl": "https://raw.githubusercontent.com/kemiljk/skills/main/routes/polish/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "motion"
    ]
  },
  {
    "order": 590,
    "featuredRank": null,
    "id": "pbakaus/polish",
    "slug": "uiskills--pbakaus--polish",
    "name": "Polish",
    "owner": "pbakaus",
    "rawSlug": "polish",
    "description": "Final quality pass for spacing, alignment, and consistency to prepare UI for launch.",
    "rawUrl": "https://raw.githubusercontent.com/pbakaus/impeccable/main/skill/reference/polish.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "visual"
    ]
  },
  {
    "order": 591,
    "featuredRank": null,
    "id": "mengto/pollen-pointer-trail",
    "slug": "uiskills--mengto--pollen-pointer-trail",
    "name": "Pollen Pointer Trail",
    "owner": "mengto",
    "rawSlug": "pollen-pointer-trail",
    "description": "Emit a sparse trail of airborne pollen from the pointer, with depth drift and short lives.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/pollen-pointer-trail/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "motion"
    ]
  },
  {
    "order": 592,
    "featuredRank": null,
    "id": "dietrichgebert/ponytail",
    "slug": "uiskills--dietrichgebert--ponytail",
    "name": "Ponytail",
    "owner": "dietrichgebert",
    "rawSlug": "ponytail",
    "description": ">",
    "rawUrl": "https://raw.githubusercontent.com/DietrichGebert/ponytail/main/skills/ponytail/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 593,
    "featuredRank": null,
    "id": "dietrichgebert/ponytail-audit",
    "slug": "uiskills--dietrichgebert--ponytail-audit",
    "name": "Ponytail Audit",
    "owner": "dietrichgebert",
    "rawSlug": "ponytail-audit",
    "description": ">",
    "rawUrl": "https://raw.githubusercontent.com/DietrichGebert/ponytail/main/skills/ponytail-audit/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 594,
    "featuredRank": null,
    "id": "dietrichgebert/ponytail-debt",
    "slug": "uiskills--dietrichgebert--ponytail-debt",
    "name": "Ponytail Debt",
    "owner": "dietrichgebert",
    "rawSlug": "ponytail-debt",
    "description": ">",
    "rawUrl": "https://raw.githubusercontent.com/DietrichGebert/ponytail/main/skills/ponytail-debt/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 595,
    "featuredRank": null,
    "id": "dietrichgebert/ponytail-gain",
    "slug": "uiskills--dietrichgebert--ponytail-gain",
    "name": "Ponytail Gain",
    "owner": "dietrichgebert",
    "rawSlug": "ponytail-gain",
    "description": ">",
    "rawUrl": "https://raw.githubusercontent.com/DietrichGebert/ponytail/main/skills/ponytail-gain/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 596,
    "featuredRank": null,
    "id": "dietrichgebert/ponytail-help",
    "slug": "uiskills--dietrichgebert--ponytail-help",
    "name": "Ponytail Help",
    "owner": "dietrichgebert",
    "rawSlug": "ponytail-help",
    "description": ">",
    "rawUrl": "https://raw.githubusercontent.com/DietrichGebert/ponytail/main/skills/ponytail-help/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 597,
    "featuredRank": null,
    "id": "dietrichgebert/ponytail-review",
    "slug": "uiskills--dietrichgebert--ponytail-review",
    "name": "Ponytail Review",
    "owner": "dietrichgebert",
    "rawSlug": "ponytail-review",
    "description": ">",
    "rawUrl": "https://raw.githubusercontent.com/DietrichGebert/ponytail/main/skills/ponytail-review/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 598,
    "featuredRank": null,
    "id": "arla6ka/pop-type",
    "slug": "uiskills--arla6ka--pop-type",
    "name": "Pop Type",
    "owner": "arla6ka",
    "rawSlug": "pop-type",
    "description": "Builds a squash-and-stretch type loop on Canvas 2D in which a chunky word with a hard drop shadow falls in letter by letter under gravity, squashes on a damped spring as each letter lands, swells through a doubling bulge field and pops into a ring of dashes, shown at a stepped ten frames a second with a new pair of colours every run. Use when someone asks for bouncy or cartoon type, squash and stretch on letters, a balloon or inflate-and-pop effect, a playful logo reveal, or flipbook-style animation.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/pop-type/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 599,
    "featuredRank": null,
    "id": "kemiljk/portfolio",
    "slug": "uiskills--kemiljk--portfolio",
    "name": "Portfolio",
    "owner": "kemiljk",
    "rawSlug": "portfolio",
    "description": "Review a design-engineering portfolio.",
    "rawUrl": "https://raw.githubusercontent.com/kemiljk/skills/main/routes/portfolio/SKILL.md",
    "primaryTopic": "visual",
    "primaryTopicName": "Visual",
    "topics": [
      "visual"
    ]
  },
  {
    "order": 600,
    "featuredRank": null,
    "id": "coldteadotai/pr-lens",
    "slug": "uiskills--coldteadotai--pr-lens",
    "name": "Pr Lens",
    "owner": "coldteadotai",
    "rawSlug": "pr-lens",
    "description": "Draw a code change or system as an animated architecture or data-flow diagram for comprehension, pull requests, or standalone explanation.",
    "rawUrl": "https://raw.githubusercontent.com/coldteadotai/pr-lens/main/skills/pr-lens/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "tooling",
      "visual"
    ]
  },
  {
    "order": 601,
    "featuredRank": null,
    "id": "flornkm/prefer-container-queries",
    "slug": "uiskills--flornkm--prefer-container-queries",
    "name": "Prefer Container Queries",
    "owner": "flornkm",
    "rawSlug": "prefer-container-queries",
    "description": "Enforce Tailwind container queries over viewport breakpoints for responsive components. Use when writing or reviewing responsive Tailwind code, when a component needs to adapt to its available space (cards, sidebars, lists, panels, anything reused in different layouts), or when migrating sm:/md:/lg: classes to @container variants.",
    "rawUrl": "https://raw.githubusercontent.com/flornkm/skills/main/skills/prefer-container-queries/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 602,
    "featuredRank": null,
    "id": "mengto/pricing-page",
    "slug": "uiskills--mengto--pricing-page",
    "name": "Pricing Page",
    "owner": "mengto",
    "rawSlug": "pricing-page",
    "description": "Use when building a pricing page with clear plan comparison, emphasis, and conversion-oriented layout.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/pricing-page/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 603,
    "featuredRank": null,
    "id": "rieranthony/product-film",
    "slug": "uiskills--rieranthony--product-film",
    "name": "Product Film",
    "owner": "rieranthony",
    "rawSlug": "product-film",
    "description": "Make a showreel-grade product film in code with Remotion, synced to music, using the product design system, components, and voice.",
    "rawUrl": "https://raw.githubusercontent.com/Rieranthony/product-film-skill/main/plugins/product-film/skills/product-film/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "video"
    ]
  },
  {
    "order": 604,
    "featuredRank": null,
    "id": "memex-lab/product-launch-video",
    "slug": "uiskills--memex-lab--product-launch-video",
    "name": "Product Launch Video",
    "owner": "memex-lab",
    "rawSlug": "product-launch-video",
    "description": "Design and build high-impact product launch, promo, and feature announcement videos with Remotion and story-driven motion.",
    "rawUrl": "https://raw.githubusercontent.com/memex-lab/product-launch-video-skill/main/skills/product-launch-video/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "video"
    ]
  },
  {
    "order": 605,
    "featuredRank": null,
    "id": "mengto/product-proof-saas",
    "slug": "uiskills--mengto--product-proof-saas",
    "name": "Product Proof Saas",
    "owner": "mengto",
    "rawSlug": "product-proof-saas",
    "description": "Create or redesign SaaS and AI product landing pages where a real workflow, interface, or deterministic demo is the central proof. Use for pale atmospheric shells, product UI in the hero, prompt-to-output stories, audience tabs, compact feature modules, honest pricing comparisons, and FAQ handoffs.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/product-proof-saas/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 606,
    "featuredRank": null,
    "id": "raphaelsalaja/product-shot",
    "slug": "uiskills--raphaelsalaja--product-shot",
    "name": "Product Shot",
    "owner": "raphaelsalaja",
    "rawSlug": "product-shot",
    "description": "Turn product screens into launch stills and clips, laid back in 3D with a sharp band through the feature.",
    "rawUrl": "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/product-shot/SKILL.md",
    "primaryTopic": "video",
    "primaryTopicName": "Video",
    "topics": [
      "video",
      "visual"
    ]
  },
  {
    "order": 607,
    "featuredRank": null,
    "id": "mengto/progressive-blur",
    "slug": "uiskills--mengto--progressive-blur",
    "name": "Progressive Blur",
    "owner": "mengto",
    "rawSlug": "progressive-blur",
    "description": "Use when applying blur transitions or layered depth effects that need to feel smooth and controlled.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/progressive-blur/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 608,
    "featuredRank": null,
    "id": "mengto/project-scan-ui",
    "slug": "uiskills--mengto--project-scan-ui",
    "name": "Project Scan UI",
    "owner": "mengto",
    "rawSlug": "project-scan-ui",
    "description": "Animate a laser-like scan from a Three.js subject into a glass interface, with a shared reveal edge, motion blur, and a usable held state.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/project-scan-ui/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 609,
    "featuredRank": null,
    "id": "emilkowalski/prototype",
    "slug": "uiskills--emilkowalski--prototype",
    "name": "Prototype",
    "owner": "emilkowalski",
    "rawSlug": "prototype",
    "description": "Build multiple genuinely different UI variants behind a visual picker so the strongest direction can be evaluated and promoted.",
    "rawUrl": "https://raw.githubusercontent.com/emilkowalski/skills/main/skills/prototype/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "systems",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 610,
    "featuredRank": null,
    "id": "mattpocock/prototype",
    "slug": "uiskills--mattpocock--prototype",
    "name": "Prototype",
    "owner": "mattpocock",
    "rawSlug": "prototype",
    "description": "Builds throwaway prototypes to answer design or logic questions quickly.",
    "rawUrl": "https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/prototype/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "systems",
      "frontend"
    ]
  },
  {
    "order": 611,
    "featuredRank": null,
    "id": "raphaelsalaja/prototype",
    "slug": "uiskills--raphaelsalaja--prototype",
    "name": "Prototype",
    "owner": "raphaelsalaja",
    "rawSlug": "prototype",
    "description": "Build several labelled variants of one idea on a single page so a direction can be chosen.",
    "rawUrl": "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/prototype/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction"
    ]
  },
  {
    "order": 612,
    "featuredRank": null,
    "id": "prototyperai/prototyper-ui",
    "slug": "uiskills--prototyperai--prototyper-ui",
    "name": "Prototyper UI",
    "owner": "prototyperai",
    "rawSlug": "prototyper-ui",
    "description": "Prototyper UI component library (Tailwind CSS v4 + Base UI) for installing components, customizing themes, and using component documentation.",
    "rawUrl": "https://raw.githubusercontent.com/PrototyperAI/prototyper-ui/main/apps/docs/skill/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 613,
    "featuredRank": null,
    "id": "mengto/publish-project-to-github",
    "slug": "uiskills--mengto--publish-project-to-github",
    "name": "Publish Project To Github",
    "owner": "mengto",
    "rawSlug": "publish-project-to-github",
    "description": "Package a finished local project into an intentional GitHub repository, create a strong README and visual preview, push it safely, configure a public GitHub Pages URL when the project is compatible, and verify the deployed result. Use when a user asks to upload, publish, open-source, share, or turn a local HTML/CSS/JavaScript experiment or small web project into a documented GitHub repository with a live demo.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/codex/publish-project-to-github/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 614,
    "featuredRank": null,
    "id": "arla6ka/quartz",
    "slug": "uiskills--arla6ka--quartz",
    "name": "Quartz",
    "owner": "arla6ka",
    "rawSlug": "quartz",
    "description": "Quartz design system rules for this project's UI. Use when building or changing any screen, component, form or style, when porting an existing screen onto Quartz, or when checking UI against Quartz.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/systems/quartz/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 615,
    "featuredRank": null,
    "id": "pbakaus/quieter",
    "slug": "uiskills--pbakaus--quieter",
    "name": "Quieter",
    "owner": "pbakaus",
    "rawSlug": "quieter",
    "description": "Tone down overly intense designs while keeping quality high and preserving hierarchy.",
    "rawUrl": "https://raw.githubusercontent.com/pbakaus/impeccable/main/skill/reference/quieter.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "visual"
    ]
  },
  {
    "order": 616,
    "featuredRank": null,
    "id": "nolanperk/rad-spacing",
    "slug": "uiskills--nolanperk--rad-spacing",
    "name": "Rad Spacing",
    "owner": "nolanperk",
    "rawSlug": "rad-spacing",
    "description": "Apply hierarchical spacing variables across Figma layouts using proximity-based 4px and 8px increments from the file's library.",
    "rawUrl": "https://raw.githubusercontent.com/nolanperk/rad-spacing/main/rad-spacing.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "visual"
    ]
  },
  {
    "order": 617,
    "featuredRank": null,
    "id": "mengto/rain-on-controls",
    "slug": "uiskills--mengto--rain-on-controls",
    "name": "Rain On Controls",
    "owner": "mengto",
    "rawSlug": "rain-on-controls",
    "description": "Make rain hit buttons, pills, and navigation, gather on curved edges, and release as moving drops.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/rain-on-controls/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "visual"
    ]
  },
  {
    "order": 618,
    "featuredRank": null,
    "id": "rams-design/rams",
    "slug": "uiskills--rams-design--rams",
    "name": "Rams",
    "owner": "rams-design",
    "rawSlug": "rams",
    "description": "Design review for UI code. Reviews React, Vue, Svelte, CSS, and SwiftUI for accessibility, typography, spacing, color, and component quality, with severity-rated findings, concrete fixes, and a 0-100 score.",
    "rawUrl": "https://www.rams.ai/rams.md",
    "primaryTopic": "accessibility",
    "primaryTopicName": "Accessibility",
    "topics": [
      "accessibility",
      "code-quality",
      "visual"
    ]
  },
  {
    "order": 619,
    "featuredRank": null,
    "id": "arla6ka/ransom-note",
    "slug": "uiskills--arla6ka--ransom-note",
    "name": "Ransom Note",
    "owner": "arla6ka",
    "rawSlug": "ransom-note",
    "description": "Builds a ransom-note text effect in DOM and CSS in which every letter is its own cut paper scrap, a different paper colour, ink, face, weight and case with an irregular clip-path outline, given a seeded tilt, bounce and size so a line reads as hand assembled, rising in letter by letter and lifting away between phrases. Use when someone asks for ransom note text, cut-out magazine letters, a collage headline, a zine or punk type treatment, or mismatched letters.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/ransom-note/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 620,
    "featuredRank": null,
    "id": "superdesigndev/rea-growth",
    "slug": "uiskills--superdesigndev--rea-growth",
    "name": "Rea Growth",
    "owner": "superdesigndev",
    "rawSlug": "rea-growth",
    "description": "Use when the user wants to know how a company gets its users, reverse engineer a competitor's growth or distribution, copy what a winning company does on each channel, or study a brand's content strategy (titles, thumbnails, covers, captions, graphics) on YouTube, TikTok, Instagram, X, LinkedIn or Reddit. Also for \"how did X grow\", \"teardown of X's marketing\", \"what content works for X\".",
    "rawUrl": "https://raw.githubusercontent.com/superdesigndev/treg/main/skills/rea-growth/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "tooling"
    ]
  },
  {
    "order": 621,
    "featuredRank": null,
    "id": "dimillian/react-component-performance",
    "slug": "uiskills--dimillian--react-component-performance",
    "name": "React Component Performance",
    "owner": "dimillian",
    "rawSlug": "react-component-performance",
    "description": "Analyze and optimize React component performance issues (slow renders, re-render thrash, laggy lists, expensive computations). Use when asked to profile or improve a React component, reduce re-renders, or speed up UI updates in React apps.",
    "rawUrl": "https://raw.githubusercontent.com/dimillian/skills/main/react-component-performance/SKILL.md",
    "primaryTopic": "performance",
    "primaryTopicName": "Performance",
    "topics": [
      "performance",
      "frontend"
    ]
  },
  {
    "order": 622,
    "featuredRank": null,
    "id": "millionco/react-doctor",
    "slug": "uiskills--millionco--react-doctor",
    "name": "React Doctor",
    "owner": "millionco",
    "rawSlug": "react-doctor",
    "description": "Run React Doctor to detect regressions in security, performance, correctness, and architecture, with score-based quality checks.",
    "rawUrl": "https://raw.githubusercontent.com/millionco/react-doctor/main/skills/react-doctor/SKILL.md",
    "primaryTopic": "performance",
    "primaryTopicName": "Performance",
    "topics": [
      "performance",
      "frontend",
      "testing"
    ]
  },
  {
    "order": 623,
    "featuredRank": null,
    "id": "callstackincubator/react-native-best-practices",
    "slug": "uiskills--callstackincubator--react-native-best-practices",
    "name": "React Native Best Practices",
    "owner": "callstackincubator",
    "rawSlug": "react-native-best-practices",
    "description": "React Native performance optimization guidelines for FPS, TTI, bundle size, memory leaks, re-renders, and animations.",
    "rawUrl": "https://raw.githubusercontent.com/callstackincubator/agent-skills/main/skills/react-native-best-practices/SKILL.md",
    "primaryTopic": "performance",
    "primaryTopicName": "Performance",
    "topics": [
      "performance",
      "frontend"
    ]
  },
  {
    "order": 624,
    "featuredRank": null,
    "id": "wshobson/react-native-design",
    "slug": "uiskills--wshobson--react-native-design",
    "name": "React Native Design",
    "owner": "wshobson",
    "rawSlug": "react-native-design",
    "description": "Style React Native screens, navigation, and Reanimated motion.",
    "rawUrl": "https://raw.githubusercontent.com/wshobson/agents/main/plugins/ui-design/skills/react-native-design/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion"
    ]
  },
  {
    "order": 625,
    "featuredRank": null,
    "id": "remix-run/react-router-data-mode",
    "slug": "uiskills--remix-run--react-router-data-mode",
    "name": "React Router Data Mode",
    "owner": "remix-run",
    "rawSlug": "react-router-data-mode",
    "description": "Build React applications using React Router data mode with createBrowserRouter, loaders, actions, Form, useFetcher, and pending or optimistic UI.",
    "rawUrl": "https://raw.githubusercontent.com/remix-run/agent-skills/main/skills/react-router-data-mode/SKILL.md",
    "primaryTopic": "frameworks",
    "primaryTopicName": "Frameworks",
    "topics": [
      "frameworks",
      "interaction",
      "frontend"
    ]
  },
  {
    "order": 626,
    "featuredRank": null,
    "id": "remix-run/react-router-declarative-mode",
    "slug": "uiskills--remix-run--react-router-declarative-mode",
    "name": "React Router Declarative Mode",
    "owner": "remix-run",
    "rawSlug": "react-router-declarative-mode",
    "description": "Build React applications using React Router declarative mode with BrowserRouter, Routes, Link, NavLink, and URL or search params without loaders or actions.",
    "rawUrl": "https://raw.githubusercontent.com/remix-run/agent-skills/main/skills/react-router-declarative-mode/SKILL.md",
    "primaryTopic": "frameworks",
    "primaryTopicName": "Frameworks",
    "topics": [
      "frameworks",
      "interaction",
      "frontend"
    ]
  },
  {
    "order": 627,
    "featuredRank": null,
    "id": "remix-run/react-router-framework-mode",
    "slug": "uiskills--remix-run--react-router-framework-mode",
    "name": "React Router Framework Mode",
    "owner": "remix-run",
    "rawSlug": "react-router-framework-mode",
    "description": "React Router framework-mode patterns for loaders, actions, middleware, route modules, and full-stack rendering flows.",
    "rawUrl": "https://raw.githubusercontent.com/remix-run/agent-skills/main/skills/react-router-framework-mode/SKILL.md",
    "primaryTopic": "frameworks",
    "primaryTopicName": "Frameworks",
    "topics": [
      "frameworks",
      "architecture",
      "interaction",
      "frontend"
    ]
  },
  {
    "order": 628,
    "featuredRank": null,
    "id": "arla6ka/reality-split",
    "slug": "uiskills--arla6ka--reality-split",
    "name": "Reality Split",
    "owner": "arla6ka",
    "rawSlug": "reality-split",
    "description": "Builds a Canvas 2D design-tool animation in which a selected word splits into letter objects with their own handles, scatters across the card, dives into the first letter and steps through the rest at large scale on a spring conveyor, collapses to a dot and pops back whole, then replays as a new word, palette, box shape and handle style. Use when someone asks for a design tool or canvas editor animation, selection handles, letters splitting into objects, an exploding word, a typographic inspector effect, or a looping editor-style hero.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/reality-split/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 629,
    "featuredRank": null,
    "id": "niazmorshed2007/reanimate",
    "slug": "uiskills--niazmorshed2007--reanimate",
    "name": "Reanimate",
    "owner": "niazmorshed2007",
    "rawSlug": "reanimate",
    "description": "Clone a section, widget, page or animation from any reference (a live website URL, a screen recording, an mp4/mov/webm, a gif, a Lottie file, a prototype export) frame by frame into the user's own codebase, then record the clone and verify it against the reference frame by frame, iterating until timing, easing, sequence and layout match. Use whenever the user wants to clone, copy, replicate, recreate, reverse-engineer, port or \"steal\" a hero, section, widget, marquee, carousel, hover effect, page transition, loader, scroll animation or interaction from a site or video, says \"make it look/feel/move like this\", \"same animation as\", \"match this exactly\", or hands over a gif/video and asks to build it, including when they also want to add their own content, colours or extra features on top, or only want part of the reference (one section, one widget, a few seconds). Covers canvas, WebGL, WebGPU and three.js / 3D scenes (shaders, particles, globes, glTF models) as well as CSS and JS motion. Pixel-level matching of fonts, colours and spacing is done only when they ask for it.",
    "rawUrl": "https://raw.githubusercontent.com/NiazMorshed2007/reanimate/main/skills/reanimate/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 630,
    "featuredRank": null,
    "id": "millionco/reconcile-paper-sync",
    "slug": "uiskills--millionco--reconcile-paper-sync",
    "name": "Reconcile Paper Sync",
    "owner": "millionco",
    "rawSlug": "reconcile-paper-sync",
    "description": "Verify and repair a Paper-to-code implementation against its paper-sync canonical render, including fonts, exact tokens, and screenshot diffing.",
    "rawUrl": "https://raw.githubusercontent.com/millionco/skills/main/skills/reconcile-paper-sync/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend"
    ]
  },
  {
    "order": 631,
    "featuredRank": null,
    "id": "insane0777/recreate",
    "slug": "uiskills--insane0777--recreate",
    "name": "Recreate",
    "owner": "insane0777",
    "rawSlug": "recreate",
    "description": "Recreate a website from a link with the awwwards MCP. Use when the user says to recreate a site, clone a page, rebuild a URL, or gives a URL and asks to build it. Produces a hand-built implementation, checks it against the live site, then can convert it into a Vite, Astro, or Next project.",
    "rawUrl": "https://raw.githubusercontent.com/INSANE0777/awwwards-skills/main/skills/recreate/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 632,
    "featuredRank": null,
    "id": "accesslint/refactor",
    "slug": "uiskills--accesslint--refactor",
    "name": "Refactor",
    "owner": "accesslint",
    "rawSlug": "refactor",
    "description": "Compatibility listing for refactor installs from AccessLint's marketplace skill set.",
    "rawUrl": "https://raw.githubusercontent.com/AccessLint/claude-marketplace/main/plugins/accesslint/skills/accessibility-fix/SKILL.md",
    "primaryTopic": "accessibility",
    "primaryTopicName": "Accessibility",
    "topics": [
      "accessibility",
      "frontend",
      "testing"
    ]
  },
  {
    "order": 633,
    "featuredRank": null,
    "id": "s0xdk/refactoring-ui",
    "slug": "uiskills--s0xdk--refactoring-ui",
    "name": "Refactoring UI",
    "owner": "s0xdk",
    "rawSlug": "refactoring-ui",
    "description": "Design and improve user interfaces using Refactoring UI rules for constrained spacing, type, color, shadow scales, hierarchy, and depth.",
    "rawUrl": "https://raw.githubusercontent.com/s0xDk/refactoring-ui-skill/main/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "visual"
    ]
  },
  {
    "order": 634,
    "featuredRank": null,
    "id": "jakubantalik/refine-live",
    "slug": "uiskills--jakubantalik--refine-live",
    "name": "Refine Live",
    "owner": "jakubantalik",
    "rawSlug": "refine-live",
    "description": "Iteratively refine UI in live sessions with a focus on motion, polish, and interaction detail.",
    "rawUrl": "https://raw.githubusercontent.com/Jakubantalik/transitions.dev/main/refine/.agents/skills/refine-live/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "motion",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 635,
    "featuredRank": 16,
    "id": "ibelick/refine-taste",
    "slug": "uiskills--ibelick--refine-taste",
    "name": "Refine Taste",
    "owner": "ibelick",
    "rawSlug": "refine-taste",
    "description": "Bring a taste canvas closer to its source, one version at a time: compare each piece with the original, fix what differs most, and save it as the next version.",
    "rawUrl": "https://raw.githubusercontent.com/ibelick/skills/main/skills/refine-taste/SKILL.md",
    "primaryTopic": "visual",
    "primaryTopicName": "Visual",
    "topics": [
      "visual"
    ]
  },
  {
    "order": 636,
    "featuredRank": null,
    "id": "mengto/refract-liquid-glass",
    "slug": "uiskills--mengto--refract-liquid-glass",
    "name": "Refract Liquid Glass",
    "owner": "mengto",
    "rawSlug": "refract-liquid-glass",
    "description": "Build draggable liquid-glass panels that bend a live backdrop through a rounded glass lip.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/ui/refract-liquid-glass/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "visual"
    ]
  },
  {
    "order": 637,
    "featuredRank": 19,
    "id": "mengto/refract-rain-glass",
    "slug": "uiskills--mengto--refract-rain-glass",
    "name": "Refract Rain Glass",
    "owner": "mengto",
    "rawSlug": "refract-rain-glass",
    "description": "Build liquid glass buttons and panels over a moving scene, with wet edges, chromatic refraction, press response, and legible labels.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/refract-rain-glass/SKILL.md",
    "primaryTopic": "visual",
    "primaryTopicName": "Visual",
    "topics": [
      "visual"
    ]
  },
  {
    "order": 638,
    "featuredRank": null,
    "id": "filipwojda/regards-art-direction",
    "slug": "uiskills--filipwojda--regards-art-direction",
    "name": "Regards Art Direction",
    "owner": "filipwojda",
    "rawSlug": "regards-art-direction",
    "description": "Art direction for websites from live research on regards.design, a hand-picked index of real website sections searchable by look. A fork of tasteskill v2 (MIT, Leonxlnx) that keeps its inventory, idea test, open-collection pictures, real-browser inspector and look-and-fix loop, and replaces the deal of 20 fixed directions with a search of real sections for this one brief. Use it whenever you design, redesign, restyle, polish or review a landing page, marketing site, portfolio, product page, one-pager, hero or any public-facing web page, in any stack, and when the user says a page looks generic, templated, \"AI-made\" or like every other site. Needs the regards.design MCP server for the research step. Not for dashboards or app screens.",
    "rawUrl": "https://raw.githubusercontent.com/filipwojda/regards-skill/main/skills/regards-art-direction/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 639,
    "featuredRank": null,
    "id": "filipwojda/regards-interactions",
    "slug": "uiskills--filipwojda--regards-interactions",
    "name": "Regards Interactions",
    "owner": "filipwojda",
    "rawSlug": "regards-interactions",
    "description": "Motion from real interactions with regards.design, a library of interactions recorded on live websites (hovers, clicks, focus states, scroll reveals, scroll-linked motion, loops, menu glides), each measured in the browser for its timing, curves and moving parts. Use it whenever the work is motion on the web - a hover state, a button press, a menu or navbar, tabs, a scroll reveal, a page or panel opening - when choosing an easing curve, a duration or a stagger, when matching how a named site moves (\"make this feel like dub's navbar\"), and when motion feels off (janky, slow, floaty, cheap). Not for layout, type or colour: the regards-design skill and search_sections do those. Needs the regards.design MCP server, https://mcp.regards.design/mcp.",
    "rawUrl": "https://raw.githubusercontent.com/filipwojda/regards-skill/main/skills/regards-interactions/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "motion",
      "frontend"
    ]
  },
  {
    "order": 640,
    "featuredRank": null,
    "id": "mengto/relight-painted-surfaces",
    "slug": "uiskills--mengto--relight-painted-surfaces",
    "name": "Relight Painted Surfaces",
    "owner": "mengto",
    "rawSlug": "relight-painted-surfaces",
    "description": "Add pointer-driven lighting to a painting or card using depth, normal, and roughness maps.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/relight-painted-surfaces/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "visual"
    ]
  },
  {
    "order": 641,
    "featuredRank": null,
    "id": "remotion-dev/remotion-best-practices",
    "slug": "uiskills--remotion-dev--remotion-best-practices",
    "name": "Remotion Best Practices",
    "owner": "remotion-dev",
    "rawSlug": "remotion-best-practices",
    "description": "Domain-specific knowledge base for building videos with Remotion and React.",
    "rawUrl": "https://raw.githubusercontent.com/remotion-dev/skills/main/skills/remotion-best-practices/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "video"
    ]
  },
  {
    "order": 642,
    "featuredRank": null,
    "id": "remotion-dev/remotion-captions",
    "slug": "uiskills--remotion-dev--remotion-captions",
    "name": "Remotion Captions",
    "owner": "remotion-dev",
    "rawSlug": "remotion-captions",
    "description": "Transcribe, display, and animate captions in Remotion compositions.",
    "rawUrl": "https://raw.githubusercontent.com/remotion-dev/skills/main/skills/remotion-captions/SKILL.md",
    "primaryTopic": "accessibility",
    "primaryTopicName": "Accessibility",
    "topics": [
      "accessibility",
      "video"
    ]
  },
  {
    "order": 643,
    "featuredRank": null,
    "id": "remotion-dev/remotion-create",
    "slug": "uiskills--remotion-dev--remotion-create",
    "name": "Remotion Create",
    "owner": "remotion-dev",
    "rawSlug": "remotion-create",
    "description": "Create a new Remotion video project with official scaffolding and conventions.",
    "rawUrl": "https://raw.githubusercontent.com/remotion-dev/skills/main/skills/remotion-create/SKILL.md",
    "primaryTopic": "video",
    "primaryTopicName": "Video",
    "topics": [
      "video",
      "tooling"
    ]
  },
  {
    "order": 644,
    "featuredRank": null,
    "id": "remotion-dev/remotion-docs",
    "slug": "uiskills--remotion-dev--remotion-docs",
    "name": "Remotion Docs",
    "owner": "remotion-dev",
    "rawSlug": "remotion-docs",
    "description": "Search and read current Remotion documentation while building video compositions.",
    "rawUrl": "https://raw.githubusercontent.com/remotion-dev/skills/main/skills/remotion-docs/SKILL.md",
    "primaryTopic": "video",
    "primaryTopicName": "Video",
    "topics": [
      "video",
      "tooling"
    ]
  },
  {
    "order": 645,
    "featuredRank": null,
    "id": "remotion-dev/remotion-elements",
    "slug": "uiskills--remotion-dev--remotion-elements",
    "name": "Remotion Elements",
    "owner": "remotion-dev",
    "rawSlug": "remotion-elements",
    "description": "Install reusable Remotion elements such as titles, backgrounds, charts, and caption styles.",
    "rawUrl": "https://raw.githubusercontent.com/remotion-dev/skills/main/skills/remotion-elements/SKILL.md",
    "primaryTopic": "video",
    "primaryTopicName": "Video",
    "topics": [
      "video"
    ]
  },
  {
    "order": 646,
    "featuredRank": null,
    "id": "remotion-dev/remotion-interactivity",
    "slug": "uiskills--remotion-dev--remotion-interactivity",
    "name": "Remotion Interactivity",
    "owner": "remotion-dev",
    "rawSlug": "remotion-interactivity",
    "description": "Add interactive and input-driven behavior to Remotion compositions and player experiences.",
    "rawUrl": "https://raw.githubusercontent.com/remotion-dev/skills/main/skills/remotion-interactivity/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "video"
    ]
  },
  {
    "order": 647,
    "featuredRank": null,
    "id": "remotion-dev/remotion-maps",
    "slug": "uiskills--remotion-dev--remotion-maps",
    "name": "Remotion Maps",
    "owner": "remotion-dev",
    "rawSlug": "remotion-maps",
    "description": "Use map and geospatial visuals inside Remotion video compositions.",
    "rawUrl": "https://raw.githubusercontent.com/remotion-dev/skills/main/skills/remotion-maps/SKILL.md",
    "primaryTopic": "video",
    "primaryTopicName": "Video",
    "topics": [
      "video",
      "visual"
    ]
  },
  {
    "order": 648,
    "featuredRank": null,
    "id": "remotion-dev/remotion-markup",
    "slug": "uiskills--remotion-dev--remotion-markup",
    "name": "Remotion Markup",
    "owner": "remotion-dev",
    "rawSlug": "remotion-markup",
    "description": "Structure Remotion scenes with markup patterns for layout, typography, and reusable video UI.",
    "rawUrl": "https://raw.githubusercontent.com/remotion-dev/skills/main/skills/remotion-markup/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "video"
    ]
  },
  {
    "order": 649,
    "featuredRank": null,
    "id": "remotion-dev/remotion-multimedia",
    "slug": "uiskills--remotion-dev--remotion-multimedia",
    "name": "Remotion Multimedia",
    "owner": "remotion-dev",
    "rawSlug": "remotion-multimedia",
    "description": "Work with audio, video, and mixed media assets in Remotion compositions.",
    "rawUrl": "https://raw.githubusercontent.com/remotion-dev/skills/main/skills/remotion-multimedia/SKILL.md",
    "primaryTopic": "video",
    "primaryTopicName": "Video",
    "topics": [
      "video",
      "tooling"
    ]
  },
  {
    "order": 650,
    "featuredRank": null,
    "id": "remotion-dev/remotion-render",
    "slug": "uiskills--remotion-dev--remotion-render",
    "name": "Remotion Render",
    "owner": "remotion-dev",
    "rawSlug": "remotion-render",
    "description": "Export and render a Remotion composition to video with the official render workflow.",
    "rawUrl": "https://raw.githubusercontent.com/remotion-dev/skills/main/skills/remotion-render/SKILL.md",
    "primaryTopic": "video",
    "primaryTopicName": "Video",
    "topics": [
      "video",
      "tooling"
    ]
  },
  {
    "order": 651,
    "featuredRank": null,
    "id": "remotion-dev/remotion-saas",
    "slug": "uiskills--remotion-dev--remotion-saas",
    "name": "Remotion Saas",
    "owner": "remotion-dev",
    "rawSlug": "remotion-saas",
    "description": "Build SaaS-style video rendering and delivery workflows on top of Remotion.",
    "rawUrl": "https://raw.githubusercontent.com/remotion-dev/skills/main/skills/remotion-saas/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "video"
    ]
  },
  {
    "order": 652,
    "featuredRank": null,
    "id": "remotion-dev/remotion-studio",
    "slug": "uiskills--remotion-dev--remotion-studio",
    "name": "Remotion Studio",
    "owner": "remotion-dev",
    "rawSlug": "remotion-studio",
    "description": "Use Remotion Studio for previewing, debugging, and iterating on compositions.",
    "rawUrl": "https://raw.githubusercontent.com/remotion-dev/skills/main/skills/remotion-studio/SKILL.md",
    "primaryTopic": "video",
    "primaryTopicName": "Video",
    "topics": [
      "video",
      "tooling"
    ]
  },
  {
    "order": 653,
    "featuredRank": null,
    "id": "heygen-com/remotion-to-hyperframes",
    "slug": "uiskills--heygen-com--remotion-to-hyperframes",
    "name": "Remotion To Hyperframes",
    "owner": "heygen-com",
    "rawSlug": "remotion-to-hyperframes",
    "description": "Port an existing Remotion React composition source to HyperFrames HTML when explicitly asked to migrate.",
    "rawUrl": "https://raw.githubusercontent.com/heygen-com/hyperframes/main/skills/remotion-to-hyperframes/SKILL.md",
    "primaryTopic": "video",
    "primaryTopicName": "Video",
    "topics": [
      "video",
      "tooling"
    ]
  },
  {
    "order": 654,
    "featuredRank": null,
    "id": "remotion-dev/remotion-upgrade",
    "slug": "uiskills--remotion-dev--remotion-upgrade",
    "name": "Remotion Upgrade",
    "owner": "remotion-dev",
    "rawSlug": "remotion-upgrade",
    "description": "Upgrade Remotion projects across versions with official migration guidance.",
    "rawUrl": "https://raw.githubusercontent.com/remotion-dev/skills/main/skills/remotion-upgrade/SKILL.md",
    "primaryTopic": "video",
    "primaryTopicName": "Video",
    "topics": [
      "video",
      "tooling"
    ]
  },
  {
    "order": 655,
    "featuredRank": null,
    "id": "emilkowalski/remove-animations",
    "slug": "uiskills--emilkowalski--remove-animations",
    "name": "Remove Animations",
    "owner": "emilkowalski",
    "rawSlug": "remove-animations",
    "description": "Find the animations an interface doesn't need and remove them — motion on keyboard actions, high-frequency surfaces, functional data, and decoration with no purpose — then clean up what they leave behind. Edits code, but only to subtract; it never adds or retunes motion. Use when the user says the app \"feels slow\", \"has too much animation\", \"feels over-animated\", wants to \"tone down the motion\", or asks what animations to remove. For finding places that should animate, use find-animation-opportunities; for fixing animations that should stay, use improve-animations or review-animations.",
    "rawUrl": "https://raw.githubusercontent.com/emilkowalski/skills/main/skills/remove-animations/SKILL.md",
    "primaryTopic": "performance",
    "primaryTopicName": "Performance",
    "topics": [
      "performance",
      "motion",
      "frontend"
    ]
  },
  {
    "order": 656,
    "featuredRank": null,
    "id": "wshobson/responsive-design",
    "slug": "uiskills--wshobson--responsive-design",
    "name": "Responsive Design",
    "owner": "wshobson",
    "rawSlug": "responsive-design",
    "description": "Build adaptive layouts with container queries, fluid type, CSS Grid, and mobile-first breakpoints.",
    "rawUrl": "https://raw.githubusercontent.com/wshobson/agents/main/plugins/ui-design/skills/responsive-design/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 657,
    "featuredRank": null,
    "id": "raphaelsalaja/restraint",
    "slug": "uiskills--raphaelsalaja--restraint",
    "name": "Restraint",
    "owner": "raphaelsalaja",
    "rawSlug": "restraint",
    "description": "Ship the smallest thing that does the job and remove what nobody asked for.",
    "rawUrl": "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/restraint/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend"
    ]
  },
  {
    "order": 658,
    "featuredRank": null,
    "id": "mengto/reveal-hover-effect",
    "slug": "uiskills--mengto--reveal-hover-effect",
    "name": "Reveal Hover Effect",
    "owner": "mengto",
    "rawSlug": "reveal-hover-effect",
    "description": "Build cursor-following spotlight reveals that expose a second aligned image through a soft radial mask. Use for hover-to-color, before-and-after, x-ray, material, texture, product-detail, and illustrated hero effects where a desaturated or embossed base image should remain visible while another treatment follows an eased pointer.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/reveal-hover-effect/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 659,
    "featuredRank": null,
    "id": "mengto/reveal-ink-on-hover",
    "slug": "uiskills--mengto--reveal-ink-on-hover",
    "name": "Reveal Ink On Hover",
    "owner": "mengto",
    "rawSlug": "reveal-ink-on-hover",
    "description": "Reveal ink under the pointer on a painting or cutout, with a soft brush edge and a keyboard alternative.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/reveal-ink-on-hover/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "visual"
    ]
  },
  {
    "order": 660,
    "featuredRank": null,
    "id": "heygen-com/reverse-any-video",
    "slug": "uiskills--heygen-com--reverse-any-video",
    "name": "Reverse Any Video",
    "owner": "heygen-com",
    "rawSlug": "reverse-any-video",
    "description": "Rebuild any video file as an editable HyperFrames project - motion graphics, talking heads, live action or AI-generated footage. Measure and watch it, rebuild every layer, then check the render against the original frame by frame. Use to reverse, recreate, replicate or copy a video.",
    "rawUrl": "https://raw.githubusercontent.com/heygen-com/hyperframes/main/skills/reverse-any-video/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "video"
    ]
  },
  {
    "order": 661,
    "featuredRank": null,
    "id": "emilkowalski/review-animations",
    "slug": "uiskills--emilkowalski--review-animations",
    "name": "Review Animations",
    "owner": "emilkowalski",
    "rawSlug": "review-animations",
    "description": "Review animation quality, timing, and motion consistency with a production-critical eye.",
    "rawUrl": "https://raw.githubusercontent.com/emilkowalski/skills/main/skills/review-animations/SKILL.md",
    "primaryTopic": "performance",
    "primaryTopicName": "Performance",
    "topics": [
      "performance",
      "interaction",
      "motion",
      "testing"
    ]
  },
  {
    "order": 662,
    "featuredRank": null,
    "id": "mengto/ride-particles-and-clouds",
    "slug": "uiskills--mengto--ride-particles-and-clouds",
    "name": "Ride Particles And Clouds",
    "owner": "mengto",
    "rawSlug": "ride-particles-and-clouds",
    "description": "Move through pollen, seeds, or rain under 3D clouds tied to the terrain and the light.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/ride-particles-and-clouds/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "3d"
    ]
  },
  {
    "order": 663,
    "featuredRank": null,
    "id": "mengto/rig-modular-characters",
    "slug": "uiskills--mengto--rig-modular-characters",
    "name": "Rig Modular Characters",
    "owner": "mengto",
    "rawSlug": "rig-modular-characters",
    "description": "Turn a character design into a modular animated 3D character with a control rig, baked hair and cloth, and a Three.js viewer.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/rig-modular-characters/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "3d"
    ]
  },
  {
    "order": 664,
    "featuredRank": null,
    "id": "arla6ka/ripple-grid",
    "slug": "uiskills--arla6ka--ripple-grid",
    "name": "Ripple Grid",
    "owner": "arla6ka",
    "rawSlug": "ripple-grid",
    "description": "Builds a WebGL fragment-shader effect in which a grid of soft black blobs ripples out of a flat lattice into concentric rings, shears into a spiral and settles back, with the pointer parting the field. Use when someone asks for a metaball grid, a shader background, an organic generative pattern, a ripple or bloom effect, or a thresholded field in WebGL.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/ripple-grid/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 665,
    "featuredRank": null,
    "id": "arla6ka/roll-type",
    "slug": "uiskills--arla6ka--roll-type",
    "name": "Roll Type",
    "owner": "arla6ka",
    "rawSlug": "roll-type",
    "description": "Builds kinetic typography on Canvas 2D in which short phrases take turns word by word, each word rolling up off an unseen drum and folding flat while the next phrase rolls in from below, overshoots and settles, the moving words bending through a glass rod with a soft colour fringe, and the ground cutting hard to each phrase's colour. Use when someone asks for rolling text, a word-by-word headline loop, a drum or slot text transition, glass or refraction on moving type, or a hero line that cycles through phrases.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/roll-type/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 666,
    "featuredRank": null,
    "id": "rossark0/rossark-motion-skill",
    "slug": "uiskills--rossark0--rossark-motion-skill",
    "name": "Rossark Motion Skill",
    "owner": "rossark0",
    "rawSlug": "rossark-motion-skill",
    "description": "Bring anything drawn to life with calm, believable motion. It covers characters and creatures (gliding pupils, blinks, breathing, head tilts), full-body acting (landing, waving, leaning, levitating, kicking a ball), plants, fabric, fire, smoke, water, weather, lights, machines, vehicles, icons, logos, charts and whole scenes. Use it whenever someone asks to animate an illustration, an icon, a mascot or a scene, to make something \"feel alive\", to add idle motion, to turn a static drawing into a living one, or to recreate the motion of a reference video. Comes with a small motion engine and templates for React Native (react-native-svg + Reanimated) and SwiftUI (TimelineView + Canvas), tools that measure a reference video frame by frame, and offline rendering to video, in a phone frame too. The method also works on the web.",
    "rawUrl": "https://raw.githubusercontent.com/rossark0/rossark-motion-skill/main/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 667,
    "featuredRank": null,
    "id": "humanlayer/rpi",
    "slug": "uiskills--humanlayer--rpi",
    "name": "Rpi",
    "owner": "humanlayer",
    "rawSlug": "rpi",
    "description": "Research, design, and implement workflow: phased documents for exploring a change, choosing PRD or TDD paths, then implementing.",
    "rawUrl": "https://raw.githubusercontent.com/humanlayer/skills/main/plugins/rpi/skills/rpi/SKILL.md",
    "primaryTopic": "architecture",
    "primaryTopicName": "Architecture",
    "topics": [
      "architecture",
      "tooling"
    ]
  },
  {
    "order": 668,
    "featuredRank": null,
    "id": "arla6ka/rush-type",
    "slug": "uiskills--arla6ka--rush-type",
    "name": "Rush Type",
    "owner": "arla6ka",
    "rawSlug": "rush-type",
    "description": "Builds a WebGL kinetic-type effect in which a white word rests small and readable on black, then swings toward the viewer on a perspective orbit, stretches to about twelve times its height and tears into vertical streaks of green and violet light, swapping to the next word at the peak of the blur. Use when someone asks for speed or motion-blur type, a warp-speed or hyperspace title, chromatic smear, per-channel shutter blur, a word swap hidden in a blur, or a loud kinetic headline in WebGL.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/rush-type/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 669,
    "featuredRank": null,
    "id": "arla6ka/sandbox",
    "slug": "uiskills--arla6ka--sandbox",
    "name": "Sandbox",
    "owner": "arla6ka",
    "rawSlug": "sandbox",
    "description": "Builds a three.js halftone shader in which an image or a playing video is cut into a grid of cells, each cell's brightness is bucketed into four bands, and every band stamps its own small symbol tinted with its own colour, so the picture is rebuilt out of marks, with preset looks, a palette and glyph crossfade, PNG export and WebM recording. Use when someone asks for a halftone or symbol mosaic, a glyph or emoji dither, an ASCII-like video filter, a pattern stamp effect on video, or a live image-to-symbols shader.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/sandbox/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 670,
    "featuredRank": null,
    "id": "ericzakariasson/scandinavian-design",
    "slug": "uiskills--ericzakariasson--scandinavian-design",
    "name": "Scandinavian Design",
    "owner": "ericzakariasson",
    "rawSlug": "scandinavian-design",
    "description": "Apply a refined Scandinavian visual system with a neutral black-and-white foundation, restrained sans-serif typography, purposeful product imagery, generous spacing, clear page chapters, and minimal decoration. Use when the user invokes /scandinavian-design or requests a Nordic, monochrome, calm, spacious, restrained, or minimalist interface.",
    "rawUrl": "https://raw.githubusercontent.com/ericzakariasson/scandinavian-design/main/skills/scandinavian-design/SKILL.md",
    "primaryTopic": "typography",
    "primaryTopicName": "Typography",
    "topics": [
      "typography",
      "visual"
    ]
  },
  {
    "order": 671,
    "featuredRank": null,
    "id": "wshobson/screen-reader-testing",
    "slug": "uiskills--wshobson--screen-reader-testing",
    "name": "Screen Reader Testing",
    "owner": "wshobson",
    "rawSlug": "screen-reader-testing",
    "description": "Test a web UI with VoiceOver, NVDA, and JAWS.",
    "rawUrl": "https://raw.githubusercontent.com/wshobson/agents/main/plugins/accessibility-compliance/skills/screen-reader-testing/SKILL.md",
    "primaryTopic": "accessibility",
    "primaryTopicName": "Accessibility",
    "topics": [
      "accessibility",
      "testing"
    ]
  },
  {
    "order": 672,
    "featuredRank": null,
    "id": "stewdioai/screens-to-video",
    "slug": "uiskills--stewdioai--screens-to-video",
    "name": "Screens To Video",
    "owner": "stewdioai",
    "rawSlug": "screens-to-video",
    "description": "Make a short launch film for one mobile feature from its screens and a beat-by-beat motion brief.",
    "rawUrl": "https://raw.githubusercontent.com/StewdioAI/blank-page/main/skills/screens-to-video/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "video"
    ]
  },
  {
    "order": 673,
    "featuredRank": null,
    "id": "danny/screenshot",
    "slug": "uiskills--danny--screenshot",
    "name": "Screenshot",
    "owner": "danny",
    "rawSlug": "screenshot",
    "description": "Capture a screenshot of any rendered web page in headless Chrome — full page, viewport, section, or element — for review and motion pipelines.",
    "rawUrl": "https://www.danny.md/skills/screenshot/raw",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "tooling",
      "visual"
    ]
  },
  {
    "order": 674,
    "featuredRank": null,
    "id": "mengto/scroll-fisheye-dolly-zoom",
    "slug": "uiskills--mengto--scroll-fisheye-dolly-zoom",
    "name": "Scroll Fisheye Dolly Zoom",
    "owner": "mengto",
    "rawSlug": "scroll-fisheye-dolly-zoom",
    "description": "Widen a scroll or pinch camera from a normal lens into a mild fisheye while the subject stays framed.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/scroll-fisheye-dolly-zoom/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "3d"
    ]
  },
  {
    "order": 675,
    "featuredRank": null,
    "id": "mengto/scroll-mesh-survey",
    "slug": "uiskills--mengto--scroll-mesh-survey",
    "name": "Scroll Mesh Survey",
    "owner": "mengto",
    "rawSlug": "scroll-mesh-survey",
    "description": "Scrub a topology scan across a 3D object and its companion editorial figures as the page scrolls.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/scroll-mesh-survey/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "3d"
    ]
  },
  {
    "order": 676,
    "featuredRank": null,
    "id": "mengto/scroll-progress-timeline",
    "slug": "uiskills--mengto--scroll-progress-timeline",
    "name": "Scroll Progress Timeline",
    "owner": "mengto",
    "rawSlug": "scroll-progress-timeline",
    "description": "Turn any ordered process into a data-driven vertical or horizontal scroll story with a base line, progress fill, active step states, responsive collapse, semantic fallback, and reduced-motion behavior. Use for onboarding, checkout, roadmaps, recipes, case studies, service processes, histories, or narratives where progress through the sequence should become visible while scrolling.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/scroll-progress-timeline/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 677,
    "featuredRank": null,
    "id": "mengto/scroll-scrubbed-object-handoff",
    "slug": "uiskills--mengto--scroll-scrubbed-object-handoff",
    "name": "Scroll Scrubbed Object Handoff",
    "owner": "mengto",
    "rawSlug": "scroll-scrubbed-object-handoff",
    "description": "Choreograph a reversible scroll handoff that splits a held object into pieces and lands them in a second scene.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/scroll-scrubbed-object-handoff/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "motion"
    ]
  },
  {
    "order": 678,
    "featuredRank": null,
    "id": "mengto/scroll-scrubbed-visual-sequence",
    "slug": "uiskills--mengto--scroll-scrubbed-visual-sequence",
    "name": "Scroll Scrubbed Visual Sequence",
    "owner": "mengto",
    "rawSlug": "scroll-scrubbed-visual-sequence",
    "description": "Build reversible scroll-controlled visual transformations with a pinned or sticky stage, normalized progress, and video, image-sequence, canvas, SVG, or DOM renderers. Use for hero transformations, product assembly, interface state walkthroughs, object rotation, diagrams, or photo sequences that must move forward and backward with native scrolling.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/scroll-scrubbed-visual-sequence/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 679,
    "featuredRank": null,
    "id": "mengto/scroll-scrubbed-word-reveal",
    "slug": "uiskills--mengto--scroll-scrubbed-word-reveal",
    "name": "Scroll Scrubbed Word Reveal",
    "owner": "mengto",
    "rawSlug": "scroll-scrubbed-word-reveal",
    "description": "Reveal marked-up text word by word as scroll progress advances, while preserving semantic inline links, emphasis, responsive line wrapping, and reduced-motion readability. Use for headlines, quotes, manifestos, product statements, onboarding messages, or editorial passages where scrolling should pace comprehension rather than simulate typing.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/scroll-scrubbed-word-reveal/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 680,
    "featuredRank": null,
    "id": "oso95/scroll-world",
    "slug": "uiskills--oso95--scroll-world",
    "name": "Scroll World",
    "owner": "oso95",
    "rawSlug": "scroll-world",
    "description": "Build an immersive scroll-scrubbed 3D world landing page for any brand with Higgsfield-generated scenes, seamless camera clips, and a portable scroll-scrub engine.",
    "rawUrl": "https://raw.githubusercontent.com/oso95/scroll-world/main/skills/scroll-world/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "motion",
      "frontend",
      "3d",
      "visual"
    ]
  },
  {
    "order": 681,
    "featuredRank": null,
    "id": "mengto/scroll-world-storytelling",
    "slug": "uiskills--mengto--scroll-world-storytelling",
    "name": "Scroll World Storytelling",
    "owner": "mengto",
    "rawSlug": "scroll-world-storytelling",
    "description": "Turn an article, case study, brand narrative, product journey, or long-form story into a cinematic scroll-driven landing page using one of three renderers: scrubbed video, a real-time Three.js world, or semantic HTML/SVG data and typography. Use when the user asks for a scroll world, fly-through landing page, article-to-website transformation, animated planet, data scrollytelling, video-scrubbed page, connected visual journey, or story-led alternative to ordinary stacked sections.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/scroll-world-storytelling/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 682,
    "featuredRank": null,
    "id": "heygen-com/seam-craft",
    "slug": "uiskills--heygen-com--seam-craft",
    "name": "Seam Craft",
    "owner": "heygen-com",
    "rawSlug": "seam-craft",
    "description": "Render-correctness doctrine for scene-to-scene seams in HyperFrames launch videos — the prerequisites that make transitions composite correctly on the master timeline. Load when assembling the master timeline / index.html, when a white flash appears at a cut or crossfade seam (especially on dark films), when reasoning about why a transition opacity dip shows through, or when verifying the render-side mechanics of how overlapping scene wrappers blend. Covers the opaque stage-ground (#root background) white-flash guard and how the injector overlaps wrappers, holds final frames, ping-pongs tracks, and stamps lint-clean template code onto the master timeline. Does NOT contain the per-transition catalog — see the transition registry for individual transition entries.",
    "rawUrl": "https://raw.githubusercontent.com/heygen-com/hyperframes/main/.agents/skills/seam-craft/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "video"
    ]
  },
  {
    "order": 683,
    "featuredRank": null,
    "id": "mengto/segmented-field-menu",
    "slug": "uiskills--mengto--segmented-field-menu",
    "name": "Segmented Field Menu",
    "owner": "mengto",
    "rawSlug": "segmented-field-menu",
    "description": "Create a compact icon-and-label navigation dock with a pale selected segment for an editorial page.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/ui/segmented-field-menu/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "visual"
    ]
  },
  {
    "order": 684,
    "featuredRank": null,
    "id": "addyosmani/seo",
    "slug": "uiskills--addyosmani--seo",
    "name": "Seo",
    "owner": "addyosmani",
    "rawSlug": "seo",
    "description": "Optimize for search engine visibility and ranking. Use when asked to \"improve SEO\", \"optimize for search\", \"fix meta tags\", \"add structured data\", \"sitemap optimization\", or \"search engine optimization\".",
    "rawUrl": "https://raw.githubusercontent.com/addyosmani/web-quality-skills/main/skills/seo/SKILL.md",
    "primaryTopic": "performance",
    "primaryTopicName": "Performance",
    "topics": [
      "performance",
      "frontend"
    ]
  },
  {
    "order": 685,
    "featuredRank": null,
    "id": "iannuttall/seo",
    "slug": "uiskills--iannuttall--seo",
    "name": "Seo",
    "owner": "iannuttall",
    "rawSlug": "seo",
    "description": "Use for SEO audits, rankings, keyword research, indexing, metadata, Search Console, GA4, and AI search visibility. Routes to evidence-backed reports through the local SEO CLI and MCP server.",
    "rawUrl": "https://raw.githubusercontent.com/iannuttall/seo/main/skills/seo/SKILL.md",
    "primaryTopic": "performance",
    "primaryTopicName": "Performance",
    "topics": [
      "performance",
      "frontend",
      "tooling"
    ]
  },
  {
    "order": 686,
    "featuredRank": null,
    "id": "ibelick/session-reels",
    "slug": "uiskills--ibelick--session-reels",
    "name": "Session Reels",
    "owner": "ibelick",
    "rawSlug": "session-reels",
    "description": "Turn past coding sessions into a swipeable feed of short visual reels, one session per reel, and export any reel as MP4.",
    "rawUrl": "https://raw.githubusercontent.com/ibelick/skills/main/skills/session-reels/SKILL.md",
    "primaryTopic": "video",
    "primaryTopicName": "Video",
    "topics": [
      "video",
      "visual"
    ]
  },
  {
    "order": 687,
    "featuredRank": null,
    "id": "mattpocock/setup-matt-pocock-skills",
    "slug": "uiskills--mattpocock--setup-matt-pocock-skills",
    "name": "Setup Matt Pocock Skills",
    "owner": "mattpocock",
    "rawSlug": "setup-matt-pocock-skills",
    "description": "One-time repo setup for the engineering skill workflow and related conventions.",
    "rawUrl": "https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/setup-matt-pocock-skills/SKILL.md",
    "primaryTopic": "architecture",
    "primaryTopicName": "Architecture",
    "topics": [
      "architecture",
      "tooling"
    ]
  },
  {
    "order": 688,
    "featuredRank": null,
    "id": "shadcn-ui/shadcn",
    "slug": "uiskills--shadcn-ui--shadcn",
    "name": "Shadcn",
    "owner": "shadcn-ui",
    "rawSlug": "shadcn",
    "description": "Project-aware shadcn/ui workflow for searching, adding, composing, and fixing components with correct patterns.",
    "rawUrl": "https://raw.githubusercontent.com/shadcn-ui/ui/main/skills/shadcn/SKILL.md",
    "primaryTopic": "shadcn-ui-development",
    "primaryTopicName": "Shadcn UI",
    "topics": [
      "shadcn-ui-development",
      "systems",
      "frontend",
      "tooling"
    ]
  },
  {
    "order": 689,
    "featuredRank": null,
    "id": "mengto/shade-glass-button-press",
    "slug": "uiskills--mengto--shade-glass-button-press",
    "name": "Shade Glass Button Press",
    "owner": "mengto",
    "rawSlug": "shade-glass-button-press",
    "description": "Add a local press and a refractive release wave to a glass button.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/ui/shade-glass-button-press/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "motion",
      "visual"
    ]
  },
  {
    "order": 690,
    "featuredRank": null,
    "id": "mengto/shaders-cursor-ripples",
    "slug": "uiskills--mengto--shaders-cursor-ripples",
    "name": "Shaders Cursor Ripples",
    "owner": "mengto",
    "rawSlug": "shaders-cursor-ripples",
    "description": "Add cursor-following fluid WebGPU distortion over an existing image with the Shaders library's ImageTexture and CursorRipples components. Use when a hero, gallery, or media panel needs a water-ripple mouse effect; when replacing a drifting CSS spotlight or flashlight reveal; or when a prompt says to borrow only the shader interaction from a Shaders.com reference while preserving the current brand, image, copy, and layout.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/shaders-cursor-ripples/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 691,
    "featuredRank": null,
    "id": "kemiljk/shape",
    "slug": "uiskills--kemiljk--shape",
    "name": "Shape",
    "owner": "kemiljk",
    "rawSlug": "shape",
    "description": "Define the product direction and visual hierarchy.",
    "rawUrl": "https://raw.githubusercontent.com/kemiljk/skills/main/routes/shape/SKILL.md",
    "primaryTopic": "visual",
    "primaryTopicName": "Visual",
    "topics": [
      "visual"
    ]
  },
  {
    "order": 692,
    "featuredRank": null,
    "id": "pbakaus/shape",
    "slug": "uiskills--pbakaus--shape",
    "name": "Shape",
    "owner": "pbakaus",
    "rawSlug": "shape",
    "description": "Plan feature UX before coding via a structured design interview that produces an actionable design brief.",
    "rawUrl": "https://raw.githubusercontent.com/pbakaus/impeccable/main/skill/reference/shape.md",
    "primaryTopic": "architecture",
    "primaryTopicName": "Architecture",
    "topics": [
      "architecture",
      "interaction",
      "systems"
    ]
  },
  {
    "order": 693,
    "featuredRank": null,
    "id": "shiftnudge/shiftnudge-design-crit",
    "slug": "uiskills--shiftnudge--shiftnudge-design-crit",
    "name": "Shiftnudge Design Crit",
    "owner": "shiftnudge",
    "rawSlug": "shiftnudge-design-crit",
    "description": "Run a structured interface-design critique with the Shift Nudge method over the Shift Nudge MCP server. Use when a user asks for design feedback, a UI review, or a crit of a screen, and you have access to the Shift Nudge MCP connection.",
    "rawUrl": "https://shiftnudge.com/.well-known/agent-skills/shiftnudge-design-crit/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "visual"
    ]
  },
  {
    "order": 694,
    "featuredRank": null,
    "id": "mengto/ship-web-games",
    "slug": "uiskills--mengto--ship-web-games",
    "name": "Ship Web Games",
    "owner": "mengto",
    "rawSlug": "ship-web-games",
    "description": "Package, deploy, and verify a playable Three.js or web game. Use for release builds, asset delivery, private/public deployment, production smoke tests, browser proof, release notes, rollback readiness, and cleanup of temporary QA resources.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/ship-web-games/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "visual"
    ]
  },
  {
    "order": 695,
    "featuredRank": null,
    "id": "humanlayer/show-me",
    "slug": "uiskills--humanlayer--show-me",
    "name": "Show Me",
    "owner": "humanlayer",
    "rawSlug": "show-me",
    "description": "Help the user understand the current topic visually with concise diagrams, code-shape sketches, Mermaid flows, diffs, and focused HTML artifacts.",
    "rawUrl": "https://raw.githubusercontent.com/humanlayer/skills/main/plugins/show-me/skills/show-me/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 696,
    "featuredRank": null,
    "id": "arla6ka/shutter-type",
    "slug": "uiskills--arla6ka--shutter-type",
    "name": "Shutter Type",
    "owner": "arla6ka",
    "rawSlug": "shutter-type",
    "description": "Builds kinetic type on Canvas 2D seen through a rolling shutter, where the frame is cut into horizontal stripes that each show the scene a fraction of a frame late, so a jittering line and a scrolling stack tear into sliding bands while still type stays clean, with hard colour inversions on the beats. Use when someone asks for a rolling shutter or scanline glitch, torn or sliced type, a stutter or time-slice effect on text, or a glitchy kinetic headline.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/shutter-type/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 697,
    "featuredRank": null,
    "id": "calicastle/signal-geometry",
    "slug": "uiskills--calicastle--signal-geometry",
    "name": "Signal Geometry",
    "owner": "calicastle",
    "rawSlug": "signal-geometry",
    "description": "Create sparse geometric illustrations and posters from concepts or briefs, using precise spatial systems, restrained contrast, and matte paper texture.",
    "rawUrl": "https://raw.githubusercontent.com/CaliCastle/skills/main/skills/signal-geometry/SKILL.md",
    "primaryTopic": "visual",
    "primaryTopicName": "Visual",
    "topics": [
      "visual"
    ]
  },
  {
    "order": 698,
    "featuredRank": null,
    "id": "aminblg/simple-english",
    "slug": "uiskills--aminblg--simple-english",
    "name": "Simple English",
    "owner": "aminblg",
    "rawSlug": "simple-english",
    "description": "Write or rewrite technical text with ASD-STE100 Simplified Technical English for clear, unambiguous, translation-friendly documentation and interface copy.",
    "rawUrl": "https://raw.githubusercontent.com/AminBlg/SimpleEnglish/main/skills/simple-english/SKILL.md",
    "primaryTopic": "code-quality",
    "primaryTopicName": "Code Quality",
    "topics": [
      "code-quality",
      "tooling"
    ]
  },
  {
    "order": 699,
    "featuredRank": null,
    "id": "mengto/site-3d-game-structures",
    "slug": "uiskills--mengto--site-3d-game-structures",
    "name": "Site 3D Game Structures",
    "owner": "mengto",
    "rawSlug": "site-3d-game-structures",
    "description": "Build placeable houses, walls, and bridges whose visual footprint matches the walkable space.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/site-3d-game-structures/SKILL.md",
    "primaryTopic": "3d",
    "primaryTopicName": "3D",
    "topics": [
      "3d",
      "visual"
    ]
  },
  {
    "order": 700,
    "featuredRank": null,
    "id": "raphaelsalaja/sketchbook",
    "slug": "uiskills--raphaelsalaja--sketchbook",
    "name": "Sketchbook",
    "owner": "raphaelsalaja",
    "rawSlug": "sketchbook",
    "description": "Generate a daily batch of interaction experiments in the project's stack as live tiles to keep or discard.",
    "rawUrl": "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/sketchbook/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction"
    ]
  },
  {
    "order": 701,
    "featuredRank": null,
    "id": "mengto/skeuomorphic-ui",
    "slug": "uiskills--mengto--skeuomorphic-ui",
    "name": "Skeuomorphic UI",
    "owner": "mengto",
    "rawSlug": "skeuomorphic-ui",
    "description": "Create skeuomorphic web UI surfaces with layered gradients, stacked inner and outer shadows, reflective gradient borders, micro texture, and embossed text or icon details. Use when asked for pressed, carved, tactile, realistic, soft-plastic, soft-metal, or premium physical interface styling.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/skeuomorphic-ui/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 702,
    "featuredRank": null,
    "id": "arla6ka/slide-stack",
    "slug": "uiskills--arla6ka--slide-stack",
    "name": "Slide Stack",
    "owner": "arla6ka",
    "rawSlug": "slide-stack",
    "description": "Builds a Canvas 2D stack of five identical dark blocks sliding between a left and a right stop, each row a twelfth of a cycle ahead of the one below so the motion runs through the stack as a wave, with an orange accent that is the convex hull of the blocks rather than a shape of its own, plus motion blur, direction labels and a pointer magnet. Use when someone asks for a staggered slide animation, a cascading or wave stack, sliding bars, a rhythmic block loop, or an accent shape derived from moving objects.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/slide-stack/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 703,
    "featuredRank": null,
    "id": "arifszn/slide-wright",
    "slug": "uiskills--arifszn--slide-wright",
    "name": "Slide Wright",
    "owner": "arifszn",
    "rawSlug": "slide-wright",
    "description": "Create beautiful, animated web presentations from a topic, rough notes, or an outline. Generates a custom theme and a short two-slide preview, then builds the full deck only once the user confirms the direction. Use when the user wants to make slides, a presentation, a talk deck, or a pitch deck.",
    "rawUrl": "https://raw.githubusercontent.com/arifszn/slide-wright/main/SKILL.md",
    "primaryTopic": "video",
    "primaryTopicName": "Video",
    "topics": [
      "video",
      "visual"
    ]
  },
  {
    "order": 704,
    "featuredRank": null,
    "id": "nextlevelbuilder/slides",
    "slug": "uiskills--nextlevelbuilder--slides",
    "name": "Slides",
    "owner": "nextlevelbuilder",
    "rawSlug": "slides",
    "description": "Create strategic HTML presentations with Chart.js, design tokens, responsive layouts, copywriting formulas, and contextual slide strategies.",
    "rawUrl": "https://raw.githubusercontent.com/nextlevelbuilder/ui-ux-pro-max-skill/main/.claude/skills/slides/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 705,
    "featuredRank": null,
    "id": "heygen-com/slideshow",
    "slug": "uiskills--heygen-com--slideshow",
    "name": "Slideshow",
    "owner": "heygen-com",
    "rawSlug": "slideshow",
    "description": "Author a HyperFrames slideshow — a presentation, pitch deck, or interactive deck with discrete slides, fragment reveals, branching, hotspot navigation, and built-in presenter mode with speaker notes; also converts an existing page into a deck. Output is a navigable deck, not a rendered MP4. If the user didn't explicitly ask for a slideshow, confirm before authoring. Unclear → /hyperframes.",
    "rawUrl": "https://raw.githubusercontent.com/heygen-com/hyperframes/main/skills/slideshow/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "video"
    ]
  },
  {
    "order": 706,
    "featuredRank": null,
    "id": "slidevjs/slidev",
    "slug": "uiskills--slidevjs--slidev",
    "name": "Slidev",
    "owner": "slidevjs",
    "rawSlug": "slidev",
    "description": "Create developer slide decks with Slidev using Markdown, Vue components, code highlighting, and animations.",
    "rawUrl": "https://raw.githubusercontent.com/slidevjs/slidev/main/skills/slidev/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "video",
      "visual"
    ]
  },
  {
    "order": 707,
    "featuredRank": null,
    "id": "ehmo/slopbeth",
    "slug": "uiskills--ehmo--slopbeth",
    "name": "Slopbeth",
    "owner": "ehmo",
    "rawSlug": "slopbeth",
    "description": "Remove AI-writing tells from prose while preserving meaning, voice, and density during drafting, editing, or review.",
    "rawUrl": "https://raw.githubusercontent.com/ehmo/slopkit/main/plugins/slopbeth/skills/slopbeth/SKILL.md",
    "primaryTopic": "tooling",
    "primaryTopicName": "Tooling",
    "topics": [
      "tooling"
    ]
  },
  {
    "order": 708,
    "featuredRank": null,
    "id": "ehmo/slopgent",
    "slug": "uiskills--ehmo--slopgent",
    "name": "Slopgent",
    "owner": "ehmo",
    "rawSlug": "slopgent",
    "description": "Shape the agent's own replies to be honest, action-first, and plain-language without dropping load-bearing precision or real uncertainty.",
    "rawUrl": "https://raw.githubusercontent.com/ehmo/slopkit/main/plugins/slopgent/skills/slopgent/SKILL.md",
    "primaryTopic": "tooling",
    "primaryTopicName": "Tooling",
    "topics": [
      "tooling"
    ]
  },
  {
    "order": 709,
    "featuredRank": null,
    "id": "arla6ka/smear-type",
    "slug": "uiskills--arla6ka--smear-type",
    "name": "Smear Type",
    "owner": "arla6ka",
    "rawSlug": "smear-type",
    "description": "Builds kinetic typography in WebGL in which two lines of heavy capitals are uncovered by a soft cloud in the ground's own colour whose edge glows a hotter hue, the type smearing sideways where it is half hidden and sliding the last few pixels into place, while pale liquid ribbons churn through a saturated ground and blobs of ink streak across, all played from small traced layers a frame at a time. Use when someone asks for smeared or motion-blurred type, an ink or liquid title reveal, type uncovered by a glowing cloud, a gig poster or event title animation, or a bold two-line headline with a fluid background.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/smear-type/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 710,
    "featuredRank": null,
    "id": "flornkm/smooth-shadow-ring",
    "slug": "uiskills--flornkm--smooth-shadow-ring",
    "name": "Smooth Shadow Ring",
    "owner": "flornkm",
    "rawSlug": "smooth-shadow-ring",
    "description": "Style elevated surfaces with smooth shadow ring utilities instead of combining borders or rings with shadows and creating double edges.",
    "rawUrl": "https://raw.githubusercontent.com/flornkm/shadow-plugin/main/.claude/skills/smooth-shadow-ring/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 711,
    "featuredRank": null,
    "id": "arla6ka/sodium",
    "slug": "uiskills--arla6ka--sodium",
    "name": "Sodium",
    "owner": "arla6ka",
    "rawSlug": "sodium",
    "description": "Sodium design system rules for this project's UI. Use when building or changing any screen, component, form or style, when porting an existing screen onto Sodium, or when checking UI against Sodium.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/systems/sodium/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 712,
    "featuredRank": null,
    "id": "mengto/solar-duotone-bold",
    "slug": "uiskills--mengto--solar-duotone-bold",
    "name": "Solar Duotone Bold",
    "owner": "mengto",
    "rawSlug": "solar-duotone-bold",
    "description": "Use Iconify Solar Duotone Bold icon style.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/solar-duotone-bold/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 713,
    "featuredRank": null,
    "id": "arla6ka/spike-type",
    "slug": "uiskills--arla6ka--spike-type",
    "name": "Spike Type",
    "owner": "arla6ka",
    "rawSlug": "spike-type",
    "description": "Builds a Canvas 2D knockout word whose traced outline is roughened and grown into hundreds of hand-drawn spikes, each a sliver walked out along a wandering spine and back, filled with the letters and wrapped by one outline of varying weight, breathing slowly and bending, stretching and warming in colour under the pointer. Use when someone asks for spiky, hairy or thorny type, a hand-drawn or ragged lettering effect, an illustrated wordmark, generative strokes around text, or an interactive outline effect on a word.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/spike-type/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 714,
    "featuredRank": null,
    "id": "mengto/split-layout-technical",
    "slug": "uiskills--mengto--split-layout-technical",
    "name": "Split Layout Technical",
    "owner": "mengto",
    "rawSlug": "split-layout-technical",
    "description": "Create a technical split-screen design system with dual panels, fine frame lines, mono metadata, quiet editorial typography, and premium inset surfaces.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/split-layout-technical/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 715,
    "featuredRank": null,
    "id": "arla6ka/spray-burst",
    "slug": "uiskills--arla6ka--spray-burst",
    "name": "Spray Burst",
    "owner": "arla6ka",
    "rawSlug": "spray-burst",
    "description": "Builds a WebGL fragment-shader effect that looks like a three-ink screenprint reprinting itself, cycling through six bold geometric drawings (a touring starburst, broken rings, sliding bars, fusing discs, a pinwheel and a halftone wave) with every edge a dithered spray fringe that re-rolls at 24 fps, and the pointer laying ink on heavier. Use when someone asks for a screenprint or risograph look, a sprayed or stippled edge, a dithered signed-distance shader, a hand-printed boil, or a looping poster animation in WebGL.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/spray-burst/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 716,
    "featuredRank": null,
    "id": "arla6ka/squircle",
    "slug": "uiskills--arla6ka--squircle",
    "name": "Squircle",
    "owner": "arla6ka",
    "rawSlug": "squircle",
    "description": "Builds a squircle in React and SVG, a rectangle whose corners are a superellipse instead of a circular arc, so curvature ramps in continuously and the corner flows into the edge without the kink a border-radius leaves, applied as a clip-path to a glossy, many-layered button surface. Use when someone asks for squircle corners, smooth or continuous corners, superellipse shapes, icon-style rounded rectangles, or a premium glossy button.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/squircle/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 717,
    "featuredRank": null,
    "id": "arla6ka/stack-type",
    "slug": "uiskills--arla6ka--stack-type",
    "name": "Stack Type",
    "owner": "arla6ka",
    "rawSlug": "stack-type",
    "description": "Builds kinetic typography on Canvas 2D in which one line of capitals is stacked nine rows deep and every letter is its own column, each column's top and foot stepping a row at a time toward the middle on its own beat until one line is left, holding, then refilling outward on the same beat run backward, the rows wrapped on a shallow drum, outlined away from the solid middle row and scrambling to other capitals toward the rim. Use when someone asks for stacked or repeated text, a collapsing or draining headline, stepped or staccato type motion, a letter-by-letter cascade, split-flap or scrambled letters, outlined echo type, or a looping title made of one line.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/stack-type/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 718,
    "featuredRank": null,
    "id": "benjitaylor/stageshow",
    "slug": "uiskills--benjitaylor--stageshow",
    "name": "Stageshow",
    "owner": "benjitaylor",
    "rawSlug": "stageshow",
    "description": "Build faux product UI that looks like a real product, as a still illustration or an animated demo with a cursor. Browser and app windows, dashboards, phones, notifications, terminals, bento grids and cursor walkthroughs, framed, masked and cropped the way a marketing page, feature card or docs hero needs them. Use whenever someone wants a fake or mocked UI, a product demo or walkthrough animation, a hero or feature-card illustration of an app, a product shot in the style of a polished marketing site, or an animated cursor doing things in an interface, even if they never say \"faux UI\". React and plain CSS.",
    "rawUrl": "https://raw.githubusercontent.com/benjitaylor/skills/main/stageshow/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 719,
    "featuredRank": null,
    "id": "mengto/staggered-word-reveal",
    "slug": "uiskills--mengto--staggered-word-reveal",
    "name": "Staggered Word Reveal",
    "owner": "mengto",
    "rawSlug": "staggered-word-reveal",
    "description": "Create subtle editorial word-by-word text reveal animations where each word fades and rises into place once it enters the viewport. Use for premium portfolio headlines, hero copy, section intros, and short marketing text that needs a cinematic staggered reveal with IntersectionObserver or in-view detection.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/staggered-word-reveal/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 720,
    "featuredRank": null,
    "id": "arla6ka/stamp-type",
    "slug": "uiskills--arla6ka--stamp-type",
    "name": "Stamp Type",
    "owner": "arla6ka",
    "rawSlug": "stamp-type",
    "description": "Builds a kinetic-type poster on Canvas 2D, in which four lines of type on flat highlight bars hop in from the edges along fixed axis-aligned breakpoint tracks at a stepped 10Hz, park to be read and scatter off, every moving line stamping its silhouette where it just was as flat-colour residue that lives 0.8 seconds and vanishes at once, with overlapping passes whose trails flood the screen as the palette and words change. Use when someone asks for a kinetic poster, highlighted text that flies in, print-like motion trails, a bold typographic loop, or a quote animation.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/stamp-type/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 721,
    "featuredRank": null,
    "id": "jakubkrehel/state-machine",
    "slug": "uiskills--jakubkrehel--state-machine",
    "name": "State Machine",
    "owner": "jakubkrehel",
    "rawSlug": "state-machine",
    "description": "Renders every state of a component you choose on a throwaway page, with mock data and a switcher, so you can work on each state.",
    "rawUrl": "https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/state-machine/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "frontend",
      "testing"
    ]
  },
  {
    "order": 722,
    "featuredRank": null,
    "id": "raphaelsalaja/states",
    "slug": "uiskills--raphaelsalaja--states",
    "name": "States",
    "owner": "raphaelsalaja",
    "rawSlug": "states",
    "description": "Design every state a screen can enter, from first run and empty filters through failures, rollbacks, and stale data.",
    "rawUrl": "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/states/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction"
    ]
  },
  {
    "order": 723,
    "featuredRank": null,
    "id": "leonxlnx/stitch-skill",
    "slug": "uiskills--leonxlnx--stitch-skill",
    "name": "Stitch Skill",
    "owner": "leonxlnx",
    "rawSlug": "stitch-skill",
    "description": "Semantic design-system skill for Google Stitch with strict anti-generic UI generation rules.",
    "rawUrl": "https://raw.githubusercontent.com/Leonxlnx/taste-skill-classics/main/skills/stitch-skill/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "tooling"
    ]
  },
  {
    "order": 724,
    "featuredRank": null,
    "id": "mengto/stitched-full-page-capture",
    "slug": "uiskills--mengto--stitched-full-page-capture",
    "name": "Stitched Full Page Capture",
    "owner": "mengto",
    "rawSlug": "stitched-full-page-capture",
    "description": "Capture or repair reliable full-page screenshots for lazy-loaded, scroll-animated, Framer, WebGL/canvas, or reveal-heavy web pages. Use when full-page screenshots are blank, gray, white, sparse, show a tiny content strip, disagree with a working scroll video, or when article evidence/section crops must be derived from a trustworthy full-page image.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/codex/stitched-full-page-capture/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 725,
    "featuredRank": null,
    "id": "hardikpandya/stop-slop",
    "slug": "uiskills--hardikpandya--stop-slop",
    "name": "Stop Slop",
    "owner": "hardikpandya",
    "rawSlug": "stop-slop",
    "description": "Remove AI writing patterns from prose when drafting, editing, or reviewing text to eliminate predictable AI tells.",
    "rawUrl": "https://raw.githubusercontent.com/hardikpandya/stop-slop/main/SKILL.md",
    "primaryTopic": "tooling",
    "primaryTopicName": "Tooling",
    "topics": [
      "tooling"
    ]
  },
  {
    "order": 726,
    "featuredRank": null,
    "id": "kosta4a/stopmotion-video",
    "slug": "uiskills--kosta4a--stopmotion-video",
    "name": "Stopmotion Video",
    "owner": "kosta4a",
    "rawSlug": "stopmotion-video",
    "description": "Rules, Remotion helpers and audio scripts for stop-motion style video cut to music, proposing Remotion by default to make it. A low frame rate is kept on purpose, with one pose per eighth note of the song. Pages start on bar lines, clicks land on kicks and snares, and the skill teaches when to skip a beat. Use when making or reviewing stop-motion, low frame rate, beat-synced or music-synced video. Also use for cutting a video to a song, Remotion launch films cut to a track, compositions timed to a BPM, metronome or click tracks, kinetic type timed to a beat, or scenes played live on a web page in time with a metronome. It covers measuring a song's tempo, bars and drops, and deciding where a cut, a click, a hold or a transition should land.",
    "rawUrl": "https://raw.githubusercontent.com/kosta4a/stopmotion-video/main/skills/stopmotion-video/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "video"
    ]
  },
  {
    "order": 727,
    "featuredRank": null,
    "id": "raphaelsalaja/stress",
    "slug": "uiskills--raphaelsalaja--stress",
    "name": "Stress",
    "owner": "raphaelsalaja",
    "rawSlug": "stress",
    "description": "Swap the worst real data into a screen and report every value that breaks the layout.",
    "rawUrl": "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/stress/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend"
    ]
  },
  {
    "order": 728,
    "featuredRank": null,
    "id": "heygen-com/style-sampling",
    "slug": "uiskills--heygen-com--style-sampling",
    "name": "Style Sampling",
    "owner": "heygen-com",
    "rawSlug": "style-sampling",
    "description": "Make a new episode in a proven video style - Collage Explainer, Finance Explainer, Animated Science Explainer, 3D Brand Explainer, 3D True Crime - on the person's topic. Use for \"an episode of\", \"in the style of\", \"sample this style\", 「用这个风格做一集」. One video to copy is reverse-any-video.",
    "rawUrl": "https://raw.githubusercontent.com/heygen-com/hyperframes/main/skills/style-sampling/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "video"
    ]
  },
  {
    "order": 729,
    "featuredRank": null,
    "id": "arla6ka/sunset-slam",
    "slug": "uiskills--arla6ka--sunset-slam",
    "name": "Sunset Slam",
    "owner": "arla6ka",
    "rawSlug": "sunset-slam",
    "description": "Builds a Canvas 2D retro logo slam in which a blocky slab word breathes, squashes to a third of its width, then slams forward into an extruded logo whose fan of copies converges to a vanishing point below the baseline and is coloured by a moving window over one fixed dawn ramp, cools to a sticker, holds and unwinds into a seamless loop. Use when someone asks for a retro logo animation, an extruded or 3D text slam, a long-shadow or vanishing-point extrusion, an eighties title card, or a gradient fan behind a word.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/sunset-slam/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 730,
    "featuredRank": null,
    "id": "sveltejs/svelte-code-writer",
    "slug": "uiskills--sveltejs--svelte-code-writer",
    "name": "Svelte Code Writer",
    "owner": "sveltejs",
    "rawSlug": "svelte-code-writer",
    "description": "Official Svelte code-writing skill focused on modern Svelte patterns, component composition, and production-ready implementations.",
    "rawUrl": "https://raw.githubusercontent.com/sveltejs/ai-tools/main/plugins/claude/svelte/skills/svelte-code-writer/SKILL.md",
    "primaryTopic": "frameworks",
    "primaryTopicName": "Frameworks",
    "topics": [
      "frameworks",
      "frontend",
      "tooling"
    ]
  },
  {
    "order": 731,
    "featuredRank": null,
    "id": "sveltejs/svelte-core-bestpractices",
    "slug": "uiskills--sveltejs--svelte-core-bestpractices",
    "name": "Svelte Core Bestpractices",
    "owner": "sveltejs",
    "rawSlug": "svelte-core-bestpractices",
    "description": "Write fast, modern Svelte: reactivity, events, styling, and library integration.",
    "rawUrl": "https://raw.githubusercontent.com/sveltejs/ai-tools/main/packages/opencode/skills/svelte-core-bestpractices/SKILL.md",
    "primaryTopic": "frameworks",
    "primaryTopicName": "Frameworks",
    "topics": [
      "frameworks",
      "frontend"
    ]
  },
  {
    "order": 732,
    "featuredRank": null,
    "id": "iart-ai/svg-animation",
    "slug": "uiskills--iart-ai--svg-animation",
    "name": "SVG Animation",
    "owner": "iart-ai",
    "rawSlug": "svg-animation",
    "description": "SVG animation techniques for stroke draw-on effects, path morphing, motion paths, animated icons, gradients, and filters.",
    "rawUrl": "https://raw.githubusercontent.com/iart-ai/web-animation-skills/main/skills/svg-animation/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 733,
    "featuredRank": null,
    "id": "dimillian/swiftui-liquid-glass",
    "slug": "uiskills--dimillian--swiftui-liquid-glass",
    "name": "Swiftui Liquid Glass",
    "owner": "dimillian",
    "rawSlug": "swiftui-liquid-glass",
    "description": "Implement, review, or improve SwiftUI features using the iOS 26+ Liquid Glass API. Use when asked to adopt Liquid Glass in new SwiftUI UI, refactor an existing feature to Liquid Glass, or review Liquid Glass usage for correctness, performance, and design alignment.",
    "rawUrl": "https://raw.githubusercontent.com/dimillian/skills/main/swiftui-liquid-glass/SKILL.md",
    "primaryTopic": "performance",
    "primaryTopicName": "Performance",
    "topics": [
      "performance",
      "frontend"
    ]
  },
  {
    "order": 734,
    "featuredRank": null,
    "id": "dimillian/swiftui-performance-audit",
    "slug": "uiskills--dimillian--swiftui-performance-audit",
    "name": "Swiftui Performance Audit",
    "owner": "dimillian",
    "rawSlug": "swiftui-performance-audit",
    "description": "Audit and improve SwiftUI runtime performance from code review and architecture. Use for requests to diagnose slow rendering, janky scrolling, high CPU/memory usage, excessive view updates, or layout thrash in SwiftUI apps, and to provide guidance for user-run Instruments profiling when code review alone is insufficient.",
    "rawUrl": "https://raw.githubusercontent.com/dimillian/skills/main/swiftui-performance-audit/SKILL.md",
    "primaryTopic": "performance",
    "primaryTopicName": "Performance",
    "topics": [
      "performance",
      "frontend"
    ]
  },
  {
    "order": 735,
    "featuredRank": null,
    "id": "dimillian/swiftui-ui-patterns",
    "slug": "uiskills--dimillian--swiftui-ui-patterns",
    "name": "Swiftui UI Patterns",
    "owner": "dimillian",
    "rawSlug": "swiftui-ui-patterns",
    "description": "Best practices and example-driven guidance for building SwiftUI views and components. Includes tab architecture and screen composition.",
    "rawUrl": "https://raw.githubusercontent.com/dimillian/skills/main/swiftui-ui-patterns/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "systems"
    ]
  },
  {
    "order": 736,
    "featuredRank": null,
    "id": "dimillian/swiftui-view-refactor",
    "slug": "uiskills--dimillian--swiftui-view-refactor",
    "name": "Swiftui View Refactor",
    "owner": "dimillian",
    "rawSlug": "swiftui-view-refactor",
    "description": "Refactor and review SwiftUI view files with strong defaults for small dedicated subviews, MV-over-MVVM data flow, stable view trees, explicit dependency injection, and correct Observation usage. Use when cleaning up a SwiftUI view, splitting long bodies, removing inline actions or side effects, reducing computed `some View` helpers, or standardizing `@Observable` and view model initialization patterns.",
    "rawUrl": "https://raw.githubusercontent.com/dimillian/skills/main/swiftui-view-refactor/SKILL.md",
    "primaryTopic": "performance",
    "primaryTopicName": "Performance",
    "topics": [
      "performance",
      "frontend"
    ]
  },
  {
    "order": 737,
    "featuredRank": null,
    "id": "arla6ka/swing-type",
    "slug": "uiskills--arla6ka--swing-type",
    "name": "Swing Type",
    "owner": "arla6ka",
    "rawSlug": "swing-type",
    "description": "Builds a swinging word on Canvas 2D, in which a row of huge coloured letters on a fixed angular pitch swings back and forth like a pendulum, each letter turning on its own vertical axis in proportion to its distance from centre, so it squashes to a sliver at the sides, opens to full face in the middle and only two or three letters read at once, with detents that click letter to letter and letters that flip over to spell the next word. Use when someone asks for rotating 3D letters without WebGL, a carousel of letters, a pendulum or swinging type effect, or a word that reveals itself a few letters at a time.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/swing-type/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 738,
    "featuredRank": null,
    "id": "zeke/swiss-design",
    "slug": "uiskills--zeke--swiss-design",
    "name": "Swiss Design",
    "owner": "zeke",
    "rawSlug": "swiss-design",
    "description": "Swiss design system skill focused on grid discipline, typography hierarchy, and clean editorial interface composition.",
    "rawUrl": "https://raw.githubusercontent.com/zeke/swiss-design-skill/main/swiss-design/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "typography",
      "visual"
    ]
  },
  {
    "order": 739,
    "featuredRank": null,
    "id": "mengto/sylva-field-guide-layout",
    "slug": "uiskills--mengto--sylva-field-guide-layout",
    "name": "Sylva Field Guide Layout",
    "owner": "mengto",
    "rawSlug": "sylva-field-guide-layout",
    "description": "Lay out a botanical editorial UI with vertical rules, diagonal guides, and aligned specimen captions.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/sylva-field-guide-layout/SKILL.md",
    "primaryTopic": "typography",
    "primaryTopicName": "Typography",
    "topics": [
      "typography",
      "visual"
    ]
  },
  {
    "order": 740,
    "featuredRank": null,
    "id": "firebenders/sync-figma-token",
    "slug": "uiskills--firebenders--sync-figma-token",
    "name": "Sync Figma Token",
    "owner": "firebenders",
    "rawSlug": "sync-figma-token",
    "description": "Sync design tokens between code and Figma variables with drift reporting, approval gates, safe delta apply, and persisted reports.",
    "rawUrl": "https://raw.githubusercontent.com/firebenders/sync-figma-token-skill/main/skills/sync-figma-token/SKILL.md",
    "primaryTopic": "color",
    "primaryTopicName": "Color",
    "topics": [
      "color",
      "systems",
      "frontend"
    ]
  },
  {
    "order": 741,
    "featuredRank": null,
    "id": "kemiljk/system",
    "slug": "uiskills--kemiljk--system",
    "name": "System",
    "owner": "kemiljk",
    "rawSlug": "system",
    "description": "Evolve a shared design-system contract.",
    "rawUrl": "https://raw.githubusercontent.com/kemiljk/skills/main/routes/system/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems"
    ]
  },
  {
    "order": 742,
    "featuredRank": null,
    "id": "wshobson/tailwind-design-system",
    "slug": "uiskills--wshobson--tailwind-design-system",
    "name": "Tailwind Design System",
    "owner": "wshobson",
    "rawSlug": "tailwind-design-system",
    "description": "Build a Tailwind CSS v4 design system with tokens, components, and responsive patterns.",
    "rawUrl": "https://raw.githubusercontent.com/wshobson/agents/main/plugins/frontend-mobile-development/skills/tailwind-design-system/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend"
    ]
  },
  {
    "order": 743,
    "featuredRank": null,
    "id": "millionco/tailwind-token-consolidation",
    "slug": "uiskills--millionco--tailwind-token-consolidation",
    "name": "Tailwind Token Consolidation",
    "owner": "millionco",
    "rawSlug": "tailwind-token-consolidation",
    "description": "Consolidate, dedupe, or reduce CSS custom properties and Tailwind v4 design tokens in globals.css while preserving the same visual result.",
    "rawUrl": "https://raw.githubusercontent.com/millionco/skills/main/skills/tailwind-token-consolidation/SKILL.md",
    "primaryTopic": "shadcn-ui-development",
    "primaryTopicName": "Shadcn UI",
    "topics": [
      "shadcn-ui-development",
      "systems",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 744,
    "featuredRank": null,
    "id": "mengto/tailwindcss",
    "slug": "uiskills--mengto--tailwindcss",
    "name": "Tailwindcss",
    "owner": "mengto",
    "rawSlug": "tailwindcss",
    "description": "Use when you are implementing UI with Tailwind and want reusable, practical utility-first patterns.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/tailwindcss/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend",
      "tooling"
    ]
  },
  {
    "order": 745,
    "featuredRank": null,
    "id": "leonxlnx/taste-skill-v1",
    "slug": "uiskills--leonxlnx--taste-skill-v1",
    "name": "Taste Skill V1",
    "owner": "leonxlnx",
    "rawSlug": "taste-skill-v1",
    "description": "The original v1 taste-skill, preserved for projects depending on its exact behavior. The current default is `design-taste-frontend` (v2 experimental), which is a substantial rewrite. Use this v1 install name only if you need exact backward compatibility.",
    "rawUrl": "https://raw.githubusercontent.com/Leonxlnx/taste-skill-classics/main/skills/taste-skill-v1/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 746,
    "featuredRank": null,
    "id": "mattpocock/tdd",
    "slug": "uiskills--mattpocock--tdd",
    "name": "Tdd",
    "owner": "mattpocock",
    "rawSlug": "tdd",
    "description": "Red-green-refactor workflow for building features and fixes one slice at a time.",
    "rawUrl": "https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/tdd/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "testing",
      "tooling"
    ]
  },
  {
    "order": 747,
    "featuredRank": null,
    "id": "mengto/tech-green-dark-mode-modern",
    "slug": "uiskills--mengto--tech-green-dark-mode-modern",
    "name": "Tech Green Dark Mode Modern",
    "owner": "mengto",
    "rawSlug": "tech-green-dark-mode-modern",
    "description": "Create a modern dark-mode technical design system with matte-black surfaces, emerald signal accents, mono system labeling, framed dashboard cards, and restrained glow.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/tech-green-dark-mode-modern/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 748,
    "featuredRank": null,
    "id": "mengto/technical-wireframe-info-layout",
    "slug": "uiskills--mengto--technical-wireframe-info-layout",
    "name": "Technical Wireframe Info Layout",
    "owner": "mengto",
    "rawSlug": "technical-wireframe-info-layout",
    "description": "Create a monochrome technical wireframe design system with exploded 3D structure, connector annotations, sparse information labels, and precise dark diagnostic framing.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/technical-wireframe-info-layout/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 749,
    "featuredRank": null,
    "id": "sidkh/term-radar",
    "slug": "uiskills--sidkh--term-radar",
    "name": "Term Radar",
    "owner": "sidkh",
    "rawSlug": "term-radar",
    "description": "When a user describes a concept that matches an established term of art, append a concise Term radar link with a Google Images reference for that term.",
    "rawUrl": "https://raw.githubusercontent.com/SidKH/term-radar/main/term-radar/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "tooling"
    ]
  },
  {
    "order": 750,
    "featuredRank": null,
    "id": "mengto/test-playable-web-games",
    "slug": "uiskills--mengto--test-playable-web-games",
    "name": "Test Playable Web Games",
    "owner": "mengto",
    "rawSlug": "test-playable-web-games",
    "description": "Test a playable browser game end to end with deterministic fixtures and real browser evidence. Use for gameplay QA, regression testing, controls, accessibility, responsive/mobile testing, save flows, console checks, performance smoke tests, and release verification.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/test-playable-web-games/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "visual"
    ]
  },
  {
    "order": 751,
    "featuredRank": null,
    "id": "arla6ka/text-reveal",
    "slug": "uiskills--arla6ka--text-reveal",
    "name": "Text Reveal",
    "owner": "arla6ka",
    "rawSlug": "text-reveal",
    "description": "Builds a WebGL mask-reveal effect in which two small serif text blocks in opposite corners materialise through a cloudy fractal front that sweeps the card diagonally, each part un-blurring into focus as it is uncovered, then clear the other way and return with the next phrase pair, on a warm monochrome plate with a drifting white wash, paper grain and a pointer that wipes text clear under it. Use when someone asks for a text reveal, a fog or smoke dissolve on type, blur-to-focus text, a noise mask transition, an editorial or quiet typographic animation, or fbm dissolve in WebGL.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/text-reveal/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 752,
    "featuredRank": null,
    "id": "diffusionstudio/text-to-lottie",
    "slug": "uiskills--diffusionstudio--text-to-lottie",
    "name": "Text To Lottie",
    "owner": "diffusionstudio",
    "rawSlug": "text-to-lottie",
    "description": "Turn text prompts into polished Lottie animations for motion-heavy UI work.",
    "rawUrl": "https://raw.githubusercontent.com/diffusionstudio/lottie/main/skills/text-to-lottie/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 753,
    "featuredRank": null,
    "id": "mengto/texture-3d-game-landscapes",
    "slug": "uiskills--mengto--texture-3d-game-landscapes",
    "name": "Texture 3D Game Landscapes",
    "owner": "mengto",
    "rawSlug": "texture-3d-game-landscapes",
    "description": "Texture navigable terrain with grounded transitions between meadow, gravel, rock, water, and snow.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/texture-3d-game-landscapes/SKILL.md",
    "primaryTopic": "3d",
    "primaryTopicName": "3D",
    "topics": [
      "3d",
      "visual"
    ]
  },
  {
    "order": 754,
    "featuredRank": null,
    "id": "cursor/thermo-nuclear-code-quality-review",
    "slug": "uiskills--cursor--thermo-nuclear-code-quality-review",
    "name": "Thermo Nuclear Code Quality Review",
    "owner": "cursor",
    "rawSlug": "thermo-nuclear-code-quality-review",
    "description": "Run an extremely strict maintainability review for abstraction quality, giant files, and spaghetti-condition growth.",
    "rawUrl": "https://raw.githubusercontent.com/cursor/plugins/main/thermos/skills/thermo-nuclear-code-quality-review/SKILL.md",
    "primaryTopic": "code-quality",
    "primaryTopicName": "Code Quality",
    "topics": [
      "code-quality",
      "architecture",
      "testing"
    ]
  },
  {
    "order": 755,
    "featuredRank": null,
    "id": "mengto/thinking-orbs",
    "slug": "uiskills--mengto--thinking-orbs",
    "name": "Thinking Orbs",
    "owner": "mengto",
    "rawSlug": "thinking-orbs",
    "description": "Add accessible animated AI loading and agent-status indicators with the React thinking-orbs library. Use when a chat, copilot, voice, search, generation, or tool-running interface needs a semantic working, searching, solving, listening, composing, or shaping state; when replacing a generic spinner with an AI activity orb; or when implementing the library's size, theme, speed, pause, reduced-motion, and canvas behavior.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/thinking-orbs/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 756,
    "featuredRank": null,
    "id": "mengto/threejs",
    "slug": "uiskills--mengto--threejs",
    "name": "Threejs",
    "owner": "mengto",
    "rawSlug": "threejs",
    "description": "Use when building 3D scenes, interactions, or WebGL-backed interface moments in Three.js.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/threejs/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "frontend"
    ]
  },
  {
    "order": 757,
    "featuredRank": null,
    "id": "cloudai-x/threejs-animation",
    "slug": "uiskills--cloudai-x--threejs-animation",
    "name": "Threejs Animation",
    "owner": "cloudai-x",
    "rawSlug": "threejs-animation",
    "description": "Three.js animation guidance for keyframes, skeletal animation, morph targets, and animation blending.",
    "rawUrl": "https://raw.githubusercontent.com/CloudAI-X/threejs-skills/main/skills/threejs-animation/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "frontend"
    ]
  },
  {
    "order": 758,
    "featuredRank": null,
    "id": "cloudai-x/threejs-asset-pipeline",
    "slug": "uiskills--cloudai-x--threejs-asset-pipeline",
    "name": "Threejs Asset Pipeline",
    "owner": "cloudai-x",
    "rawSlug": "threejs-asset-pipeline",
    "description": "Shrinking glTF assets for three.js with gltf-transform: inspect, validate and optimize commands, Draco, meshopt and quantization, KTX2, WebP and AVIF textures, the loader setup each output needs, and gltfjsx for React. Use when compressing, optimizing or validating 3D models before loading them.",
    "rawUrl": "https://raw.githubusercontent.com/cloudai-x/threejs-skills/main/skills/threejs-asset-pipeline/SKILL.md",
    "primaryTopic": "performance",
    "primaryTopicName": "Performance",
    "topics": [
      "performance",
      "frontend",
      "3d"
    ]
  },
  {
    "order": 759,
    "featuredRank": null,
    "id": "cloudai-x/threejs-fundamentals",
    "slug": "uiskills--cloudai-x--threejs-fundamentals",
    "name": "Threejs Fundamentals",
    "owner": "cloudai-x",
    "rawSlug": "threejs-fundamentals",
    "description": "Three.js scene setup guidance for cameras, renderer configuration, object hierarchy, and transforms.",
    "rawUrl": "https://raw.githubusercontent.com/CloudAI-X/threejs-skills/main/skills/threejs-fundamentals/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "frontend"
    ]
  },
  {
    "order": 760,
    "featuredRank": null,
    "id": "cloudai-x/threejs-geometry",
    "slug": "uiskills--cloudai-x--threejs-geometry",
    "name": "Threejs Geometry",
    "owner": "cloudai-x",
    "rawSlug": "threejs-geometry",
    "description": "Three.js geometry patterns for built-in shapes, BufferGeometry, custom meshes, and instancing.",
    "rawUrl": "https://raw.githubusercontent.com/CloudAI-X/threejs-skills/main/skills/threejs-geometry/SKILL.md",
    "primaryTopic": "performance",
    "primaryTopicName": "Performance",
    "topics": [
      "performance",
      "frontend"
    ]
  },
  {
    "order": 761,
    "featuredRank": null,
    "id": "cloudai-x/threejs-interaction",
    "slug": "uiskills--cloudai-x--threejs-interaction",
    "name": "Threejs Interaction",
    "owner": "cloudai-x",
    "rawSlug": "threejs-interaction",
    "description": "Three.js interaction patterns for raycasting, controls, pointer input, and object selection.",
    "rawUrl": "https://raw.githubusercontent.com/CloudAI-X/threejs-skills/main/skills/threejs-interaction/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "frontend"
    ]
  },
  {
    "order": 762,
    "featuredRank": null,
    "id": "mengto/threejs-landscape",
    "slug": "uiskills--mengto--threejs-landscape",
    "name": "Threejs Landscape",
    "owner": "mengto",
    "rawSlug": "threejs-landscape",
    "description": "Build a live Three.js landscape that stays quiet behind a subject — a noise heightfield on a polar grid so resolution follows the lens, ground coloured by slope and moisture rather than by texture, instanced GPU grass whose wind costs nothing on the CPU, scattered stones, a gradient sky dome, a star field you can actually see, and a time-of-day system that cross-fades instead of cutting. Use for hero backdrops, product stages, scroll worlds, or any scene where a building, object, or figure has to sit in a place rather than float on a gradient.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/threejs-landscape/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 763,
    "featuredRank": null,
    "id": "cloudai-x/threejs-lighting",
    "slug": "uiskills--cloudai-x--threejs-lighting",
    "name": "Threejs Lighting",
    "owner": "cloudai-x",
    "rawSlug": "threejs-lighting",
    "description": "Three.js lighting guidance for light types, shadows, environment lighting, and performance tuning.",
    "rawUrl": "https://raw.githubusercontent.com/CloudAI-X/threejs-skills/main/skills/threejs-lighting/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 764,
    "featuredRank": null,
    "id": "cloudai-x/threejs-loaders",
    "slug": "uiskills--cloudai-x--threejs-loaders",
    "name": "Threejs Loaders",
    "owner": "cloudai-x",
    "rawSlug": "threejs-loaders",
    "description": "Three.js asset loading patterns for GLTF, textures, HDR assets, async loading, and progress handling.",
    "rawUrl": "https://raw.githubusercontent.com/CloudAI-X/threejs-skills/main/skills/threejs-loaders/SKILL.md",
    "primaryTopic": "performance",
    "primaryTopicName": "Performance",
    "topics": [
      "performance",
      "tooling"
    ]
  },
  {
    "order": 765,
    "featuredRank": null,
    "id": "cloudai-x/threejs-materials",
    "slug": "uiskills--cloudai-x--threejs-materials",
    "name": "Threejs Materials",
    "owner": "cloudai-x",
    "rawSlug": "threejs-materials",
    "description": "Three.js material guidance for PBR, classic materials, shader materials, and material optimization.",
    "rawUrl": "https://raw.githubusercontent.com/CloudAI-X/threejs-skills/main/skills/threejs-materials/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 766,
    "featuredRank": null,
    "id": "cloudai-x/threejs-performance",
    "slug": "uiskills--cloudai-x--threejs-performance",
    "name": "Threejs Performance",
    "owner": "cloudai-x",
    "rawSlug": "threejs-performance",
    "description": "Measuring and optimizing three.js speed: render statistics, memory counters, fewer draw calls via merging, instancing, batching and LOD, fill rate, shadows, CPU work per frame, shader stalls and GPU compute for particles, WebGL or WebGPU with TSL. Use when a scene is slow, janks or exceeds memory.",
    "rawUrl": "https://raw.githubusercontent.com/cloudai-x/threejs-skills/main/skills/threejs-performance/SKILL.md",
    "primaryTopic": "performance",
    "primaryTopicName": "Performance",
    "topics": [
      "performance",
      "frontend",
      "3d"
    ]
  },
  {
    "order": 767,
    "featuredRank": null,
    "id": "cloudai-x/threejs-postprocessing",
    "slug": "uiskills--cloudai-x--threejs-postprocessing",
    "name": "Threejs Postprocessing",
    "owner": "cloudai-x",
    "rawSlug": "threejs-postprocessing",
    "description": "Three.js post-processing techniques with EffectComposer, bloom, depth of field, and screen-space effects.",
    "rawUrl": "https://raw.githubusercontent.com/CloudAI-X/threejs-skills/main/skills/threejs-postprocessing/SKILL.md",
    "primaryTopic": "performance",
    "primaryTopicName": "Performance",
    "topics": [
      "performance",
      "visual"
    ]
  },
  {
    "order": 768,
    "featuredRank": null,
    "id": "cloudai-x/threejs-react-three-fiber",
    "slug": "uiskills--cloudai-x--threejs-react-three-fiber",
    "name": "Threejs React Three Fiber",
    "owner": "cloudai-x",
    "rawSlug": "threejs-react-three-fiber",
    "description": "Building three.js scenes from React with React Three Fiber and drei: renderer setup, the scene graph as JSX, frame-loop, state and loading hooks, pointer events, and adaptive performance, on WebGL or with WebGPU and TSL. Use when writing React components that render three.js.",
    "rawUrl": "https://raw.githubusercontent.com/cloudai-x/threejs-skills/main/skills/threejs-react-three-fiber/SKILL.md",
    "primaryTopic": "performance",
    "primaryTopicName": "Performance",
    "topics": [
      "performance",
      "frontend",
      "3d"
    ]
  },
  {
    "order": 769,
    "featuredRank": null,
    "id": "cloudai-x/threejs-shaders",
    "slug": "uiskills--cloudai-x--threejs-shaders",
    "name": "Threejs Shaders",
    "owner": "cloudai-x",
    "rawSlug": "threejs-shaders",
    "description": "Three.js shader guidance for GLSL, ShaderMaterial, uniforms, and custom vertex and fragment effects.",
    "rawUrl": "https://raw.githubusercontent.com/CloudAI-X/threejs-skills/main/skills/threejs-shaders/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 770,
    "featuredRank": null,
    "id": "cloudai-x/threejs-textures",
    "slug": "uiskills--cloudai-x--threejs-textures",
    "name": "Threejs Textures",
    "owner": "cloudai-x",
    "rawSlug": "threejs-textures",
    "description": "Three.js texture workflows for maps, UV mapping, environment maps, and texture configuration.",
    "rawUrl": "https://raw.githubusercontent.com/CloudAI-X/threejs-skills/main/skills/threejs-textures/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 771,
    "featuredRank": null,
    "id": "mengto/threejs-towers",
    "slug": "uiskills--mengto--threejs-towers",
    "name": "Threejs Towers",
    "owner": "mengto",
    "rawSlug": "threejs-towers",
    "description": "Generate architecture procedurally in Three.js and film it assembling — a small geometry vocabulary that builds pagodas, castles, domes and spires from parameters instead of mesh files, hip roofs with flying eaves driven by a single profile function, and a clipping-plane build animation where everything below a rising line is finished work and scaffolding stands above it. Use for construction studies, architectural title sequences, procedural landmarks, or any hero object that should build itself rather than fade in.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/threejs-towers/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 772,
    "featuredRank": null,
    "id": "mengto/threejs-weather",
    "slug": "uiskills--mengto--threejs-weather",
    "name": "Threejs Weather",
    "owner": "mengto",
    "rawSlug": "threejs-weather",
    "description": "Put weather into a Three.js scene that reads as weather — rain anchored inside the frustum, a storm that is the rain leaned on rather than a second system, lightning on its own light with thunder scheduled by distance, snow that blows up into blizzards and keeps settling until the ground goes white, wet ground with puddles and splashes, and looping ambience that has no seam. Use for scene atmosphere, seasonal states, hero backdrops, or any world where clear/rain/storm/snow needs to be a control the viewer can turn.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/threejs-weather/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 773,
    "featuredRank": null,
    "id": "arla6ka/tile-field",
    "slug": "uiskills--arla6ka--tile-field",
    "name": "Tile Field",
    "owner": "arla6ka",
    "rawSlug": "tile-field",
    "description": "Builds a Canvas 2D wordmark sampled into a dense grid of tiny square tiles that rest small and grey, swell and turn blue where a slow interference wave passes, and light up under the pointer with a morphing brush and a fading trail. Use when someone asks for a tiled or pixel wordmark, a dot-matrix logo effect, text made of squares, a hover light over type, or a calm generative hero word.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/tile-field/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 774,
    "featuredRank": null,
    "id": "mattpocock/to-issues",
    "slug": "uiskills--mattpocock--to-issues",
    "name": "To Issues",
    "owner": "mattpocock",
    "rawSlug": "to-issues",
    "description": "Breaks a plan or PRD into independently actionable issues.",
    "rawUrl": "https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/to-tickets/SKILL.md",
    "primaryTopic": "architecture",
    "primaryTopicName": "Architecture",
    "topics": [
      "architecture",
      "testing",
      "tooling"
    ]
  },
  {
    "order": 775,
    "featuredRank": null,
    "id": "mattpocock/to-prd",
    "slug": "uiskills--mattpocock--to-prd",
    "name": "To Prd",
    "owner": "mattpocock",
    "rawSlug": "to-prd",
    "description": "Turns a conversation into a PRD and publishes it to the issue tracker.",
    "rawUrl": "https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/to-spec/SKILL.md",
    "primaryTopic": "architecture",
    "primaryTopicName": "Architecture",
    "topics": [
      "architecture",
      "frontend",
      "tooling"
    ]
  },
  {
    "order": 776,
    "featuredRank": null,
    "id": "arla6ka/token-mapping",
    "slug": "uiskills--arla6ka--token-mapping",
    "name": "Token Mapping",
    "owner": "arla6ka",
    "rawSlug": "token-mapping",
    "description": "Reports how hardcoded style values on a page, file or diff map onto a project's existing design tokens, purpose first, then value. Use for \"are we using our tokens here\", \"which hardcoded colors map to which tokens\", a token audit or planning a token migration. It never edits and never creates or renames tokens. Fixes and whole-app consistency go to design-system-boss.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/skills/token-mapping/SKILL.md",
    "primaryTopic": "color",
    "primaryTopicName": "Color",
    "topics": [
      "color",
      "systems",
      "frontend"
    ]
  },
  {
    "order": 777,
    "featuredRank": null,
    "id": "jakubantalik/transitions-agent",
    "slug": "uiskills--jakubantalik--transitions-agent",
    "name": "Transitions Agent",
    "owner": "jakubantalik",
    "rawSlug": "transitions-agent",
    "description": "Scan a codebase for missing, janky, or inconsistent UI motion and fix it with transitions.dev recipes. ALWAYS use this skill when the user's message is or contains a transitions-agent command (npx transitions-agent, npx transitions-agent fix, any variant) - the command is a request for the full guided flow, not just command execution. Also use when the user asks about UI transitions, animations, motion quality, a motion score, janky or missing transitions, \"polish the motion\", \"fix the animations\", or whether the motion is good after UI changes.",
    "rawUrl": "https://raw.githubusercontent.com/Jakubantalik/transitions.dev/main/agent/skill/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "motion",
      "frontend"
    ]
  },
  {
    "order": 778,
    "featuredRank": null,
    "id": "jakubantalik/transitions-dev",
    "slug": "uiskills--jakubantalik--transitions-dev",
    "name": "Transitions Dev",
    "owner": "jakubantalik",
    "rawSlug": "transitions-dev",
    "description": "Production-ready CSS transitions for web apps. Use when implementing notification badges, dropdowns, modals, panel reveals, page transitions, card resizes, number pop-ins, text swaps, icon swaps, success checks, avatar group hovers, error state shakes, search/input clear, skeleton loaders, shimmer text, sliding tabs, tooltips, staggered text reveals, card hover tilt, plus-to-menu morph, accordions, toasts, like buttons, learn-more hovers, checkbox checks, spinning counters, toggles, AI thinking states, reasoning streams, streaming text, matrix dot loaders, or banner stacking. Triggers on \"add a transition\", \"animate the dropdown\", \"make the modal open smoothly\", \"swap icon\", \"page slide\", \"stagger animation\", \"open / close transition\", \"make it animate\", \"fade between\", \"success animation\", \"form error\", \"shake on invalid\", \"hover lift\", \"avatar stack hover\", \"clear the search\", \"skeleton loader\", \"loading shimmer\", \"shimmer text\", \"sliding tabs\", \"segmented control\", \"tooltip\", \"reveal text\", \"tilt card\", \"3D hover tilt\", \"cursor glare\", \"plus to menu\", \"FAB morph\", \"accordion\", \"collapsible\", \"expand / collapse\", \"disclosure\", \"toast\", \"snackbar\", \"like button\", \"heart animation\", \"learn more arrow\", \"checkbox\", \"check animation\", \"spinning counter\", \"odometer\", \"slot machine digits\", \"toggle\", \"switch\", \"thinking states\", \"AI status line\", \"agent reasoning\", \"reasoning stream\", \"streaming text\", \"stream words in\", \"matrix loader\", \"dot loader\", \"banner stack\", \"stacked toasts\". Also \"motion tokens\", \"scan for ad-hoc transitions\", \"replace hardcoded durations with motion tokens\", \"tokenize my animations\", and the commands transitions reveal, transitions review, transitions apply, transitions refine.",
    "rawUrl": "https://raw.githubusercontent.com/Jakubantalik/transitions.dev/main/skills/transitions-dev/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "motion",
      "frontend"
    ]
  },
  {
    "order": 779,
    "featuredRank": null,
    "id": "jakubantalik/transitions-polish",
    "slug": "uiskills--jakubantalik--transitions-polish",
    "name": "Transitions Polish",
    "owner": "jakubantalik",
    "rawSlug": "transitions-polish",
    "description": "Polish and refine existing motion against the transitions.dev motion-token scale — duration, distance, scale, blur, easing, and when each token applies.",
    "rawUrl": "https://raw.githubusercontent.com/Jakubantalik/transitions.dev/main/skills/transitions-polish/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "frontend"
    ]
  },
  {
    "order": 780,
    "featuredRank": null,
    "id": "jakubantalik/transitions-ui-generation",
    "slug": "uiskills--jakubantalik--transitions-ui-generation",
    "name": "Transitions UI Generation",
    "owner": "jakubantalik",
    "rawSlug": "transitions-ui-generation",
    "description": "Make any UI appear as if an AI agent is generating it. A dotted wireframe is drawn from the element's own structure (outline, boxes, text lines, icon paths, with guides, corner handles and size labels), then the real UI is revealed behind a scan line with a fade on a smooth ease-out. Two modes, skeleton and skeleton + generation texts (an agent log, the motion CSS being written, and a step line). One dependency-free runtime that works with any framework (vanilla, React, Next.js, Vue, Svelte). Use when the user asks for a \"generation animation\", \"AI generating the UI\", \"agent building the component\", \"build-in animation\", \"wireframe to UI reveal\", \"skeleton generation\", \"dotted wireframe\", \"matrix dots\", \"make it look generated\", \"futuristic reveal\", \"generative UI loading\", or for an AI product that should show its output being built. Also the commands transitions generate, transitions generate texts and transitions generate preview.",
    "rawUrl": "https://raw.githubusercontent.com/Jakubantalik/transitions.dev/main/skills/transitions-ui-generation/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "motion",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 781,
    "featuredRank": null,
    "id": "mattpocock/triage",
    "slug": "uiskills--mattpocock--triage",
    "name": "Triage",
    "owner": "mattpocock",
    "rawSlug": "triage",
    "description": "Moves issues through a structured triage state machine.",
    "rawUrl": "https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/triage/SKILL.md",
    "primaryTopic": "architecture",
    "primaryTopicName": "Architecture",
    "topics": [
      "architecture",
      "testing",
      "tooling"
    ]
  },
  {
    "order": 782,
    "featuredRank": null,
    "id": "rolldown/tsdown",
    "slug": "uiskills--rolldown--tsdown",
    "name": "Tsdown",
    "owner": "rolldown",
    "rawSlug": "tsdown",
    "description": "Bundle TypeScript and JavaScript libraries with tsdown, including declarations and multi-format builds.",
    "rawUrl": "https://raw.githubusercontent.com/rolldown/tsdown/main/skills/tsdown/SKILL.md",
    "primaryTopic": "performance",
    "primaryTopicName": "Performance",
    "topics": [
      "performance",
      "frontend",
      "tooling"
    ]
  },
  {
    "order": 783,
    "featuredRank": null,
    "id": "mengto/tune-enemy-ai",
    "slug": "uiskills--mengto--tune-enemy-ai",
    "name": "Tune Enemy AI",
    "owner": "mengto",
    "rawSlug": "tune-enemy-ai",
    "description": "Build, debug, balance, or test combat enemy AI for playable action games. Use for aggro, target selection, navigation, spacing, attack choices, telegraphs, retreats, boss behavior, behavior-state machines, and deterministic AI regression tests.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/tune-enemy-ai/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "visual"
    ]
  },
  {
    "order": 784,
    "featuredRank": null,
    "id": "vercel/turborepo",
    "slug": "uiskills--vercel--turborepo",
    "name": "Turborepo",
    "owner": "vercel",
    "rawSlug": "turborepo",
    "description": "Turborepo monorepo build system guidance for pipelines, caching, filtering, CI, and package boundaries.",
    "rawUrl": "https://raw.githubusercontent.com/vercel/turborepo/main/skills/turborepo/SKILL.md",
    "primaryTopic": "performance",
    "primaryTopicName": "Performance",
    "topics": [
      "performance",
      "frontend",
      "tooling"
    ]
  },
  {
    "order": 785,
    "featuredRank": null,
    "id": "arla6ka/typer",
    "slug": "uiskills--arla6ka--typer",
    "name": "Typer",
    "owner": "arla6ka",
    "rawSlug": "typer",
    "description": "Builds a character-by-character text reveal in DOM and CSS in which a wave runs across a line and each letter flickers through randomized states, a filled pill, an inverse block, an accent, an outlined pill, before settling into plain text, with neighbouring letters in the same state merging into one rounded bar, themed by four CSS variables. Use when someone asks for a text reveal, a scramble or decode headline, typing text, a glitchy type-in, or animated pills behind letters.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/typer/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 786,
    "featuredRank": null,
    "id": "pbakaus/typeset",
    "slug": "uiskills--pbakaus--typeset",
    "name": "Typeset",
    "owner": "pbakaus",
    "rawSlug": "typeset",
    "description": "Improve typography systems, hierarchy, readability, and text cadence for more intentional interfaces.",
    "rawUrl": "https://raw.githubusercontent.com/pbakaus/impeccable/main/skill/reference/typeset.md",
    "primaryTopic": "typography",
    "primaryTopicName": "Typography",
    "topics": [
      "typography",
      "visual"
    ]
  },
  {
    "order": 787,
    "featuredRank": null,
    "id": "arla6ka/ui-review",
    "slug": "uiskills--arla6ka--ui-review",
    "name": "UI Review",
    "owner": "arla6ka",
    "rawSlug": "ui-review",
    "description": "Critiques a screen, flow, prototype or running build against agreed criteria, accessibility included, and ranks findings by severity. Use for \"check this page before I ship\", \"is this flow ready\", \"is it accessible\", keyboard or screen-reader checks, \"it feels off on my phone\", \"it feels janky\", or a second read on UI. A whole-app ship check goes to design-system-boss, token compliance to token-mapping.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/skills/ui-review/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 788,
    "featuredRank": 1,
    "id": "ibelick/ui-skills-root",
    "slug": "uiskills--ibelick--ui-skills-root",
    "name": "UI Skills Root",
    "owner": "ibelick",
    "rawSlug": "ui-skills-root",
    "description": "Use when the user needs UI help and you must route by topic, stack, and intent to the smallest useful set of UI skills.",
    "rawUrl": "https://raw.githubusercontent.com/ibelick/skills/main/skills/ui-skills-root/SKILL.md",
    "primaryTopic": "architecture",
    "primaryTopicName": "Architecture",
    "topics": [
      "architecture",
      "systems",
      "tooling"
    ]
  },
  {
    "order": 789,
    "featuredRank": null,
    "id": "nextlevelbuilder/ui-styling",
    "slug": "uiskills--nextlevelbuilder--ui-styling",
    "name": "UI Styling",
    "owner": "nextlevelbuilder",
    "rawSlug": "ui-styling",
    "description": "Create beautiful, accessible user interfaces with shadcn/ui components (built on Radix UI + Tailwind), Tailwind CSS utility-first styling, and canvas-based visual designs. Use when building user interfaces, implementing design systems, creating responsive layouts, adding accessible components (dialogs, dropdowns, forms, tables), customizing themes and colors, implementing dark mode, generating visual designs and posters, or establishing consistent styling patterns across applications.",
    "rawUrl": "https://raw.githubusercontent.com/nextlevelbuilder/ui-ux-pro-max-skill/main/.claude/skills/ui-styling/SKILL.md",
    "primaryTopic": "shadcn-ui-development",
    "primaryTopicName": "Shadcn UI",
    "topics": [
      "shadcn-ui-development",
      "systems",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 790,
    "featuredRank": null,
    "id": "bencium/typography",
    "slug": "uiskills--bencium--typography",
    "name": "Typography",
    "owner": "bencium",
    "rawSlug": "typography",
    "description": ">",
    "rawUrl": "https://raw.githubusercontent.com/bencium/bencium-marketplace/main/typography/skills/typography/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "visual"
    ]
  },
  {
    "order": 791,
    "featuredRank": 9,
    "id": "nextlevelbuilder/ui-ux-pro-max",
    "slug": "uiskills--nextlevelbuilder--ui-ux-pro-max",
    "name": "UI UX Pro Max",
    "owner": "nextlevelbuilder",
    "rawSlug": "ui-ux-pro-max",
    "description": "Comprehensive UI/UX design intelligence with 50+ styles, 97 palettes, and 9 technology stacks for building professional interfaces.",
    "rawUrl": "https://raw.githubusercontent.com/nextlevelbuilder/ui-ux-pro-max-skill/main/.claude/skills/ui-ux-pro-max/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 792,
    "featuredRank": null,
    "id": "egonex-ai/understand",
    "slug": "uiskills--egonex-ai--understand",
    "name": "Understand",
    "owner": "egonex-ai",
    "rawSlug": "understand",
    "description": "Analyze a codebase to produce an interactive knowledge graph for understanding architecture, components, and relationships",
    "rawUrl": "https://raw.githubusercontent.com/Egonex-AI/Understand-Anything/main/understand-anything-plugin/skills/understand/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "tooling"
    ]
  },
  {
    "order": 793,
    "featuredRank": null,
    "id": "egonex-ai/understand-chat",
    "slug": "uiskills--egonex-ai--understand-chat",
    "name": "Understand Chat",
    "owner": "egonex-ai",
    "rawSlug": "understand-chat",
    "description": "Use when you need to ask questions about a codebase or understand code using a knowledge graph",
    "rawUrl": "https://raw.githubusercontent.com/Egonex-AI/Understand-Anything/main/understand-anything-plugin/skills/understand-chat/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "tooling"
    ]
  },
  {
    "order": 794,
    "featuredRank": null,
    "id": "egonex-ai/understand-dashboard",
    "slug": "uiskills--egonex-ai--understand-dashboard",
    "name": "Understand Dashboard",
    "owner": "egonex-ai",
    "rawSlug": "understand-dashboard",
    "description": "Launch the interactive web dashboard to visualize a codebase's knowledge graph",
    "rawUrl": "https://raw.githubusercontent.com/Egonex-AI/Understand-Anything/main/understand-anything-plugin/skills/understand-dashboard/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "tooling"
    ]
  },
  {
    "order": 795,
    "featuredRank": null,
    "id": "egonex-ai/understand-diff",
    "slug": "uiskills--egonex-ai--understand-diff",
    "name": "Understand Diff",
    "owner": "egonex-ai",
    "rawSlug": "understand-diff",
    "description": "Use when you need to analyze git diffs or pull requests to understand what changed, affected components, and risks",
    "rawUrl": "https://raw.githubusercontent.com/Egonex-AI/Understand-Anything/main/understand-anything-plugin/skills/understand-diff/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "tooling"
    ]
  },
  {
    "order": 796,
    "featuredRank": null,
    "id": "egonex-ai/understand-domain",
    "slug": "uiskills--egonex-ai--understand-domain",
    "name": "Understand Domain",
    "owner": "egonex-ai",
    "rawSlug": "understand-domain",
    "description": "Extract business domain knowledge from a codebase and generate an interactive domain flow graph. Works standalone (lightweight scan) or derives from an existing /understand knowledge graph.",
    "rawUrl": "https://raw.githubusercontent.com/Egonex-AI/Understand-Anything/main/understand-anything-plugin/skills/understand-domain/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "tooling"
    ]
  },
  {
    "order": 797,
    "featuredRank": null,
    "id": "egonex-ai/understand-explain",
    "slug": "uiskills--egonex-ai--understand-explain",
    "name": "Understand Explain",
    "owner": "egonex-ai",
    "rawSlug": "understand-explain",
    "description": "Use when you need a deep-dive explanation of a specific file, function, or module in the codebase",
    "rawUrl": "https://raw.githubusercontent.com/Egonex-AI/Understand-Anything/main/understand-anything-plugin/skills/understand-explain/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "tooling"
    ]
  },
  {
    "order": 798,
    "featuredRank": null,
    "id": "egonex-ai/understand-figma",
    "slug": "uiskills--egonex-ai--understand-figma",
    "name": "Understand Figma",
    "owner": "egonex-ai",
    "rawSlug": "understand-figma",
    "description": "Analyze a Figma file via the Figma REST API and generate an interactive design knowledge graph (pages, screens, components, component sets, instances, design tokens) with a kind:\"design\" dashboard.",
    "rawUrl": "https://raw.githubusercontent.com/Egonex-AI/Understand-Anything/main/understand-anything-plugin/skills/understand-figma/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend",
      "tooling"
    ]
  },
  {
    "order": 799,
    "featuredRank": null,
    "id": "egonex-ai/understand-knowledge",
    "slug": "uiskills--egonex-ai--understand-knowledge",
    "name": "Understand Knowledge",
    "owner": "egonex-ai",
    "rawSlug": "understand-knowledge",
    "description": "Analyze a Karpathy-pattern LLM wiki knowledge base and generate an interactive knowledge graph with entity extraction, implicit relationships, and topic clustering.",
    "rawUrl": "https://raw.githubusercontent.com/Egonex-AI/Understand-Anything/main/understand-anything-plugin/skills/understand-knowledge/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "tooling"
    ]
  },
  {
    "order": 800,
    "featuredRank": null,
    "id": "egonex-ai/understand-onboard",
    "slug": "uiskills--egonex-ai--understand-onboard",
    "name": "Understand Onboard",
    "owner": "egonex-ai",
    "rawSlug": "understand-onboard",
    "description": "Use when you need to generate an onboarding guide for new team members joining a project",
    "rawUrl": "https://raw.githubusercontent.com/Egonex-AI/Understand-Anything/main/understand-anything-plugin/skills/understand-onboard/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "tooling"
    ]
  },
  {
    "order": 801,
    "featuredRank": null,
    "id": "mengto/unicorn-studio",
    "slug": "uiskills--mengto--unicorn-studio",
    "name": "Unicorn Studio",
    "owner": "mengto",
    "rawSlug": "unicorn-studio",
    "description": "Use when embedding and customizing Unicorn Studio interactive animations on the web (embed, responsive sizing, performance, layering with UI, fallbacks).",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/unicorn-studio/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 802,
    "featuredRank": null,
    "id": "leonxlnx/unlazy",
    "slug": "uiskills--leonxlnx--unlazy",
    "name": "Unlazy",
    "owner": "leonxlnx",
    "rawSlug": "unlazy",
    "description": "Anti-laziness execution discipline that finishes substantial tasks through gate files and runnable checks instead of premature done reports.",
    "rawUrl": "https://raw.githubusercontent.com/Leonxlnx/unlazy/main/SKILL.md",
    "primaryTopic": "code-quality",
    "primaryTopicName": "Code Quality",
    "topics": [
      "code-quality",
      "tooling"
    ]
  },
  {
    "order": 803,
    "featuredRank": null,
    "id": "antfu/unocss",
    "slug": "uiskills--antfu--unocss",
    "name": "Unocss",
    "owner": "antfu",
    "rawSlug": "unocss",
    "description": "UnoCSS atomic CSS engine guidance for rules, shortcuts, and presets like Wind, Icons, and Attributify.",
    "rawUrl": "https://raw.githubusercontent.com/antfu/skills/main/skills/unocss/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "tooling",
      "visual"
    ]
  },
  {
    "order": 804,
    "featuredRank": null,
    "id": "cursor/unslop",
    "slug": "uiskills--cursor--unslop",
    "name": "Unslop",
    "owner": "cursor",
    "rawSlug": "unslop",
    "description": "Cut AI tells from any writing by editing text to remove machine patterns and restore a more human voice.",
    "rawUrl": "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/unslop/SKILL.md",
    "primaryTopic": "tooling",
    "primaryTopicName": "Tooling",
    "topics": [
      "tooling"
    ]
  },
  {
    "order": 805,
    "featuredRank": null,
    "id": "mengto/unsplash-asset-images",
    "slug": "uiskills--mengto--unsplash-asset-images",
    "name": "Unsplash Asset Images",
    "owner": "mengto",
    "rawSlug": "unsplash-asset-images",
    "description": "Use when you need to pick high-quality Unsplash images for product/design assets (avatars, headshots, portraits, large website backgrounds, and abstract wallpapers) and output real Unsplash URLs plus practical instructions for producing the right resolutions and aspect ratios (1:1, 4:5, 3:4, 16:9, 9:16).",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/media/unsplash-asset-images/SKILL.md",
    "primaryTopic": "video",
    "primaryTopicName": "Video",
    "topics": [
      "video",
      "visual"
    ]
  },
  {
    "order": 806,
    "featuredRank": null,
    "id": "mengto/url-to-motion-design",
    "slug": "uiskills--mengto--url-to-motion-design",
    "name": "Url To Motion Design",
    "owner": "mengto",
    "rawSlug": "url-to-motion-design",
    "description": "Turn a launch film, product video or post at a URL (an X or Twitter post, YouTube, Vimeo, a direct video link) into Fil HTML motion scenes. Captures the film's best 5 to 10 distinct motion-graphics shots as screenshots and clips, rebuilds each as an original Fil motion scene in its look with Fil's own words, polishes them with blind judges to 8/10, puts them in a section of the HTML motion scenes canvas, and shows them as a screening page and MP4s. Use when someone shares a video or a post and asks to capture its scenes, to get screenshots of its best shots, to add its scenes or style to the motion scenes library, or to make motion scenes like it, or says url to motion design, even if they only ask for the screenshots first.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/media/url-to-motion-design/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "video",
      "visual"
    ]
  },
  {
    "order": 807,
    "featuredRank": null,
    "id": "accesslint/use-of-color",
    "slug": "uiskills--accesslint--use-of-color",
    "name": "Use Of Color",
    "owner": "accesslint",
    "rawSlug": "use-of-color",
    "description": "Compatibility listing for use-of-color installs from AccessLint's marketplace skill set.",
    "rawUrl": "https://raw.githubusercontent.com/AccessLint/claude-marketplace/main/plugins/accesslint/skills/accessibility-inspect/SKILL.md",
    "primaryTopic": "accessibility",
    "primaryTopicName": "Accessibility",
    "topics": [
      "accessibility",
      "color",
      "testing"
    ]
  },
  {
    "order": 808,
    "featuredRank": null,
    "id": "mengto/vantajs",
    "slug": "uiskills--mengto--vantajs",
    "name": "Vantajs",
    "owner": "mengto",
    "rawSlug": "vantajs",
    "description": "Use when adding animated WebGL background effects with Vanta.js (setup, parameters, resizing, performance, integration in React/Next.js).",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/vantajs/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 809,
    "featuredRank": null,
    "id": "jakubkrehel/variant",
    "slug": "uiskills--jakubkrehel--variant",
    "name": "Variant",
    "owner": "jakubkrehel",
    "rawSlug": "variant",
    "description": "Answers which of these rather than is this right. Builds several genuinely different versions of one piece of UI behind a picker in the real page, so you can flip between them and promote the one that wins.",
    "rawUrl": "https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/variant/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 810,
    "featuredRank": null,
    "id": "arla6ka/vector-editor",
    "slug": "uiskills--arla6ka--vector-editor",
    "name": "Vector Editor",
    "owner": "arla6ka",
    "rawSlug": "vector-editor",
    "description": "Builds a React and SVG selection frame and bezier path editor, a thin accent box that draws itself open around any element with corner handles that pop in and a live width by height badge, and inside it an SVG path whose anchors and bezier handles are draggable, with mirrored, angle-only or free tangents. Use when someone asks for a design tool selection box, bounding box handles, a bezier or pen tool editor, editable SVG paths, or a canvas editor look.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/vector-editor/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 811,
    "featuredRank": null,
    "id": "arla6ka/verb-type",
    "slug": "uiskills--arla6ka--verb-type",
    "name": "Verb Type",
    "owner": "arla6ka",
    "rawSlug": "verb-type",
    "description": "Builds kinetic typography on Canvas 2D in which five verbs act out their meaning, MOVE walking its letters around a grid, SKEW shearing them one at a time, ROTATE orbiting the frame's centre while two letters swap, BREAK dropping half the word onto a floor, CONDENSE squeezing to a hairline, each in its own ink and ground with print mottle, off-register ghosts on the cuts and a speed smear, plus press to hold the frame. Use when someone asks for type that does what it says, verb animations, a kinetic type reel, motion design typography, or expressive word animations.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/verb-type/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 812,
    "featuredRank": null,
    "id": "vercel-labs/composition-patterns",
    "slug": "uiskills--vercel-labs--composition-patterns",
    "name": "Composition Patterns",
    "owner": "vercel-labs",
    "rawSlug": "composition-patterns",
    "description": "Refactor React components with composition patterns that stay understandable as the UI grows.",
    "rawUrl": "https://raw.githubusercontent.com/vercel-labs/agent-skills/main/skills/composition-patterns/SKILL.md",
    "primaryTopic": "architecture",
    "primaryTopicName": "Architecture",
    "topics": [
      "architecture",
      "frontend"
    ]
  },
  {
    "order": 813,
    "featuredRank": null,
    "id": "vercel-labs/react-best-practices",
    "slug": "uiskills--vercel-labs--react-best-practices",
    "name": "React Best Practices",
    "owner": "vercel-labs",
    "rawSlug": "react-best-practices",
    "description": "Vercel React best practices for rendering performance, bundle efficiency, and scalable component architecture.",
    "rawUrl": "https://raw.githubusercontent.com/vercel-labs/agent-skills/main/skills/react-best-practices/SKILL.md",
    "primaryTopic": "frameworks",
    "primaryTopicName": "Frameworks",
    "topics": [
      "frameworks",
      "performance",
      "systems",
      "frontend"
    ]
  },
  {
    "order": 814,
    "featuredRank": null,
    "id": "vercel-labs/react-native-skills",
    "slug": "uiskills--vercel-labs--react-native-skills",
    "name": "React Native Skills",
    "owner": "vercel-labs",
    "rawSlug": "react-native-skills",
    "description": "Apply React Native and Expo practices for performant mobile UI.",
    "rawUrl": "https://raw.githubusercontent.com/vercel-labs/agent-skills/main/skills/react-native-skills/SKILL.md",
    "primaryTopic": "performance",
    "primaryTopicName": "Performance",
    "topics": [
      "performance"
    ]
  },
  {
    "order": 815,
    "featuredRank": null,
    "id": "vercel-labs/react-view-transitions",
    "slug": "uiskills--vercel-labs--react-view-transitions",
    "name": "React View Transitions",
    "owner": "vercel-labs",
    "rawSlug": "react-view-transitions",
    "description": "Animate route changes, shared elements, and enter/exit with React's View Transition API.",
    "rawUrl": "https://raw.githubusercontent.com/vercel-labs/agent-skills/main/skills/react-view-transitions/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "frontend"
    ]
  },
  {
    "order": 816,
    "featuredRank": null,
    "id": "figma/video-interaction-mapper",
    "slug": "uiskills--figma--video-interaction-mapper",
    "name": "Video Interaction Mapper",
    "owner": "figma",
    "rawSlug": "video-interaction-mapper",
    "description": "Analyze a UI screen recording and map interaction states into an annotated Figma Design storyboard with extracted before/after frames.",
    "rawUrl": "https://raw.githubusercontent.com/figma/mcp-server-guide/main/workflow-skills/video-interaction-mapper/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "frontend",
      "video"
    ]
  },
  {
    "order": 817,
    "featuredRank": null,
    "id": "vincentwei1021/video-shotcraft",
    "slug": "uiskills--vincentwei1021--video-shotcraft",
    "name": "Video Shotcraft",
    "owner": "vincentwei1021",
    "rawSlug": "video-shotcraft",
    "description": "Create cinematic product videos from shot recipe cards with Remotion, page screenshots, 2.5D camera moves, and beat-synced cuts.",
    "rawUrl": "https://raw.githubusercontent.com/Vincentwei1021/video-shotcraft/main/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "video"
    ]
  },
  {
    "order": 818,
    "featuredRank": null,
    "id": "mengto/video-to-superprompt",
    "slug": "uiskills--mengto--video-to-superprompt",
    "name": "Video To Superprompt",
    "owner": "mengto",
    "rawSlug": "video-to-superprompt",
    "description": "Turn a reference video into a super detailed recreation or inspiration prompt. Use when the user provides, mentions, uploads, links, or points to a video and asks to analyze the design, UI, animations, transitions, scroll interactions, typography, colors, assets, WebGL/Three.js, storytelling, section-by-section behavior, or to create a prompt/article that recreates the page, app, interaction, or motion system.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/codex/video-to-superprompt/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 819,
    "featuredRank": null,
    "id": "jakubkrehel/viewport-audit",
    "slug": "uiskills--jakubkrehel--viewport-audit",
    "name": "Viewport Audit",
    "owner": "jakubkrehel",
    "rawSlug": "viewport-audit",
    "description": "Audit an interface at every width from phone to desktop, fix what breaks or looks awkward, and keep annotated before and after screenshots.",
    "rawUrl": "https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/viewport-audit/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 820,
    "featuredRank": null,
    "id": "raphaelsalaja/viewports",
    "slug": "uiskills--raphaelsalaja--viewports",
    "name": "Viewports",
    "owner": "raphaelsalaja",
    "rawSlug": "viewports",
    "description": "Render a page at each width, breakpoint edge, a short landscape phone, and 200% text, then report overflow and clipping.",
    "rawUrl": "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/viewports/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 821,
    "featuredRank": null,
    "id": "wshobson/visual-design-foundations",
    "slug": "uiskills--wshobson--visual-design-foundations",
    "name": "Visual Design Foundations",
    "owner": "wshobson",
    "rawSlug": "visual-design-foundations",
    "description": "Apply type, color, spacing, and iconography so a visual system stays consistent.",
    "rawUrl": "https://raw.githubusercontent.com/wshobson/agents/main/plugins/ui-design/skills/visual-design-foundations/SKILL.md",
    "primaryTopic": "color",
    "primaryTopicName": "Color",
    "topics": [
      "color",
      "typography",
      "visual"
    ]
  },
  {
    "order": 822,
    "featuredRank": null,
    "id": "wshobson/visual-edit-precision",
    "slug": "uiskills--wshobson--visual-edit-precision",
    "name": "Visual Edit Precision",
    "owner": "wshobson",
    "rawSlug": "visual-edit-precision",
    "description": "Make UI edits against the visual on screen, keeping spacing, alignment, and hierarchy exact.",
    "rawUrl": "https://raw.githubusercontent.com/wshobson/agents/main/plugins/skill-forge-essentials/skills/visual-edit-precision/SKILL.md",
    "primaryTopic": "visual",
    "primaryTopicName": "Visual",
    "topics": [
      "visual"
    ]
  },
  {
    "order": 823,
    "featuredRank": null,
    "id": "humanlayer/visual-pr",
    "slug": "uiskills--humanlayer--visual-pr",
    "name": "Visual Pr",
    "owner": "humanlayer",
    "rawSlug": "visual-pr",
    "description": "Create or update a pull request description that helps reviewers understand why the change exists and the shape of the implementation.",
    "rawUrl": "https://raw.githubusercontent.com/humanlayer/skills/main/plugins/visual-pr/skills/visual-pr/SKILL.md",
    "primaryTopic": "tooling",
    "primaryTopicName": "Tooling",
    "topics": [
      "tooling",
      "visual"
    ]
  },
  {
    "order": 824,
    "featuredRank": null,
    "id": "raphaelsalaja/vitals",
    "slug": "uiskills--raphaelsalaja--vitals",
    "name": "Vitals",
    "owner": "raphaelsalaja",
    "rawSlug": "vitals",
    "description": "Record a cold page load on a throttled network and CPU, name what delays paint or shifts layout, and prove the fix.",
    "rawUrl": "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/vitals/SKILL.md",
    "primaryTopic": "performance",
    "primaryTopicName": "Performance",
    "topics": [
      "performance",
      "frontend"
    ]
  },
  {
    "order": 825,
    "featuredRank": null,
    "id": "antfu/vite",
    "slug": "uiskills--antfu--vite",
    "name": "Vite",
    "owner": "antfu",
    "rawSlug": "vite",
    "description": "Vite configuration and plugin guidance, including SSR and Vite 8 Rolldown migration patterns.",
    "rawUrl": "https://raw.githubusercontent.com/antfu/skills/main/skills/vite/SKILL.md",
    "primaryTopic": "performance",
    "primaryTopicName": "Performance",
    "topics": [
      "performance",
      "frontend",
      "tooling"
    ]
  },
  {
    "order": 826,
    "featuredRank": null,
    "id": "antfu/vitepress",
    "slug": "uiskills--antfu--vitepress",
    "name": "Vitepress",
    "owner": "antfu",
    "rawSlug": "vitepress",
    "description": "VitePress documentation site guidance for configuration, theming, and Markdown plus Vue content.",
    "rawUrl": "https://raw.githubusercontent.com/antfu/skills/main/skills/vitepress/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "tooling"
    ]
  },
  {
    "order": 827,
    "featuredRank": null,
    "id": "antfu/vitest",
    "slug": "uiskills--antfu--vitest",
    "name": "Vitest",
    "owner": "antfu",
    "rawSlug": "vitest",
    "description": "Vitest testing best practices for unit tests, mocking, coverage, fixtures, and test filtering.",
    "rawUrl": "https://raw.githubusercontent.com/antfu/skills/main/skills/vitest/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "testing",
      "tooling"
    ]
  },
  {
    "order": 828,
    "featuredRank": null,
    "id": "arla6ka/voice-wave",
    "slug": "uiskills--arla6ka--voice-wave",
    "name": "Voice Wave",
    "owner": "arla6ka",
    "rawSlug": "voice-wave",
    "description": "Builds a WebGL2 voice-visualiser effect in which one glowing ribbon is drawn four times in four colours, slightly out of phase, so it reads neutral where it is flat and fans into violet, magenta and coral where it bends, driven by a simulated voice or, after an explicit click, by the microphone through a WebAudio analyser. Use when someone asks for a voice or speech waveform, an assistant listening animation, an audio-reactive ribbon, a microphone visualiser, a glowing sine wave, or dispersion and chromatic splitting in WebGL.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/voice-wave/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 829,
    "featuredRank": null,
    "id": "antfu/vue",
    "slug": "uiskills--antfu--vue",
    "name": "VUE",
    "owner": "antfu",
    "rawSlug": "vue",
    "description": "Vue 3 Composition API and reactivity guidance for SFCs, script setup macros, and built-in components.",
    "rawUrl": "https://raw.githubusercontent.com/antfu/skills/main/skills/vue/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "frontend"
    ]
  },
  {
    "order": 830,
    "featuredRank": null,
    "id": "vuejs-ai/vue-best-practices",
    "slug": "uiskills--vuejs-ai--vue-best-practices",
    "name": "VUE Best Practices",
    "owner": "vuejs-ai",
    "rawSlug": "vue-best-practices",
    "description": "Core Vue development best practices for component architecture, reactivity, and maintainable code.",
    "rawUrl": "https://raw.githubusercontent.com/vuejs-ai/skills/main/skills/vue-best-practices/SKILL.md",
    "primaryTopic": "performance",
    "primaryTopicName": "Performance",
    "topics": [
      "performance",
      "frontend"
    ]
  },
  {
    "order": 831,
    "featuredRank": null,
    "id": "vuejs-ai/vue-debug-guides",
    "slug": "uiskills--vuejs-ai--vue-debug-guides",
    "name": "VUE Debug Guides",
    "owner": "vuejs-ai",
    "rawSlug": "vue-debug-guides",
    "description": "Practical debugging workflows for diagnosing and fixing Vue reactivity, rendering, and state issues.",
    "rawUrl": "https://raw.githubusercontent.com/vuejs-ai/skills/main/skills/vue-debug-guides/SKILL.md",
    "primaryTopic": "testing",
    "primaryTopicName": "Testing",
    "topics": [
      "testing",
      "tooling"
    ]
  },
  {
    "order": 832,
    "featuredRank": null,
    "id": "vuejs-ai/vue-jsx-best-practices",
    "slug": "uiskills--vuejs-ai--vue-jsx-best-practices",
    "name": "VUE Jsx Best Practices",
    "owner": "vuejs-ai",
    "rawSlug": "vue-jsx-best-practices",
    "description": "Guidance for writing robust, type-safe, and readable Vue components using JSX.",
    "rawUrl": "https://raw.githubusercontent.com/vuejs-ai/skills/main/skills/vue-jsx-best-practices/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "tooling"
    ]
  },
  {
    "order": 833,
    "featuredRank": null,
    "id": "vuejs-ai/vue-options-api-best-practices",
    "slug": "uiskills--vuejs-ai--vue-options-api-best-practices",
    "name": "VUE Options API Best Practices",
    "owner": "vuejs-ai",
    "rawSlug": "vue-options-api-best-practices",
    "description": "Best practices for structuring and scaling Vue applications built with the Options API.",
    "rawUrl": "https://raw.githubusercontent.com/vuejs-ai/skills/main/skills/vue-options-api-best-practices/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "tooling"
    ]
  },
  {
    "order": 834,
    "featuredRank": null,
    "id": "vuejs-ai/vue-pinia-best-practices",
    "slug": "uiskills--vuejs-ai--vue-pinia-best-practices",
    "name": "VUE Pinia Best Practices",
    "owner": "vuejs-ai",
    "rawSlug": "vue-pinia-best-practices",
    "description": "Patterns for clean, scalable state management in Vue apps using Pinia stores.",
    "rawUrl": "https://raw.githubusercontent.com/vuejs-ai/skills/main/skills/vue-pinia-best-practices/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend"
    ]
  },
  {
    "order": 835,
    "featuredRank": null,
    "id": "vuejs-ai/vue-router-best-practices",
    "slug": "uiskills--vuejs-ai--vue-router-best-practices",
    "name": "VUE Router Best Practices",
    "owner": "vuejs-ai",
    "rawSlug": "vue-router-best-practices",
    "description": "Routing architecture and navigation patterns for maintainable Vue Router applications.",
    "rawUrl": "https://raw.githubusercontent.com/vuejs-ai/skills/main/skills/vue-router-best-practices/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "frontend"
    ]
  },
  {
    "order": 836,
    "featuredRank": null,
    "id": "vuejs-ai/vue-testing-best-practices",
    "slug": "uiskills--vuejs-ai--vue-testing-best-practices",
    "name": "VUE Testing Best Practices",
    "owner": "vuejs-ai",
    "rawSlug": "vue-testing-best-practices",
    "description": "Testing strategies for Vue applications, including component tests, integration tests, and reliability patterns.",
    "rawUrl": "https://raw.githubusercontent.com/vuejs-ai/skills/main/skills/vue-testing-best-practices/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "testing"
    ]
  },
  {
    "order": 837,
    "featuredRank": null,
    "id": "vueuse/vueuse-functions",
    "slug": "uiskills--vueuse--vueuse-functions",
    "name": "Vueuse Functions",
    "owner": "vueuse",
    "rawSlug": "vueuse-functions",
    "description": "Apply VueUse composables to build concise, maintainable Vue and Nuxt features.",
    "rawUrl": "https://raw.githubusercontent.com/vueuse/vueuse/main/skills/vueuse-functions/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "tooling"
    ]
  },
  {
    "order": 838,
    "featuredRank": null,
    "id": "arla6ka/warp-type",
    "slug": "uiskills--arla6ka--warp-type",
    "name": "Warp Type",
    "owner": "arla6ka",
    "rawSlug": "warp-type",
    "description": "Builds kinetic typography on Canvas 2D in which each sentence's verb deforms its own letters, with a swelling wave, a stair of echoes, lines that fall together, a turn, a fold and a letter sort, cut hard every half second. Use when someone asks for animated type, a typographic loop, a hero headline that moves, or text that acts out what it says.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/warp-type/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 839,
    "featuredRank": null,
    "id": "mengto/water-crystal-skill-vfx",
    "slug": "uiskills--mengto--water-crystal-skill-vfx",
    "name": "Water Crystal Skill Vfx",
    "owner": "mengto",
    "rawSlug": "water-crystal-skill-vfx",
    "description": "Build the effects of a water and crystal skill as one visual language in Three.js. Water that reads as clear water, never a teal fill or a textured ball. A ray-marched water orb whose surface swells, rings and deforms in place: it refracts the frame behind it with an inverted horizon, has a silver rim and sharp highlights, and shows a faint caustic web on its far wall. Streams wound up from tide pools as uneven beaded ropes with silver edges, drips and shed drops. A lash that unspools from the orb, whips and pours into a pool under a torn, lopsided splash crown of aerated white water with spikes breaking into drops. Analytic ripple rings and rain on the pools. Crystals traced against their own half-space planes (Snell, Fresnel, total internal reflection, exit dispersion, Beer–Lambert, fracture discs, a white-hot root glow and a resonance band that climbs the stone), growing out of the water in a draining veil, then shattering into Voronoi shards that fall, tumble and rest with real contact on a heightfield. Caustics on the pool floor, and a moonlit tidal rock flat: rock banks traced from target images onto a world grid, flat mirror pools, a moon-glitter column of micro-facet glints, and a moon disc with maria. Use for water or ice-crystal skills, water orbs or bubbles, water whips, jets or tentacles, splash impacts, tide pools, rain, crystal growth or eruption, crystal resonance, shattering glass or quartz, caustics, wet-stone night scenes, moon reflections on water, \"water and crystal\", \"hydro\", \"clear water VFX\", \"crystal shatter\" or \"skill effects only\". Includes a reusable module and a five-beat demo on a scanned CC0 low-tide floor with failure-mode switches.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-combat/water-crystal-skill-vfx/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "visual"
    ]
  },
  {
    "order": 840,
    "featuredRank": null,
    "id": "wshobson/wcag-audit-patterns",
    "slug": "uiskills--wshobson--wcag-audit-patterns",
    "name": "Wcag Audit Patterns",
    "owner": "wshobson",
    "rawSlug": "wcag-audit-patterns",
    "description": "Conduct WCAG 2.2 accessibility audits with automated testing, manual verification, and remediation guidance. Use when auditing websites for accessibility, fixing WCAG violations, or implementing accessible design patterns.",
    "rawUrl": "https://raw.githubusercontent.com/wshobson/agents/main/plugins/accessibility-compliance/skills/wcag-audit-patterns/SKILL.md",
    "primaryTopic": "accessibility",
    "primaryTopicName": "Accessibility",
    "topics": [
      "accessibility",
      "frontend",
      "testing"
    ]
  },
  {
    "order": 841,
    "featuredRank": null,
    "id": "jane-xiaoer/web-clone",
    "slug": "uiskills--jane-xiaoer--web-clone",
    "name": "Web Clone",
    "owner": "jane-xiaoer",
    "rawSlug": "web-clone",
    "description": "网站复刻 / 克隆方法论。Use when the user says to clone, reproduce, or recreate a website or WebGL/Canvas/Three.js effect. Covers source-first reconstruction, repo scaffolding, reverse engineering, implementation paths, and verification for static sites, content sites, and heavy front-end experiences.",
    "rawUrl": "https://raw.githubusercontent.com/Jane-xiaoer/claude-skill-web-clone/main/SKILL.md",
    "primaryTopic": "architecture",
    "primaryTopicName": "Architecture",
    "topics": [
      "architecture",
      "frontend",
      "tooling"
    ]
  },
  {
    "order": 842,
    "featuredRank": null,
    "id": "wshobson/web-component-design",
    "slug": "uiskills--wshobson--web-component-design",
    "name": "Web Component Design",
    "owner": "wshobson",
    "rawSlug": "web-component-design",
    "description": "Design reusable React, Vue, and Svelte components, including composition and component APIs.",
    "rawUrl": "https://raw.githubusercontent.com/wshobson/agents/main/plugins/ui-design/skills/web-component-design/SKILL.md",
    "primaryTopic": "systems",
    "primaryTopicName": "Systems",
    "topics": [
      "systems",
      "frontend"
    ]
  },
  {
    "order": 843,
    "featuredRank": null,
    "id": "vercel-labs/web-design-guidelines",
    "slug": "uiskills--vercel-labs--web-design-guidelines",
    "name": "Web Design Guidelines",
    "owner": "vercel-labs",
    "rawSlug": "web-design-guidelines",
    "description": "Review UI code for Web Interface Guidelines compliance. Audit design, accessibility, and UX against Vercel's best practices.",
    "rawUrl": "https://raw.githubusercontent.com/vercel-labs/agent-skills/main/skills/web-design-guidelines/SKILL.md",
    "primaryTopic": "accessibility",
    "primaryTopicName": "Accessibility",
    "topics": [
      "accessibility",
      "frontend",
      "visual"
    ]
  },
  {
    "order": 844,
    "featuredRank": null,
    "id": "elithrar/web-perf",
    "slug": "uiskills--elithrar--web-perf",
    "name": "Web Perf",
    "owner": "elithrar",
    "rawSlug": "web-perf",
    "description": "Diagnose page-load and interaction performance using browser traces, network evidence, and source code for Core Web Vitals and layout-shift investigations.",
    "rawUrl": "https://raw.githubusercontent.com/elithrar/dotfiles/main/.agents/skills/web-perf/SKILL.md",
    "primaryTopic": "debugging",
    "primaryTopicName": "Debugging",
    "topics": [
      "debugging",
      "performance",
      "frontend"
    ]
  },
  {
    "order": 845,
    "featuredRank": null,
    "id": "addyosmani/web-quality-audit",
    "slug": "uiskills--addyosmani--web-quality-audit",
    "name": "Web Quality Audit",
    "owner": "addyosmani",
    "rawSlug": "web-quality-audit",
    "description": "Web quality auditing skill for Lighthouse-style analysis across performance, accessibility, best practices, and SEO signals.",
    "rawUrl": "https://raw.githubusercontent.com/addyosmani/web-quality-skills/main/skills/web-quality-audit/SKILL.md",
    "primaryTopic": "accessibility",
    "primaryTopicName": "Accessibility",
    "topics": [
      "accessibility",
      "performance",
      "testing"
    ]
  },
  {
    "order": 846,
    "featuredRank": null,
    "id": "mengto/web-technique-to-skill",
    "slug": "uiskills--mengto--web-technique-to-skill",
    "name": "Web Technique To Skill",
    "owner": "mengto",
    "rawSlug": "web-technique-to-skill",
    "description": "Turn a visual or interaction technique you already built into a reusable web-design skill, by isolating the one mechanism that makes it work while reproducing its approved reference exactly around that focus, and packaging it with a demo that proves both the mechanism and the visual fidelity. Covers finding the mechanism, naming the technique plainly, disclosing the verified runtime and renderer, auditing reference layers, carrying real numbers instead of adjectives, preserving owned staging, keeping expensive gotchas, declaring the boundary against neighbouring skills, and browser-verifying before claiming it works. Use when a page, canvas scene, shader, scroll effect, layout system, or hover interaction turned out well and should become a skill rather than staying in one project.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/codex/web-technique-to-skill/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 847,
    "featuredRank": null,
    "id": "mengto/webgl-3d-object",
    "slug": "uiskills--mengto--webgl-3d-object",
    "name": "Webgl 3D Object",
    "owner": "mengto",
    "rawSlug": "webgl-3d-object",
    "description": "Create a real 3D WebGL object with geometric mesh depth, physically based material, directional and ambient lighting, perspective camera, subtle rotation, and floating motion. Use when a page needs a faceted 3D hero object or product-like visual with real lighting instead of CSS transform tricks.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/webgl-3d-object/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 848,
    "featuredRank": null,
    "id": "flornkm/webgl-components",
    "slug": "uiskills--flornkm--webgl-components",
    "name": "Webgl Components",
    "owner": "flornkm",
    "rawSlug": "webgl-components",
    "description": "Build small, always-on WebGL visuals (identity avatars, ambient orbs, glass and iridescent surfaces, animated textures) that ship inside a normal web app UI without wrecking performance, accessibility, SSR, or layout. Use whenever a shader-, GLSL-, or canvas-driven decorative element is added to a product UI, especially one rendered many times per page or per list; when reviewing or optimizing one; or when debugging one that renders blurry, aliased, all-black, or paints over the surrounding UI on machines without hardware acceleration.",
    "rawUrl": "https://raw.githubusercontent.com/flornkm/skills/main/skills/webgl-components/SKILL.md",
    "primaryTopic": "performance",
    "primaryTopicName": "Performance",
    "topics": [
      "performance",
      "frontend",
      "3d",
      "visual"
    ]
  },
  {
    "order": 849,
    "featuredRank": null,
    "id": "mengto/webgl-landing-steering",
    "slug": "uiskills--mengto--webgl-landing-steering",
    "name": "Webgl Landing Steering",
    "owner": "mengto",
    "rawSlug": "webgl-landing-steering",
    "description": "Use when steering a landing page around a WebGL centerpiece or hero experience.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/webgl-landing-steering/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 850,
    "featuredRank": null,
    "id": "mengto/webgl-laser",
    "slug": "uiskills--mengto--webgl-laser",
    "name": "Webgl Laser",
    "owner": "mengto",
    "rawSlug": "webgl-laser",
    "description": "Create a fixed full-screen WebGL laser background effect with a thin white-hot vertical core, restrained brand-colored halo, and soft smoky fog around the beam. Use only for laser background effects, not full page layout, copy, generic hero scenes, particles, or unrelated motion systems.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/webgl-laser/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 851,
    "featuredRank": null,
    "id": "teddarific/what-if",
    "slug": "uiskills--teddarific--what-if",
    "name": "What If",
    "owner": "teddarific",
    "rawSlug": "what-if",
    "description": "Build short looping product-interaction films from the real product and check them from the encoded MP4.",
    "rawUrl": "https://raw.githubusercontent.com/Teddarific/skills/main/skills/what-if/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "video"
    ]
  },
  {
    "order": 852,
    "featuredRank": null,
    "id": "arla6ka/wild-type",
    "slug": "uiskills--arla6ka--wild-type",
    "name": "Wild Type",
    "owner": "arla6ka",
    "rawSlug": "wild-type",
    "description": "Builds a warped-type loop on Canvas 2D, in which a word is traced at runtime from the live font into vector contours, types itself in on measured per-letter tracks, then inflates about eight times through one global Catmull-Rom warp mesh played from a fitted table, drapes over an arch and collapses exactly home, with a coloured registration slip under the white ink, film grain, an afterimage on the fast pulses and a pointer that bends the mesh. Use when someone asks for liquid or warped type, a mesh warp on text, letters that balloon and distort, a typewriter-in typewriter-out loop, or wild kinetic lettering.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/wild-type/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 853,
    "featuredRank": null,
    "id": "heygen-com/wireframe-portal-title",
    "slug": "uiskills--heygen-com--wireframe-portal-title",
    "name": "Wireframe Portal Title",
    "owner": "heygen-com",
    "rawSlug": "wireframe-portal-title",
    "description": "A wireframe portal bursts open, the title comes through, then its letters swap into a second phrase. HyperFrames block, 1920×1080, 8s, 9 variables.",
    "rawUrl": "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry/blocks/wireframe-portal-title/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "video"
    ]
  },
  {
    "order": 854,
    "featuredRank": null,
    "id": "mengto/woodland-chapter-cameras",
    "slug": "uiskills--mengto--woodland-chapter-cameras",
    "name": "Woodland Chapter Cameras",
    "owner": "mengto",
    "rawSlug": "woodland-chapter-cameras",
    "description": "Stage a live valley scene whose camera pose changes across the hero, a story chapter, and the footer.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/woodland-chapter-cameras/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "3d"
    ]
  },
  {
    "order": 855,
    "featuredRank": null,
    "id": "arla6ka/word-carousel",
    "slug": "uiskills--arla6ka--word-carousel",
    "name": "Word Carousel",
    "owner": "arla6ka",
    "rawSlug": "word-carousel",
    "description": "Builds a Canvas 2D word carousel in which four words cycle through a small left slot, a big centre slot, a small right slot and a tiny slot hidden behind the big word, slamming one slot left about every half second on measured fat-tailed eases, with velocity-proportional motion blur and a colour that deepens with size. Use when someone asks for a rotating word, a text carousel or ticker, a kinetic headline that cycles nouns, a word slider with motion blur, or animated typography on canvas.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/word-carousel/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 856,
    "featuredRank": null,
    "id": "arla6ka/word-stickers",
    "slug": "uiskills--arla6ka--word-stickers",
    "name": "Word Stickers",
    "owner": "arla6ka",
    "rawSlug": "word-stickers",
    "description": "Builds a set of die-cut vinyl word stickers on a page, each word with a thick coloured border that hugs the letters, popping in one by one, curling up off the surface when grabbed through a WebGL peel shader, and thrown with momentum, friction and edge bounces. Use when someone asks for draggable stickers, a sticker peel effect, die-cut text, a throwable or physics word cloud, or a playful interactive hero with grabbable words.",
    "rawUrl": "https://raw.githubusercontent.com/arla6ka/skills/main/vault/word-stickers/skill/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "visual"
    ]
  },
  {
    "order": 857,
    "featuredRank": null,
    "id": "mengto/workflow-progress-screenshots",
    "slug": "uiskills--mengto--workflow-progress-screenshots",
    "name": "Workflow Progress Screenshots",
    "owner": "mengto",
    "rawSlug": "workflow-progress-screenshots",
    "description": "Show the user real screenshots of the work as it progresses, without being asked. Capture the start, the key moment and the result of every visual change, send them as files with captions as soon as each is ready, and look at every image before sending it. Use on any task with a visible result (UI, pages, games, 3D, charts, motion), when the user says \"show me\", \"screenshots\", \"keep giving me screenshots\" or \"where are the screenshots?\", and before any report that claims a visual change works.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/workflow/workflow-progress-screenshots/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 858,
    "featuredRank": null,
    "id": "mengto/workflow-score-to-target",
    "slug": "uiskills--mengto--workflow-score-to-target",
    "name": "Workflow Score To Target",
    "owner": "mengto",
    "rawSlug": "workflow-score-to-target",
    "description": "Score work out of 10 against a clear rubric, then improve it round by round until every item reaches the target score the user named (for example \"get it to 8 out of 10\", \"bring everything under 6 up to 6+\"). Covers anchored rubrics, measurable criteria, independent or blind judging, before/after scorecards, and honest reporting of anything still short. Use whenever the user asks to score, rate, grade or judge something out of 10, names a target score, or asks \"what would make this a 9?\".",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/workflow/workflow-score-to-target/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 859,
    "featuredRank": null,
    "id": "mengto/workflow-ship-change",
    "slug": "uiskills--mengto--workflow-ship-change",
    "name": "Workflow Ship Change",
    "owner": "mengto",
    "rawSlug": "workflow-ship-change",
    "description": "Ship every change the way the user requires, with the guardrails. Take screenshots of the start, the key moment and the result; give the change its own changelog version with pictures; verify with tests; commit only your own files; merge with the latest main and push as a fast-forward; publish that exact main live; confirm each step; and report measured sizes, asking before any upload over 50 MB. Use at the end of every change (feature, fix, tweak, art, balance, polish) and whenever the user says \"ship it\", \"commit\", \"push\", \"merge\", \"publish\", \"deploy\", \"go live\" or \"update the changelog\". Project specifics (hosting, the changelog pipeline, merge conflicts) go in an optional local references/<project>.md next to this skill.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/workflow/workflow-ship-change/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 860,
    "featuredRank": null,
    "id": "mengto/workflow-threads-manager",
    "slug": "uiskills--mengto--workflow-threads-manager",
    "name": "Workflow Threads Manager",
    "owner": "mengto",
    "rawSlug": "workflow-threads-manager",
    "description": "Oversee the other Claude threads (sessions) working on the same project. Check what each is doing, confirm finished work is merged to main, has its changelog entry with screenshots, and is live, archive threads that are truly done, and restart or flag threads that were cut off. Use when the user says \"check threads\", \"check new changes\", \"are the threads merged and pushed\", \"archive the done threads\", or asks what the other sessions are up to. Project specifics (changelog format, live site, capture folders) go in an optional local references/<project>.md next to this skill.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/workflow/workflow-threads-manager/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 861,
    "featuredRank": null,
    "id": "mengto/write-like-meng-on-x",
    "slug": "uiskills--mengto--write-like-meng-on-x",
    "name": "Write Like Meng On X",
    "owner": "mengto",
    "rawSlug": "write-like-meng-on-x",
    "description": "Write, rewrite, review, or continuously refine X/Twitter posts in Meng To's current voice using his deduplicated authored-post corpus, personal and product context, shared resources, and Content repo evidence. Use when asked to improve a tweet in Meng's tone, draft an original post, reply, thread, resource share, or quote post as Meng, check whether an angle repeats an earlier post, study Meng's writing style, ingest another 20-50 authored posts, or hone the reusable Meng X voice profile.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/codex/write-like-meng-on-x/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 862,
    "featuredRank": null,
    "id": "emilkowalski/write-swift",
    "slug": "uiskills--emilkowalski--write-swift",
    "name": "Write Swift",
    "owner": "emilkowalski",
    "rawSlug": "write-swift",
    "description": "How to write modern Swift well — modeling with value types, Swift 6 data-race safety and approachable concurrency (@concurrent, main-actor-by-default, actors, task groups), protocols and generics (some vs any), API design, performance and ARC, Swift Testing, macros, and the modern language features agents don't know about yet. Use when writing, reviewing, or migrating Swift, or when a concurrency error, a hang, a data race, a retain cycle, or a performance problem needs fixing.",
    "rawUrl": "https://raw.githubusercontent.com/emilkowalski/skills/main/skills/write-swift/SKILL.md",
    "primaryTopic": "code-quality",
    "primaryTopicName": "Code Quality",
    "topics": [
      "code-quality",
      "architecture",
      "frontend"
    ]
  },
  {
    "order": 863,
    "featuredRank": null,
    "id": "mengto/x-bookmark-quote-posts",
    "slug": "uiskills--mengto--x-bookmark-quote-posts",
    "name": "X Bookmark Quote Posts",
    "owner": "mengto",
    "rawSlug": "x-bookmark-quote-posts",
    "description": "Check a user's latest X/Twitter bookmarks and turn recent saved posts into source-backed quote-post drafts calibrated against the user's latest 100 authored posts. Use when asked to review X bookmarks, create quote posts from bookmarks, refresh a bookmark quote queue, run a bookmark quote automation, study a user's X voice, or write first-person quote posts from X sources.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/codex/x-bookmark-quote-posts/SKILL.md",
    "primaryTopic": "frontend",
    "primaryTopicName": "Frontend",
    "topics": [
      "frontend",
      "visual"
    ]
  },
  {
    "order": 864,
    "featuredRank": null,
    "id": "mengto/3d-cloth-material",
    "slug": "uiskills--mengto--3d-cloth-material",
    "name": "3D Cloth Material",
    "owner": "mengto",
    "rawSlug": "3d-cloth-material",
    "description": "Build convincing woven cloth in Three.js, with a thread-level weave normal map, sheen and anisotropic highlights, folds that never stretch the texture, hems with thickness, stitches, seams, frayed edges, fold occlusion, dye and wear variation, and light passing through thin fabric. Use for linen, silk, wool, canvas, curtains, banners, cloaks, tablecloths, tapestries or any 3D drape that currently looks like a plastic sheet, a stretched texture, or a flat coloured plane.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/3d-cloth-material/SKILL.md",
    "primaryTopic": "3d",
    "primaryTopicName": "3D",
    "topics": [
      "3d",
      "visual"
    ]
  },
  {
    "order": 865,
    "featuredRank": null,
    "id": "mengto/3d-construction-sequence",
    "slug": "uiskills--mengto--3d-construction-sequence",
    "name": "3D Construction Sequence",
    "owner": "mengto",
    "rawSlug": "3d-construction-sequence",
    "description": "Animate a Three.js building or machine assembling from a structural wireframe into finished solids.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/3d-construction-sequence/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "3d"
    ]
  },
  {
    "order": 866,
    "featuredRank": null,
    "id": "mengto/3d-falling-leaves",
    "slug": "uiskills--mengto--3d-falling-leaves",
    "name": "3D Falling Leaves",
    "owner": "mengto",
    "rawSlug": "3d-falling-leaves",
    "description": "Build recognizable falling leaves in world space using instanced geometry, independent tumble, coupled sideways drift, shared wind, scene occlusion, and camera-aware recycling. Use for 3D autumn leaves or drifting foliage in Three.js and similar scenes; use falling-leaves for a 2D canvas overlay.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/3d-falling-leaves/SKILL.md",
    "primaryTopic": "3d",
    "primaryTopicName": "3D",
    "topics": [
      "3d",
      "visual"
    ]
  },
  {
    "order": 867,
    "featuredRank": null,
    "id": "mengto/3d-feature-objects",
    "slug": "uiskills--mengto--3d-feature-objects",
    "name": "3D Feature Objects",
    "owner": "mengto",
    "rawSlug": "3d-feature-objects",
    "description": "Build a feature grid of small lit 3D objects that turn on hover and ease back into place.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/3d-feature-objects/SKILL.md",
    "primaryTopic": "interaction",
    "primaryTopicName": "Interaction",
    "topics": [
      "interaction",
      "3d",
      "visual"
    ]
  },
  {
    "order": 868,
    "featuredRank": null,
    "id": "mengto/3d-four-seasons",
    "slug": "uiskills--mengto--3d-four-seasons",
    "name": "3D Four Seasons",
    "owner": "mengto",
    "rawSlug": "3d-four-seasons",
    "description": "Add coordinated spring, summer, fall, and winter states to a 3D scene, blending foliage, sunlight, sky, ground materials, snow, and particles without rebuilding the world. Use for seasonal controls, architectural walkthroughs, and outdoor scenes with four-season transitions.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/3d-four-seasons/SKILL.md",
    "primaryTopic": "3d",
    "primaryTopicName": "3D",
    "topics": [
      "3d",
      "visual"
    ]
  },
  {
    "order": 869,
    "featuredRank": null,
    "id": "mengto/3d-harbour-water",
    "slug": "uiskills--mengto--3d-harbour-water",
    "name": "3D Harbour Water",
    "owner": "mengto",
    "rawSlug": "3d-harbour-water",
    "description": "Build sheltered waterfronts in Three.js with depth-aware reflections, rain rings, and boats that ride the swell.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/3d-harbour-water/SKILL.md",
    "primaryTopic": "3d",
    "primaryTopicName": "3D",
    "topics": [
      "3d",
      "visual"
    ]
  },
  {
    "order": 870,
    "featuredRank": null,
    "id": "mengto/3d-high-poly-models",
    "slug": "uiskills--mengto--3d-high-poly-models",
    "name": "3D High Poly Models",
    "owner": "mengto",
    "rawSlug": "3d-high-poly-models",
    "description": "Create or integrate highly detailed 3D models with smooth silhouettes, shaped surfaces, believable bevels, and close-up geometry, then prepare suitable runtime LODs and loading. Use when a user requests high polygon counts, ultra-realistic models, detailed architectural assets, or removal of visibly faceted geometry.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/3d-high-poly-models/SKILL.md",
    "primaryTopic": "3d",
    "primaryTopicName": "3D",
    "topics": [
      "3d",
      "visual"
    ]
  },
  {
    "order": 871,
    "featuredRank": null,
    "id": "mengto/3d-high-resolution-textures",
    "slug": "uiskills--mengto--3d-high-resolution-textures",
    "name": "3D High Resolution Textures",
    "owner": "mengto",
    "rawSlug": "3d-high-resolution-textures",
    "description": "Build sharp, physically coherent high-resolution materials for 3D rendering with appropriate PBR maps, texel density, UV direction, mipmaps, anisotropic filtering, and progressive asset delivery. Use for detailed wood, stone, fabric, foliage, and architectural close-ups without excessive download or GPU memory costs.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/3d-high-resolution-textures/SKILL.md",
    "primaryTopic": "3d",
    "primaryTopicName": "3D",
    "topics": [
      "3d",
      "visual"
    ]
  },
  {
    "order": 872,
    "featuredRank": null,
    "id": "mengto/3d-kasumidera-ultra-realism",
    "slug": "uiskills--mengto--3d-kasumidera-ultra-realism",
    "name": "3D Kasumidera Ultra Realism",
    "owner": "mengto",
    "rawSlug": "3d-kasumidera-ultra-realism",
    "description": "Art-direct walkable Three.js environments in a painterly ultra-real style, with weathered architecture and volumetric light.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/3d-kasumidera-ultra-realism/SKILL.md",
    "primaryTopic": "3d",
    "primaryTopicName": "3D",
    "topics": [
      "3d",
      "visual"
    ]
  },
  {
    "order": 873,
    "featuredRank": null,
    "id": "mengto/3d-metal-material",
    "slug": "uiskills--mengto--3d-metal-material",
    "name": "3D Metal Material",
    "owner": "mengto",
    "rawSlug": "3d-metal-material",
    "description": "Build hyperrealistic PBR metal in Three.js: steel, brass, gold, copper and iron as true conductors (metalness 1, measured F0 tint, no albedo) with roughness-varied finishes (polished, brushed anisotropic, aged with patina and worn edges) lit by a dark HDR studio of real bright window cards prefiltered with PMREM. Use when metal looks like grey plastic, a dull blur, or a black hole; when blades, tools, rings, ingots, hardware or product metal need reflections with edges and structure; or when a finish needs scratches, streaks, fingerprints and bevels that catch light.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/3d-metal-material/SKILL.md",
    "primaryTopic": "3d",
    "primaryTopicName": "3D",
    "topics": [
      "3d",
      "visual"
    ]
  },
  {
    "order": 874,
    "featuredRank": null,
    "id": "mengto/3d-modular-buildings",
    "slug": "uiskills--mengto--3d-modular-buildings",
    "name": "3D Modular Buildings",
    "owner": "mengto",
    "rawSlug": "3d-modular-buildings",
    "description": "Model human-scale buildings for a real-time street or waterfront, readable from a distant approach and a walk-up camera.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/3d-modular-buildings/SKILL.md",
    "primaryTopic": "3d",
    "primaryTopicName": "3D",
    "topics": [
      "3d",
      "visual"
    ]
  },
  {
    "order": 875,
    "featuredRank": null,
    "id": "mengto/3d-orbit-inspect-demo",
    "slug": "uiskills--mengto--3d-orbit-inspect-demo",
    "name": "3D Orbit Inspect Demo",
    "owner": "mengto",
    "rawSlug": "3d-orbit-inspect-demo",
    "description": "Make a 3D object lean around on hover and open a full inspect view on click. Hover is a damped, bounded camera lean; click lifts the piece off its bench into the hand, where you drag to turn it, coast, dolly with wheel or pinch, and put it back with Esc, click-away or a Close button. Use for product, object, joinery and portfolio pieces in Three.js where a hover orbit and click-to-full-view must not fight each other; use webgl-3d-object for a floating hero mesh with no inspect mode, and 3d-virtual-tour for a camera path through a place.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/3d-orbit-inspect-demo/SKILL.md",
    "primaryTopic": "3d",
    "primaryTopicName": "3D",
    "topics": [
      "3d",
      "visual"
    ]
  },
  {
    "order": 876,
    "featuredRank": null,
    "id": "mengto/3d-paper-material",
    "slug": "uiskills--mengto--3d-paper-material",
    "name": "3D Paper Material",
    "owner": "mengto",
    "rawSlug": "3d-paper-material",
    "description": "Build a paper sheet in Three.js that reads as paper up close — washi, cotton rag or kraft with baked fibre and tooth relief, laid and chain lines, a torn deckle edge with frayed fibres, four-layer thickness, a rolled corner and crease, ink that wicks along the fibres, toasted aged edges, contact shadows and back-lit translucency. Use for a hung sheet, scroll, page, label, shoji pane or card that must survive a macro close-up, or when paper looks like a flat white plane, has ruler-straight edges, no thickness, or does not glow when lit from behind. Use 3d-wood-material, 3d-cloth-material or 3d-metal-material for those materials, and paper-cinder-transition for burning paper.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/3d-paper-material/SKILL.md",
    "primaryTopic": "3d",
    "primaryTopicName": "3D",
    "topics": [
      "3d",
      "visual"
    ]
  },
  {
    "order": 877,
    "featuredRank": null,
    "id": "mengto/3d-retina-resolution",
    "slug": "uiskills--mengto--3d-retina-resolution",
    "name": "3D Retina Resolution",
    "owner": "mengto",
    "rawSlug": "3d-retina-resolution",
    "description": "Render a 3D canvas sharply on Retina and HiDPI displays, including explicit 200 percent resolution, synchronized renderer and post-processing sizes, correct pointer coordinates, and measured quality fallbacks. Use for blurry WebGL output, 2x rendering, high-resolution previews, and display-density changes.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/3d-retina-resolution/SKILL.md",
    "primaryTopic": "3d",
    "primaryTopicName": "3D",
    "topics": [
      "3d",
      "visual"
    ]
  },
  {
    "order": 878,
    "featuredRank": null,
    "id": "mengto/3d-sky-background",
    "slug": "uiskills--mengto--3d-sky-background",
    "name": "3D Sky Background",
    "owner": "mengto",
    "rawSlug": "3d-sky-background",
    "description": "Create a camera-correct sky background for a 3D scene with a procedural atmosphere or panorama, horizon haze, aligned sunlight, and coherent environment lighting. Use for architectural skies, outdoor 3D backgrounds, golden hour, and day-to-night sky transitions.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/3d-sky-background/SKILL.md",
    "primaryTopic": "3d",
    "primaryTopicName": "3D",
    "topics": [
      "3d",
      "visual"
    ]
  },
  {
    "order": 879,
    "featuredRank": null,
    "id": "mengto/3d-sky-rays",
    "slug": "uiskills--mengto--3d-sky-rays",
    "name": "3D Sky Rays",
    "owner": "mengto",
    "rawSlug": "3d-sky-rays",
    "description": "Add sun shafts and crepuscular rays to a Three.js or equivalent 3D scene, using scene occlusion, a projected sun position, controlled foreground spill, and scalable post-processing. Use for rays of light from the sky, sunlight through trees or roofs, and golden-hour architectural scenes.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/3d-sky-rays/SKILL.md",
    "primaryTopic": "3d",
    "primaryTopicName": "3D",
    "topics": [
      "3d",
      "visual"
    ]
  },
  {
    "order": 880,
    "featuredRank": null,
    "id": "mengto/3d-survey-scan",
    "slug": "uiskills--mengto--3d-survey-scan",
    "name": "3D Survey Scan",
    "owner": "mengto",
    "rawSlug": "3d-survey-scan",
    "description": "Add a replayable survey pulse that traces mesh edges across architecture, terrain, or water while the scene stays live.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/3d-survey-scan/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "3d"
    ]
  },
  {
    "order": 881,
    "featuredRank": null,
    "id": "mengto/3d-ultra-realistic-water",
    "slug": "uiskills--mengto--3d-ultra-realistic-water",
    "name": "3D Ultra Realistic Water",
    "owner": "mengto",
    "rawSlug": "3d-ultra-realistic-water",
    "description": "Build an ultra-realistic open ocean in Three.js with a deep-water Gerstner spectrum shaded per pixel from analytic derivatives, each wave faded at its own pixel footprint, plus Fresnel sky-cube and planar reflections, subsurface light through the crests, HDR sun glitter, Jacobian lace foam, a Kelvin wake, hull foam, buoyancy queries and aerial perspective into the sky's horizon haze. Use for seas, oceans, sunset or daylight water, sun glitter paths, ship or boat scenes, wakes, coastal flyovers and any 3D scene with a moving camera and a water horizon. Includes the approved water from Pirate Ship Sunset as a reusable module and demo.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/3d-ultra-realistic-water/SKILL.md",
    "primaryTopic": "3d",
    "primaryTopicName": "3D",
    "topics": [
      "3d",
      "visual"
    ]
  },
  {
    "order": 882,
    "featuredRank": null,
    "id": "mengto/3d-underwater-god-rays",
    "slug": "uiskills--mengto--3d-underwater-god-rays",
    "name": "3D Underwater God Rays",
    "owner": "mengto",
    "rawSlug": "3d-underwater-god-rays",
    "description": "Add volumetric underwater god rays to a Three.js scene, marching one drifting swell field along every view ray at half resolution so the light shafts converge on the sun, parallax with the camera and carry rippling caustic streaks, with a shimmering surface underside, a sun that wobbles through the ripples, and the same light dappling fish as they swim through the beams. Use for underwater scenes, oceans seen from below, aquariums, reefs, kelp forests, diving and shipwreck scenes, schools of fish, sunbeams or light shafts through water, caustics, \"rays of light shining through the ocean\", or watery ripples on a background. Includes a reusable module and the Blue Hour sardine-school demo.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/3d-underwater-god-rays/SKILL.md",
    "primaryTopic": "3d",
    "primaryTopicName": "3D",
    "topics": [
      "3d",
      "visual"
    ]
  },
  {
    "order": 883,
    "featuredRank": null,
    "id": "mengto/3d-virtual-tour",
    "slug": "uiskills--mengto--3d-virtual-tour",
    "name": "3D Virtual Tour",
    "owner": "mengto",
    "rawSlug": "3d-virtual-tour",
    "description": "Build guided and interactive virtual tours through a 3D environment with authored camera paths, room and floor-plan navigation, orbit inspection, smooth mode handoffs, and progressive loading. Use for architectural walkthroughs, real-estate tours, museums, showrooms, and explorable spaces built with Three.js or a similar renderer.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/3d-virtual-tour/SKILL.md",
    "primaryTopic": "3d",
    "primaryTopicName": "3D",
    "topics": [
      "3d",
      "visual"
    ]
  },
  {
    "order": 884,
    "featuredRank": null,
    "id": "mengto/3d-wood-lighting-scorecard",
    "slug": "uiskills--mengto--3d-wood-lighting-scorecard",
    "name": "3D Wood Lighting Scorecard",
    "owner": "mengto",
    "rawSlug": "3d-wood-lighting-scorecard",
    "description": "Light carved wood in a dark room in three.js, with procedural grain and pores, one warm key through a window, soft shadows that touch, light shafts, background rays and dust, then score the render out of 10 on an anchored rubric with a runnable headless scorecard and iterate until each item reaches the target. Use for oiled timber, kumiko, joinery and workshop scenes; wood that reads flat, plastic or washed out; volumetrics that lift the blacks; \"score this out of 10\"; or \"get the lighting to 8\".",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/3d-wood-lighting-scorecard/SKILL.md",
    "primaryTopic": "3d",
    "primaryTopicName": "3D",
    "topics": [
      "3d",
      "visual"
    ]
  },
  {
    "order": 885,
    "featuredRank": null,
    "id": "mengto/3d-wood-material",
    "slug": "uiskills--mengto--3d-wood-material",
    "name": "3D Wood Material",
    "owner": "mengto",
    "rawSlug": "3d-wood-material",
    "description": "Build convincing timber for Three.js as one procedural MeshPhysicalMaterial with growth rings, cathedral figure, pores, medullary rays, checks, tool marks, end grain, and oil, wax, or lacquer finishes, so the grain follows the form and survives macro close-ups without image textures. Use for wood boards, benches, carved panels, tool handles, joinery, floors, and any request to make 3D wood look real, detailed, or less like a tiled photo or plastic.",
    "rawUrl": "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/3d-wood-material/SKILL.md",
    "primaryTopic": "3d",
    "primaryTopicName": "3D",
    "topics": [
      "3d",
      "visual"
    ]
  },
  {
    "order": 886,
    "featuredRank": null,
    "id": "samyost1/3dicon",
    "slug": "uiskills--samyost1--3dicon",
    "name": "3dicon",
    "owner": "samyost1",
    "rawSlug": "3dicon",
    "description": "Turn a prompt or still image into a looping animated icon with real transparency, output as animated WebP.",
    "rawUrl": "https://raw.githubusercontent.com/samyost1/3dicon/main/skills/3dicon/SKILL.md",
    "primaryTopic": "motion",
    "primaryTopicName": "Motion",
    "topics": [
      "motion",
      "3d",
      "video"
    ]
  },
  {
    "order": 887,
    "featuredRank": null,
    "id": "iart-ai/60fps-animation",
    "slug": "uiskills--iart-ai--60fps-animation",
    "name": "60fps Animation",
    "owner": "iart-ai",
    "rawSlug": "60fps-animation",
    "description": "Web animation performance guidance for avoiding layout thrashing and reaching smooth 60/120fps motion with compositor-friendly techniques.",
    "rawUrl": "https://raw.githubusercontent.com/iart-ai/web-animation-skills/main/skills/60fps-animation/SKILL.md",
    "primaryTopic": "performance",
    "primaryTopicName": "Performance",
    "topics": [
      "performance",
      "motion",
      "frontend"
    ]
  }
];
