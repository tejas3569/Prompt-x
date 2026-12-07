import type { CuratedSkillSeed } from "./top50-seeds.ts";

/**
 * Individual code-rendered vertical animation skills inspired by the MIT-licensed
 * specifications at https://github.com/artemnovitckii/claude-animation-skills
 * (Copyright (c) 2026 Artem Novitckii), structured canonically for Skillwick.
 */
export const ANIMATION_SKILL_SEEDS: CuratedSkillSeed[] = [
  {
    slug: "exploded-device-breakdown",
    logoKey: "exploded-device-breakdown",
    name: "3D Exploded Teardown Reel",
    description:
      "Builds a 3D exploded-view vertical teardown reel where a device floats against a dark studio backdrop, separates layer by layer, and draws thin leader lines to mono callouts.",
    category: "Video & Shorts",
    uses: [
      "Turn phone or hardware teardowns into animated 3D exploded-view vertical reels",
      "Separate glass, display, chassis, logic board, battery, and rear shell with smooth camera orbit",
      "Attach clean 01-06 leader lines and readable safe-margin labels for mobile playback",
    ],
    platforms: ["Claude Code", "Cursor", "Claude", "Universal"],
    tags: ["video", "3d-animation", "threejs", "exploded-view", "hardware"],
    targetAgent: "Claude Code",
    popularityRank: 91,
    purpose:
      "Generate clean JSON specifications and Three.js/WebGL scene scripts for vertical 9:16 exploded hardware breakdown animations with safe-zone label verification.",
    triggers: [
      "When asked to animate a 3D exploded view, device teardown, or 'what is inside' hardware reel",
      "When scripting layered 3D component separation with leader-line technical labels",
    ],
    instructions: [
      "Organize the breakdown strictly into six stacked layers from top to bottom (cover glass, display, frame, logic board, battery, back shell).",
      "Format each label cleanly as [Part Name, short spec or humorous note] keeping text concise so it stays to the right of the model.",
      "Verify a single-frame snapshot inside Instagram/Shorts 9:16 safe bounds before encoding the full MP4.",
    ],
    workflows: [
      "Collect the six top-to-bottom component labels matching the target product theme.",
      "Author the declarative breakdown.json scene spec with camera ease and dark studio palette tokens.",
      "Render a mid-explosion preview PNG to confirm leader lines never collide with overlays.",
      "Encode final 1080x1920 headless WebGL capture to MP4 cleanly via ffmpeg.",
    ],
    examples: [
      "Phone hardware teardown -> 01 Cover Glass (0.6mm) through 06 Back Glass rendered on dark slate studio backdrop.",
    ],
    guidelines: [
      "Based cleanly on MIT-licensed open skill conventions from artemnovitckii/claude-animation-skills.",
      "Keep all callout labels legible above mobile UI chrome margins.",
    ],
    outputFormat:
      "Breakdown JSON scene config, label alignment check sheet, and local WebGL + ffmpeg render command.",
  },
  {
    slug: "branching-choice-lineart",
    logoKey: "branching-choice-lineart",
    name: "Minimalist Line-Art Branching Reel",
    description:
      "Generates monochrome branching-tree motion graphics where a single glowing dot grows hairline forks on pure black, illuminates the crown tips, and swaps one quiet lowercase line.",
    category: "Video & Shorts",
    uses: [
      "Visualize compounding habits, decisions, and life branches in minimal B&W motion graphics",
      "Animate binary hairline splits from depth 6-10 with soft sparks and pulse rings at the crown",
      "Swap crisp lowercase setup and payoff lines cleanly above the branching tree",
    ],
    platforms: ["Claude Code", "Claude", "ChatGPT", "Universal"],
    tags: ["video", "minimalism", "motion-graphics", "gsap", "habits"],
    targetAgent: "Claude Code",
    popularityRank: 88,
    purpose:
      "Turn short reflective insights about compounding decisions into calm high-contrast monochrome line-art animations rendered deterministically in code.",
    triggers: [
      "When asked for monochrome black-and-white line art reels about choices, habits, or compounding",
      "When building calm lowercase motion graphics centered on branching geometry",
    ],
    instructions: [
      "Split the thought into 1 or 2 quiet lowercase phrases under ~30 characters ending with a full stop.",
      "Keep branching depth between 6 and 10 (9 levels creates 256 lit tips in ~4s).",
      "Expose deterministic seed and light/dark inversion flags without adding noisy emojis or exclamation marks.",
    ],
    workflows: [
      "Craft setup phrase and turning-point phrase ('one choice.' -> 'then the next.').",
      "Write JSON scene config specifying lines, tree depth, seed, and optional light polarity.",
      "Inspect final frame sheet to confirm single-line typography and centered tree framing.",
      "Export crisp vertical MP4 via headless browser + ffmpeg.",
    ],
    examples: [
      "Compounding focus reel -> ['one small habit.', 'everything changes.'] across 9 hairline branching levels.",
    ],
    guidelines: [
      "Preserve restrained lowercase aesthetics; avoid bold hype graphics or cluttered badges.",
      "Attribution preserved cleanly under MIT open specification reference.",
    ],
    outputFormat:
      "Concise setup/payoff line pair, JSON spec parameters, and verified single-line layout check.",
  },
  {
    slug: "animated-growth-chart-reel",
    logoKey: "animated-growth-chart-reel",
    name: "Animated Line-Graph Stat Reel",
    description:
      "Produces crisp vertical line-graph reels where a smooth curve draws itself over time while an oversized numeric metric counts up dynamically synced to the leading dot.",
    category: "Video & Shorts",
    uses: [
      "Turn milestone metrics ('0 to 100K' followers, revenue, users) into self-drawing stat reels",
      "Synchronize numeric count-up interpolation cleanly with the moving tip of the curve",
      "Support light or dark canvas modes, prefix/suffix units, and decimal precision",
    ],
    platforms: ["Claude Code", "Cursor", "ChatGPT", "Universal"],
    tags: ["video", "data-viz", "charts", "gsap", "analytics"],
    targetAgent: "Claude Code",
    popularityRank: 90,
    purpose:
      "Transform verified numerical series into minimalist vertical animated charts ready for Reels, Shorts, and presentations without manual After Effects keyframing.",
    triggers: [
      "When asked for an animated growth chart, line-graph reel, or counting milestone stat video",
      "When turning chronological numbers into sleek minimalist motion graphics",
    ],
    instructions: [
      "Use verified chronological data points oldest-first and clearly label illustrative curves if intermediate points are estimated.",
      "Ensure the oversized readout fits cleanly on one horizontal line above the chart curve.",
      "Match grid labels (up to 12 ticks cleanly spaced) with prefix, suffix, and final target value.",
    ],
    workflows: [
      "Confirm array values, axis labels, prefix/suffix symbols, and final display target.",
      "Write chart spec JSON supporting dark/light theme toggle cleanly.",
      "Render sheet snapshot around final count-up frame to verify number truncation is zero.",
      "Compile smooth MP4 export via GSAP + ffmpeg pipeline.",
    ],
    examples: [
      "Creator milestone reel -> Followers counting from 1.2K to 100,000 across Jan-Sep smooth spline.",
    ],
    guidelines: [
      "Never fabricate real analytics values; flag synthetic placeholder curves transparently.",
    ],
    outputFormat:
      "Validated graph JSON config, axis label cadence notes, and frame check instructions.",
  },
  {
    slug: "cosmos-flatvector-explainer",
    logoKey: "cosmos-flatvector-explainer",
    name: "Flat-Vector Space Explainer Reel",
    description:
      "Creates rich navy-purple cosmic flat-vector explainer shots with twinkling stars, shadowed crescent planets, soft atmosphere glow halos, rounded badges, and bottom captions.",
    category: "Video & Shorts",
    uses: [
      "Visualize astronomical scale comparisons and space questions in vibrant flat-vector 2D",
      "Animate planet entrances with glowing crescents, ring geometry, and bright payoff pills",
      "Time two-part question captions and factual payoff answers in lower-third safe zones",
    ],
    platforms: ["Claude Code", "Claude", "Gemini", "Universal"],
    tags: ["video", "space", "science", "flat-vector", "explainer"],
    targetAgent: "Claude Code",
    popularityRank: 93,
    purpose:
      "Author scientifically accurate cosmic flat-vector explainer reels pairing layered glowing SVG/HTML celestial artwork with crisp GSAP timing.",
    triggers: [
      "When scripting a flat-vector space, planetary scale, or astronomy explainer short",
      "When animating glowing planets, orbital arcs, and rounded scientific callout badges",
    ],
    instructions: [
      "Fact-check all planetary radii, orbital distances, and astronomical comparisons before rendering captions.",
      "Divide copy into at most 3 timed caption lines (setup -> twist -> payoff) plus a short badge pill under 18 characters.",
      "Verify tag pills never overlap planet labels or dark crescents inside the snapshot frame.",
    ],
    workflows: [
      "Draft concise 1-to-3-line cosmic question & verified answer caption set.",
      "Configure JSON spec with badge label, timing beats (0.15s / 1.3s / 2.5s), and hold padding.",
      "Inspect check sheet around peak reveal frame before exporting 1080x1920 video.",
    ],
    examples: [
      "Planetary scale reel -> ['Could every planet fit', 'between Earth and the Moon?', 'At its farthest, yes.'] + tag 'They all fit'.",
    ],
    guidelines: [
      "Keep science claims strictly accurate; avoid misleading visual scales when comparing objects.",
    ],
    outputFormat:
      "Verified astronomy fact summary, JSON scene manifest, and safe-zone sheet checklist.",
  },
  {
    slug: "retro-lowpoly-shorts",
    logoKey: "retro-lowpoly-shorts",
    name: "Retro Low-Poly 3D Shorts",
    description:
      "Directs PS1/N64-style low-poly 3D vertical storytelling reels featuring chunky resolution textures, vertex jitter, warm flat lighting, weather particles, and yellow outlined captions.",
    category: "Video & Shorts",
    uses: [
      "Stage nostalgic retro 3D scenes (train platforms, shops, snow scenes) in Three.js",
      "Apply authentic low-res dithering, vertex snap jitter, and crisp yellow black-outlined subtitles",
      "Coordinate expressive low-poly props, signage swaps, and emotional beat timing",
    ],
    platforms: ["Claude Code", "Cursor", "Claude", "Universal"],
    tags: ["video", "low-poly", "retro-3d", "threejs", "storytelling"],
    targetAgent: "Claude Code",
    popularityRank: 87,
    purpose:
      "Deliver atmospheric retro-console 3D vertical shorts built procedurally in WebGL with authentic vertex wobble, pixel signage, and restrained emotional storytelling.",
    triggers: [
      "When asked for PS1/N64 retro low-poly 3D animated Shorts",
      "When storytelling needs quiet two-beat captions over moody stylized 3D dioramas",
    ],
    instructions: [
      "Keep captions lowercase with zero trailing punctuation in classic yellow with thin black outline.",
      "Check historical/real-world facts for true-story dioramas (station names, years, dates).",
      "Keep pixel signage short so pixel fonts remain crisp inside vertical mobile framing.",
    ],
    workflows: [
      "Define setup caption (0.3s), payoff caption (2.6s), station/prop labels, and weather flag.",
      "Build JSON diorama spec for Three.js + GSAP headless WebGL capture.",
      "Run `--snap 3.0` frame check to verify foreground character & captions sit inside safe margins.",
    ],
    examples: [
      "Loyal platform story -> ['he waited every day', 'for almost 10 years'] with retro SHIBUYA station signage and falling snow.",
    ],
    guidelines: [
      "Verify factual names and timelines accurately before staging historical tributes.",
    ],
    outputFormat:
      "Diorama JSON spec, retro shader/caption settings, and WebGL snapshot verification steps.",
  },
  {
    slug: "animated-3d-map-route",
    logoKey: "animated-3d-map-route",
    name: "3D City Route & ETA Map Reel",
    description:
      "Animates a clean white 3D extruded city map with parks and water where a colored path draws smoothly from origin to destination, trailed by a camera flight, bouncing pin, and live ETA card.",
    category: "Video & Shorts",
    uses: [
      "Animate clean 3D 'Point A to Point B' commute, delivery, travel, or race routes",
      "Track the drawing path smoothly with an elevated camera that pulls back on arrival",
      "Display live ETA countdown cards, custom street labels, and bouncing destination pins",
    ],
    platforms: ["Claude Code", "Cursor", "ChatGPT", "Universal"],
    tags: ["video", "3d-maps", "route-animation", "threejs", "travel"],
    targetAgent: "Claude Code",
    popularityRank: 92,
    purpose:
      "Build polished vertical 3D city navigation reels with custom neighborhoods, distance/time estimation, color theming, and uncluttered HUD telemetry cards.",
    triggers: [
      "When asked for an animated 3D map route, 'A to B' journey clip, or commute countdown reel",
      "When visualizing local routes with customizable street markers and arrival badges",
    ],
    instructions: [
      "Require destination title, duration minutes, and distance unit (estimate transparent walking ~12m/km, cycling ~4m/km, driving ~2m/km if only one metric is supplied).",
      "Supply up to 5 neighborhood/landmark labels positioned away from the ETA top badge.",
      "Verify final pullback frame via `--snap 3.8` so the destination popup stays 100% inside the frame.",
    ],
    workflows: [
      "Gather destination label, distance, minutes, accent color, and 3-5 local place markers.",
      "Generate `<trip>.map.json` seed config driving Three.js city extrusion and spline path.",
      "Inspect rendered check frame for clean label separation from ETA pill.",
      "Export final 1080x1920 vertical route reel cleanly.",
    ],
    examples: [
      "Morning bike ride reel -> 'Iron Yard Gym', 2.8 km, 9 min countdown, accent #2f7cf6 along riverfront blocks.",
    ],
    guidelines: [
      "Note clearly whenever travel minutes are estimated rather than live traffic data.",
    ],
    outputFormat:
      "Complete map route JSON spec, estimated vs exact duration notes, and snapshot inspection guide.",
  },
  {
    slug: "voxel-cottage-builder",
    logoKey: "voxel-cottage-builder",
    name: "Voxel Block-by-Block 3D Reel",
    description:
      "Renders a voxel diorama assembling itself block by block with bouncy gravity, procedural 16x16 pixel textures, glowing night windows, chimney dust puffs, and pixel typography.",
    category: "Video & Shorts",
    uses: [
      "Assemble cottages, studios, or blocky builds piece-by-piece (~165 voxels) in Three.js",
      "Trigger chimney slam dust particles, warm emissive window lights, and rising smoke",
      "Pair rhythmic build assembly with punchy lowercase pixel-font payoff titles",
    ],
    platforms: ["Claude Code", "Cursor", "Claude", "Universal"],
    tags: ["video", "voxel", "3d-animation", "threejs", "minecraft-style"],
    targetAgent: "Claude Code",
    popularityRank: 89,
    purpose:
      "Create charming block-by-block voxel assembly shorts combining procedural pixel materials, staggered drop easing, cozy interior lighting shifts, and snappy typographic reveals.",
    triggers: [
      "When asked for a voxel, blocky, or block-by-block 3D construction animation reel",
      "When creating cozy procedural 3D building reveals with pixel-font titles",
    ],
    instructions: [
      "Keep setup line under ~17 characters and payoff word under ~9 lowercase characters so pixel fonts fit cleanly.",
      "Synchronize the chimney drop impact with window illumination fade-in and smoke particle emitter.",
      "Check `--snap 2.9` before full MP4 render to ensure cottage roof & caption sit cleanly in safe zone.",
    ],
    workflows: [
      "Write concise setup & one-word payoff lines (e.g., ['block by block', 'home.']).",
      "Optionally customize block placement array or hill palette while retaining staggered bounce easing.",
      "Render preview frame and encode final vertical 9:16 voxel video.",
    ],
    examples: [
      "Cozy indie game teaser -> terraced hill cottage dropping plank-by-plank -> warm lanterns + 'home.' title.",
    ],
    guidelines: [
      "Generate textures procedurally; use only original assets cleanly licensed under MIT.",
    ],
    outputFormat:
      "Voxel scene JSON spec, block timing summary, and WebGL snapshot verification steps.",
  },
  {
    slug: "step-climb-motion-graphics",
    logoKey: "step-climb-motion-graphics",
    name: "Hopping Dot Step-Climb Graphics",
    description:
      "Builds ultra-clean B&W staircase motion graphics where hairline steps rise in sequence, a crisp white dot climbs stair by stair, and an orbital ring & sparks crown the summit.",
    category: "Video & Shorts",
    uses: [
      "Animate compounding progress & milestone metaphors as ascending hairline staircases",
      "Choreograph bouncing dot physics across 3-7 progressive staircase tiers",
      "Reveal summit orbital glow + clean monochrome caption transition on final step",
    ],
    platforms: ["Claude Code", "Claude", "ChatGPT", "Universal"],
    tags: ["video", "motion-graphics", "minimalism", "gsap", "storytelling"],
    targetAgent: "Claude Code",
    popularityRank: 86,
    purpose:
      "Express patience, momentum, and incremental breakthroughs through uncluttered black-and-white staircase geometry and calm lowercase captions.",
    triggers: [
      "When asked for minimalist B&W progress step graphics with a bouncing dot",
      "When illustrating step-by-step growth, compounding effort, or quiet philosophical reels",
    ],
    instructions: [
      "Use two short lowercase sentences under ~30 characters ending with periods.",
      "Choose 3 to 7 staircase steps (5 steps produces ~3.8s vertical clip).",
      "Keep aesthetic quiet and minimal: zero emojis, bold hype text, or visual clutter.",
    ],
    workflows: [
      "Split idea into steady progression line + summit reveal line.",
      "Write minimal JSON config (`lines`, `steps`, `light` theme flag).",
      "Check `--snap 2.4` confirming single-line typography and orbital ring alignment at top step.",
    ],
    examples: [
      "Momentum reel -> ['every step feels small.', 'until you look back.'] across 5 monochrome steps.",
    ],
    guidelines: [
      "Keep contrast sharp (#000000 / #FFFFFF) for effortless mobile readability.",
    ],
    outputFormat:
      "Minimal staircase JSON config, pacing math, and preview frame check checklist.",
  },
  {
    slug: "code-stickman-explainer",
    logoKey: "code-stickman-explainer",
    name: "Code-Animated Stickman Reel",
    description:
      "Directs full 30-45s 9:16 code-animated stick-figure explainer shorts with expressive IK cartoon rigs, whip-pan transitions, Web Audio cartoon SFX, and word-synced captions.",
    category: "Video & Shorts",
    uses: [
      "Build complete 30-45s vertical stick-figure 'what if' explainers purely from JavaScript & HTML Canvas",
      "Drive IK stick-character poses, expressive faces, props, camera shakes, and whip cuts via timecoded shots",
      "Align 1-2 word lowercase captions dynamically to synthesized TTS voiceover word timestamps",
    ],
    platforms: ["Claude Code", "Cursor", "Claude", "Universal"],
    tags: ["video", "stick-figure", "canvas-animation", "tts", "explainer"],
    targetAgent: "Claude Code",
    popularityRank: 94,
    purpose:
      "Coordinate full multi-shot 2D Canvas stickman explainer production—from narrative script and Kokoro/ElevenLabs word alignment to whip-transition shot choreography and synthesized sound effects.",
    triggers: [
      "When asked to build a code-animated 30-45s stick-figure or cartoon 'what if' explainer reel",
      "When assembling procedural 2D character rigs, timed captions, and procedural soundtracks",
    ],
    instructions: [
      "Structure each reel cleanly around `script.json` (narration sentences), `web/shots.js` (per-shot draw functions with whip/cut transitions), and synced word timestamps.",
      "Keep visuals dynamic using constant subtle camera drift, expressive faces, and thick black outline cartoon clarity.",
      "Display bold 1-2 word lowercase captions positioned cleanly at ~70% vertical height.",
    ],
    workflows: [
      "Write concise hook -> twist -> explanation -> payoff script in `script.json`.",
      "Run local TTS + Whisper/alignment step to extract exact word start/end timings.",
      "Author timecoded `SHOTS.push({ start, end, tr, draw })` frames referencing shared IK stick rig helpers.",
      "Render Playwright/Chromium frames + mix voiceover/SFX/underscore in ffmpeg.",
    ],
    examples: [
      "Why pirates wore eye patches -> 37s sunlit deck to dark below-deck brightness adaptation shot sequence.",
    ],
    guidelines: [
      "Cite factual historical/science answers accurately and ensure safe lower-third UI clearance.",
    ],
    outputFormat:
      "Script JSON beat sheet, shot timeline architecture, IK rig cue list, and render command workflow.",
  },
  {
    slug: "cartoon-whatif-3d-reel",
    logoKey: "cartoon-whatif-3d-reel",
    name: "3D Cartoon What-If Shorts Engine",
    description:
      "Builds Three.js 3D cartoon 'what if' explainer shorts featuring stylized characters & props, slow-motion impacts, sparks, red force-ripple overlays, whip cuts, and 1-3 word captions.",
    category: "Video & Shorts",
    uses: [
      "Produce complete 30s 9:16 3D cartoon 'what if' science & physics test explainers in Three.js",
      "Choreograph slow-motion impact deformation, spark bursts, DOF/bloom lighting, and red force ripples",
      "Sync bold 1-3 word lower-third captions directly to voiceover word alignment timestamps",
    ],
    platforms: ["Claude Code", "Cursor", "Claude", "Universal"],
    tags: ["video", "3d-cartoon", "threejs", "what-if", "slow-motion"],
    targetAgent: "Claude Code",
    popularityRank: 95,
    purpose:
      "Orchestrate end-to-end procedural 3D cartoon short production combining stylized character rigs, multi-shot timing (`shots.js` + `FADES`), impact VFX, and voiceover-locked captions.",
    triggers: [
      "When asked to build a 3D cartoon 'could X stop Y' or 'what if' physics/history short in code",
      "When scripting procedural Three.js characters, projectiles, slow-mo impacts, and whip cuts",
    ],
    instructions: [
      "Frame every video around the classic narrative arc: viral question -> common assumption -> 'But' twist -> escalating physical tests -> memorable payoff.",
      "Author modular Three.js scene shots inside `src/shots.js` paired with `[start, text, end]` caption cues and black-dip fades.",
      "Verify GPU WebGL or SwiftShader fallback compatibility clearly before headless Chromium frame capture.",
    ],
    workflows: [
      "Script tight punchy voiceover lines and extract word timestamps via TTS + alignment.",
      "Map multi-shot 3D storyboard (camera angles, props, spark/force-ripple timings, human expressions).",
      "Compose shots using procedural character/material/lighting helpers under studio blue backdrop.",
      "Encode 1080x1920 frames + voiceover + impact audio via Playwright + ffmpeg.",
    ],
    examples: [
      "Could medieval plate armour stop a modern bullet -> slow-mo arrow deflection vs high-velocity vest/plate penetration shots.",
    ],
    guidelines: [
      "Clearly attribute open-source MIT inspiration (artemnovitckii/claude-animation-skills) and keep physics facts honest.",
    ],
    outputFormat:
      "Shot-by-shot 3D edit table, caption timing map, material/FX checklist, and Three.js render pipeline.",
  },
  {
    slug: "rapid-3d-explainer-cuts",
    logoKey: "rapid-3d-explainer-cuts",
    name: "3D Rapid Explainer Cuts",
    description:
      "Pairs rapid 'could X stop Y' 3D projectile and object-collision test reels with slow-motion impact deformation frames, whip-pan transitions, and synced 1-3 word captions.",
    category: "Video & Shorts",
    uses: [
      "Stage side-by-side 'Could X stop Y' durability & physics comparison shots in Three.js",
      "Time tight slow-motion failure/survival beats with sparks, red ripple overlays, and whip cuts",
      "Reuse an established 3D cartoon shot engine with fast script & voiceover timing swaps",
    ],
    platforms: ["Claude Code", "Cursor", "ChatGPT", "Universal"],
    tags: ["video", "3d-explainer", "threejs", "what-if", "physics"],
    targetAgent: "Claude Code",
    popularityRank: 90,
    purpose:
      "Spin up fast 'Could X stop Y' vertical 3D comparison shorts atop reusable procedural character, weapon, projectile, and impact shot modules.",
    triggers: [
      "When asked to build a rapid 'could X stop Y' or 'vs' 3D animated comparison short",
      "When reusing procedural 3D cartoon impact shots with alternate narration & props",
    ],
    instructions: [
      "Keep comparison progression escalating smoothly from weak material tests to peak impact climax.",
      "Synchronize bold white 1-3 word lower-third captions strictly against voiceover word boundaries.",
      "Share core character/material/environment modules cleanly while customizing props and shot beats per scenario.",
    ],
    workflows: [
      "Define headline matchup question and 3 escalating comparison scenarios.",
      "Map voiceover timestamps cleanly to impact frames, camera shakes, and red ripple accents.",
      "Verify Playwright + WebGL frame timing cleanly before final MP4 render.",
    ],
    examples: [
      "Could medieval armor stop a modern round -> copper deflection vs ballistic vest vs hardened steel test cuts.",
    ],
    guidelines: [
      "Fact-check physical resistance properties honestly and preserve MIT attribution cleanly.",
    ],
    outputFormat:
      "Matchup shot progression table, caption cue timings, and WebGL impact checklist.",
  },
];
