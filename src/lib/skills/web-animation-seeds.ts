import type { CuratedSkillSeed } from "./top50-seeds.ts";

/**
 * All 9 skills from iart-ai/web-animation-skills (skills-hub.ai/sources/web-animation-skills,
 * MIT License Copyright (c) 2026 iart.ai): compositor 60fps performance, tiered accessibility,
 * GSAP timelines/ScrollTrigger/Flip, tactile micro-interactions, App Router page transitions,
 * SVG draw-on & morphing, dotLottie vector playback, frosted/liquid glassmorphism, and ASCII motion.
 */
export const WEB_ANIMATION_SKILL_SEEDS: CuratedSkillSeed[] = [
  {
    slug: "60fps-animation",
    logoKey: "60fps-animation",
    name: "60fps Animation — Compositor Performance",
    description:
      "Eliminates layout thrashing and scroll/hover jank by converting width, height, top/left, and shadow animations into GPU-composited transform and opacity layers plus FLIP resizing.",
    category: "Web & Frontend",
    uses: [
      "Audit choppy CSS, scroll, or hover animations and replace layout/paint triggers with transform and opacity",
      "Use FLIP (First, Last, Invert, Play) and height: auto tricks to animate true layout reflows at 60/120fps",
      "Animate box-shadow and heavy blur performantly via pseudo-element opacity fading rather than repainting",
    ],
    platforms: ["Claude Code", "Cursor", "Codex", "Claude", "Universal"],
    tags: ["60fps", "web-animation", "performance", "compositor", "flip"],
    targetAgent: "Claude Code",
    isFeatured: true,
    isTrending: true,
    isRecent: true,
    popularityRank: 98,
    purpose:
      "Keep web and mobile interactions locked at 60/120fps by animating only compositor-friendly transform and opacity properties instead of forcing browser reflow or paint per frame.",
    triggers: [
      "When fixing janky CSS transitions, choppy scroll animations, or heavy hover states",
      "When animating width, height: auto, top/left offsets, or box-shadow smoothly",
    ],
    instructions: [
      "Replace left/top/margin animations with transform: translate() and size scaling with scaleX()/scaleY() or FLIP.",
      "Never animate box-shadow or backdrop blur radius directly—fade opacity on a pre-rendered pseudo-element.",
      "Use grid-template-rows: 0fr -> 1fr or clip-path/FLIP for smooth height: auto accordions without per-frame reflow.",
      "Apply will-change sparingly only during active gestures or transitions so GPU memory stays bounded.",
    ],
    workflows: [
      "Identify properties triggering Layout or Paint inside hover/scroll/keyframes rules.",
      "Map expensive properties (`top`, `left`, `width`, `height`, `box-shadow`) to compositor equivalents (`transform`, `opacity`).",
      "Profile composite layers in Chrome DevTools Performance tab at 4x CPU throttle.",
    ],
    examples: [
      "transition: left 300ms, box-shadow 300ms -> transform: translateX() + ::after pseudo-element opacity fade.",
    ],
    guidelines: [
      "Adapted from iart-ai/web-animation-skills (MIT License).",
      "Always pair transform/opacity speed with accessible prefers-reduced-motion degradation.",
    ],
    outputFormat:
      "Refactored compositor-only CSS/React animation patch plus layout/paint elimination checklist.",
  },
  {
    slug: "accessible-animation",
    logoKey: "accessible-animation",
    name: "Accessible Animation — Tiered Reduced Motion",
    description:
      "Applies tiered prefers-reduced-motion graceful degradation across CSS, Framer Motion, GSAP, and Lenis—removing vestibular triggers while preserving safe orientation cues.",
    category: "Web & Frontend",
    uses: [
      "Sort every animation into Tier 1 (remove parallax/zoom/scroll-jack), Tier 2 (soften to short <=200ms fade), and Tier 3 (keep progress/focus cues)",
      "Add WCAG 2.3.3 / C39 compliant prefers-reduced-motion guards for CSS keyframes, MotionConfig, GSAP matchMedia(), and Lenis",
      "Prevent disorienting instant UI teleportation while eliminating nausea and vestibular motion-sickness triggers",
    ],
    platforms: ["Claude Code", "Cursor", "Codex", "Claude", "Universal"],
    tags: ["accessibility", "wcag", "reduced-motion", "web-animation", "a11y"],
    targetAgent: "Claude Code",
    isFeatured: true,
    isTrending: true,
    isRecent: true,
    popularityRank: 97,
    purpose:
      "Make animated interfaces safe and legible for users with vestibular sensitivity by stripping large displacement/parallax motion without deleting helpful focus and loading affordances.",
    triggers: [
      "When implementing prefers-reduced-motion in CSS, Framer Motion, GSAP ScrollTrigger, or smooth scroll",
      "When auditing a product for WCAG 2.3.3 Animation from Interactions compliance",
    ],
    instructions: [
      "Remove Tier 1 triggers completely under reduce: parallax, large viewport slides, zooms, 3D spins, marquees, and Lenis scroll hijacking.",
      "Downgrade Tier 2 entrances/drawers from spatial slides into subtle <= 200ms opacity crossfades.",
      "Preserve Tier 3 orientation cues: focus rings, hover highlight color, and loading progress feedback.",
      "Gate JS libraries using Framer Motion <MotionConfig reducedMotion=\"user\"> and gsap.matchMedia().",
    ],
    workflows: [
      "Inventory all CSS keyframes, scroll scenes, and JS springs across routes.",
      "Classify each motion effect into Tier 1, Tier 2, or Tier 3.",
      "Test in headless Chrome with prefers-reduced-motion: reduce emulated.",
    ],
    examples: [
      "@media (prefers-reduced-motion: reduce) { .drawer { transition: opacity 150ms ease; transform: none; } }",
    ],
    guidelines: [
      "Adapted from iart-ai/web-animation-skills (MIT License).",
      "Never replace essential loading feedback with completely frozen states.",
    ],
    outputFormat:
      "Tiered reduced-motion ruleset across CSS, React MotionConfig, and GSAP matchMedia.",
  },
  {
    slug: "gsap-web",
    logoKey: "gsap-web",
    name: "GSAP Web — ScrollTrigger, Timelines & Flip",
    description:
      "Builds sequenced GSAP 3.12+ hero timelines, scrubbed ScrollTrigger scenes, SplitText character reveals, layout Flip transitions, and jitter-free Lenis smooth-scroll synchronization.",
    category: "Web & Frontend",
    uses: [
      "Register ScrollTrigger, SplitText, and Flip cleanly via gsap.registerPlugin inside useGSAP / React cleanup scopes",
      "Sequence multi-step hero entrances with a single GSAP timeline playhead (`-=0.3`, `<` position offsets)",
      "Sync Lenis requestAnimationFrame loop with ScrollTrigger.update and gsap.ticker.lagSmoothing(0) without marker drift",
    ],
    platforms: ["Claude Code", "Cursor", "Codex", "Universal"],
    tags: ["gsap", "scrolltrigger", "lenis", "splittext", "flip"],
    targetAgent: "Claude Code",
    isFeatured: true,
    isTrending: true,
    isRecent: false,
    popularityRank: 97,
    purpose:
      "Orchestrate complex timelines, scroll-driven storytelling, SplitText word reveals, and seamless FLIP layout transitions cleanly in React and vanilla web apps.",
    triggers: [
      "When writing GSAP timelines, ScrollTrigger pins/scrubs, SplitText reveals, or GSAP Flip transitions",
      "When fixing Lenis smooth-scroll + ScrollTrigger jitter or pinned marker drift",
    ],
    instructions: [
      "Register required GSAP plugins explicitly before calling them (`ScrollTrigger`, `SplitText`, `Flip`).",
      "Prefer a single coordinated `gsap.timeline()` over scattered delayed tweens.",
      "Wrap React component animations in `useGSAP()` or `gsap.context()` so unmount cleanly reverts DOM changes.",
      "Disable GSAP scenes cleanly on narrow or reduced-motion contexts with `gsap.matchMedia()`.",
    ],
    workflows: [
      "Structure timeline playhead and relative position parameters cleanly.",
      "Sync Lenis ticker with `ScrollTrigger.update` and `gsap.ticker.lagSmoothing(0)` if using smooth scroll.",
      "Revert contexts on route change and verify markers under resize.",
    ],
    examples: [
      "gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.6 } }).from('.title', { yPercent: 100, opacity: 0 })",
    ],
    guidelines: [
      "Adapted from iart-ai/web-animation-skills (MIT License). All GSAP 3.12+ core plugins are free.",
    ],
    outputFormat:
      "Clean React/JS GSAP timeline module with plugin registration, matchMedia guard, and Lenis sync.",
  },
  {
    slug: "micro-interaction",
    logoKey: "micro-interaction",
    name: "Micro-Interaction — Tactile UI Motion",
    description:
      "Crafts snappy 100-250ms hover/press springs, animated switches, toasts, drawers, list reorder transitions, and shared-element layoutId moves in CSS and Motion.",
    category: "Web & Frontend",
    uses: [
      "Tune crisp press feedback (`whileTap={{ scale: 0.96 }}`), spring switches, and shared layoutId active indicators",
      "Keep UI micro-interactions in the snappy 100-250ms range with ease-out entrances and faster ease-in exits",
      "Animate drawers, modals, and snackbars cleanly with AnimatePresence and keyed children",
    ],
    platforms: ["Claude Code", "Cursor", "Codex", "Claude", "Universal"],
    tags: ["micro-interaction", "framer-motion", "ui-polish", "springs", "web-animation"],
    targetAgent: "Claude Code",
    isFeatured: true,
    isTrending: true,
    isRecent: false,
    popularityRank: 96,
    purpose:
      "Give buttons, toggles, lists, dialogs, and state indicators tactile responsiveness without adding sluggish decorative delays.",
    triggers: [
      "When adding tactile hover/tap feedback, animated toggles, toasts, drawers, or list reorders",
      "When polishing component state transitions (loading -> success -> error)",
    ],
    instructions: [
      "Keep interactive UI responses fast (100-250ms); never let click feedback feel heavy above 350ms.",
      "Use asymmetric easing: smooth ease-out arrival (`cubic-bezier(0.16, 1, 0.3, 1)`), quick ease-in dismissal.",
      "Use crisp spring physics (`stiffness: 400, damping: 30`) for controls and wrap mount/unmount transitions in `AnimatePresence`.",
      "Animate only compositor `transform` and `opacity` (or safe `layoutId`) without causing neighbor text shifts.",
    ],
    workflows: [
      "Attach immediate press scale + focus-visible ring feedback.",
      "Configure clean enter/exit transitions on overlays and toasts.",
      "Gate displacement transforms under `prefers-reduced-motion`.",
    ],
    examples: [
      "<motion.button whileTap={{ scale: 0.96 }} transition={{ type: 'spring', stiffness: 400, damping: 30 }} />",
    ],
    guidelines: [
      "Adapted from iart-ai/web-animation-skills (MIT License).",
    ],
    outputFormat:
      "Responsive Framer Motion / CSS micro-interaction component specs with spring presets.",
  },
  {
    slug: "page-transition-animation",
    logoKey: "page-transition-animation",
    name: "Page Transition — Next.js App Router Motion",
    description:
      "Solves Next.js App Router route exit/enter animations reliably using FrozenRouter + keyed AnimatePresence templates or the native View Transitions API.",
    category: "Web & Frontend",
    uses: [
      "Fix Next.js App Router exits where Framer Motion `exit` skips unmounting routes by freezing outgoing Router context cleanly",
      "Implement native browser View Transitions (`next-view-transitions` / `document.startViewTransition`) with zero React overhead",
      "Restore scroll positions cleanly without flashing stale page layout between route changes",
    ],
    platforms: ["Claude Code", "Cursor", "Codex", "Universal"],
    tags: ["nextjs", "page-transition", "view-transitions", "animatepresence", "app-router"],
    targetAgent: "Claude Code",
    isFeatured: true,
    isTrending: true,
    isRecent: false,
    popularityRank: 96,
    purpose:
      "Build smooth crossfades, shared-element route morphs, and reliable exit animations between Next.js App Router pages.",
    triggers: [
      "When implementing route/page transitions in Next.js App Router (`template.tsx`, `AnimatePresence`, or View Transitions API)",
      "When debugging why `AnimatePresence` exit animations fail on navigation",
    ],
    instructions: [
      "Choose View Transitions API for crisp cross-document/shared-element fades with minimal bundle impact.",
      "When using Framer Motion exits in Next.js App Router, wrap children in a pathname-keyed `FrozenRouter` inside a persistent layout boundary.",
      "Keep route transitions brisk (180-280ms) so navigation always feels faster, never blocked.",
    ],
    workflows: [
      "Pick View Transitions (`::view-transition-old/new`) or `FrozenRouter` + `AnimatePresence`.",
      "Preserve instantaneous click-to-navigate responsiveness.",
      "Provide instant switch fallback for `prefers-reduced-motion: reduce`.",
    ],
    examples: [
      "<AnimatePresence mode=\"wait\" initial={false}><PageTransition key={pathname}><FrozenRouter>{children}</FrozenRouter></PageTransition></AnimatePresence>",
    ],
    guidelines: [
      "Adapted from iart-ai/web-animation-skills (MIT License).",
    ],
    outputFormat:
      "App Router `FrozenRouter` or View Transitions API setup with instant reduced-motion fallback.",
  },
  {
    slug: "svg-animation",
    logoKey: "svg-animation",
    name: "SVG Animation — Draw-On, Morph & Paths",
    description:
      "Creates crisp vector motion including pathLength=1 stroke draw-on, path morphing, motion-along-path badges, and animated SVG gradients/filters via CSS, SMIL, and GSAP.",
    category: "Web & Frontend",
    uses: [
      "Animate signatures, icons, and line illustrations with `pathLength=\"1\"` CSS `stroke-dashoffset` draw-on",
      "Morph icons smoothly (`menu <-> close`, `play <-> pause`) using equal point geometry or GSAP MorphSVG",
      "Animate vector gradients and subtle SVG displacement/glow filters without pixelating on Retina screens",
    ],
    platforms: ["Claude Code", "Cursor", "Codex", "Claude", "Universal"],
    tags: ["svg", "stroke-dashoffset", "morphsvg", "vector-animation", "icons"],
    targetAgent: "Claude Code",
    isFeatured: false,
    isTrending: true,
    isRecent: false,
    popularityRank: 95,
    purpose:
      "Keep vector logos, diagrams, signatures, and icon transitions infinitely crisp and tiny in bundle size using declarative CSS, SMIL, or GSAP.",
    triggers: [
      "When creating stroke draw-on line animations, shape morphing, or animated SVG brand icons",
      "When moving particles or indicators cleanly along an SVG path",
    ],
    instructions: [
      "Use `pathLength=\"1\"` + `stroke-dasharray: 1` + `stroke-dashoffset: 1 -> 0` to animate stroke draw-on without JS length math.",
      "Match command counts cleanly for pure CSS `d: path(...)` morphs or use GSAP MorphSVG for mismatched paths.",
      "Avoid expensive full-viewport SVG `<feGaussianBlur>` animations per frame on mobile devices.",
    ],
    workflows: [
      "Prepare clean SVG path directions and normalized `viewBox`.",
      "Animate stroke draw-on delays across multi-stroke emblems.",
      "Verify crisp vector edges on 1x, 2x, and mobile screens.",
    ],
    examples: [
      "<path pathLength=\"1\" className=\"stroke-draw\" d=\"...\" />",
    ],
    guidelines: [
      "Adapted from iart-ai/web-animation-skills (MIT License).",
    ],
    outputFormat:
      "Clean CSS/SMIL or GSAP SVG animation snippet with `pathLength` normalization and a11y attributes.",
  },
  {
    slug: "lottie-animation",
    logoKey: "lottie-animation",
    name: "Lottie Animation — dotLottie & Interactive Play",
    description:
      "Integrates compact `.lottie` and Bodymovin `.json` vector animations via `@lottiefiles/dotlottie-react` with segment loops, scroll scrubbing, and runtime theme recoloring.",
    category: "Web & Frontend",
    uses: [
      "Ship zipped `.lottie` bundles with `@lottiefiles/dotlottie-web` / `@lottiefiles/dotlottie-react` (60-80% smaller than raw JSON)",
      "Control hover, click, named marker segments, and scroll-linked playback programmatically",
      "Recolor Lottie layers dynamically at runtime to match dark/light brand tokens without re-exporting",
    ],
    platforms: ["Claude Code", "Cursor", "Codex", "Universal"],
    tags: ["lottie", "dotlottie", "after-effects", "vector", "web-animation"],
    targetAgent: "Claude Code",
    isFeatured: false,
    isTrending: false,
    isRecent: true,
    popularityRank: 94,
    purpose:
      "Deliver smooth After Effects vector motion in web and mobile UIs using modern dotLottie playback, segment control, and lazy loading.",
    triggers: [
      "When integrating `.lottie` or `.json` After Effects animations on web, React, or React Native",
      "When scrubbing Lottie frames on scroll or recoloring Lottie themes dynamically",
    ],
    instructions: [
      "Prefer `.lottie` with `@lottiefiles/dotlottie-react` over legacy large `lottie-web` SVG DOM dumps.",
      "Reserve explicit `aspect-ratio` dimensions on the canvas container to guarantee zero layout shift while `.lottie` loads.",
      "Pause non-essential loops cleanly when scrolled offscreen or under `prefers-reduced-motion: reduce`.",
    ],
    workflows: [
      "Lazy-load dotLottie player inside a client boundary.",
      "Bind marker segments (`playSegments`) to interaction or scroll progress.",
      "Show crisp static poster frame on reduced motion or slow loads.",
    ],
    examples: [
      "<DotLottieReact src=\"/animations/hero.lottie\" loop autoplay dotLottieRefCallback={setPlayer} />",
    ],
    guidelines: [
      "Adapted from iart-ai/web-animation-skills (MIT License).",
    ],
    outputFormat:
      "Lazy dotLottie React component with segment playback and reduced-motion pause handling.",
  },
  {
    slug: "glassmorphism",
    logoKey: "glassmorphism",
    name: "Glassmorphism — Frosted & Liquid Glass UI",
    description:
      "Builds believable frosted cards, nav bars, dialogs, and liquid-glass refraction headers balancing backdrop-filter blur, translucent alpha fills, specular edges, and legibility.",
    category: "Web & Frontend",
    uses: [
      "Combine Frost (`backdrop-filter: blur() saturate()`), Translucency, Specular 1px Edge Highlights, and Soft Elevation",
      "Create refractive Apple-style liquid glass effects cleanly with constrained SVG displacement/specular sweeps",
      "Ship accessible `@media (prefers-reduced-transparency: reduce)` solid fallbacks keeping >= 4.5:1 text contrast",
    ],
    platforms: ["Claude Code", "Cursor", "Codex", "Claude", "Universal"],
    tags: ["glassmorphism", "liquid-glass", "backdrop-filter", "css", "ui-craft"],
    targetAgent: "Claude Code",
    isFeatured: false,
    isTrending: false,
    isRecent: true,
    popularityRank: 94,
    purpose:
      "Layer floating navigation, modals, and hero overlays with realistic glass depth and crisp text contrast rather than muddy semi-transparent grey boxes.",
    triggers: [
      "When building frosted navbars, glass dialogs, floating toolbars, or refracting liquid-glass hero cards",
      "When tuning dark-mode obsidian glass highlights and reduced-transparency fallbacks",
    ],
    instructions: [
      "Pair all four ingredients: `backdrop-filter: blur(14px) saturate(160%)`, low alpha surface tint, bright inner top hairline (`rgba(255,255,255,0.14)`), and subtle outer depth.",
      "Never place tiny grey text over busy frosted photography without boosting backing alpha (`0.65-0.82`) for >= 4.5:1 contrast.",
      "Avoid animating blur pixel radius directly per frame; animate opacity or subtle transform/highlight sweep instead.",
      "Always include `@media (prefers-reduced-transparency: reduce)` solid fallback styling.",
    ],
    workflows: [
      "Establish crisp hairline edge + saturated blur depth tokens.",
      "Verify legibility over bright, dark, and busy scrolled backgrounds.",
      "Add `@supports not (backdrop-filter: blur(1px))` fallback.",
    ],
    examples: [
      "background: rgba(14,18,22,0.72); backdrop-filter: blur(16px) saturate(165%); border: 1px solid rgba(255,255,255,0.12);",
    ],
    guidelines: [
      "Adapted from iart-ai/web-animation-skills (MIT License).",
    ],
    outputFormat:
      "Tokenized glass surface recipe with inner hairline highlight, contrast verification, and fallbacks.",
  },
  {
    slug: "ascii-animation",
    logoKey: "ascii-animation",
    name: "ASCII Animation — Character Shader & Motion",
    description:
      "Turns generative math fields, images, videos, and Three.js canvases into crisp animated monospace ASCII art for web `<pre>`/`<canvas>` and CLI banners.",
    category: "Web & Frontend",
    uses: [
      "Map perceptual sRGB luminance (`0.2126R + 0.7152G + 0.0722B`) accurately across custom dark-to-light character ramps",
      "Fix monospace cell height stretching using `0.5` vertical sampling aspect ratio correction",
      "Drive 60fps canvas character shaders, ANSI terminal loaders, or Three.js `AsciiEffect` overlays",
    ],
    platforms: ["Claude Code", "Cursor", "Codex", "Universal"],
    tags: ["ascii", "canvas", "threejs", "terminal-ui", "shader"],
    targetAgent: "Claude Code",
    isFeatured: false,
    isTrending: false,
    isRecent: true,
    popularityRank: 92,
    purpose:
      "Create ultra-lightweight retro/technical visual motion using calibrated ASCII character brightness ramps across web canvases and terminals.",
    triggers: [
      "When building interactive ASCII backgrounds, CLI startup animations, or image/3D-to-ASCII effects",
      "When fixing vertically squished/stretched ASCII art using aspect ratio correction",
    ],
    instructions: [
      "Correct for tall monospace font glyphs by scaling vertical sample rows by ~`0.5` (`rows = cols * (H/W) * 0.5`).",
      "Use single `<pre>.textContent` string swaps for simple monochrome grids <= 120x60 or HTML `<canvas>` `fillText` for colored/60fps renders.",
      "Throttle frame rate cleanly (~24-30fps) and freeze on a crisp static ASCII frame when `prefers-reduced-motion: reduce` is active.",
    ],
    workflows: [
      "Calibrate dark-to-light ASCII ramp (` .:-=+*#%@` or 70-char Paul Bourke ramp).",
      "Sample luminance with 0.5 aspect correction.",
      "Pause requestAnimationFrame automatically when scrolled out of view (`IntersectionObserver`).",
    ],
    examples: [
      "const idx = Math.round(lum * (ramp.length - 1)); out += ramp[idx];",
    ],
    guidelines: [
      "Adapted from iart-ai/web-animation-skills (MIT License).",
    ],
    outputFormat:
      "Aspect-corrected `<pre>` or `<canvas>` ASCII animator with IntersectionObserver pause.",
  },
];
