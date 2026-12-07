import type { CuratedSkillSeed } from "./top50-seeds.ts";

/**
 * Explainer-video & motion-graphics production skills inspired by the top
 * open-source MIT / Apache-2.0 repositories on https://github.com/topics/explainer-video,
 * authored canonically and cleanly for Skillwick.
 */
export const EXPLAINER_TOPIC_SKILL_SEEDS: CuratedSkillSeed[] = [
  {
    slug: "stickman-multi-style-director",
    logoKey: "stickman-multi-style-director",
    name: "Stickman Multi-Style Video Director",
    description:
      "Turns any plain script or topic into a multi-style animated stickman video for YouTube, Shorts, and TikTok with voiceover synthesis, SFX cues, and caption timing across 18 visual palettes.",
    category: "Video & Shorts",
    uses: [
      "Convert scripts into multi-style stickman videos across chalkboard, neon, editorial, and blueprint presets",
      "Coordinate beat-synced stickman pose rigs, prop callouts, SFX hits, and burned-in vertical or horizontal captions",
      "Preview script, voice pacing, and visual beat sheets before batch rendering final MP4 deliverables",
    ],
    platforms: ["Claude Code", "Codex", "Claude", "Universal"],
    tags: ["explainer-video", "stickman", "shorts", "voiceover", "captions"],
    targetAgent: "Claude Code",
    popularityRank: 95,
    purpose:
      "Direct complete multi-style stickman explainer videos from a single prompt, managing script breakdown, character pose states, TTS timing, SFX cues, and caption rendering.",
    triggers: [
      "When asked to turn a topic or script into an animated stickman video with voiceover and SFX",
      "When scaling a faceless stickman channel across multiple visual themes for YouTube, Shorts, or Reels",
    ],
    instructions: [
      "Select one of the style presets (Chalkboard, Clean Cream, Dark Blueprint, Marker White, Neon Tech, or Editorial Paper) before generating scenes.",
      "Pause for a clean script and beat-preview sign-off before committing to full multi-scene rendering.",
      "Keep stickman pose transitions purposeful: each narration beat triggers a distinct gesture, prop, or reaction.",
      "Align sound effects only on emphasized visual beats and keep caption lines inside 16:9 or 9:16 mobile safe areas.",
    ],
    workflows: [
      "Analyze the prompt topic, target duration, and aspect ratio (9:16 vertical or 16:9 widescreen).",
      "Draft the spoken script, select the visual preset, and emit a scene-by-scene beat sheet with prop cues.",
      "Synthesize voiceover lines, extract word timestamps, and sync captions + SFX transitions.",
      "Render scenes, inspect keyframe stills for framing defects, and package the final MP4.",
    ],
    examples: [
      "Why focus fades after 20 minutes -> Chalkboard stickman beat sheet + voiceover cues + synced Shorts captions.",
    ],
    guidelines: [
      "Inspired cleanly by MIT-licensed workflows from kaomei/stickman-video-director.",
      "Ensure legible caption contrast and non-overlapping prop placement across aspect ratios.",
    ],
    outputFormat:
      "Style preset config, approved narration script, beat-by-beat stickman pose timeline, SFX timing JSON, and render pipeline command.",
  },
  {
    slug: "art-motion-painter",
    logoKey: "art-motion-painter",
    name: "Art-Style Motion Commentary Engine",
    description:
      "Produces museum-grade painterly animated explainers across 36 art styles and 9 commentary grammars, enforcing a linted shot sheet, fixed 3-6 color palette, and frame-by-frame camera language.",
    category: "Video & Shorts",
    uses: [
      "Lock a single artistic style and disciplined 3-6 swatch palette across every shot of an explainer",
      "Author a linted shot table enforcing 2-6s shots, one continuous concrete metaphor, and under-30% text-heavy frames",
      "Animate fine-art vector/canvas strokes in code with camera push, pull, pan, and narration sync",
    ],
    platforms: ["Claude Code", "Claude", "Cursor", "Universal"],
    tags: ["explainer-video", "art-direction", "storyboard", "canvas", "animation"],
    targetAgent: "Claude Code",
    popularityRank: 94,
    purpose:
      "Combine painterly visual direction, strict storyboard linting, and deterministic code-based animation so educational commentary videos look art-directed rather than slide-based.",
    triggers: [
      "When creating an art-directed explainer video with oil, ink-wash, printmaking, or bespoke painterly styles",
      "When strict shot-sheet discipline, camera grammar, and consistent color harmony are required",
    ],
    instructions: [
      "Lock three decisions before writing scene code: one unified art style, a 3-6 hex color palette, and a consistent character/prop constraint.",
      "Write a complete shot sheet (timecode, subject noun, action verb, camera move, <=8 on-screen words, build method) and validate numeric alignment against narration.",
      "Open the first 3 seconds with a concrete object or hands-in-motion scene rather than a bare title card.",
      "Vary camera composition across adjacent shots while keeping the art style unchanged.",
    ],
    workflows: [
      "Define the art style grammar, locked palette tokens, and unifying visual metaphor for the topic.",
      "Draft and lint the shot sheet for pacing (2-6s per shot), text budget, and spoken-number consistency.",
      "Build modular per-shot code scenes at uniform resolution and FPS with synchronized voice cues.",
      "Capture mid-shot verification frames, inspect framing margins, and concatenate into the master MP4.",
    ],
    examples: [
      "How compound interest shapes a lifetime -> Ink-wash painterly shot sheet + 4-color earthy palette + code-rendered camera pans.",
    ],
    guidelines: [
      "Inspired cleanly by MIT-licensed workflows from alchaincyf/huashu-art-motion.",
      "Never switch art styles mid-film; enforce red-light lint fixes before rendering.",
    ],
    outputFormat:
      "Locked style/palette header, validated shot table, scene animation modules, and frame-check command.",
  },
  {
    slug: "launch-film-frame-director",
    logoKey: "launch-film-frame-director",
    name: "Launch Film & Frame Director",
    description:
      "Directs commercial-grade product launch and explainer films as editable single-file GSAP HTML compositions with beat-synced audio and point-at-frame surgical revision loops.",
    category: "Video & Shorts",
    uses: [
      "Turn a product brief, UI screenshots, and brand identity into a share-worthy GSAP motion launch film",
      "Choreograph typography reveals, camera dolly moves, and UI callouts into a crisp studio timeline",
      "Revise exact seconds or visual elements seamlessly from frame-pinned user feedback",
    ],
    platforms: ["Claude Code", "Cursor", "Claude", "Universal"],
    tags: ["explainer-video", "launch-video", "gsap", "product-demo", "motion-graphics"],
    targetAgent: "Claude Code",
    popularityRank: 92,
    purpose:
      "Design bespoke, editable HTML + GSAP commercial launch and explainer films rendered frame-by-frame in headless Chrome with frame-level inspection and surgical refinement.",
    triggers: [
      "When asked to make a commercial product launch video, SaaS teaser, or editable GSAP HTML motion film",
      "When the user wants to point at a specific frame timestamp and revise exact motion or styling",
    ],
    instructions: [
      "Choose a motion language tailored uniquely to the product rather than generic slide fade-ins.",
      "Structure the timeline in clean modular GSAP beats with explicit easing, overlap offsets, and crisp typographic hierarchy.",
      "Support frame-pinned inspection so specific timestamps can be paused, audited, and tweaked without breaking surrounding pacing.",
      "Combine product screenshots or live DOM UI components cleanly with dark/light lighting contrast and beat-aligned audio.",
    ],
    workflows: [
      "Define the product hook, target duration (15-60s), brand typography/colors, and core hero visuals.",
      "Write the standalone HTML + GSAP timeline composition with deterministic virtual clock stepping.",
      "Preview keyframes across beat boundaries in headless Chrome and refine pacing based on frame notes.",
      "Encode high-FPS PNG frame captures plus music/voice tracks into an exhibition-grade MP4.",
    ],
    examples: [
      "Developer CLI launch teaser -> 35s kinetic UI showcase in standalone GSAP HTML with frame-accurate frame export.",
    ],
    guidelines: [
      "Inspired cleanly by MIT-licensed patterns from alchaincyf/huashu-motion.",
      "Maintain smooth sub-pixel transforms and legible hierarchy on every rendered frame.",
    ],
    outputFormat:
      "Single-file HTML/GSAP composition spec, beat timing markers, frame audit checklist, and Chrome-to-ffmpeg capture script.",
  },
  {
    slug: "vox-collage-motion-director",
    logoKey: "vox-collage-motion-director",
    name: "Vox Torn-Paper Collage Director",
    description:
      "Builds punchy Vox-style editorial paper-collage explainer and ad videos featuring torn paper edges, masking tape, halftone newsprint, bold flat beat backdrops, and synced voiceover.",
    category: "Video & Shorts",
    uses: [
      "Craft B-roll topic explainers, A-roll talking-head overlays, or C-roll product collage videos",
      "Write authentic cut-out poster image prompts with halftone paper texture, tape accents, and headline type",
      "Animate living collage posters or piece-by-piece cut-out assemblies with narration and captions",
    ],
    platforms: ["Claude Code", "Claude", "ChatGPT", "Universal"],
    tags: ["explainer-video", "vox-style", "collage", "editorial", "motion-graphics"],
    targetAgent: "Claude Code",
    popularityRank: 93,
    purpose:
      "Separate the Vox collage craft cleanly into poster visual DNA (torn paper, cutouts, bold color beats) and rhythmic motion composition so automated collage explainers avoid looking like flat slides.",
    triggers: [
      "When asked for a Vox-style explainer, torn-paper collage animation, or editorial scrapbook ad video",
      "When anchoring real person photos or product shots into dynamic mixed-media collage beats",
    ],
    instructions: [
      "Embed all tactile collage DNA (torn-paper borders, masking tape, halftone screens, newspaper clippings, flat bold backdrop) into each keyframe prompt.",
      "Support three input paths cleanly: pure topic B-roll, talking-head A-roll cutaway mode, and anchored photo/product C-roll mode.",
      "Pair each collage poster beat with tight spoken narration, punchy cut-out display headlines, and driving percussion or pulse SFX.",
      "Normalize beat durations so captions and visual cuts reinforce every thesis shift.",
    ],
    workflows: [
      "Classify input modality (topic B-roll, talking-head A-roll, or photo/product C-roll) and write a beat-indexed script.",
      "Author tactile mixed-media collage keyframe prompts per beat with bold flat color alternation.",
      "Animate poster zoom/cut-out layering, duck background music beneath TTS voiceover, and burn crisp editorial captions.",
      "Review collage beat transitions and render final 16:9 or 9:16 MP4.",
    ],
    examples: [
      "Why airline ticket prices spike on Fridays -> 8-beat Vox paper-collage script, halftone poster prompts, and ffmpeg composite timeline.",
    ],
    guidelines: [
      "Inspired cleanly by MIT-licensed workflows from Alisa0808/vox-director.",
      "Avoid glossy CGI textures inside collage frames; keep paper grains and edges crisp.",
    ],
    outputFormat:
      "Beat-indexed script, per-beat collage poster prompts, motion layering recipe, and voice + caption assembly plan.",
  },
  {
    slug: "procedural-canvas-animator",
    logoKey: "procedural-canvas-animator",
    name: "Procedural Canvas & Beat-Sync Animator",
    description:
      "Creates procedural single-file HTML5 canvas explainer animations across seven curated looks (cut paper, crosshatch ink, riso print, sketchbook, math, pixel, isometric) with beat-mapped music.",
    category: "Video & Shorts",
    uses: [
      "Render custom procedural explainers with deterministic math-driven canvas drawing and zero external heavy frameworks",
      "Match a bespoke look from user references or pick from cut-paper, crosshatch, riso, pixel, or isometric grammar",
      "Run clean intake and Story, Look, and Storyboard check-ins with measured frame-review proofs before export",
    ],
    platforms: ["Claude Code", "Claude", "Cursor", "Universal"],
    tags: ["explainer-video", "canvas", "procedural-animation", "riso", "music-sync"],
    targetAgent: "Claude Code",
    popularityRank: 91,
    purpose:
      "Guide coding agents to compose richly textured procedural HTML5 Canvas animations with story/look/storyboard gates, optional synthesized or beat-mapped audio, and multi-aspect adaptation.",
    triggers: [
      "When creating a procedural canvas short, riso-print/crosshatch explainer, or reference-matched animated piece",
      "When integrating real product screenshots or custom music beats into code-drawn motion",
    ],
    instructions: [
      "Walk through brief intake followed by three focused alignment check-ins: Story arc, Look study, and Storyboard frames.",
      "Use a deterministic frame time parameter (`t`) in pure Canvas drawing routines so any timestamp renders reproducibly.",
      "Include procedural texture passes (paper grain, ink jitter, riso halftone registration offset) instead of flat sterile fills.",
      "Quantize visual cut peaks and camera hits to detected music BPM markers or narration beat timestamps.",
    ],
    workflows: [
      "Run intake: capture core story message, format dimensions, audio source, and reference look.",
      "Establish visual style grammar and validate a single still Look frame before coding full motion.",
      "Implement deterministic Canvas scene graphs synced cleanly to beat timestamps.",
      "Capture multi-frame verification contact sheets across transitions and encode the final MP4.",
    ],
    examples: [
      "History of mechanical keyboards -> Crosshatch-ink canvas animation with synthesized synth score and 16:9 + 9:16 exports.",
    ],
    guidelines: [
      "Inspired cleanly by MIT-licensed architecture from cth9191/animate.",
      "Verify contrast, margins, and zero clipped labels on contact-sheet snapshots before final render.",
    ],
    outputFormat:
      "Look & palette spec, storyboard beat check-in sheet, deterministic canvas render script, and MP4 export command.",
  },
  {
    slug: "local-voice-timing-studio",
    logoKey: "local-voice-timing-studio",
    name: "Local Voice & Whisper Timing Studio",
    description:
      "Coordinates a 100% local explainer and product-demo pipeline pairing Kokoro neural voiceover, Whisper word-level timestamp alignment, and headless canvas rendering with zero cloud API fees.",
    category: "Video & Shorts",
    uses: [
      "Generate crisp local Kokoro voice tracks and extract word-by-word timing via Whisper automatically",
      "Drive kinetic diagrams, screen callouts, and caption highlights on the exact millisecond a word is spoken",
      "Produce multilingual explainer videos and software walkthroughs fully offline on the user machine",
    ],
    platforms: ["Claude Code", "Codex", "Cursor", "Universal"],
    tags: ["explainer-video", "tts", "whisper", "local-first", "captions"],
    targetAgent: "Claude Code",
    popularityRank: 89,
    purpose:
      "Enable private, zero-cost automated explainer video production where narration synthesis, forced word alignment, and frame rendering run locally and deterministically.",
    triggers: [
      "When building a local/offline explainer video pipeline without paid SaaS rendering or cloud voice subscriptions",
      "When word-accurate Whisper narration alignment is needed to drive visual reveals and subtitles",
    ],
    instructions: [
      "Split scripts into natural spoken beats first, then synthesize audio with local Kokoro TTS before locking visual slide durations.",
      "Run Whisper word-level alignment on generated WAV files to capture exact start/end timestamps per emphasized phrase.",
      "Bind diagram steps, cursor highlights, and subtitle word-pills directly to Whisper timestamps—never hardcode guessed seconds.",
      "Provide clean connector hooks for custom media clips, code snippets, and localized subtitle tracks.",
    ],
    workflows: [
      "Author segmented narration text with pronunciation hints for technical acronyms and product names.",
      "Generate local Kokoro WAV narration and extract word-level JSON timestamps with Whisper.",
      "Map timed visual cues into canvas scenes and render synchronized frames.",
      "Mux audio + rendered video via ffmpeg and spot-check audio-to-caption drift.",
    ],
    examples: [
      "Open-source API CLI product tour -> Kokoro voiceover + Whisper word JSON + synced canvas demo MP4.",
    ],
    guidelines: [
      "Inspired cleanly by MIT-licensed local studio architecture from vincentsch/explainroo.",
      "Always derive scene end times from real measured audio duration plus breathing tail padding.",
    ],
    outputFormat:
      "Narration cue script, Whisper alignment schema, canvas cue bindings, and local TTS-to-MP4 pipeline commands.",
  },
  {
    slug: "cinematic-continuous-camera-film",
    logoKey: "cinematic-continuous-camera-film",
    name: "Cinematic Continuous-Camera Film",
    description:
      "Crafts documentary and history explainers as one continuous gliding camera traveling across a curated spatial canvas of archival photos, documents, route maps, stamps, and callout figures.",
    category: "Video & Shorts",
    uses: [
      "Direct documentaries, founder stories, biographies, true crime, and historical explainers in a single camera stage",
      "Synchronize ink stamps, map route animations, document highlights, and large counter numbers to exact voiceover words",
      "Organize licensed archival images, beat timing tables, and memory-safe tiled renders without frame crashes",
    ],
    platforms: ["Claude Code", "Claude", "Universal"],
    tags: ["explainer-video", "documentary", "camera-motion", "storytelling", "maps"],
    targetAgent: "Claude Code",
    popularityRank: 90,
    purpose:
      "Replace disjointed slide cuts with one unified spatial documentary canvas where a single camera glides purposefully between documents, maps, and evidentiary props in sync with narration.",
    triggers: [
      "When asked to create a documentary, founder story, true-crime timeline, or history film with one continuous camera",
      "When combining archival images, document highlights, animated map routes, and sound design from code",
    ],
    instructions: [
      "Place all visual artifacts (photos, papers, route maps, stat cards) onto coordinates within one unified stage so camera pans feel physically grounded.",
      "Build a strict beat table mapping every timed voiceover line to exact camera focus coordinates and trigger timestamps (stamps, underlines, counters).",
      "Verify source licensing for any archival photos or fallback to styled editorial document cards / procedural graphics.",
      "Render still inspection frames at peak transitions and run memory-safe parallel chunked rendering for smooth high-res output.",
    ],
    workflows: [
      "Write timed documentary voiceover lines and assemble verified archival assets or typographic artifacts.",
      "Lay out world coordinates on the continuous 2D/2.5D stage and complete the narration-to-beat cue table.",
      "Compose subtle SFX (paper rustles, projector clicks, ink stamps) + ambient underscore beneath narration.",
      "Audit transition stills and merge tiled video renders with mastered audio into the final film.",
    ],
    examples: [
      "Founding story of a 1990s UNIX lab -> Spatial blueprint stage + gliding camera path + document stamp cues.",
    ],
    guidelines: [
      "Inspired cleanly by MIT-licensed film workflows from Moh4696/cinematic-skill.",
      "Track asset attribution cleanly and avoid abrupt teleport cuts unless motivation dictates a beat break.",
    ],
    outputFormat:
      "Unified stage coordinate map, voiceover beat table, archival cue inventory, and parallel render command.",
  },
  {
    slug: "url-to-explainer-video",
    logoKey: "url-to-explainer-video",
    name: "Docs, URL & Codebase 60s Explainer",
    description:
      "Converts any article, GitHub repository, documentation URL, or codebase into a crisp 60-75 second explainer video in Motion, Illustrated, or 3D style with a frame-pinned browser review UI.",
    category: "Video & Shorts",
    uses: [
      "Turn README files, blog posts, launch announcements, or URLs into structured 1-minute explainers",
      "Switch smoothly between Motion typography, Illustrated storyboard, or 3D style templates across 16:9, 9:16, or 1:1",
      "Generate a frame-pinned HTML inspection sheet so users verify pacing before final encoding",
    ],
    platforms: ["Claude Code", "Cursor", "Claude", "Universal"],
    tags: ["explainer-video", "documentation", "codebase", "shorts", "review-ui"],
    targetAgent: "Claude Code",
    popularityRank: 88,
    purpose:
      "Condense dense technical docs, articles, or repositories into disciplined 60-75 second visual explainers with tight narrative editing, synchronized captions, and fast visual review.",
    triggers: [
      "When asked to turn a URL, GitHub repo, blog post, or codebase architecture into a 1-minute explainer video",
      "When needing fast 16:9, 9:16, or 1:1 explainer renders alongside a scannable browser review contact sheet",
    ],
    instructions: [
      "Distill source documentation aggressively down to 1 core problem, 1 mechanism walkthrough, and 1 payoff (~130-165 words for 60-75s; hard cap at 120s).",
      "Let users pick or default between Motion (clean kinetic vector), Illustrated (editorial artwork), or 3D visual tracks.",
      "Output structured scene scripts (`script.md`), organized `media/` and `graphics/` folders, and versioned renders (`renders/<slug>-vN.mp4`).",
      "Build an interactive frame-pinned browser review page sampling every scene boundary before handing off the MP4.",
    ],
    workflows: [
      "Ingest URL, doc, or repo tree and distill the 4-beat 60-second explainer arc.",
      "Select visual style track (Motion / Illustrated / 3D) and aspect ratio (`16:9`, `9:16`, or `1:1`).",
      "Author scene visuals, optional TTS narration, and synced subtitles, then render candidate frames.",
      "Publish browser contact-sheet review page and encode final MP4 with clean share-size option.",
    ],
    examples: [
      "Next.js caching architecture doc -> 65s Motion-style 16:9 explainer + browser review grid + captioned MP4.",
    ],
    guidelines: [
      "Inspired cleanly by MIT-licensed workflows from petergyang/video-explainer.",
      "Never dump raw doc bullet paragraphs onto frames; visualize relationships and data flows.",
    ],
    outputFormat:
      "Distilled 60s `script.md`, scene graphics manifest, browser frame-review HTML, and rendered MP4 spec.",
  },
  {
    slug: "agent-roughcut-motion-editor",
    logoKey: "agent-roughcut-motion-editor",
    name: "Agent Rough-Cut & Motion Editor",
    description:
      "Equips coding agents to rough-cut raw footage, trim silences, composite kinetic callout overlays, mix voiceover and background audio, and deliver a checked MP4 editable on a canvas.",
    category: "Video & Shorts",
    uses: [
      "Automate rough cuts, dead-air trimming, and jump-cut tightening directly from agent shell workflows",
      "Layer custom lower-thirds, kinetic B-roll cards, narration, and burned-in captions over real video clips",
      "Validate finished MP4 streams for audio peaks, codec compatibility, and canvas-editable timeline state",
    ],
    platforms: ["Claude Code", "Codex", "Cursor", "Universal"],
    tags: ["video-editing", "explainer-video", "ffmpeg", "motion-graphics", "captions"],
    targetAgent: "Claude Code",
    popularityRank: 87,
    purpose:
      "Turn coding agents into full local video post-production studios combining footage editing, motion-graphics compositing, audio normalization, and automated QA verification.",
    triggers: [
      "When asked to edit raw recorded clips, combine A-roll footage with motion graphics, and export a checked MP4",
      "When automating CapCut/Premiere-style rough cuts and explainer overlays directly in code",
    ],
    instructions: [
      "Inspect input media streams with `ffprobe` first (resolution, FPS, audio sample rate, codec) before assembling filter graphs.",
      "Trim long silences and tighten pacing while preserving natural vocal breath cadence so cuts never feel robotic.",
      "Composite programmatic motion graphics (title hooks, stat cards, arrow callouts) with matching frame rates and clean alpha blending.",
      "Run automated loudness normalization (-14 LUFS social / -16 LUFS web) and verify zero black frames or audio desync on output.",
    ],
    workflows: [
      "Probe source footage streams, transcribe spoken segments, and compute keep/cut edit decision intervals.",
      "Generate motion overlay plates (hooks, diagrams, lower thirds) and word-timed subtitle tracks.",
      "Assemble deterministic ffmpeg filtergraph with ducked music bed and loudness normalization.",
      "Audit duration, peak audio levels, and sampled keyframes before delivering final MP4 and edit project JSON.",
    ],
    examples: [
      "Raw 8-minute webcam feature demo -> Tight 90s edited walkthrough with animated step callouts and captions.",
    ],
    guidelines: [
      "Inspired cleanly by MIT-licensed agent video studio patterns from Orkas-AI/Orkas-VideoStudio.",
      "Preserve original source files non-destructively and log every edit cut point.",
    ],
    outputFormat:
      "Edit decision list (EDL JSON), overlay composite specs, loudness-normalized ffmpeg script, and QA check output.",
  },
  {
    slug: "progressive-stroke-whiteboard",
    logoKey: "progressive-stroke-whiteboard",
    name: "Progressive-Stroke Whiteboard Explainer",
    description:
      "Separates true pen-tip-following progressive stroke whiteboard stories from SVG/GSAP conceptual diagrams, supporting dual-island side-by-side comparisons and synchronized narration.",
    category: "Video & Shorts",
    uses: [
      "Draw authentic ink-by-ink whiteboard stroke stories where the nib traces paths onto a shared canvas",
      "Build dual-semantic-island comparison diagrams ('old vs new', 'myth vs reality') via structured SVG + GSAP",
      "Produce pure image/video prompt packages OR end-to-end timed MP4 explainers with SRT subtitles",
    ],
    platforms: ["Claude Code", "Codex", "Claude", "Universal"],
    tags: ["whiteboard", "hand-drawn", "explainer-video", "svg", "gsap"],
    targetAgent: "Claude Code",
    popularityRank: 88,
    purpose:
      "Deliver honest, unconfused hand-drawn whiteboard explainers by routing explicitly between real progressive ink-stroke animation and programmatic SVG/GSAP concept flows.",
    triggers: [
      "When asked for a 'draw-as-you-talk' whiteboard video, progressive pen-stroke story, or dual-panel comparison diagram",
      "When turning an SRT script or knowledge summary into a clean hand-drawn explainer sequence",
    ],
    instructions: [
      "Explicitly route the request to Track A (continuous progressive canvas ink strokes) OR Track B (SVG/HTML/GSAP process cards & diagrams); never fake progressive stroke drawing as basic card slides.",
      "For dual-island comparisons, compose Left vs Right canvases with clear visual contrast and sequential focal spotlights.",
      "Validate a 10-15 second sample clip first to lock character stroke weight, handwriting clarity, and subtitle positioning.",
      "Preserve user audio/SRT tracks verbatim during revisions so unrelated scenes stay untouched.",
    ],
    workflows: [
      "Classify request into Prompt-Only mode, 15s Sample check, or Full Video delivery and pick Track A (Stroke) vs Track B (Diagram).",
      "Plan left/right canvas regions, progressive draw order, or SVG diagram node states against SRT timing.",
      "Render the representative preview segment and audit nib path smoothness and label legibility.",
      "Complete full timeline rendering, subtitle burn-in, and editable project archival.",
    ],
    examples: [
      "Sync vs Async Programming whiteboard lesson -> Dual-island SVG/GSAP progressive reveal synced to SRT timeline.",
    ],
    guidelines: [
      "Inspired cleanly by Apache-2.0 licensed dual-route architecture from hi-nikola/hand-drawn-explainer-video-nikola.",
      "Report honest rendering capabilities and verify sample frames before full output.",
    ],
    outputFormat:
      "Route selection decision (Stroke vs Programmatic), canvas layout blueprint, SRT timing bindings, and sample QA check.",
  },
  {
    slug: "html-gsap-shutter-explainer",
    logoKey: "html-gsap-shutter-explainer",
    name: "HTML-to-MP4 Shutter-Blur Explainer",
    description:
      "Generates deterministic HTML/CSS/GSAP explainer videos rendered at up to 4K60 via Playwright with optical shutter motion blur, word-level hard captions, and matching 9:16 or 16:9 covers.",
    category: "Video & Shorts",
    uses: [
      "Pick or blend across 23 curated visual styles (minimalist, data editorial, cyber, cinema, brand) and 40+ GSAP motion verbs",
      "Render smooth optical shutter motion blur and deterministic frame timing directly from offline HTML + Playwright",
      "Auto-generate eye-catching horizontal (16:9) and vertical cover thumbnails plus QC verification checkpoints",
    ],
    platforms: ["Claude Code", "Claude", "Cursor", "Universal"],
    tags: ["explainer-video", "html-video", "gsap", "playwright", "motion-graphics"],
    targetAgent: "Claude Code",
    popularityRank: 89,
    purpose:
      "Turn HTML + GSAP into a self-contained deterministic explainer renderer free of heavy bundler setup, combining rich style templates, optical motion-blur sub-sampling, and cover generation.",
    triggers: [
      "When building templated data, cyber, minimalist, or brand explainers directly in HTML/CSS/GSAP",
      "When wanting 60fps shutter motion blur, word-synced hard captions, and matching video cover posters",
    ],
    instructions: [
      "Match the topic domain to a cohesive style family and curate transitions from structured motion verbs rather than ad-hoc keyframes.",
      "Drive animations cleanly through GSAP global timeline `progress` stepping so Playwright frame capture guarantees zero audio/video drift.",
      "Keep clean checkpoint confirmations (script outline, style pick, cover preview, render tier) without surprising slow full renders.",
      "Support optical multi-subframe shutter blur and checkpoint resume for fast high-res iteration.",
    ],
    workflows: [
      "Distill topic script, generate word-timed narration segments, and select a matching style preset from the catalog.",
      "Assemble standalone HTML/CSS/GSAP scenes wired cleanly to deterministic timeline seek controls.",
      "Render paired cover thumbnail and verify scene alignment through fast preview frames.",
      "Capture frames (with optional shutter blur), mux voiceover + word captions, and finalize MP4.",
    ],
    examples: [
      "SaaS pricing psychology breakdown -> Minimalist Data HTML+GSAP deck with 60fps shutter blur + vertical Shorts cover.",
    ],
    guidelines: [
      "Inspired cleanly by MIT-licensed zero-Remotion renderer patterns from OneMoh/html-explainer.",
      "Keep all fonts, SVG assets, and script paths self-contained and offline-ready.",
    ],
    outputFormat:
      "Style preset selection, word-timed timeline config, standalone GSAP seekable HTML scene spec, and cover prompt/layout.",
  },
  {
    slug: "manim-kinetic-theorem-studio",
    logoKey: "manim-kinetic-theorem-studio",
    name: "Manim & Kinetic Type Motion Studio",
    description:
      "Combines 3Blue1Brown-style Manim mathematical animations with punchy kinetic typography hooks, animated data charts, and a strict render-frame-and-inspect verification loop.",
    category: "Video & Shorts",
    uses: [
      "Animate equations, geometric proofs, neural-network transforms, and data curves cleanly with Manim",
      "Layer kinetic typography hooks, metric callouts, and safe-zone lower thirds for TikTok, Reels, and YouTube",
      "Enforce a deliver-and-verify loop (freeze frame, contact sheet, stream probe) on every visual artifact",
    ],
    platforms: ["Claude Code", "Cursor", "Claude", "Universal"],
    tags: ["manim", "kinetic-typography", "data-viz", "explainer-video", "education"],
    targetAgent: "Claude Code",
    popularityRank: 90,
    purpose:
      "Encode studio-grade motion craft across Manim math visualizations, kinetic type timing/easing, and safe-area framing backed by automated visual inspection checks.",
    triggers: [
      "When visualizing math, physics, algorithms, ML concepts in Manim alongside crisp kinetic typography",
      "When building animated infographics, chart reveals, or modular TikTok/Reels motion hooks",
    ],
    instructions: [
      "Use Manim `TransformMatchingTex`, smooth camera frame zooms, and color-coded equation variables to show algebraic intuition step by step.",
      "Pair mathematical or data scenes with disciplined kinetic typography timing (punchy overshoot/ease-out entries, clean hold frames for reading).",
      "Respect 9:16 or 16:9 safe margins rigorously so captions, axes, and corner badges never clip.",
      "Execute a deliver-and-verify loop after rendering: extract keyframe PNGs and audit a tiled contact sheet before delivery.",
    ],
    workflows: [
      "Break concept down into visual Intuition Hook -> Equation/Data Transform -> Concrete Numerical Insight.",
      "Write Manim Scene classes or kinetic typography layers with synchronized beat markers and color tokens.",
      "Render preview frames + tiled contact sheet to verify spacing, LaTeX crispness, and transition easing.",
      "Compile full high-bitrate MP4 with narration timing and subtitle burn-in.",
    ],
    examples: [
      "Softmax attention intuition in 60s -> Manim matrix heatmaps + kinetic type hook + verified contact sheet.",
    ],
    guidelines: [
      "Inspired cleanly by MIT-licensed open motion skill packs from iart-ai/motion-skills.",
      "Never return uninspected renders; always check axis labels and equation overlaps via snapshot stills.",
    ],
    outputFormat:
      "Modular Manim/kinetic scene code, easing & color tokens, frame contact-sheet check script, and render command.",
  },
];
