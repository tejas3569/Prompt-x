# Skillwick AI — Intelligent Prompt Engineering SaaS Platform

Skillwick AI transforms simple ideas, rough notes, or underperforming drafts into clear, structured, high-precision AI prompts compatible with **ChatGPT, Google Gemini, Claude, DeepSeek, Microsoft Copilot, Grok**, and other assistants.

## Key Features

- **Core Prompt Enhancement Engine**: Intent-first server-side meta-prompting architecture that identifies goals, surfaces missing context, defines an appropriate AI role, sets constraints, and avoids padding/bloat.
- **7 Enhancement Modes**:
  - `Quick Enhance` — Tightens clarity without unnecessary length
  - `Professional Enhance` — Balanced structure with role, context, and deliverables
  - `Expert Enhance` — Deep specifications, constraints, and verification standards
  - `Developer Mode` — Tailored for architecture, software development, and debugging
  - `Creative Mode` — Storytelling, brand voice, and original concepts
  - `Academic Mode` — Research, step-by-step explanations, and pedagogical rigor
  - `Business Mode` — Strategy, GTM plans, KPIs, and executive framing
- **6 AI Platform Targets**: `Universal AI` (default), `ChatGPT`, `Google Gemini`, `Claude`, `DeepSeek`, and `Microsoft Copilot`.
- **Prompt Studio (`/studio`)**: Split-screen workspace (stacked on mobile) with **Enhance Idea** and **Improve Existing Prompt** workflows, editable output, improvement explanations (*Why It Improved*), optional alternative prompt versions, copy to clipboard, regeneration, and `.md` / `.txt` export.
- **Visitor-First Access**: Visitors can try prompt enhancement immediately without registration.
- **Authentication & Dashboard (`/auth`, `/dashboard`, `/settings`)**: Supabase Auth (email/password + Google OAuth), saved prompt library, favorites, search/category filtering, privacy controls, and Row Level Security (RLS).
- **Provider Abstraction & Security**: Server-side AI calls only (`openai`, `gemini`, `anthropic`, `deepseek`), Zod request validation, input length limits, sliding-window + daily rate limiting, and explicit setup messaging when API keys are not configured.

## Tech Stack

- **Frontend**: Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, Lucide Icons
- **Backend**: Next.js Server-Side Route Handlers (`/api/enhance`, `/api/prompts`, `/api/profile`, `/api/health`)
- **Validation & Security**: Zod, sliding-window rate limiter, HTTP security headers
- **Database & Auth**: Supabase (PostgreSQL + Auth + Row Level Security)
- **AI Providers**: OpenAI (and OpenAI-compatible endpoints), Google Gemini, Anthropic Claude, DeepSeek

## Installation

1. Clone the repository and install dependencies:
   ```bash
   git clone https://github.com/tejas3569/Prompt-x.git
   cd Prompt-x
   npm install
   ```

2. Copy the environment template:
   ```bash
   cp .env.example .env.local
   ```

3. Configure at least one AI provider key in `.env.local`.

## Environment Variables

| Variable | Required | Description |
| --- | --- | --- |
| `AI_PROVIDER` | Optional | Explicit provider: `openai`, `gemini`, `anthropic`, or `deepseek`. Auto-detects if unset. |
| `OPENAI_API_KEY` | One AI key required | OpenAI API key (or compatible API key) |
| `OPENAI_MODEL` | Optional | Default: `gpt-4o-mini` |
| `OPENAI_BASE_URL` | Optional | Default: `https://api.openai.com/v1` (supports OpenRouter, Groq, Azure, Ollama) |
| `GEMINI_API_KEY` | One AI key required | Google Gemini API key |
| `GEMINI_MODEL` | Optional | Default: `gemini-3.8-flash` |
| `ANTHROPIC_API_KEY` | One AI key required | Anthropic Claude API key |
| `ANTHROPIC_MODEL` | Optional | Default: `claude-3-5-haiku-latest` |
| `DEEPSEEK_API_KEY` | One AI key required | DeepSeek API key |
| `DEEPSEEK_MODEL` | Optional | Default: `deepseek-chat` |
| `NEXT_PUBLIC_SUPABASE_URL` | Optional* | Supabase project URL (*required for Auth, Dashboard & Saved History) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Optional* | Supabase public anon key |
| `NEXT_PUBLIC_SITE_URL` | Optional | Canonical public site URL (e.g. `https://skillwick.ai`) |
| `NEXT_PUBLIC_APP_URL` | Optional | Legacy application origin fallback (default `http://localhost:3000`) |
| `RATE_LIMIT_MAX_REQUESTS` | Optional | Per-window requests on `/api/enhance` (default `15`) |
| `RATE_LIMIT_WINDOW_MS` | Optional | Rate-limit window in ms (default `60000`) |
| `RATE_LIMIT_DAILY_MAX` | Optional | Max requests per 24h per client/user (default `120`) |

## Supabase Setup

1. Create a project at [supabase.com](https://supabase.com).
2. Open the **SQL Editor** in your Supabase dashboard and run [`supabase/schema.sql`](supabase/schema.sql). This creates:
   - `public.profiles` (with automatic trigger on user sign-up)
   - `public.prompts` (prompt history, saved prompts, favorites)
   - Strict Row Level Security (RLS) policies ensuring users can only access and delete their own records.
3. In **Authentication -> Providers**, enable **Email** (and optionally **Google OAuth** with redirect URL `<your-domain>/auth/callback`).
4. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` to `.env.local`.

## AI Provider Setup

Skillwick AI routes all AI calls through `src/lib/ai/registry.ts` and `src/lib/ai/engine.ts`.
- **Never** prefix secret AI keys with `NEXT_PUBLIC_`.
- To add a new provider later, implement the `AIProvider` interface in `src/lib/ai/providers/` and register it in `src/lib/ai/registry.ts`.
- If no provider API key is configured, Skillwick AI returns HTTP `503` with clear setup instructions rather than generating fake responses.

## Local Development Commands

```bash
# Start development server
npm run dev

# Run TypeScript type check
npx tsc --noEmit

# Run ESLint
npm run lint

# Run unit tests
node --experimental-strip-types --test tests/core.test.ts

# Production build & start
npm run build
npm run start
```

## Deployment (Vercel)

1. Push the repository to GitHub/GitLab/Bitbucket.
2. Import the project in **Vercel**.
3. Add the environment variables from `.env.example` into Vercel Project Settings -> Environment Variables.
4. Set `NEXT_PUBLIC_APP_URL` to your production URL and add `https://<your-domain>/auth/callback` to Supabase Auth Redirect URLs.
5. Deploy.
