# Skillwick AI — Live Site Map & Audit (`https://promptx.kolab-org.in`)

**Explored:** 2026-12-27 using headless Google Chrome (real browser via CDP) at **Desktop (`1440×900`)** and **Mobile (`390×844`)**.
**Scope:** Guest (logged-out) session. No credentials requested, no emails/API keys printed.

---

## Health Summary

- **Console errors:** `0` across all 13 main pages and 9 guides (desktop & mobile)
- **Network errors (`>= 400`):** `0`
- **Broken internal links (from `/`):** `0`
- **Broken images (`naturalWidth === 0`):** `0`
- **Horizontal overflow (`mobile` & `desktop`):** `false` on all 13 pages

---

## Old Video Assets & Code References

| Asset / File | Size / Location | Notes |
| --- | --- | --- |
| `public/video/skillwick-ad.mp4` | ~20 MB (60s, 1920×1080) | Current desktop/laptop tour video |
| `public/video/skillwick-ad-short.mp4` | ~19 MB (60s, 1080×1920) | Current mobile vertical tour video |
| `public/video/skillwick-poster-wide.jpg` | 215 KB | Desktop poster image |
| `public/video/skillwick-poster-short.jpg` | 220 KB | Mobile poster image |
| `src/components/landing/ShowcaseVideoSection.tsx` | Lines 10–13 + labels | Defines `DESKTOP_SRC`, `MOBILE_SRC`, `DESKTOP_POSTER`, `MOBILE_POSTER`, `"Full 60-Second Tour"`, `"Watch with sound · 1:00"`, `aria-label`, and `alt` text |
| `src/app/page.tsx` | `<ShowcaseVideoSection />` | Mounts the video section below the Hero |

---

## Naming & Consistency Mismatches Found

1. **Domain vs. Brand name (`PromptX` vs `Skillwick AI`)**
   - The live URL is **`https://promptx.kolab-org.in`** and the repository folder is `promptx-ai` (`README.md` points to `Prompt-x` and mentions `https://skillwick.ai` as an example canonical URL).
   - Visible UI text across all 13 live pages and 9 guides consistently says **Skillwick AI** (`0` visible occurrences of "PromptX" in rendered page copy).
   - **Action for new videos:** Use **`promptx.kolab-org.in`** in the Outro and call-to-action (the old 60s tour showed `skillwick.ai`).
2. **Target AI list differs by page**
   - `/studio` Target AI App dropdown: **6 platforms** — `Universal AI`, `ChatGPT`, `Google Gemini`, `Claude`, `DeepSeek`, `Microsoft Copilot` (does not list `Grok` or `Cursor`).
   - `/prompts` Filter AI app dropdown: **10 choices** — `Claude`, `ChatGPT`, `Gemini`, `DeepSeek`, `Perplexity`, `Grok`, `Microsoft Copilot`, `Llama & Mistral`, `Midjourney / FLUX / Imagen`, `Veo / Sora / Runway`.
   - `/studio?view=storyboard` app pills: **5 choices** — `ChatGPT`, `Gemini`, `Claude`, `AGY`, `Any AI`.
3. **Minor Skills Hub UI note**
   - While clicking through `/skills` panels, clicking into `AI Tools` / `Create New` / `My Skills` leaves the `AI Generator` / `AI Tools` hidden DOM panels mounted (expected for state preservation, zero visual overlap).
4. **Login-gated views (not recorded as signed-in yet)**
   - `/dashboard` shows *"Sign in to access your Dashboard"*.
   - `/settings` shows *"Guest Session"* (Profile & Studio Defaults hidden until signed in; Privacy Controls checkbox disabled).
   - `/skills` → `My Skills` requires sign-in to store and view saved skills.
   - *If you would like signed-in screens in the tutorial, please sign in yourself in a browser window or approve showing the guest/empty states.*

---

## Live Navigation Structure

- **Top Header (Desktop, 5 links + Sign in):** `Matcher` (`/finder`), `Studio` (`/studio`), `Prompts` (`/prompts`), `Skills Hub` (`/skills`), `Guides` (`/guides`), plus `Sign in` (`/auth`).
- **Footer Links:**
  - *Platform:* Idea Matcher, Skillwick Studio, Prompt Library, Skills Hub, Skillwick Guides, Dashboard, Documentation, Pricing & Roadmap, About Skillwick.
  - *Use Cases:* Skillwick for ChatGPT, Skillwick for Gemini, Skillwick for Claude, Skillwick Developer Mode.
  - *Account & Security:* Sign in / Sign up, Preferences & Privacy, FAQ (`/#faq`).

---

## Page-by-Page Inventory (Live Verified)

### 1. Home (`/`)
- **Purpose:** Introduces Skillwick AI and routes beginners straight into their goal.
- **Key Sections:**
  - **Hero:** `"Turn rough prompts into production-ready AI specs."`, badge `"1,540+ TESTED SKILLS"`, buttons `Explore Skills Hub` and `Open Skillwick Studio`.
  - **Quick Prompt Helper:** Input box + 7 mode buttons (`Quick`, `Professional`, `Expert`, `Developer`, `Creative`, `Academic`, `Business`) + `Improve My Prompt` + `Full Studio →`.
  - **Tour Video Section:** `"See Skillwick AI in action."` (currently `Full 60-Second Tour` — plays `/video/skillwick-ad.mp4` on desktop and `/video/skillwick-ad-short.mp4` on mobile, with `"Watch with sound · 1:00"` overlay).
  - **Start Here Helper Panel (`Everything here, explained simply`):** 5 interactive tabs — `Idea Matcher`, `Skills Hub`, `Prompt Library`, `Prompt Studio`, `Story → Visuals` — each with sample previews (`Copy to Clipboard`) and direct links.
  - **How Skillwick works for beginners** & **Common questions (FAQ)** accordion (including *"What is an AI Skill and how do beginners use it?"*).

### 2. Idea Matcher (`/finder`)
- **Purpose:** Guides users from any plain-English idea to the **top 3 matching Skills** and **top 3 matching Prompts** (or builds a custom Skill + Prompt pair if no close match exists).
- **3-Step Flow:** `1 Describe Idea` → `2 Quick Questions` → `3 Matched & Generated`.
- **Starter Chips (8):** `Build a website`, `Story → Video short`, `Generate product images`, `Mobile app UI`, `Backend API & auth`, `AI agent workflow`, `Launch & marketing plan`, `UI design system`.
- **Actions:** `Next: Quick Questions` (adaptive Q&A by category) or `Skip & Match Now`. Right sidebar: `"How it works (30 sec)"` + plain-English Skill vs Prompt explanation.
- **Results:** Top 3 matching Skills + Top 3 matching Prompts with `% match`, Preview modal, Copy, `.md` download, inline variable filler, `Enhance`, plus `Instant Custom Pack` and `Generate with AI`.

### 3. Prompt Studio (`/studio`)
- **Workspace Switcher (3 tabs):** `AI Prompt Improver`, `Ready Prompts 500+`, `Story → Visuals`.
- **Left Input Panel:**
  - Toggle: `Enhance Idea` vs `Improve Draft`.
  - Quick example chips (5): `Portfolio website`, `Debug React re-renders`, `Explain transformers`, `Product launch email`, `Sci-fi short story`.
  - Prompt textarea + `TARGET AI APP` dropdown (6 options) + `STYLE MODE` dropdown (7 modes: Quick, Professional, Expert, Developer, Creative, Academic, Business).
  - `More options (length, topic, tone & rules)` collapsible: `TOPIC CATEGORY` (8 categories), Detail pills (`Short`, `Balanced`, `Detailed`), Tone, Audience, Output Format, Custom Rules, and checkbox for 2 alternatives.
  - Primary button: `Enhance Prompt` (plus `Reset`).
- **Right Output Panel:** Tabs `Enhanced Prompt`, `Why It Improved` (and `Alternatives` when requested), inline editing, Copy, Regenerate, Save/Favorite (signed-in), and `.md` / `.txt` export.

### 4. Story → Visuals (`/studio?view=storyboard`)
- **Purpose:** Converts stories/concepts into copy-ready **Image** prompts or timed **Video scene** prompts.
- **Mode Switcher:** `Images` vs `Video`.
- **Highlighted Matcher Bar:** `"Find Matching Skills & Prompts [NEW]"` (`Find Skill & Prompt` button) — finds visual Skills + Prompts right inside Studio or generates a custom pair.
- **Image Mode Controls (live verified):**
  - Example chips: `Watchmaker portrait`, `Headphone product shot`, `Cozy Kyoto cafe`.
  - App pills (`Paste into`): `ChatGPT`, `Gemini`, `Claude`, `AGY`, `Any AI`.
  - Style (8): `Realistic Photo`, `Product / Studio Shot`, `3D Render / Isometric`, `Digital Illustration`, `Minimalist / Brand Design`, `Dark Modern Tech`, `35mm Film Photography`, `Painting / Fine Art`.
  - Mood (6): `Golden Sunset`, `Moody Night`, `Soft Daylight Studio`, `Cozy & Warm`, `Dramatic Contrast`, `Misty Morning`.
  - Size (4): `16:9 Wide`, `9:16 Vertical`, `1:1 Square`, `4:5 Portrait`.
  - Count: `1 image` to `4 images`.
  - `More options`: Camera framing, character/product consistency, avoid list.
- **Video Mode Controls:** Similar compact layout with video styles, total length, camera motion, scene count, and voiceover/sound cues under `More options`.
- **Actions:** `Create Image Prompts` / `Create Video Prompts` (live AI) + `Quick Draft (Instant)` (works without AI wait).

### 5. Prompt Library (`/prompts`)
- **Header:** `"500+ Ready Prompts"`, `Story → Visuals` shortcut button.
- **Controls:** Search bar, `Filters` button (`AI app` 10 options, `Level`: Beginner/Intermediate/Advanced, `Has blanks to fill`), `Saved` bookmark toggle, `Sort` (`All`, `A–Z`, `Trending`, `Popular`).
- **Topics:** `All`, `Images & Art`, `Videos & Reels`, `Websites`, `UI Design`, `Coding`, `Writing`, `Marketing`, `Studying`, plus `More topics` toggle revealing remaining topics (16 total).
- **Card & Modal:** Click `Use Prompt` to open the modal (`1 Fill in the blanks`, `2 Which AI app are you using?`, `3 Your ready prompt` with `Copy Prompt`, `Improve with AI`, and Bookmark icon), or quick `Copy` right on the card.

### 6. Skills Hub (`/skills`)
- **6 Sidebar Panels:**
  1. **Overview:** Hero strip (`Generate Skill`), `Best & Featured Skills`, `Trending Skills`, `Recently Added`, and summary cards (`1,540 Skills`, `Saved Library`, `SKILL.md + ZIP`).
  2. **Discover Skills:** Search, Category & Sort filters, paginated grid of 1,540 skills (`View & Use` modal with Copy/Download/Rewrite/Import, `Previous` / `Next`).
  3. **AI Generator:** Describe a goal → pick target agent, category, complexity (`Focused`, `Standard`, `Comprehensive`) → `Enhance in Skillwick & Generate SKILL.md`.
  4. **AI Tools (5 tools):**
     - `Quality Analyzer` — 100-point rubric & safety check.
     - `Skill Improver` — sharpens weak triggers, rules, and examples.
     - `Agent Compatibility` — tests across 9 AI coding agents.
     - `Name Generator` — clean names, slugs, and taglines.
     - `AI Translator` — translates SKILL.md while preserving frontmatter & code blocks.
     - Includes `Load Sample SKILL.md` and `Upload .md / .zip`.
  5. **Create New:** Structured manual editor compiling into `SKILL.md` preview with live quality score & safety badge.
  6. **My Skills:** Saved skills library (requires sign-in), version history (`v1 → v2`), favorites, and `.md` / `.zip` export.

### 7. Guides (`/guides` + 9 individual guides)
- All 9 guides load cleanly (`netErr=0`, `0` PromptX occurrences):
  1. `/guides/skillwick-for-chatgpt`
  2. `/guides/skillwick-for-gemini`
  3. `/guides/skillwick-for-claude`
  4. `/guides/skillwick-for-deepseek`
  5. `/guides/skillwick-for-copilot`
  6. `/guides/skillwick-developer-prompts`
  7. `/guides/skillwick-business-prompts`
  8. `/guides/skillwick-academic-prompts`
  9. `/guides/skillwick-creative-prompts`

### 8. Dashboard (`/dashboard`) — *Auth-gated*
- Signed-out state: Prompts user to sign in (`Sign in / Create Account`) or try `Open Prompt Studio`.

### 9. Settings (`/settings`) — *Partially auth-gated*
- Guest view shows `Profile & Studio Defaults` prompt to sign in (`Sign in`) plus visible `Privacy Controls` explaining automatic history saving & Row Level Security (disabled until signed in).

### 10. Sign In / Sign Up (`/auth`)
- Tabs: `Login` and `Sign Up`.
- Fields: Full Name (Sign Up), Email Address, Password with **5-point Strong Password Requirements** checklist (`8+ chars`, uppercase, lowercase, number, special char), `Forgot password?`, and `Sign In with Email`.
- Link to try Prompt Studio free without registering.

### 11. Documentation (`/docs`)
- **`1. Installing Exported Skill Packs`:**
  - **Claude Code:** `~/.claude/skills/<skill-slug>/SKILL.md` (+ `references/checklist.md`).
  - **Cursor IDE Rules:** `.cursor/rules/<skill-slug>.mdc`.
  - **ChatGPT & Gemini:** Copy to Clipboard → Custom Instructions, Projects, or Gemini Gems.
- **`2. Anatomy of a High-Scoring Skill Pack`:** Frontmatter metadata, triggers, rules, workflow, examples, and safety hygiene.

### 12. Pricing & Roadmap (`/pricing`)
- Three transparent cards clearly distinguishing **LIVE** vs **Planned** tiers:
  - **`Free`** — Available Now (`$0 forever`, all core Studio modes, 6 AI targets, improve + explanations, `.md`/`.txt` exports).
  - **`Pro`** — Planned roadmap (no active billing).
  - **`Premium`** — Planned roadmap (no active billing).

### 13. About (`/about`)
- Explains the mission, **5-Provider Server-Side Fallback Engine** (`Groq Llama 3.3 70B → Google Gemini → OpenRouter → Anthropic Claude → DeepSeek`), curated/generated Agent Skills standard, SSRF & safety validation, and design principles.
