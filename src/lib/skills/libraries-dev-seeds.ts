import type { CuratedSkillSeed } from "./top50-seeds.ts";

/**
 * All 13 skills from Libraries.dev (Jakubantalik/Libraries.dev, MIT License):
 * 1 master orchestrator skill + 9 UI effect component packages + 3 on-device ML kits.
 */
export const LIBRARIES_DEV_SKILL_SEEDS: CuratedSkillSeed[] = [
  {
    slug: "libraries-dev-master",
    logoKey: "libraries-dev-master",
    name: "Libraries.dev — AI UI Effects Suite",
    description:
      "Master skill uniting all 9 MIT-licensed Libraries.dev React/SwiftUI visual effect packages and 3 on-device ML kits with strict placement, contrast, and reduced-motion discipline.",
    category: "Web & Frontend",
    uses: [
      "Choose the right motion primitive across BorderBeam, ThinkingOrb, Liquid, MetalFx, VoiceBeam, and DistortionWave",
      "Restrict focal shader and chrome effects to 1-2 intentional surfaces so product UI stays fast and readable",
      "Enforce prefers-reduced-motion fallbacks, clean dark/light theme matching, and zero main-thread frame drops",
    ],
    platforms: ["Claude Code", "Cursor", "Codex", "ChatGPT", "Universal"],
    tags: ["libraries-dev", "ui-effects", "animation", "webgl", "react"],
    targetAgent: "Claude Code",
    isFeatured: true,
    isTrending: true,
    isRecent: true,
    popularityRank: 98,
    purpose:
      "Guide coding agents to install and configure the exact Libraries.dev effect libraries cleanly without visual clutter, prop guessing, or mobile performance regressions.",
    triggers: [
      "When adding tactile AI waiting states, animated focus borders, gooey pill tabs, voice beams, or shader highlights",
      "When deciding which single interactive element deserves a focal Libraries.dev visual effect",
    ],
    instructions: [
      "Read the target Libraries.dev package specification before writing JSX imports—never invent undocumented props.",
      "Limit prominent shader effects like MetalFx or DistortionWave to one hero CTA or primary transition at a time.",
      "Match card and pill radius strictly across wrapped BorderBeam containers and pass theme=\"dark\" on obsidian surfaces.",
      "Respect prefers-reduced-motion and disable or tone down WebGL shaders on narrow or low-power viewports.",
    ],
    workflows: [
      "Identify the UX moment (focus input, AI wait state, pill switch, voice capture, or primary CTA).",
      "Install the matching MIT React package (`border-beam`, `thinking-orbs`, `liquid-gooey`, `voice-glow`, `bot-avatars`, `metal-fx`, `img-fx`, `voice-ring`, `distortion-waves`).",
      "Wrap the component in a client boundary with reduced-motion guards and verify 60fps rendering on 375px & 1440px viewports.",
    ],
    examples: [
      "Hero prompt composer focus -> wrap with BorderBeam (size=\"sm\" idle, size=\"md\" while typing).",
      "AI generation wait button -> replace plain spinner with ThinkingOrb state=\"composing\".",
    ],
    guidelines: [
      "Attributes Jakub Antalik / Libraries.dev (MIT License) cleanly when bundling packages.",
      "Never stack competing animated glow borders across adjacent minor cards.",
    ],
    outputFormat:
      "Exact npm install command, verified React JSX wrapper, reduced-motion guard, and bundle-impact note.",
  },
  {
    slug: "border-beam-fx",
    logoKey: "border-beam-fx",
    name: "Border Beam — Animated Glow Frame",
    description:
      "Wraps primary composers, featured cards, and focus panels with a zero-dependency animated perimeter beam (`border-beam`) that responds to typing, hover, and active state.",
    category: "Web & Frontend",
    uses: [
      "Install and wrap hero composers or primary workbench cards with `BorderBeam` from `border-beam`",
      "Configure `size` (`md`, `sm`, `line`, `pulse-inner`, `pulse-outside`), `colorVariant`, `strength`, and `active` props",
      "Pause perimeter glow dynamically when off-screen or when `prefers-reduced-motion` is enabled",
    ],
    platforms: ["Claude Code", "Cursor", "Codex", "Claude", "Universal"],
    tags: ["border-beam", "libraries-dev", "focus-ring", "react", "css"],
    targetAgent: "Claude Code",
    isFeatured: true,
    isTrending: true,
    isRecent: false,
    popularityRank: 98,
    purpose:
      "Highlight a single active composer, command bar, or primary focal card with a smooth hardware-friendly perimeter light beam without bloating bundle size.",
    triggers: [
      "When highlighting an active AI prompt box, command palette, or main featured window",
      "When using `import { BorderBeam } from 'border-beam'` in React 18+ or Next.js App Router",
    ],
    instructions: [
      "Install via `npm install border-beam` and wrap the child element in a `'use client'` component.",
      "Pass `size` (`md | sm | line | pulse-inner | pulse-outside`), `colorVariant` (`colorful | mono | ocean | sunset`), `strength` (0 to 1), `active`, and `theme` (`light | dark`).",
      "Use subtle strength (`0.25-0.4`) at rest and boost (`0.75-0.9`) only while focused, generating, or hovered.",
      "Apply only to primary panels (`highlighted`), never to every utility card in a dense grid.",
    ],
    workflows: [
      "Wrap the inner bordered container with matching `border-radius`.",
      "Connect `active` state to intersection visibility and reduced-motion preferences.",
      "Verify clean perimeter alignment on both 375px mobile and 1440px desktop.",
    ],
    examples: [
      "<BorderBeam size=\"md\" colorVariant=\"sunset\" strength={0.75} theme=\"dark\"><PromptBox /></BorderBeam>",
    ],
    guidelines: [
      "Zero runtime dependencies; requires React 18+.",
      "Avoid multiple high-strength beams inside the same viewport fold.",
    ],
    outputFormat:
      "Client wrapper JSX with BorderBeam props, focus intensity binding, and responsive fallback.",
  },
  {
    slug: "thinking-orbs-fx",
    logoKey: "thinking-orbs-fx",
    name: "Thinking Orbs — AI Waiting States",
    description:
      "Replaces static spinners with stateful organic `ThinkingOrb` animations (`thinking-orbs`) tuned to 9 AI phases: breathing, composing, searching, solving, working, listening, and weaving.",
    category: "Web & Frontend",
    uses: [
      "Show context-aware AI progress indicators (`composing`, `searching`, `solving`, `listening`, `working`) in buttons and stream panels",
      "Replace generic Lucide spinners inside Studio, Skills Hub generation, and chat response placeholders",
      "Keep button widths locked cleanly (`tabular-nums` / fixed icon slot) so swapping from icon to orb creates zero layout shift",
    ],
    platforms: ["Claude Code", "Cursor", "Codex", "ChatGPT", "Universal"],
    tags: ["thinking-orbs", "libraries-dev", "loading-state", "ai-ux", "react"],
    targetAgent: "Claude Code",
    isFeatured: true,
    isTrending: true,
    isRecent: false,
    popularityRank: 97,
    purpose:
      "Communicate active LLM reasoning, tool search, or skill synthesis with expressive multi-phase orbs instead of generic spinning circles.",
    triggers: [
      "When building AI generation loading buttons, streaming response headers, or multi-step tool execution panels",
      "When replacing generic spinning icons with state-specific AI activity cues",
    ],
    instructions: [
      "Install `thinking-orbs` (`npm install thinking-orbs`) and render `ThinkingOrb` inside a client boundary.",
      "Select the semantic orb state matching actual backend work: `searching` for web/catalog queries, `composing` for drafting, `solving` for code/logic.",
      "Reserve fixed width and height around the orb container to eliminate CLS jitter when loading begins or finishes.",
    ],
    workflows: [
      "Map backend pipeline phases (`queued`, `searching`, `composing`, `auditing`) to distinct orb states.",
      "Provide accessible `aria-live=\"polite\"` status text alongside the visual orb.",
      "Fall back to a calm pulsing dot when `prefers-reduced-motion: reduce` is active.",
    ],
    examples: [
      "<ThinkingOrb state=\"composing\" size={20} theme=\"dark\" /> Generating structured SKILL.md...",
    ],
    guidelines: [
      "Match button contrast and crisp alignment next to text labels.",
    ],
    outputFormat:
      "State-mapped ThinkingOrb component wrapper with zero-CLS sizing and screen-reader status.",
  },
  {
    slug: "liquid-gooey-fx",
    logoKey: "liquid-gooey-fx",
    name: "Liquid Gooey — Morphing Pill Tabs",
    description:
      "Creates continuous fluid-merging highlight indicators for segmented tabs, sort controls, and preset chips using `liquid-gooey` (`Liquid` & `Liquid.Item`).",
    category: "Web & Frontend",
    uses: [
      "Build tactile segmented controls and filter chips where the active pill stretches and melts cleanly into the selected tab",
      "Pick tuned motion modes (`morph`, `move`, `bend`, `melt`) with crisp color contrast and keyboard focus rings",
      "Constrain SVG filter regions tightly so horizontal chip rows never clip or blur adjacent labels",
    ],
    platforms: ["Claude Code", "Cursor", "Codex", "Claude", "Universal"],
    tags: ["liquid-gooey", "libraries-dev", "tabs", "SegmentedControl", "micro-interaction"],
    targetAgent: "Claude Code",
    isFeatured: true,
    isTrending: true,
    isRecent: false,
    popularityRank: 97,
    purpose:
      "Deliver fluid spring-based pill transitions for segmented navigation, sort bars, and preset selectors while keeping text razor-sharp.",
    triggers: [
      "When implementing segmented switchers, filter pill rows, or sort selectors",
      "When upgrading plain border-bottom or instant background tab switches to fluid morphing highlights",
    ],
    instructions: [
      "Install `liquid-gooey` (`npm install liquid-gooey`) or wrap with clean SVG gooey/spring indicator layers that keep label typography outside the blur filter.",
      "Set high-contrast foreground text on the active accent fill (`#FFFFFF` on `#EA580C`).",
      "Center indicator geometry cleanly inside pill buttons even when containers horizontally scroll on 375px mobile screens.",
    ],
    workflows: [
      "Mount `Liquid` container around `Liquid.Item` triggers with `effect=\"morph\"`.",
      "Test rapid keyboard/click switching between tabs on mobile (`375px`) and desktop (`1440px`).",
      "Recalculate active geometry on resize or label change to avoid off-center highlights.",
    ],
    examples: [
      "<Liquid effect=\"morph\" fill=\"#EA580C\"><Liquid.Item id=\"trending\">Trending</Liquid.Item></Liquid>",
    ],
    guidelines: [
      "Keep SVG blur filter strictly on the background indicator layer—never blur label text.",
    ],
    outputFormat:
      "Segmented `Liquid` pill component with crisp contrast, resize sync, and reduced-motion bypass.",
  },
  {
    slug: "metal-fx-shader",
    logoKey: "metal-fx-shader",
    name: "Metal Fx — Liquid Chrome Shader",
    description:
      "Applies reflective WebGL liquid chrome (`metal-fx`) selectively to a single hero CTA, pro badge, or featured interactive medallion with subtle motion depth.",
    category: "Web & Frontend",
    uses: [
      "Add restrained `MetalFx`, `MetalText`, or `MetalBadge` highlights strictly to one primary CTA or flagship badge",
      "Configure `preset=\"chromatic\"`, `strength`, and pointer/gyro reflection response safely",
      "Provide a clean crisp CSS gradient fallback when WebGL context is unavailable or reduced motion is enabled",
    ],
    platforms: ["Claude Code", "Cursor", "Codex", "Universal"],
    tags: ["metal-fx", "libraries-dev", "webgl", "shader", "chrome"],
    targetAgent: "Claude Code",
    isFeatured: true,
    isTrending: true,
    isRecent: false,
    popularityRank: 96,
    purpose:
      "Elevate a single flagship button or emblem with specular liquid-metal sheen without turning the whole interface noisy or sluggish.",
    triggers: [
      "When giving a hero CTA or flagship Pro emblem tactile liquid-metal sheen",
      "When integrating `metal-fx` (React) or `MetalFxKit` (SwiftUI)",
    ],
    instructions: [
      "Reserve MetalFx for at most ONE prominent element per page view.",
      "Lazy-load WebGL shader logic with `{ ssr: false }` and guard against software-rendering lag on mobile devices.",
      "Ensure foreground CTA labels maintain >= 4.5:1 contrast over metallic specular highlights.",
    ],
    workflows: [
      "Dynamic-import the MetalFx wrapper client component.",
      "Tone down shader resolution or swap to static metallic CSS border on small viewports if frame times exceed 16ms.",
      "Verify contrast across highlight peaks.",
    ],
    examples: [
      "<MetalFx preset=\"chromatic\" strength={0.75}><Button>Explore Skills Hub</Button></MetalFx>",
    ],
    guidelines: [
      "Never wrap every card button or navbar link in WebGL Metal shaders.",
    ],
    outputFormat:
      "Lazy-loaded MetalFx client wrapper with static fallback and contrast verification.",
  },
  {
    slug: "distortion-waves-fx",
    logoKey: "distortion-waves-fx",
    name: "Distortion Waves — View Transitions",
    description:
      "Drives fluid chromatic wave transitions (`distortion-waves`) across mode switches, workspace launches, and media reveals in React, React Native, and SwiftUI.",
    category: "Web & Frontend",
    uses: [
      "Trigger `DistortionWave` transitions when switching major workspace modes or launching full-screen previews",
      "Time wave duration crisply (`280ms-450ms`) so navigation never feels blocked or sluggish",
      "Replace wave shader immediately with a 150ms crossfade under `prefers-reduced-motion`",
    ],
    platforms: ["Claude Code", "Cursor", "Codex", "Universal"],
    tags: ["distortion-waves", "libraries-dev", "page-transition", "shader", "motion"],
    targetAgent: "Claude Code",
    isFeatured: false,
    isTrending: true,
    isRecent: false,
    popularityRank: 95,
    purpose:
      "Turn coarse hard cuts between major canvases or presentation views into fluid wave transitions while staying snappy and non-blocking.",
    triggers: [
      "When animating major canvas swaps, launch reveals, or full-panel transitions with `distortion-waves`",
      "When coordinating cross-platform view transitions across web and SwiftUI",
    ],
    instructions: [
      "Use `DistortionWave` exclusively on coarse view transitions, never on small buttons or frequent list hovers.",
      "Allow user pointer/click events immediately upon transition completion without artificial input locks.",
    ],
    workflows: [
      "Mount `DistortionWave` around major panel container keys.",
      "Bind duration under 420ms with ease-out decay.",
      "Provide instant reduced-motion fade fallback.",
    ],
    examples: [
      "<DistortionWave triggerKey={activeMode}><WorkspaceCanvas /></DistortionWave>",
    ],
    guidelines: [
      "Never block keyboard focus or scroll restoration during wave decay.",
    ],
    outputFormat:
      "Triggered DistortionWave transition wrapper with reduced-motion fallback.",
  },
  {
    slug: "bot-avatars-fx",
    logoKey: "bot-avatars-fx",
    name: "Bot Avatars — Living Agent Personas",
    description:
      "Renders expressive, lightweight animated AI agent avatars (`bot-avatars`) with distinct idle, listening, thinking, and replying micro-expressions.",
    category: "Web & Frontend",
    uses: [
      "Give multi-agent rosters, chat headers, and assistant badges unmistakable character with `BotAvatar`",
      "Tie avatar state (`idle`, `thinking`, `speaking`, `success`) directly to live request status",
      "Keep vector SVG pupils and rings crisp from `24px` compact badges up to `96px` headers",
    ],
    platforms: ["Claude Code", "Cursor", "ChatGPT", "Claude", "Universal"],
    tags: ["bot-avatars", "libraries-dev", "avatar", "agent-ui", "svg"],
    targetAgent: "Claude Code",
    isFeatured: false,
    isTrending: true,
    isRecent: false,
    popularityRank: 94,
    purpose:
      "Replace static generic robot icons in assistant interfaces with compact, state-aware vector avatars that communicate live responsiveness.",
    triggers: [
      "When building AI chat avatars, subagent roster cards, or assistant identity headers",
      "When installing `bot-avatars` in React or SwiftUI interfaces",
    ],
    instructions: [
      "Sync `BotAvatar` expression state (`idle`, `working`, `listening`, `alert`) cleanly with live agent execution.",
      "Pair visual avatars with text role labels for screen-reader clarity.",
    ],
    workflows: [
      "Pick color seed matching the agent tier or palette.",
      "Bind state transitions cleanly with zero layout reflow.",
      "Pause micro-blinks when tab is hidden (`visibilitychange`).",
    ],
    examples: [
      "<BotAvatar state={isStreaming ? 'working' : 'idle'} size={36} accent=\"#EA580C\" />",
    ],
    guidelines: [
      "Keep avatar motion calm while user is reading dense code blocks.",
    ],
    outputFormat:
      "Configured `BotAvatar` component bound to streaming status and palette tokens.",
  },
  {
    slug: "voice-glow-fx",
    logoKey: "voice-glow-fx",
    name: "Voice Glow — Audio-Reactive Dictation Beam",
    description:
      "Streams real-time Web Audio microphone amplitude into a glowing directional voice bar (`voice-glow` / `VoiceBeam`) for AI dictation and voice prompt input.",
    category: "Web & Frontend",
    uses: [
      "Mount `VoiceBeam` inside voice-to-prompt composers and hands-free studio command bars",
      "Normalize microphone frequency bins cleanly with smooth attack/release damping",
      "Always show clear mic-permission prompt, mute toggle, and static fallback bar when idle",
    ],
    platforms: ["Claude Code", "Cursor", "ChatGPT", "Universal"],
    tags: ["voice-glow", "libraries-dev", "microphone", "audio-reactive", "voice-ui"],
    targetAgent: "Claude Code",
    isFeatured: false,
    isTrending: false,
    isRecent: true,
    popularityRank: 94,
    purpose:
      "Provide immediate visual confirmation that voice input is actively capturing speech without harsh flashing waveforms.",
    triggers: [
      "When adding voice dictation feedback to AI prompt bars or conversational drawers",
      "When pairing Web Audio `AnalyserNode` levels with `VoiceBeam`",
    ],
    instructions: [
      "Request microphone access strictly after explicit user click, never on page load.",
      "Smooth raw RMS/FFT amplitude values using exponential moving average to avoid jitter.",
      "Cleanly stop `MediaStream` tracks and `AudioContext` on unmount or stop.",
    ],
    workflows: [
      "Wire push-to-talk or toggle button -> acquire audio stream -> feed normalized level (0..1) into `VoiceBeam`.",
      "Render clear stop button and transcript preview alongside the beam.",
      "Release audio hardware resources immediately when dictation ends.",
    ],
    examples: [
      "<VoiceBeam active={isRecording} level={smoothedMicLevel} color=\"#EA580C\" />",
    ],
    guidelines: [
      "Always display visible recording indicator and one-tap stop control.",
    ],
    outputFormat:
      "Audio-reactive `VoiceBeam` hook + UI component with safe MediaStream teardown.",
  },
  {
    slug: "img-fx-loader",
    logoKey: "img-fx-loader",
    name: "Img Fx — AI Generation Reveal",
    description:
      "Turns blank image generation wait states into progressive shimmer-to-sharp reveals (`img-fx` / `ImageGeneration`) that preserve exact aspect ratios cleanly.",
    category: "Web & Frontend",
    uses: [
      "Render locked-aspect-ratio (`16:9`, `1:1`, `9:16`) generation canvases while diffusion or SVG assets stream in",
      "Dissolve smoothly from ambient particle veil into the finished asset upon `onLoad`",
      "Eliminate vertical layout shifts when multi-card asset grids resolve asynchronously",
    ],
    platforms: ["Claude Code", "Cursor", "ChatGPT", "Universal"],
    tags: ["img-fx", "libraries-dev", "image-generation", "loading", "aspect-ratio"],
    targetAgent: "Claude Code",
    isFeatured: false,
    isTrending: false,
    isRecent: true,
    popularityRank: 93,
    purpose:
      "Give AI image tools and asset previews a tactile generation reveal that locks container dimensions from frame zero.",
    triggers: [
      "When building image/thumbnail generation views, cover art tools, or async media galleries",
      "When replacing jarring blank boxes with smooth `ImageGeneration` reveals",
    ],
    instructions: [
      "Set explicit `aspectRatio` on every `ImageGeneration` container before image URLs arrive.",
      "Transition immediately to decoded image when `complete` flips true.",
      "Include retry button and descriptive error caption if generation fails.",
    ],
    workflows: [
      "Lock card frame aspect ratio.",
      "Bind generation progress / status (`pending`, `rendering`, `ready`, `error`).",
      "Crossfade reveal once browser decodes pixels cleanly.",
    ],
    examples: [
      "<ImageGeneration status={status} src={imageUrl} aspectRatio=\"16/9\" alt={prompt} />",
    ],
    guidelines: [
      "Never leave `alt` empty on generated artwork; bind concise prompt context.",
    ],
    outputFormat:
      "Aspect-locked `ImageGeneration` component with complete pending, ready, and error states.",
  },
  {
    slug: "voice-ring-fx",
    logoKey: "voice-ring-fx",
    name: "Voice Ring — Reactive Radial Halo",
    description:
      "Surrounds full-screen voice assistants and call controls with a harmonic radial light ring (`voice-ring` / `VoiceRing`) across React and SwiftUI.",
    category: "Web & Frontend",
    uses: [
      "Animate circular voice-mode hubs with distinct `listening`, `thinking`, and `speaking` radial harmonics",
      "Combine smooth frequency modulation with centered action controls (mute, interrupt, end)",
      "Support high-DPI retina crispness with fixed outer bounding box so surrounding text stays still",
    ],
    platforms: ["Claude Code", "Cursor", "Universal"],
    tags: ["voice-ring", "libraries-dev", "voice-assistant", "radial-ui", "swiftui"],
    targetAgent: "Claude Code",
    isFeatured: false,
    isTrending: false,
    isRecent: true,
    popularityRank: 93,
    purpose:
      "Anchor ambient conversational voice interfaces with a calm, legible radial aura that distinguishes user speech from AI speech.",
    triggers: [
      "When designing conversational voice-mode overlays or live audio copilots",
      "When distinguishing turn-taking state radially without text walls",
    ],
    instructions: [
      "Use distinct visual rhythms for `listening` vs `speaking` so turn-taking is unmistakable.",
      "Never let outer ring glow expand clickable hit boxes beyond their visual controls.",
    ],
    workflows: [
      "Bind microphone input amplitude during listening and TTS playback envelope during speaking.",
      "Place accessible Mute and End buttons cleanly below the ring.",
      "Provide live closed-caption transcript strip for accessibility.",
    ],
    examples: [
      "<VoiceRing mode={turnState} amplitude={audioRms} size={220} />",
    ],
    guidelines: [
      "Always pair ambient voice rings with keyboard shortcuts and text transcript toggle.",
    ],
    outputFormat:
      "Turn-aware `VoiceRing` overlay with accessible controls and caption strip.",
  },
  {
    slug: "magnetic-ui-kit",
    logoKey: "magnetic-ui-kit",
    name: "Magnetic UI — On-Device Magnet Kit",
    description:
      "Integrates Libraries.dev's on-device `MagnetKit` + `Magnet.mfxl` CoreMotion magnetometer model for spatial magnetic proximity bends and touchless air-tap triggers on iOS.",
    category: "Mobile & Cross-Platform",
    uses: [
      "Detect near-field magnetic shifts via iPhone magnetometer without cloud calls or camera permissions",
      "Bend `MetalFx` highlights or magnetic card layers smoothly toward detected spatial flux direction",
      "Configure dead-zone calibration and touch fallback so controls work identically without magnetic accessories",
    ],
    platforms: ["Claude Code", "Cursor", "Universal"],
    tags: ["magnetic-ui", "libraries-dev", "swiftui", "coremotion", "on-device-ml"],
    targetAgent: "Claude Code",
    isFeatured: false,
    isTrending: false,
    isRecent: true,
    popularityRank: 92,
    purpose:
      "Enable novel tactile iOS interactions driven locally by CoreMotion magnetometer readings while keeping standard tap gestures primary.",
    triggers: [
      "When building SwiftUI spatial interactions with `MagnetKit` and `Magnet.mfxl`",
      "When binding `MetalFx(source: .magnet)` or touchless air-tap gestures in iOS apps",
    ],
    instructions: [
      "Run sensor calibration baseline on activation and filter geomagnetic background drift.",
      "Ensure every gesture triggered via `MagnetKit` has an identical visible tap alternative.",
      "Bundle `Magnet.mfxl` strictly locally—zero external telemetry or network transmission.",
    ],
    workflows: [
      "Add `MagnetKit` Swift package dependency and load `Magnet.mfxl` on active screen appear.",
      "Clamp offset vectors smoothly inside safe spring bounds.",
      "Pause magnetometer polling on app backgrounding to preserve battery.",
    ],
    examples: [
      "MetalFx(variant: .circle, source: .magnet) { Image(systemName: \"arrow.right\") }",
    ],
    guidelines: [
      "Must remain purely additive over standard VoiceOver and tap interactions.",
    ],
    outputFormat:
      "SwiftUI `MagnetKit` integration wrapper with calibration smoothing and battery-safe lifecycle.",
  },
  {
    slug: "voice-position-kit",
    logoKey: "voice-position-kit",
    name: "Voice Position — Stereo Direction Model",
    description:
      "Uses `VoicePositionKit` + `VoicePosition.mfxl` on iPhone stereo microphones to infer speaker azimuth locally and orient directional UI rings toward the active speaker.",
    category: "Mobile & Cross-Platform",
    uses: [
      "Estimate left/center/right voice origin completely on-device using stereo microphone phase/energy cues",
      "Point speaker indicators, ambient halos, or meeting note attributions cleanly toward the detected direction",
      "Handle noisy rooms via confidence thresholding and graceful fallback to neutral omnidirectional UI",
    ],
    platforms: ["Claude Code", "Cursor", "Universal"],
    tags: ["voice-position", "libraries-dev", "swiftui", "audio-ml", "on-device-ml"],
    targetAgent: "Claude Code",
    isFeatured: false,
    isTrending: false,
    isRecent: true,
    popularityRank: 92,
    purpose:
      "Power spatially aware iOS voice interfaces that respond visually to where someone is speaking from without streaming audio off-device.",
    triggers: [
      "When using `VoicePositionKit` and `VoicePosition.mfxl` in iOS stereo mic apps",
      "When driving directional halos or multi-speaker directional attribution locally",
    ],
    instructions: [
      "Smooth predicted azimuth angle and ignore low-confidence frames below SNR threshold.",
      "Explain stereo microphone usage clearly in `NSMicrophoneUsageDescription`.",
    ],
    workflows: [
      "Configure AVAudioSession for stereo dual-mic capture where hardware supports it.",
      "Feed frame buffers to `VoicePositionKit` and read smoothed angle (-90deg to +90deg).",
      "Fall back gracefully to centered mode on mono Bluetooth headsets.",
    ],
    examples: [
      "Rotate ambient `VoiceRing` glow offset smoothly toward `positionModel.smoothedAzimuth`.",
    ],
    guidelines: [
      "All inference executes on-device; never upload raw room audio.",
    ],
    outputFormat:
      "SwiftUI `VoicePositionKit` session handler with mono-headset fallback and angle smoothing.",
  },
  {
    slug: "mood-recognition-kit",
    logoKey: "mood-recognition-kit",
    name: "Mood Recognition — On-Device UX Friction Model",
    description:
      "Runs Libraries.dev's lightweight `MoodRecognition.json` model locally in the browser to spot hesitation, confusion, or rage-click patterns and surface calm inline help.",
    category: "Web & Frontend",
    uses: [
      "Classify interaction cadence (`focused`, `exploring`, `hesitating`, `frustrated`) from local pointer, scroll, and typing signals",
      "Offer subtle non-intrusive assistance (shortcuts hint or quick reset) only when sustained friction appears",
      "Guarantee 100% client-side execution with zero tracking pixels or behavior data leaving the user's browser",
    ],
    platforms: ["Claude Code", "Cursor", "Codex", "ChatGPT", "Universal"],
    tags: ["mood-recognition", "libraries-dev", "on-device-ml", "ux-friction", "react"],
    targetAgent: "Claude Code",
    isFeatured: false,
    isTrending: false,
    isRecent: true,
    popularityRank: 93,
    purpose:
      "Turn passive UI telemetry patterns like rapid erratic back-scrolling or repeated dead clicks into privacy-preserving local triggers for helpful micro-guidance.",
    triggers: [
      "When adding adaptive inline hints, contextual command palettes, or gentle onboarding rescue triggered by friction",
      "When wiring `MoodRecognition.json` locally in React with privacy guarantees",
    ],
    instructions: [
      "Compute features strictly in memory on sliding windows; never store raw keystrokes or send interaction logs to external analytics.",
      "Show adaptive help subtly as a dismissible hint chip—never hijack focus with intrusive popups.",
      "Cooldown for several minutes after dismissal so users never feel nagged.",
    ],
    workflows: [
      "Sample passive pointer velocity, repeated click clusters, and scroll reversals at low frequency.",
      "Evaluate `MoodRecognition.json` weights locally in browser.",
      "Expose gentle contextual help slot with one-click dismiss memory.",
    ],
    examples: [
      "Detected repeated failed submit -> inline non-blocking hint suggesting keyboard shortcut & field fix.",
    ],
    guidelines: [
      "Strict zero-cloud privacy: raw input timing stays strictly in browser RAM.",
    ],
    outputFormat:
      "React hook wrapping `MoodRecognition.json` with cooldown memory and dismissible hint slot.",
  },
];
