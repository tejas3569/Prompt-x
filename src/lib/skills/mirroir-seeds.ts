import type { CuratedSkillSeed } from "./top50-seeds.ts";

/**
 * Individual real-iPhone MCP & mobile workflow skills inspired by the
 * Apache-2.0 repositories https://github.com/jfarcand/mirroir-mcp and its
 * companion plugin library https://github.com/jfarcand/mirroir-skills,
 * structured canonically for Skillwick.
 */
export const MIRROIR_SKILL_SEEDS: CuratedSkillSeed[] = [
  {
    slug: "mirroir-iphone-mcp-driver",
    logoKey: "mirroir-iphone-mcp-driver",
    name: "iPhone Mirroring MCP Agent Driver",
    description:
      "Connects any MCP client to a real iPhone through macOS iPhone Mirroring to read accessibility/OCR tap points, tap targets, type safely, and ask confirmation before impactful actions.",
    category: "Mobile",
    uses: [
      "Drive real iOS apps on macOS iPhone Mirroring without installing software on the phone",
      "Read screen text coordinates with describe_screen, query values safely, and avoid fragile pixel guessing",
      "Enforce strict consent prompts before sending messages, posting, purchasing, or modifying iOS settings",
    ],
    platforms: ["Claude Code", "Codex", "Cursor", "OpenClaw", "Universal"],
    tags: ["mcp", "iphone", "macos", "mobile-automation", "ios"],
    targetAgent: "Claude Code",
    popularityRank: 95,
    purpose:
      "Teach AI agents safe, verified real-device interaction on iOS via mirroir-mcp over macOS iPhone Mirroring, combining OCR screen reading, app notes, and human-in-the-loop safety gates.",
    triggers: [
      "When asked to perform an action across apps on the user's real iPhone via mirroir-mcp",
      "When setting up or troubleshooting macOS iPhone Mirroring MCP automation and permissions",
    ],
    instructions: [
      "Configure MCP server cleanly via `npx -y mirroir-mcp` and verify Accessibility & Screen Recording permissions with `mirroir-mcp doctor`.",
      "Always call `describe_screen` (`omit_screenshot: true` unless visual inspection is needed) before tapping, and prefer `tap(text:)` over guessed coordinates.",
      "Name the expected screen change before each action, execute once, and verify the next screen before continuing.",
      "Never type PINs, passwords, or OTP codes; pause and require explicit user approval before sending, posting, deleting, buying, or changing settings.",
    ],
    workflows: [
      "Check MCP server readiness and retrieve stored app notes (`get_notes`) before launching target apps.",
      "Open the app via `launch_app` and inspect visible elements + tap coordinates using `describe_screen`.",
      "Execute step-by-step gestures (`tap`, `type`, `scroll_to`, `press_back`) and confirm each screen transition.",
      "Ask user confirmation before final send/submit actions, then replay verified flows via `run_steps` and save learned quirks with `save_note`.",
    ],
    examples: [
      "Send a verified calendar summary from my iPhone -> mirroir-mcp launches Calendar, extracts slots, drafts message, waits for confirmation.",
    ],
    guidelines: [
      "Adapted cleanly from Apache-2.0 skill docs in jfarcand/mirroir-mcp.",
      "Report in one crisp line what is about to happen on the phone and what the screen showed afterward.",
    ],
    outputFormat:
      "Verified step sequence, consent gate summary, saved app-note updates, and reproducible `run_steps` payload.",
  },
  {
    slug: "mirroir-skill-compiler",
    logoKey: "mirroir-skill-compiler",
    name: "Deterministic Skill Replay & Compiler",
    description:
      "Interprets parameterized iOS markdown skills with `${VAR}` resolution, handles localized UI recovery, records observed coordinates via `record_step`, and compiles deterministic zero-OCR replay packs.",
    category: "Automation",
    uses: [
      "Resolve `${VAR:-default}` environment placeholders cleanly before executing multi-step mobile skills",
      "Auto-compile `.compiled.json` replay scripts during the first live run via `record_step` and `save_compiled`",
      "Recover gracefully from permission alerts, unexpected modals, scroll offsets, and non-English UI labels",
    ],
    platforms: ["Claude Code", "Codex", "Cursor", "Universal"],
    tags: ["mcp", "skill-compiler", "mobile-qa", "replay", "automation"],
    targetAgent: "Claude Code",
    popularityRank: 92,
    purpose:
      "Convert live AI-driven iPhone skill execution into repeatable, low-latency compiled workflows that eliminate repeated OCR overhead on subsequent test and errand runs.",
    triggers: [
      "When running or compiling SKILL.md / YAML mobile skill definitions from mirroir-skills",
      "When converting exploratory iPhone automation steps into deterministic regression scripts",
    ],
    instructions: [
      "Resolve all `${VAR}` placeholders on skill load and prompt the user immediately if any required variable has no default.",
      "Inspect the compilation badge (`[Not compiled]`, `[Compiled: stale]`, or `[Compiled: fresh]`) before deciding whether to run `record_step`.",
      "After every succeeded action, emit `record_step` with step index, verb, label, and measured tap coordinates or scroll metrics.",
      "Save the deterministic bundle via `save_compiled` once the full sequence completes without assertion failures.",
    ],
    workflows: [
      "Load target skill with `get_skill`, bind runtime `${VAR}` values, and inspect device OS/locale compatibility (`ios_min`, `locale`).",
      "Execute steps adaptively—dismissing cookie/permission popups and scrolling off-screen targets when needed.",
      "Log exact observed coordinates (`tap_x`, `tap_y`, `confidence`) and wait timings on each step.",
      "Finalize compilation with `save_compiled` so future `mirroir test` runs execute deterministically.",
    ],
    examples: [
      "Compile Expo Go smoke test -> Runs live once with coordinate recording, writes `.compiled.json`, replays in CI deterministically.",
    ],
    guidelines: [
      "Adapted cleanly from Apache-2.0 skill runner conventions in jfarcand/mirroir-skills.",
      "Report assertion mismatches transparently with expected vs. actual screen text.",
    ],
    outputFormat:
      "Variable resolution manifest, step recording log, `.compiled.json` schema output, and replay parity verdict.",
  },
  {
    slug: "ios-morning-briefing-chain",
    logoKey: "ios-morning-briefing-chain",
    name: "iPhone Morning Briefing Chain",
    description:
      "Chains read-only Weather forecast, Calendar agenda, and Mail unread inbox scans across iOS apps into one concise morning digest ready for user-approved Messages delivery.",
    category: "Productivity",
    uses: [
      "Gather today's temperature, high/low, calendar meetings, and priority unread emails without cloud API keys",
      "Compose a tight multi-app summary formatted cleanly for SMS or iMessage delivery",
      "Require explicit send approval before dispatching any drafted briefing message",
    ],
    platforms: ["Claude Code", "Claude", "OpenClaw", "Universal"],
    tags: ["ios", "morning-briefing", "calendar", "mail", "workflow"],
    targetAgent: "Claude Code",
    popularityRank: 90,
    purpose:
      "Orchestrate read-only iOS data gathering across Weather, Calendar, and Mail into an actionable daily briefing while keeping outbound communication strictly gated behind user consent.",
    triggers: [
      "When asked for a morning briefing built from live iPhone Weather, Calendar, and Mail screens",
      "When chaining modular read-only mobile skills into a daily executive digest",
    ],
    instructions: [
      "Check Forecast in **Weather** (`weather/check-forecast` notes), then read today's agenda in **Calendar** and top unread threads in **Mail** without marking messages read unintentionally.",
      "Compress gathered screen observations into 3 crisp sections: Conditions, Schedule, and Inbox Highlights.",
      "Draft the outgoing summary addressed to `${RECIPIENT}` and display the full preview to the user first.",
      "Never tap Send in Messages until the user explicitly confirms the message body and recipient.",
    ],
    workflows: [
      "Collect live local forecast and rain/commute alerts from iOS Weather.",
      "Open iOS Calendar `Today` view and list timed events plus conflicts.",
      "Scan unread Mail headers for urgent senders or action items.",
      "Present unified briefing draft and dispatch via Messages only upon explicit confirmation.",
    ],
    examples: [
      "Morning briefing -> 72F sunny, 10:00 Design Review, 15:30 Client Sync, 2 unread billing mails -> ready-to-approve draft.",
    ],
    guidelines: [
      "Adapted cleanly from Apache-2.0 multi-app workflow in jfarcand/mirroir-skills (`morning-briefing.md`).",
      "Keep all upstream weather/calendar/mail reads strictly non-destructive.",
    ],
    outputFormat:
      "Structured 3-part briefing card, recipient validation line, and consent confirmation prompt.",
  },
  {
    slug: "ios-standup-autoposter",
    logoKey: "ios-standup-autoposter",
    name: "Calendar-to-Slack Standup Poster",
    description:
      "Extracts today's meetings and blockers directly from iPhone Calendar and formats a clean async engineering standup update staged in Slack for review before posting.",
    category: "Automation",
    uses: [
      "Turn real iPhone Calendar day-view entries into concise Yesterday / Today / Blockers Slack standups",
      "Avoid brittle corporate OAuth tokens by capturing schedule context directly from the device",
      "Guard Slack channel posts behind a mandatory preview confirmation step",
    ],
    platforms: ["Claude Code", "Codex", "OpenClaw", "Universal"],
    tags: ["standup", "slack", "calendar", "ios", "cross-app"],
    targetAgent: "Claude Code",
    popularityRank: 88,
    purpose:
      "Automate cross-app daily standup drafting from iOS Calendar directly into team Slack channels with human confirmation prior to hitting Send.",
    triggers: [
      "When asked to prepare and post a daily standup from today's iPhone Calendar to Slack",
      "When bridging calendar data into Slack without provisioning Slack bot OAuth scopes",
    ],
    instructions: [
      "Launch **Calendar**, navigate to `Today`, and scroll if needed to capture every scheduled meeting window.",
      "Distill events + user task notes into bulleted Yesterday / Today / Blockers lines.",
      "Open target channel (`${SLACK_CHANNEL}`) in **Slack**, populate the message composer, and pause with preview.",
      "Submit only after explicit user go-ahead.",
    ],
    workflows: [
      "Read full `Today` agenda from iOS Calendar via `describe_screen` and bounded scrolling.",
      "Format scannable standup bullets prioritizing focus blocks and key syncs.",
      "Navigate to target Slack channel composer on iPhone and insert drafted text.",
      "Display live composer state for confirmation and post only if approved.",
    ],
    examples: [
      "#eng-standup post -> Today: API load review (11am), Release cut (3pm); Blockers: None -> awaits approval.",
    ],
    guidelines: [
      "Adapted cleanly from Apache-2.0 cross-app workflow in jfarcand/mirroir-skills (`standup-autoposter.md`).",
      "Double-check selected Slack channel name before displaying confirmation.",
    ],
    outputFormat:
      "Channel target, formatted Slack standup text, and pre-send confirmation prompt.",
  },
  {
    slug: "ios-commute-eta-messenger",
    logoKey: "ios-commute-eta-messenger",
    name: "Cross-App Commute ETA Messenger",
    description:
      "Checks live traffic ETA in Waze or Maps on the user's iPhone and prepares a clean localized arrival text in Messages before asking to send.",
    category: "Mobile",
    uses: [
      "Pull real-time route ETA and traffic delay estimates directly from iOS Waze or Apple Maps",
      "Handle localized UI prompts (`Où va-t-on ?`, `Search`, `Go`) reliably across EN/FR device locales",
      "Draft an accurate ETA notification in iMessage gated by explicit user approval",
    ],
    platforms: ["Claude Code", "Claude", "OpenClaw", "Universal"],
    tags: ["ios", "waze", "maps", "imessage", "cross-app"],
    targetAgent: "Claude Code",
    popularityRank: 87,
    purpose:
      "Streamline departure and commute check-ins by transferring live navigation ETA values from iOS navigation apps straight into a ready-to-approve text message.",
    triggers: [
      "When asked to check commute travel time and text someone an ETA from an iPhone",
      "When automating cross-app Waze/Maps + Messages errands with locale-aware label matching",
    ],
    instructions: [
      "Check stored locale (`fr_CA`, `en_US`, etc.) and match localized search fields rather than hardcoding English-only text.",
      "Read destination ETA (`min` / arrival clock time) via `query` before leaving the navigation app.",
      "Launch **Messages**, locate `${RECIPIENT}`, draft the concise ETA message, and confirm before pressing Send.",
    ],
    workflows: [
      "Launch Waze or Maps, enter `${DESTINATION}`, and start route preview to obtain live ETA.",
      "Extract exact travel duration and arrival time from accessibility/OCR elements.",
      "Switch to Messages, verify thread recipient identity, and type the ETA update.",
      "Show composed message + recipient confirmation and send strictly upon confirmation.",
    ],
    examples: [
      "Leaving office -> Waze reports 24 min (arriving 18:14) -> iMessage staged for partner approval.",
    ],
    guidelines: [
      "Adapted cleanly from Apache-2.0 workflow in jfarcand/mirroir-skills (`commute-eta-notify.md`).",
      "Verify OCR-read times cleanly so `15` vs `18` minutes is never misstated.",
    ],
    outputFormat:
      "Live ETA readout, destination check, and Messages send confirmation preview.",
  },
  {
    slug: "ios-expo-visual-regression",
    logoKey: "ios-expo-visual-regression",
    name: "Mobile Visual Regression & Login QA",
    description:
      "Runs AI-assisted QA walks across Expo Go and native iOS screens, testing conditional signup/login branches and flagging layout or copy regressions via structured `remember` checkpoints.",
    category: "Testing & QA",
    uses: [
      "Execute conditional login vs. fresh signup end-to-end flows inside real iOS Expo Go builds",
      "Walk key app tabs capturing screen descriptions and layout anomaly checks beyond brittle pixel diffs",
      "Output clear Pass/Fail step verdicts with expected vs. actual mobile UI state notes",
    ],
    platforms: ["Claude Code", "Cursor", "Codex", "Universal"],
    tags: ["qa", "expo-go", "visual-regression", "ios-testing", "mobile"],
    targetAgent: "Claude Code",
    popularityRank: 91,
    purpose:
      "Bring semantic visual QA and conditional auth flow testing to React Native / Expo Go and iOS apps running on real iPhone hardware.",
    triggers: [
      "When testing an Expo Go or iOS build for auth flows, navigation sanity, and UI regressions",
      "When semantic visual comparison outperforms fragile pixel-by-pixel snapshot assertions",
    ],
    instructions: [
      "Launch **Expo Go** and wait explicitly for `${APP_SCREEN:-Home}` before interacting.",
      "Handle both existing-account login and new-user registration states dynamically with conditional assertions.",
      "Use semantic `remember` checkpoints on each visited screen to log hierarchy integrity, clipped text, overlapping buttons, or error banners.",
      "Never log real secrets in QA reports—use dedicated test credentials (`${TEST_EMAIL}`).",
    ],
    workflows: [
      "Launch Expo Go build, handle initial debug/reload prompts, and verify initial landing state.",
      "Run authentication flow conditionally (login branch or onboarding branch) and assert post-auth home state.",
      "Traverse configured critical screens capturing state summaries and visual notes at each route.",
      "Compile final QA regression summary listing screen pass counts, visual findings, and compiled test steps.",
    ],
    examples: [
      "Expo Go pre-release check -> Login branch verified, 5 main tabs inspected, zero overlap defects detected.",
    ],
    guidelines: [
      "Adapted cleanly from Apache-2.0 testing skills in jfarcand/mirroir-skills (`qa-smoke-pack.md`, `login-flow.md`).",
      "Check both small dynamic text sizing edge cases and bottom tab bar clearance.",
    ],
    outputFormat:
      "Screen-by-screen QA ledger, conditional branch trace, regression flags, and `.compiled.json` test artifact.",
  },
  {
    slug: "mirroir-fake-screen-ci-harness",
    logoKey: "mirroir-fake-screen-ci-harness",
    name: "Headless Mirroring CI Verification",
    description:
      "Validates iOS scenarios, `.mirroir/mirroir.yaml` drift contracts, and archetype flows (such as Atmosphere AI console streaming) against synthetic fake-mirroring fixtures in CI.",
    category: "Testing & QA",
    uses: [
      "Test mobile MCP skill graphs and compiled YAML scenarios in GitHub Actions without real iPhone hardware",
      "Verify `mirroir-run` screen drift defaults, element assertions, and streaming console archetypes",
      "Catch broken selectors, missing wait anchors, and skill contract drift prior to merge",
    ],
    platforms: ["Claude Code", "Codex", "Universal"],
    tags: ["ci", "ios-testing", "drift-detection", "fixtures", "mcp"],
    targetAgent: "Claude Code",
    popularityRank: 86,
    purpose:
      "Run deterministic mobile UI and MCP skill verification locally or in headless CI using synthetic screen fixtures (`FakeMirroring`) and compiled scenario assertions.",
    triggers: [
      "When setting up CI verification for mirroir skill packs, YAML scenarios, or web/AI console archetypes",
      "When debugging drift check failures (`report-drift` vs `report-match`) in mobile test runners",
    ],
    instructions: [
      "Load baseline `.mirroir/drift-defaults.yaml` and target archetype contract (`archetype.md` / `APP.md`) before asserting.",
      "Run `fake-mirroring-check` against deterministic fixtures to validate step timing, label matching, and drift tolerances.",
      "Inspect failed frame contracts carefully before relaxing wait anchors or element tolerances.",
    ],
    workflows: [
      "Validate `SKILL.md` / `.ios.yaml` scenario syntax and check required archetype variables.",
      "Boot synthetic screen fixture scenarios matching expected screen hierarchies.",
      "Execute compiled step contract and inspect drift/budget reports (`max_frames`, `max_seconds`).",
      "Emit green parity report or pinpoint the exact drifted screen frame.",
    ],
    examples: [
      "PR CI gate -> Validates 3 Atmosphere console chat-stream scenarios on FakeMirroring with zero drift.",
    ],
    guidelines: [
      "Adapted cleanly from Apache-2.0 CI harness and archetype packs in jfarcand/mirroir-mcp and jfarcand/mirroir-skills.",
      "Zero silent skips—report every missing fixture or tolerance mismatch.",
    ],
    outputFormat:
      "CI validation summary, drift comparison table, and frame parity verdict.",
  },
  {
    slug: "ios-mail-smart-triage",
    logoKey: "ios-mail-smart-triage",
    name: "iPhone Mail Smart Inbox Triage",
    description:
      "Scans unread emails in iOS Mail, separates urgent threads from newsletters, flags priority items, and stages batch archive or reply drafts behind explicit confirmation.",
    category: "Productivity",
    uses: [
      "Triage unread iPhone Mail items conditionally without exposing IMAP passwords to cloud bots",
      "Flag action-needed client or team threads while queuing low-priority promo blasts for batch archive",
      "Keep replies and destructive archive/delete actions paused for explicit user review",
    ],
    platforms: ["Claude Code", "Claude", "OpenClaw", "Universal"],
    tags: ["mail", "triage", "productivity", "ios", "automation"],
    targetAgent: "Claude Code",
    popularityRank: 88,
    purpose:
      "Automate conditional inbox triage in native iOS Mail with safe read-first classification and human-gated reply or batch-archive confirmation.",
    triggers: [
      "When asked to summarize, triage, flag, or clean up unread emails on an iPhone",
      "When drafting contextual replies inside iOS Mail safely",
    ],
    instructions: [
      "Launch **Mail**, confirm `Inbox` view, and filter to `Unread` cleanly if non-empty.",
      "Classify visible messages into Reply-Needed, FYI/Flagged, or Bulk Archive Candidate using sender + preview text.",
      "Present the flagged & archive candidate list to the user before executing any batch archive, move, or reply send.",
    ],
    workflows: [
      "Open iOS Mail Inbox and handle empty-inbox state cleanly by confirming zero unread messages.",
      "Read visible unread senders, subject lines, and snippet context across screen pages.",
      "Summarize urgent items, draft optional replies, and list bulk cleanup suggestions.",
      "Apply approved flags or archive selections step-by-step with post-action checks.",
    ],
    examples: [
      "Morning inbox triage -> 2 urgent client mails flagged, 14 promos queued for approved archive.",
    ],
    guidelines: [
      "Adapted cleanly from Apache-2.0 Mail skill pack in jfarcand/mirroir-skills.",
      "Never send email replies or empty Trash without explicit line-by-line confirmation.",
    ],
    outputFormat:
      "Priority triage table, drafted replies for review, and confirmed archive list.",
  },
  {
    slug: "ios-whatsapp-unread-digest",
    logoKey: "ios-whatsapp-unread-digest",
    name: "WhatsApp & Messages Safe Digest",
    description:
      "Reads unread WhatsApp and iMessage previews directly from chat list views without opening threads, preventing unwanted read receipts or accidental replies.",
    category: "Mobile",
    uses: [
      "Catch up on unread WhatsApp chats from the summary list without triggering blue read checkmarks",
      "Recover cleanly from opened chat threads by tapping the top-left back region back to `Chats`",
      "Stage suggested replies cleanly for user approval before opening any thread to send",
    ],
    platforms: ["Claude Code", "Claude", "OpenClaw", "Universal"],
    tags: ["whatsapp", "imessage", "messaging", "read-only", "ios"],
    targetAgent: "Claude Code",
    popularityRank: 89,
    purpose:
      "Deliver zero-footprint unread message digests on iOS by summarizing WhatsApp and Messages chat-list badges and previews without altering read state.",
    triggers: [
      "When asked to catch up on recent WhatsApp or iMessage chats safely without marking them read",
      "When drafting careful message replies with OCR edge-case awareness (`iMessage` / `¡Message`)",
    ],
    instructions: [
      "Stay strictly on the top-level **Chats** list when summarizing (`read-only` mode); do NOT tap into individual conversations unless explicitly drafting a requested reply.",
      "If WhatsApp resumes inside an old thread without a visible `<` label, use `press_back` / top-left corner tap to return safely to `Chats`.",
      "Guard reply text fields carefully (`iMessage` composer OCR ambiguity) and require explicit user approval prior to tapping Send.",
    ],
    workflows: [
      "Launch WhatsApp or Messages and confirm top-level Chats / Conversations list.",
      "Scan unread badges, sender names, timestamps, and preview lines across one bounded scroll.",
      "Group updates by urgency and ask whether the user wants a reply drafted for any thread.",
      "Stage any requested reply text for preview confirmation before sending.",
    ],
    examples: [
      "WhatsApp catch-up -> 4 unread threads summarized (zero threads opened, zero read receipts sent).",
    ],
    guidelines: [
      "Adapted cleanly from Apache-2.0 messaging skills in jfarcand/mirroir-skills (`whatsapp/catch-up.md`, `messages/reply.md`).",
      "Never mark chats read or send unconfirmed texts.",
    ],
    outputFormat:
      "Zero-receipt unread digest grouped by contact and optional approval-gated reply draft.",
  },
  {
    slug: "ios-slack-unread-scanner",
    logoKey: "ios-slack-unread-scanner",
    name: "Mobile Slack Activity Scanner",
    description:
      "Checks Slack's mobile Activity feed and channel previews directly on iPhone to summarize mentions, threads, and DMs with zero workspace admin tokens required.",
    category: "Productivity",
    uses: [
      "Summarize unread Slack mentions, DMs, and channel alerts straight from the iOS Slack app",
      "Avoid needing Slack IT admin app approvals or Bot OAuth tokens on locked-down orgs",
      "Draft concise thread replies while keeping outbound sends approval-locked",
    ],
    platforms: ["Claude Code", "Codex", "OpenClaw", "Universal"],
    tags: ["slack", "messaging", "digest", "ios", "productivity"],
    targetAgent: "Claude Code",
    popularityRank: 86,
    purpose:
      "Provide clean workspace catch-ups from the iOS Slack Activity feed in environments where Slack API bot installation is restricted.",
    triggers: [
      "When asked to summarize unread Slack activity or mentions from iPhone",
      "When checking workspace urgency without provisioning external Slack API credentials",
    ],
    instructions: [
      "Launch **Slack**, confirm `Home`, tap the `Activity` tab, and inspect unread badges cleanly.",
      "Record sender, workspace/channel name, and actionable question per notification.",
      "Pause before sending any channel message or DM reply and display channel + exact text first.",
    ],
    workflows: [
      "Open Slack on iOS and switch cleanly to the `Activity` notification stream.",
      "Scroll once or twice as needed to capture unread mentions and thread replies.",
      "Synthesize an ordered action summary highlighting direct mentions vs. channel noise.",
      "Optionally stage approved responses inside the target thread.",
    ],
    examples: [
      "Slack Activity digest -> 2 @mentions in #deployments (needs review) + 1 DM from PM summarized.",
    ],
    guidelines: [
      "Adapted cleanly from Apache-2.0 Slack skills in jfarcand/mirroir-skills.",
      "Respect workspace privacy; display summaries locally only.",
    ],
    outputFormat:
      "Ordered Slack unread digest (channel, author, action needed) and optional staged reply.",
  },
  {
    slug: "ios-spotify-ai-dj",
    logoKey: "ios-spotify-ai-dj",
    name: "Spotify Vibe Playlist & DJ Director",
    description:
      "Takes a mood or vibe prompt, curates an approved track list, navigates real iOS Spotify tabs reliably, builds a fresh playlist, and starts playback.",
    category: "Mobile",
    uses: [
      "Curate custom playlists from plain-English mood prompts, genres, or workout tempos",
      "Account for measured iOS Spotify UI behavior (tab icon tap targeting above labels)",
      "Require user sign-off on the proposed track selection before modifying Spotify Library",
    ],
    platforms: ["Claude Code", "Claude", "OpenClaw", "Universal"],
    tags: ["spotify", "music", "playlist", "ios", "assistant"],
    targetAgent: "Claude Code",
    popularityRank: 87,
    purpose:
      "Bridge AI taste curation with real iOS Spotify control so agents assemble and queue approved playlists directly in the user's account without Spotify Developer OAuth setup.",
    triggers: [
      "When asked to curate and build a Spotify playlist from a mood, focus session, or road-trip vibe",
      "When automating real-device Spotify navigation on macOS iPhone Mirroring",
    ],
    instructions: [
      "Collaborate on 5-12 tracks matching user vibe and get quick confirmation of the track list before touching the library.",
      "When navigating bottom tabs (`Home`, `Search`, `Your Library`, `Create`), target the icon hit-region cleanly per measured iOS layout notes.",
      "Verify each added track confirmation toast before advancing to the next search query.",
    ],
    workflows: [
      "Confirm mood/BPM/artist seeds and propose the tracklist + playlist title.",
      "Upon approval, launch Spotify, create the playlist, and queue track searches step by step.",
      "Verify playlist population count and start playback cleanly if requested.",
    ],
    examples: [
      "Late-night deep-work synth playlist -> 8 curated tracks added in iOS Spotify and playback started.",
    ],
    guidelines: [
      "Adapted cleanly from Apache-2.0 Spotify skill in jfarcand/mirroir-skills (`spotify/be-my-dj.md`).",
      "Confirm existing playlist updates vs. creating a new playlist upfront.",
    ],
    outputFormat:
      "Approved playlist name + tracklist table and playback verification summary.",
  },
  {
    slug: "ios-instagram-latest-story",
    logoKey: "ios-instagram-latest-story",
    name: "Instagram Story From Latest Video",
    description:
      "Selects the newest edited reel or video from iPhone Photos, stages an Instagram Story with caption styling, respects '+' icon UI targeting rules, and halts cleanly for user post approval.",
    category: "Marketing & Growth",
    uses: [
      "Stage finished AI-rendered Shorts or product clips from iPhone Photos directly into Instagram Stories",
      "Prevent accidental story playback by targeting the small `+` badge instead of live avatar rings",
      "Enforce hard human sign-off before hitting Publish / Your Story",
    ],
    platforms: ["Claude Code", "Claude", "OpenClaw", "Universal"],
    tags: ["instagram", "stories", "social-media", "shorts", "ios"],
    targetAgent: "Claude Code",
    popularityRank: 88,
    purpose:
      "Bridge local or camera-roll video exports straight into ready-to-publish Instagram Stories on a real iPhone while protecting accounts from accidental unapproved posts.",
    triggers: [
      "When asked to prepare and stage an Instagram Story from the latest video clip on iPhone",
      "When publishing finished faceless Shorts / promo clips safely with pre-post review",
    ],
    instructions: [
      "Check if `Your story` currently has an active ring; tap specifically on the `+` trigger rather than the profile ring to open the Story composer.",
      "Select the most recent Photos video asset, overlay clean readable caption text inside safe vertical margins, and stop at the final Share screen.",
      "Never tap **Your story** / **Share** without showing the user a screenshot/summary and receiving explicit approval.",
    ],
    workflows: [
      "Confirm desired caption/CTA text and inspect latest clip availability in Photos.",
      "Launch Instagram, open Story creation via safe `+` target, and pick the newest video.",
      "Place caption overlay in clear contrast safe-zone and pause on final share review screen.",
      "Publish strictly after explicit user go-ahead.",
    ],
    examples: [
      "Stage latest 9:16 explainer clip to IG Story -> Staged with caption & link sticker zone awaiting final tap approval.",
    ],
    guidelines: [
      "Adapted cleanly from Apache-2.0 Instagram skill in jfarcand/mirroir-skills (`instagram/story-from-latest-video.md`).",
      "Strictly obey social publishing consent—never auto-post publicly without confirmation.",
    ],
    outputFormat:
      "Asset verification, Story caption overlay summary, and Share confirmation checkpoint.",
  },
  {
    slug: "ios-tiktok-feed-analyst",
    logoKey: "ios-tiktok-feed-analyst",
    name: "TikTok Feed & Inbox Trend Digest",
    description:
      "Scans your real TikTok For You or Following feed and inbox strictly read-only to capture creators, hook formulas, audio context (`listen`), and engagement signals without liking or commenting.",
    category: "Video & Shorts",
    uses: [
      "Extract real-time vertical video hook patterns, creators, and view metrics directly from TikTok For You feeds",
      "Transcribe spoken reel narration with `listen` to catalog viral opening lines",
      "Operate 100% read-only—zero accidental likes, follows, comments, or shares",
    ],
    platforms: ["Claude Code", "Claude", "OpenClaw", "Universal"],
    tags: ["tiktok", "shorts", "trend-research", "hooks", "ios"],
    targetAgent: "Claude Code",
    popularityRank: 91,
    purpose:
      "Turn real-device TikTok browsing via macOS iPhone Mirroring into structured competitive & viral hook research for Video & Shorts creators without third-party scrapers.",
    triggers: [
      "When researching current viral hooks, creator formats, or niche trends on TikTok",
      "When summarizing unread TikTok inbox notifications/comments safely read-only",
    ],
    instructions: [
      "Confirm target feed tab (`For You` or `Following`) and swipe vertically cleanly between clips in read-only mode.",
      "Combine `describe_screen` (`settle_ms: 0` on playing video) with `listen` audio transcription to capture both on-screen hooks and spoken openers.",
      "Strictly prohibit tapping Like, Bookmark, Follow, Comment, or Repost buttons during research runs.",
    ],
    workflows: [
      "Launch TikTok on iPhone, verify feed tab selection, and set number of clips to sample (e.g., 5-10).",
      "For each clip, read caption, creator handle, visible metrics, and transcribe the first 3-5 spoken seconds.",
      "Swipe cleanly to next video and optionally inspect unread Inbox notifications without sending replies.",
      "Output a clean creator/hook digest table for immediate scripting use in Skillwick.",
    ],
    examples: [
      "Sample 8 TikTok For You reels -> Structured hook breakdown table (spoken opener, visual format, view count).",
    ],
    guidelines: [
      "Adapted cleanly from Apache-2.0 TikTok research skills in jfarcand/mirroir-skills (`tiktok/feed-digest.md`).",
      "Avoid high-frequency rapid swiping; keep human-paced read intervals.",
    ],
    outputFormat:
      "Structured Markdown digest of sampled creators, spoken hooks, formats, metrics, and inbox highlights.",
  },
  {
    slug: "ios-board-game-engine-agent",
    logoKey: "ios-board-game-engine-agent",
    name: "Vision-Guided Board Game MCP Agent",
    description:
      "Pairs live screenshot grid-mapping on iOS board games (such as Chess.com) with an external deterministic engine decider like Stockfish under strict frame, token, and duration budgets.",
    category: "Automation",
    uses: [
      "Bridge mobile vision (`screenshot` + coordinate board mapping) with specialized external engine deciders",
      "Enforce execution guardrails (`max_frames`, `max_tokens`, `max_seconds`, win/loss `success`/`fail` terminal checks)",
      "Execute crisp single-tap from-square / to-square gestures without invalid coordinate drift",
    ],
    platforms: ["Claude Code", "Codex", "Universal"],
    tags: ["mcp", "vision", "stockfish", "game-agent", "board"],
    targetAgent: "Claude Code",
    popularityRank: 85,
    purpose:
      "Demonstrate disciplined vision-to-engine MCP agent loops for board and turn-based mobile apps with explicit resource budgets and terminal victory/failure detection.",
    triggers: [
      "When automating a turn-based board game or visual state-machine app with an external decision engine",
      "When tuning coordinate grids, image widths, and strict max_frames/max_tokens safety caps on mobile MCP loops",
    ],
    instructions: [
      "Capture compact normalized board images (`image_width: 800`), extract structured state (e.g., FEN position), and delegate move math cleanly to the external engine (`sf_decider.py` / Stockfish).",
      "Execute exact calibrated cell taps (`tap` square from -> square to) and verify opponent move settlement before querying the next turn.",
      "Monitor terminal `success` / `fail` screen states and enforce strict frame, token, and wall-clock budget termination.",
    ],
    workflows: [
      "Calibrate board bounding coordinates and initialize the external engine solver subprocess.",
      "Loop: inspect screen, check terminal win/loss conditions, compute best move via engine, and tap move squares.",
      "Log move count, frame budget used, and final terminal outcome summary.",
    ],
    examples: [
      "Chess.com computer match -> Captures 800px board, evaluates via Stockfish decider, completes match within budget.",
    ],
    guidelines: [
      "Adapted cleanly from Apache-2.0 game & board-scene architecture in jfarcand/mirroir-skills & jfarcand/mirroir-mcp.",
      "Restrict gameplay automation strictly to offline/bot practice modes where allowed.",
    ],
    outputFormat:
      "Budget configuration, board state -> engine move log, coordinate calibration summary, and match result.",
  },
  {
    slug: "ios-calendar-scheduler",
    logoKey: "ios-calendar-scheduler",
    name: "iPhone Calendar Schedule & Event Assistant",
    description:
      "Reads today's or this month's agenda cleanly from iOS Calendar without altering state, and creates new timed events with location only after explicit user confirmation.",
    category: "Productivity",
    uses: [
      "Read daily and monthly schedules directly from iPhone Calendar without cloud calendar OAuth",
      "Check free time slots before scheduling new commitments or standups",
      "Add events with title, date, start time, and optional location gated by explicit Save approval",
    ],
    platforms: ["Claude Code", "Claude", "OpenClaw", "Universal"],
    tags: ["calendar", "scheduling", "ios", "productivity", "assistant"],
    targetAgent: "Claude Code",
    popularityRank: 88,
    purpose:
      "Cover both read-only agenda lookup and guarded event creation in native iOS Calendar so agents verify availability cleanly before writing appointments.",
    triggers: [
      "When asked what is on today's iPhone Calendar or to find an open slot this month",
      "When adding a timed event, meeting, or appointment to native iOS Calendar",
    ],
    instructions: [
      "Open **Calendar** and verify whether Today or a target month view is shown via `describe_screen` (`text_only: true` when reading).",
      "List chronological event times, titles, and locations without altering any entries during lookup requests.",
      "For new events, fill Title, Start Time, and optional Location, display the complete form summary, and wait for user approval before tapping `Add`.",
    ],
    workflows: [
      "Launch Calendar, switch to target date if needed, and extract visible schedule items.",
      "Identify conflicts or confirm availability if creating a new calendar entry.",
      "Populate event details accurately via UI fields and ask final confirmation before saving.",
    ],
    examples: [
      "Check Friday schedule and add 2pm Dentist -> Lists Friday events, previews Dentist form, waits for save sign-off.",
    ],
    guidelines: [
      "Adapted cleanly from Apache-2.0 Calendar skills in jfarcand/mirroir-skills (`check-today.md`, `create-event.md`).",
      "Respect `locale` date formatting differences cleanly (`en_US` vs `fr_CA`).",
    ],
    outputFormat:
      "Chronological daily agenda table or pre-save Calendar event confirmation sheet.",
  },
  {
    slug: "ios-notes-reminders-assistant",
    logoKey: "ios-notes-reminders-assistant",
    name: "iPhone Notes & Reminders Capture",
    description:
      "Drafts structured notes in Apple Notes (respecting title-first line conventions and header button bounds) alongside Today/Scheduled task reads and gated Reminder creation.",
    category: "Productivity",
    uses: [
      "Write structured iPhone Notes where the first line formats cleanly as the bold title",
      "Read Reminders `Today` and `Scheduled` smart lists without flipping completion checkboxes",
      "Add dated or timed tasks into Reminders only after confirming title and schedule with the user",
    ],
    platforms: ["Claude Code", "Claude", "OpenClaw", "Universal"],
    tags: ["notes", "reminders", "tasks", "ios", "productivity"],
    targetAgent: "Claude Code",
    popularityRank: 87,
    purpose:
      "Unify iOS Notes capture and Apple Reminders task tracking with measured UI quirks handled reliably (such as unlabeled compose buttons when reopening old notes).",
    triggers: [
      "When asked to jot down a note in iPhone Notes or check/add items in Apple Reminders",
      "When turning action items from an email or meeting into iPhone tasks",
    ],
    instructions: [
      "When opening **Notes**, remember iOS often reopens the last viewed note; navigate back or target the compose icon cleanly before typing.",
      "Always write the note heading as the very first line before body bullets so Apple Notes auto-titles it cleanly.",
      "In **Reminders**, read `Today` or `Scheduled` smart lists strictly read-only, and require confirmation before saving new timed reminders.",
    ],
    workflows: [
      "Classify request as Note creation, Reminders read, or Reminder creation.",
      "Execute screen read or compose step cleanly while guarding against accidental checkmarks.",
      "Verify saved Note title or upcoming Reminder due slot in the smart list.",
    ],
    examples: [
      "Save sprint checklist in Notes + Remind me Friday 9am to submit invoice -> Drafts Note and stages confirmed Reminder.",
    ],
    guidelines: [
      "Adapted cleanly from Apache-2.0 Notes & Reminders skills in jfarcand/mirroir-skills.",
      "Keep notes structured cleanly with short scannable lines.",
    ],
    outputFormat:
      "Created Note summary, Today/Scheduled Reminders list, or confirmation-gated new reminder card.",
  },
  {
    slug: "ios-clock-alarm-timer",
    logoKey: "ios-clock-alarm-timer",
    name: "iPhone Clock Alarm & Timer Automator",
    description:
      "Navigates native iOS Clock tabs to configure parameterized wake-up/focus alarms (`${ALARM_LABEL}`) and start verified countdown timers confirmed by active Pause controls.",
    category: "Mobile",
    uses: [
      "Create labeled alarms in the iOS Clock Alarm tab with repeatable parameterized time & label values",
      "Switch to the Timer tab, start countdown timers, and assert active countdown via Pause visibility",
      "Compile deterministic Clock actions cleanly into `.compiled.json` test scripts",
    ],
    platforms: ["Claude Code", "Codex", "OpenClaw", "Universal"],
    tags: ["clock", "alarm", "timer", "ios", "mobile"],
    targetAgent: "Claude Code",
    popularityRank: 84,
    purpose:
      "Provide reliable automation for native iOS Clock alarms and Pomodoro/cooking countdown timers with clear post-action verification.",
    triggers: [
      "When asked to set a labeled alarm or start a countdown timer on an iPhone",
      "When testing multi-tab native Clock workflows in mirroir-mcp",
    ],
    instructions: [
      "Launch **Clock** and confirm tab state (`Alarm` vs `Timer`) before tapping `+` or setting dials.",
      "When creating an alarm, populate Label cleanly (`${ALARM_LABEL:-Wake Up}`), review AM/PM & repeat settings, and confirm Save.",
      "When starting a timer, verify `Pause` appears on screen to prove the countdown actually started.",
    ],
    workflows: [
      "Open native Clock and navigate directly to Alarm or Timer.",
      "Configure alarm label/time OR dial countdown duration and tap Start/Save.",
      "Assert enabled alarm toggle or live `Pause` button timer state.",
    ],
    examples: [
      "Set 'Deep Work' 25m timer + 07:30 Standup alarm -> Verifies Pause active and Standup alarm toggle ON.",
    ],
    guidelines: [
      "Adapted cleanly from Apache-2.0 Clock skills in jfarcand/mirroir-skills (`set-alarm.md`, `set-timer.md`).",
      "Leave existing user alarms untouched when toggling or adding a new entry.",
    ],
    outputFormat:
      "Configured Alarm/Timer state verification and optional compiled `.compiled.json` steps.",
  },
  {
    slug: "ios-weather-maps-route-scout",
    logoKey: "ios-weather-maps-route-scout",
    name: "iOS Weather & Maps Travel Time Scout",
    description:
      "Reads current local or saved-city forecasts in Apple Weather and pulls read-only driving ETA & distance telemetry from Apple Maps without starting live turn-by-turn guidance.",
    category: "Mobile",
    uses: [
      "Fetch high/low temperatures, rain timing, and multi-day outlooks from native iOS Weather",
      "Add and monitor extra travel cities in Weather when requested",
      "Look up car travel time and mileage to any destination in Apple Maps strictly read-only",
    ],
    platforms: ["Claude Code", "Claude", "OpenClaw", "Universal"],
    tags: ["weather", "maps", "travel-time", "ios", "read-only"],
    targetAgent: "Claude Code",
    popularityRank: 85,
    purpose:
      "Combine native Apple Weather forecasting with Apple Maps route telemetry so agents answer weather and drive-time questions using real on-device data.",
    triggers: [
      "When asked for today's weather forecast, travel city forecast, or driving distance/time in Apple Maps",
      "When composing pre-departure context before scheduling meetings or errands",
    ],
    instructions: [
      "In **Weather**, read the active primary location cleanly (`query` for degree symbols `°` or rain hours) without mutating saved cities unless asked.",
      "In **Maps**, search the destination, preview Directions/Drive ETA, record exact minutes and distance, and stop cleanly before tapping Go.",
      "Wait for dynamic ETA cards to finish resolving instead of reading stale loading spinners.",
    ],
    workflows: [
      "Launch Weather (or search/add city if specified) and summarize conditions + hourly rain window.",
      "Launch Apple Maps, enter destination address or venue name, and open Drive route preview.",
      "Capture travel minutes and distance cleanly and exit without triggering active navigation.",
    ],
    examples: [
      "Should I umbrella & how long to Downtown? -> 14C afternoon showers, 22 min drive (11.4 km) via Apple Maps.",
    ],
    guidelines: [
      "Adapted cleanly from Apache-2.0 Weather & Maps skills in jfarcand/mirroir-skills.",
      "Leave turn-by-turn voice guidance unstarted during ETA checks.",
    ],
    outputFormat:
      "Concise Weather summary card plus verified Apple Maps drive duration & distance.",
  },
  {
    slug: "ios-phone-photos-bridge",
    logoKey: "ios-phone-photos-bridge",
    name: "Missed Calls & Recent Photo Share Bridge",
    description:
      "Reviews recent Missed Calls in iOS Phone safely before ever placing a callback, and shares the newest Apple Photos capture via long-press Share Sheet to Messages with approval.",
    category: "Mobile",
    uses: [
      "Switch Phone Recents directly to `Missed` filter and summarize callers + timestamps safely",
      "Place callbacks strictly only after explicit caller identity & user confirmation",
      "Share the newest screenshot or photo from Apple Photos via `long_press` into Messages",
    ],
    platforms: ["Claude Code", "Claude", "OpenClaw", "Universal"],
    tags: ["phone", "photos", "imessage", "long-press", "ios"],
    targetAgent: "Claude Code",
    popularityRank: 84,
    purpose:
      "Handle high-care personal phone & media actions—missed call review and recent photo sharing—without risking accidental dials or unintended recipients.",
    triggers: [
      "When asked who missed calling recently on iPhone or to share the latest photo/screenshot",
      "When automating `long_press` Photos share-sheet menus into Messages",
    ],
    instructions: [
      "In **Phone**, navigate to `Recents`, tap `Missed`, and read visible callers cleanly (`read-only`). Never tap a row directly if single-tap initiates an immediate call—confirm first!",
      "In **Photos**, locate the latest tile (bottom-right or top depending on grid order), use `long_press`, tap `Share`, pick Messages, and halt before pressing Send.",
      "Wait for user go-ahead on both recipient identity and attachment preview before dispatching.",
    ],
    workflows: [
      "Inspect Missed calls tab in Phone and present caller list + call times.",
      "For photo sending: open Photos, `long_press` newest asset -> Share -> Messages composer.",
      "Pause with full recipient + caption preview for explicit send/dial approval.",
    ],
    examples: [
      "Any missed calls + text latest whiteboard photo to Alex -> Lists 2 missed calls; stages whiteboard photo to Alex for approval.",
    ],
    guidelines: [
      "Adapted cleanly from Apache-2.0 Phone & Photos skills in jfarcand/mirroir-skills.",
      "Never initiate outbound phone calls autonomously without explicit per-number sign-off.",
    ],
    outputFormat:
      "Missed calls summary table or confirmed Messages photo share preview.",
  },
  {
    slug: "ios-linkedin-daily-digest",
    logoKey: "ios-linkedin-daily-digest",
    name: "LinkedIn Feed & Requests Safe Digest",
    description:
      "Scans recent iPhone LinkedIn notifications and pending connection requests strictly read-only—summarizing who reached out without accepting, ignoring, liking, or messaging.",
    category: "Marketing & Growth",
    uses: [
      "Review the last 24 hours of LinkedIn notifications, post engagement, and connection invites",
      "Extract requester names, headlines, and shared context safely with zero mutations",
      "Present a clean daily networking triage report before taking any social action",
    ],
    platforms: ["Claude Code", "Claude", "OpenClaw", "Universal"],
    tags: ["linkedin", "networking", "digest", "read-only", "social"],
    targetAgent: "Claude Code",
    popularityRank: 86,
    purpose:
      "Help busy founders, creators, and job seekers catch up on LinkedIn activity via real iPhone UI reading without brittle web scraping or unapproved profile interactions.",
    triggers: [
      "When asked to summarize LinkedIn notifications, DMs, or connection invitations from today",
      "When running a daily read-only networking check across mobile social apps",
    ],
    instructions: [
      "Open **LinkedIn**, inspect `Notifications` and `My Network` invitation previews cleanly (`read-only`).",
      "Avoid tapping Accept, Ignore, Like, Connect, or Send buttons during digest collection.",
      "Extract requester role/company context alongside engagement highlights so the user chooses follow-ups manually.",
    ],
    workflows: [
      "Launch iOS LinkedIn app and navigate to Notifications tab.",
      "Read recent engagement, comments, and job/post alerts across one bounded scroll.",
      "Check pending invitations in My Network without modifying acceptance state.",
      "Deliver grouped digest: High-Signal Invites, Comment Replies, and Profile Views.",
    ],
    examples: [
      "LinkedIn daily catch-up -> 3 recruiter/founder invites + 2 comments needing replies summarized cleanly.",
    ],
    guidelines: [
      "Adapted cleanly from Apache-2.0 LinkedIn skill in jfarcand/mirroir-skills (`linkedin/daily-digest.md`).",
      "Strictly zero-write mode unless the user explicitly asks to reply afterwards.",
    ],
    outputFormat:
      "Grouped Markdown LinkedIn networking digest with actionable follow-up suggestions.",
  },
  {
    slug: "ios-health-fitness-strava-tracker",
    logoKey: "ios-health-fitness-strava-tracker",
    name: "Apple Fitness, Health & Strava Digest",
    description:
      "Reads Move rings, steps, distance, Santé (Apple Health) summaries, and followed friends' Strava workouts from yesterday into a read-only personal wellness briefing.",
    category: "Data & Analytics",
    uses: [
      "Pull Move calories, Exercise minutes, steps, and weekly running totals straight from iOS Fitness / Santé",
      "Summarize yesterday's Strava club or friends activities (athlete, distance, pace, elapsed time)",
      "Read localized FR/EN Health screens cleanly with zero kudos/comment side effects",
    ],
    platforms: ["Claude Code", "Claude", "OpenClaw", "Universal"],
    tags: ["fitness", "apple-health", "strava", "analytics", "ios"],
    targetAgent: "Claude Code",
    popularityRank: 86,
    purpose:
      "Consolidate personal activity tracking across Apple Fitness, Health (Santé), and Strava directly from iOS into clear daily telemetry without granting third-party health cloud access.",
    triggers: [
      "When asked for today's Apple Fitness rings/steps, Apple Health summary, or Strava friends recap",
      "When analyzing personal workout consistency across on-device iOS apps",
    ],
    instructions: [
      "Launch **Fitness** / **Santé** (`Health`), verify Summary tab (`Résumé` in `fr_FR`), and extract Move calories, Steps, Distance, and latest workout read-only.",
      "In **Strava**, scan the Following feed strictly read-only without tapping Kudos or commenting unless asked.",
      "Treat health numbers privately—do not transmit or log metrics externally beyond the active local response.",
    ],
    workflows: [
      "Open Apple Fitness / Health summary and read daily rings, step count, distance, and recent workout card.",
      "Optionally open Strava feed and record followed athletes' workouts from the past 24 hours.",
      "Synthesize an easy-to-read Personal & Social Activity Digest table.",
    ],
    examples: [
      "Fitness + Strava check -> Move 540 kcal, 8,920 steps, 3 friends ran 5-10km yesterday.",
    ],
    guidelines: [
      "Adapted cleanly from Apache-2.0 Fitness, Santé & Strava skills in jfarcand/mirroir-skills.",
      "Never post comments, give kudos, or alter Health targets unless requested.",
    ],
    outputFormat:
      "Structured Daily Rings/Health metrics card + yesterday's Strava activity recap.",
  },
  {
    slug: "ios-doordash-deals-scout",
    logoKey: "ios-doordash-deals-scout",
    name: "Local DoorDash Deals & Promo Finder",
    description:
      "Browses nearby DoorDash promos, $0 delivery offers, and free-item bundles strictly read-only on your iPhone—never adding to cart or placing orders.",
    category: "Business & Strategy",
    uses: [
      "Compare nearby DoorDash store discounts, free-delivery tags, and spend-X-save-Y promos",
      "Extract merchant ratings, delivery ETAs, and promo conditions cleanly for side-by-side comparison",
      "Guarantee zero cart mutations or checkout triggers during deal discovery",
    ],
    platforms: ["Claude Code", "Claude", "OpenClaw", "Universal"],
    tags: ["doordash", "deals", "comparison", "read-only", "ios"],
    targetAgent: "Claude Code",
    popularityRank: 83,
    purpose:
      "Scout live local delivery discounts and bundle offers directly in the user's real DoorDash location feed while remaining strictly read-only.",
    triggers: [
      "When asked to find the best nearby DoorDash deals, discounts, or $0 delivery fee offers",
      "When comparing promo terms across local restaurants quickly without ordering",
    ],
    instructions: [
      "Open **DoorDash**, verify the active delivery address, and browse Offers / Deals sections (`read-only`).",
      "Record restaurant name, promo headline (e.g. `20% off $25+`, `$0 Delivery`), ETA, and rating across a short scroll.",
      "Never tap `Add to Cart` or checkout actions—only present ranked options back to the user.",
    ],
    workflows: [
      "Launch DoorDash and verify current address header.",
      "Navigate to Deals/Offers filter and scan top promo listings.",
      "Normalize minimum spend and discount rules into a ranked comparison table.",
    ],
    examples: [
      "Find dinner deals nearby -> Ranks top 6 local DoorDash promos by effective discount & lowest minimum spend.",
    ],
    guidelines: [
      "Adapted cleanly from Apache-2.0 DoorDash skill in jfarcand/mirroir-skills (`doordash/deals.md`).",
      "Zero purchasing or cart modification permitted during research.",
    ],
    outputFormat:
      "Ranked Markdown table of nearby DoorDash promos with minimums, discounts, and ETAs.",
  },
  {
    slug: "ios-settings-appstore-manager",
    logoKey: "ios-settings-appstore-manager",
    name: "iPhone Storage, Info & App Store Manager",
    description:
      "Inventories installed iPhone apps & storage footprints, inspects system About details (EN/FR), and handles conditional App Store search/installs or approval-locked app uninstalls safely.",
    category: "Mobile",
    uses: [
      "Navigate Settings > General > iPhone Storage to audit installed apps and reclaim heavy storage hogs",
      "Inspect iOS version, model, and capacity safely across English/French Settings screens",
      "Handle dynamic App Store `GET` vs paid price buttons conditionally and guard uninstall actions strictly",
    ],
    platforms: ["Claude Code", "Claude", "OpenClaw", "Universal"],
    tags: ["ios-settings", "app-store", "storage", "device-info", "mobile"],
    targetAgent: "Claude Code",
    popularityRank: 85,
    purpose:
      "Manage high-privilege iPhone device utility tasks—app storage inventories, system About diagnostics, and App Store installation—with strict opt-in permission boundaries.",
    triggers: [
      "When asked to list large apps eating iPhone storage, verify iOS version, or install an App Store app",
      "When uninstalling an unused iOS app only upon explicit user initiation and confirmation",
    ],
    instructions: [
      "Follow strict Settings boundary: only open **Settings** when the user explicitly requests Settings/Storage/About inspection or app uninstall.",
      "In **App Store**, read search results carefully—tap `Get` only for confirmed free apps and stop immediately if a purchase price or payment confirmation appears.",
      "Never confirm paid App Store charges or destructive app removals without explicit final user approval.",
    ],
    workflows: [
      "Route request to Storage Audit (`Settings > General > iPhone Storage`), About Info, App Store Install, or Uninstall.",
      "Capture inventory list across bounded scrolls or conditionally verify free `Get` download status.",
      "Report storage sizes, install completion, or await confirmation prior to destructive actions.",
    ],
    examples: [
      "Audit biggest iPhone storage apps -> Lists top 15 apps + sizes cleanly for manual user cleanup decisions.",
    ],
    guidelines: [
      "Adapted cleanly from Apache-2.0 Settings & App Store skills in jfarcand/mirroir-skills.",
      "Handle `fr_CA`/`fr_FR` localized labels (`Réglages`, `Général`, `Informations`) alongside English gracefully.",
    ],
    outputFormat:
      "Installed app storage table, device diagnostics card, or conditional App Store action report.",
  },
  {
    slug: "ios-findmy-location-notifier",
    logoKey: "ios-findmy-location-notifier",
    name: "Find My Departure & Vehicle Status Watcher",
    description:
      "Checks Find My (Localiser) shared locations to notify approved contacts on departure or live driving ETA, and audits vehicle diagnostics/recalls cleanly from companion apps like MySubaru.",
    category: "Automation",
    uses: [
      "Verify whether a sharing contact has left a saved place in Apple Find My (`Localiser`) per check cycle",
      "Prepare contextual driving-ETA or departure alerts in Messages gated behind user confirmation",
      "Check connected car diagnostics, service intervals, and recall notices strictly read-only",
    ],
    platforms: ["Claude Code", "Claude", "OpenClaw", "Universal"],
    tags: ["find-my", "localiser", "vehicle", "cross-app", "automation"],
    targetAgent: "Claude Code",
    popularityRank: 83,
    purpose:
      "Perform privacy-conscious status checks across Apple Find My and connected vehicle dashboards without ever mutating remote locks, engine start controls, or unapproved texts.",
    triggers: [
      "When asked to check if someone sharing location in Find My left a place and prepare an ETA text",
      "When reading connected car diagnostics, recalls, or maintenance intervals safely",
    ],
    instructions: [
      "In **Find My / Localiser**, run one read-only location check per invocation, compare against target place name, and stage any Messages notification only if departure/ETA conditions match.",
      "In vehicle companion apps (**MySubaru**, etc.), read diagnostics, fuel/range, recalls, and service intervals ONLY; strictly prohibit tapping remote lock, unlock, horn, or engine start.",
      "Respect localized labels (`Personnes`, `Localiser`, `Messages`) cleanly.",
    ],
    workflows: [
      "Open target app (Find My / Localiser or companion vehicle app) and verify read-only home screen.",
      "Extract current location zone or vehicle diagnostic/recall summary.",
      "If cross-app alert applies, draft Messages notification and halt for explicit send confirmation.",
    ],
    examples: [
      "Check MySubaru recalls + check if Alex left Office -> Reports 0 recalls, confirms departure, stages ready-to-send text.",
    ],
    guidelines: [
      "Adapted cleanly from Apache-2.0 location & vehicle skills in jfarcand/mirroir-skills (`find-my-left-place.md`, `vehicle-status.md`).",
      "Zero autonomous vehicle actuation or background stalking—strict single-check explicit consent model.",
    ],
    outputFormat:
      "Point-in-time status report and optional confirmation-gated iMessage draft.",
  },
  {
    slug: "ios-scene-game-qa-probe",
    logoKey: "ios-scene-game-qa-probe",
    name: "Real-Device Scene Game & Expo Debug QA",
    description:
      "Automates real-time action/scene mobile QA probes (Brawl Stars virtual controls, frame/token budgets, `QUITTER`/`Vaincu` win/loss detection) plus React Native shake-debug menu checks in Expo Go.",
    category: "Testing & QA",
    uses: [
      "Run bounded real-time scene probes (`max_frames`, `max_tokens`, `max_seconds`) with multi-control gestures",
      "Assert scene terminal outcomes cleanly (`success` / `fail` visible state tokens) in runner CI smoke checks",
      "Trigger Expo Go React Native developer debug menus cleanly via `shake` gesture assertions",
    ],
    platforms: ["Claude Code", "Codex", "Cursor", "Universal"],
    tags: ["game-qa", "scene-testing", "expo-go", "debug-menu", "mobile-qa"],
    targetAgent: "Claude Code",
    popularityRank: 85,
    purpose:
      "Provide reusable QA probe templates for continuous real-time iOS scene apps/games and native React Native debug-gesture verification.",
    triggers: [
      "When benchmarking frame rate, control responsiveness, or token budgets on an iOS canvas/game scene",
      "When verifying Expo Go shake debug menu opening in automated iOS test suites",
    ],
    instructions: [
      "Configure explicit `budget` ceilings (`max_frames`, `max_tokens`, `max_seconds`) before launching real-time scene probes so runs never spiral.",
      "Declare clear `success` and `fail` visible screen text tokens prior to control interaction.",
      "For Expo Go debug tests, wait for `${APP_SCREEN:-Home}` confirmation before invoking the simulated hardware `shake` gesture.",
    ],
    workflows: [
      "Load scene probe budgets and win/fail terminal screen assertions (or Expo Go target app state).",
      "Execute bounded real-time control inputs (`move`, `fire`) or native `shake` debug trigger.",
      "Assert expected overlay/menu/result token and emit compiled smoke verdict.",
    ],
    examples: [
      "Expo Go shake debug smoke check + 12-frame Brawl Stars scene token probe -> Both pass within resource caps.",
    ],
    guidelines: [
      "Adapted cleanly from Apache-2.0 scene-game & Expo testing skills in jfarcand/mirroir-skills (`brawl-stars/*`, `shake-debug-menu.md`).",
      "Use synthetic fixtures (`runner/samples/game-scene`) whenever validating runner logic in CI.",
    ],
    outputFormat:
      "Budget utilization metrics, frame assertion log, and deterministic smoke check status.",
  },
];
