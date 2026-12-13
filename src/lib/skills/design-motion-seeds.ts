import type { CuratedSkillSeed } from "./top50-seeds.ts";

/**
 * Frontend design-craft, anti-slop UI, and motion choreography skills
 * inspired by pbakaus/impeccable, leonxlnx/taste-skill, and
 * freshtechbro/claudedesignskills (motion-framer), structured canonically for Skillwick.
 */
export const DESIGN_MOTION_SKILL_SEEDS: CuratedSkillSeed[] = [
  {
    slug: "impeccable-design-craft",
    logoKey: "impeccable-design-craft",
    name: "Impeccable Design & 23+ UI Tools",
    description:
      "Audits and upgrades layout rhythm, typography scale, spacing tokens, contrast >= 4.5:1, and responsive edge cases across 23+ targeted design verbs (polish, typeset, layout, audit, distill).",
    category: "Web & Frontend",
    uses: [
      "Audit spacing cadence, balanced heading breaks, and 45-75ch body measure across breakpoints",
      "Fix dark/light surface contrast, focus rings, tabular numerals, and loading/error/empty states",
      "Replace one-sided border stripes, weak eyebrows, and repetitive generic card grids",
    ],
    platforms: ["Claude Code", "Cursor", "Codex", "Claude", "Universal"],
    tags: ["impeccable", "design-system", "typography", "layout", "ui-craft"],
    targetAgent: "Claude Code",
    isFeatured: true,
    isTrending: true,
    isRecent: true,
    popularityRank: 99,
    purpose:
      "Bring award-caliber typography, deliberate spacing rhythm, optical alignment, accessible contrast, and structural layout discipline to web and product interfaces without throwing away working product logic.",
    triggers: [
      "When polishing layout, spacing, typography, contrast, or responsive behavior on an interface",
      "When asked to run an Impeccable audit, typeset pass, layout restructuring, or distill simplification",
    ],
    instructions: [
      "Enforce >= 4.5:1 body text contrast, balanced headings (text-wrap: balance), pretty body wrapping, and 45-75ch readable prose lines.",
      "Establish strict visual hierarchy with tight sibling grouping and generous section separation rather than flat uniform cards.",
      "Eliminate one-sided accent border bars on rounded boxes, redundant eyebrows, gradient text gimmicks, and overlapping border+shadow clutter.",
      "Verify every interactive control ships complete hover, focus-visible, active, disabled, loading, empty, and error states.",
    ],
    workflows: [
      "Classify visitor mode (Persuade, Operate, or Read) and inspect live desktop + mobile viewports.",
      "Apply structural fixes first (hierarchy, reading order, overflow, contrast) before cosmetic detail.",
      "Run typography and optical alignment checks (tabular-nums for metrics, balanced headings, crisp custom icons).",
      "Confirm final responsive behavior and zero console/overflow defects in headless Chrome.",
    ],
    examples: [
      "Flat 3-column template grid -> asymmetric 7/5 lead workflow panel backed by concrete metrics and clear hierarchy.",
      "Default unstyled states -> complete loading, disabled, error recovery, and keyboard focus-visible rings.",
    ],
    guidelines: [
      "Inspired by open design craft conventions from pbakaus/impeccable.",
      "Preserve factual product copy, routes, and user workflows during refinement passes.",
    ],
    outputFormat:
      "Prioritized UI critique, targeted CSS/React token refinements, and verified responsive visual check summary.",
  },
  {
    slug: "taste-anti-slop-ui",
    logoKey: "taste-anti-slop-ui",
    name: "Taste Skill — Anti-Slop Intentional UI",
    description:
      "Prevents generic AI-generated landing page patterns by enforcing cohesive brand restraint, concrete copy, bespoke SVG/product visuals, clean edge alignment, and quiet tactile micro-interactions.",
    category: "Web & Frontend",
    uses: [
      "Eliminate AI-slop tells: raw visible markdown, generic 3-card templates, and stock Lucide boilerplate",
      "Pair real UI previews and specific metrics directly inside feature sections instead of marketing filler",
      "Standardize equal left/right page alignment, calm section pacing, and crisp interactive feedback",
    ],
    platforms: ["Claude Code", "Cursor", "Codex", "ChatGPT", "Universal"],
    tags: ["taste-skill", "anti-slop", "frontend", "branding", "ui-design"],
    targetAgent: "Claude Code",
    isFeatured: true,
    isTrending: true,
    isRecent: true,
    popularityRank: 98,
    purpose:
      "Replace generic template scaffolding and vague filler copy with intentional, brand-specific product interfaces grounded in real functionality, custom visual marks, and clear information hierarchy.",
    triggers: [
      "When a landing page or product UI looks generic, AI-generated, or templated",
      "When removing AI-slop flags (raw markdown strings, stock icon packs, uniform 3-card grids, vague copy)",
    ],
    instructions: [
      "Render or convert markdown strings into real semantic HTML or clean structured typography—never leak raw syntax like ## or ** in UI text.",
      "Use cohesive brand SVG icons or real product visuals tailored to the interface instead of unmodified stock icon sets everywhere.",
      "Keep left and right content edges aligned cleanly across sections and maintain crisp, plain-spoken copy.",
      "Limit prominent hero or focal effects to 1-2 purposeful moments per page and keep micro-interactions quiet (2px step / subtle press).",
    ],
    workflows: [
      "Audit visible DOM for AI tells: literal markdown tokens, duplicate sections, and equal-weight 3-card rows.",
      "Restructure weak grids into featured primary views paired with concise companion rows and concrete product details.",
      "Verify custom brand favicon, real repository/support pages (/about, /docs), and clean desktop/mobile rendering.",
    ],
    examples: [
      "Generic 'Three Steps' uniform grid -> featured live workflow panel with concrete stats and real output preview.",
      "Raw markdown preview box -> clean plain-formatted viewer while still copying Markdown to clipboard.",
    ],
    guidelines: [
      "Inspired by open anti-slop frontend principles from leonxlnx/taste-skill.",
      "Never invent fake testimonials, unverified metrics, or synthetic brand claims.",
    ],
    outputFormat:
      "Concrete structural diff, replaced components/icons list, and verified anti-slop DOM scan summary.",
  },
  {
    slug: "motion-framer-choreography",
    logoKey: "motion-framer-choreography",
    name: "Motion & Framer Motion Choreography",
    description:
      "Implements smooth, GPU-composited React animations with Framer Motion spring physics, AnimatePresence exits, shared layout transitions, scroll reveals, and reduced-motion accessibility.",
    category: "Web & Frontend",
    uses: [
      "Animate React tabs, modals, and drawers smoothly using Framer Motion spring physics and AnimatePresence",
      "Keep mobile scroll lag-free by animating transform/opacity and pausing offscreen CSS/WebGL loops",
      "Support prefers-reduced-motion cleanly while keeping state and feedback transitions crisp",
    ],
    platforms: ["Claude Code", "Cursor", "Windsurf", "Universal"],
    tags: ["framer-motion", "motion", "animation", "springs", "react"],
    targetAgent: "Cursor",
    isFeatured: true,
    isTrending: true,
    isRecent: true,
    popularityRank: 97,
    purpose:
      "Guide React and Next.js developers in building fluid, interruptible motion sequences—combining tuned exponential deceleration, shared layout indicators, hover micro-feedback, and mobile scroll discipline.",
    triggers: [
      "When adding Framer Motion / Motion transitions, tab indicators, modal entrances, or scroll reveals",
      "When tuning easing curves, spring stiffness/damping, or optimizing mobile scroll frame times",
    ],
    instructions: [
      "Animate GPU-composited properties (transform, opacity) and isolate heavy blur/canvas effects to bounded surfaces.",
      "Pair AnimatePresence mode='wait' or layout animations cleanly with tuned deceleration (cubic-bezier(0.22, 1, 0.36, 1)) or crisp springs.",
      "Respect useReducedMotion / prefers-reduced-motion by removing large spatial travel while retaining subtle opacity feedback.",
      "Avoid continuous offscreen animation loops or per-frame layout measurements during user scroll.",
    ],
    workflows: [
      "Identify state changes and hierarchy moments where motion adds spatial clarity.",
      "Implement reusable motion primitives (Reveal, RevealStagger, CopyMorph, spring pill transitions).",
      "Measure frame times (avgFrameMs / p95FrameMs) and long tasks in headless Chrome on 375px mobile viewports.",
    ],
    examples: [
      "Static tab switch -> shared spring indicator or liquid-gooey highlight settling cleanly behind active label.",
      "Abrupt list load -> once-only staggered opacity + translateY entrance tuned to ~650ms deceleration.",
    ],
    guidelines: [
      "Inspired by MIT-licensed motion-framer conventions from freshtechbro/claudedesignskills.",
      "Keep motion responsive (120-300ms for interactive controls, <= 750ms for deliberate scroll reveals).",
    ],
    outputFormat:
      "Reusable Framer Motion client primitives, reduced-motion fallbacks, and measured frame-time telemetry.",
  },
];
