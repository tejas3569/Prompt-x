import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, FileText, Lock, Scale, ShieldCheck, UserCheck } from "lucide-react";
import { SkillwickBotAvatar } from "@/components/motion/SkillwickBotAvatar";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { TypewriterSplitText } from "@/components/ui/TypewriterText";
import { SITE_NAME } from "@/lib/seo/site";

const CREATOR_NAME = "Tejas Kommana";
const CREATOR_LINKEDIN_URL = "https://www.linkedin.com/in/tejas-kommana-224019437";
const EFFECTIVE_DATE = "December 28, 2026";

export const metadata: Metadata = {
  title: "Legal Document — Terms, Privacy & Disclaimers",
  description:
    "Official legal document for Skillwick AI covering Terms of Use, Privacy Policy, AI output disclaimers, skill licensing & attribution, security practices, and creator contact details.",
  alternates: {
    canonical: "/legal",
  },
};

const SECTIONS = [
  { id: "terms", label: "Terms of Use" },
  { id: "privacy", label: "Privacy Policy" },
  { id: "ai-disclaimer", label: "AI & Content Disclaimer" },
  { id: "licensing", label: "Skill Licensing & Attribution" },
  { id: "security", label: "Security Practices" },
  { id: "contact", label: "Creator & Legal Contact" },
];

export default function LegalPage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-14 sm:px-6 lg:px-8 space-y-10">
      {/* Header */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <SkillwickBotAvatar
            type="mech"
            color="#EA580C"
            size={34}
            state="default"
            label="Legal guide assistant"
          />
          <Badge variant="accent">Legal &amp; Governance</Badge>
          <span className="font-mono text-xs text-ink-muted">
            Effective: {EFFECTIVE_DATE}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink">
          <TypewriterSplitText
            prefix="Skillwick AI "
            highlight="Legal Document"
            highlightClassName="font-[family-name:var(--font-editorial)] italic font-normal text-[#F97316] tracking-normal"
            inline
            showUnderline
            underlineColorClass="bg-[#EA580C]"
            charDelayMs={22}
            startDelayMs={60}
          />
        </h1>

        <p className="text-base text-ink-secondary leading-relaxed max-w-3xl">
          This document sets out the Terms of Use, Privacy Policy, AI disclaimers, licensing &amp; attribution rules, and security commitments for {SITE_NAME}. By accessing or using {SITE_NAME}, you agree to these terms.
        </p>

        {/* Creator & Direct Contact Banner */}
        <Card className="p-5 sm:p-6 border-[#EA580C]/45 bg-surface flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#FDBA74]">
              <UserCheck className="h-3.5 w-3.5 text-[#EA580C]" />
              <span>Creator &amp; Legal Operator</span>
            </div>
            <p className="text-lg font-bold text-ink">{CREATOR_NAME}</p>
            <p className="text-sm text-ink-secondary">
              Founder &amp; Maintainer of {SITE_NAME}. For legal inquiries, attribution updates, or takedown requests, reach out via LinkedIn.
            </p>
          </div>
          <a
            href={CREATOR_LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-[#EA580C] bg-[#EA580C] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#F97316] whitespace-nowrap"
          >
            <span>Connect on LinkedIn</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </Card>

        {/* Quick Navigation */}
        <nav aria-label="Legal document sections" className="flex flex-wrap gap-2 pt-1">
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="rounded-lg border border-border-subtle bg-surface px-3 py-1.5 text-xs font-medium text-ink-secondary hover:border-[#EA580C]/60 hover:text-ink transition-colors"
            >
              {s.label}
            </a>
          ))}
        </nav>
      </section>

      {/* 1. Terms of Use */}
      <Card id="terms" className="scroll-mt-24 p-6 sm:p-8 bg-surface space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border-strong bg-elevated text-[#EA580C]">
            <Scale className="h-4 w-4" />
          </div>
          <h2 className="text-xl font-bold text-ink">1. Terms of Use</h2>
        </div>
        <div className="space-y-3 text-sm text-ink-secondary leading-relaxed">
          <p>
            <strong className="text-ink">Guest &amp; Account Access:</strong> You may browse the Skills Hub, Prompt Library, and core studio features as a guest without creating an account. Creating an optional account allows you to sync saved prompts, custom skills, and preferences. You are responsible for keeping your account credentials secure.
          </p>
          <p>
            <strong className="text-ink">Acceptable Use:</strong> You agree not to misuse {SITE_NAME}. Prohibited activities include submitting malicious code or exploits, attempting to bypass rate limits or SSRF/security checks, scraping or overloading APIs, infringing third-party intellectual property, or using generated content for unlawful purposes.
          </p>
          <p>
            <strong className="text-ink">Your Content:</strong> You retain ownership of the raw ideas, drafts, and custom prompts or skills you author. By submitting content for AI processing inside the workspace, you grant {SITE_NAME} a limited, transient right to process that content solely to return your requested output and (if signed in with history enabled) store it in your private account.
          </p>
          <p>
            <strong className="text-ink">Service Availability &amp; Liability:</strong> {SITE_NAME} is provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis without warranties of uninterrupted uptime or fitness for a particular purpose. To the fullest extent permitted by applicable law, {SITE_NAME} and {CREATOR_NAME} are not liable for indirect, incidental, or consequential damages arising from your use of the service or outputs produced by third-party AI providers.
          </p>
        </div>
      </Card>

      {/* 2. Privacy Policy */}
      <Card id="privacy" className="scroll-mt-24 p-6 sm:p-8 bg-surface space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border-strong bg-elevated text-[#FFC63E]">
            <Lock className="h-4 w-4" />
          </div>
          <h2 className="text-xl font-bold text-ink">2. Privacy Policy</h2>
        </div>
        <div className="space-y-3 text-sm text-ink-secondary leading-relaxed">
          <p>
            <strong className="text-ink">Information Collected:</strong> In guest mode, no account profile is required. If you register an optional account via Supabase Auth, we store your email address, optional display name, studio preferences, and items you explicitly save to your library.
          </p>
          <p>
            <strong className="text-ink">AI Processing:</strong> Prompts, skill descriptions, and drafts submitted for enhancement, auditing, translation, or generation are routed server-side through configured AI model providers (such as Groq, Google Gemini, OpenRouter, Anthropic Claude, or DeepSeek). API keys are kept strictly on the server and are never exposed to your browser. Please avoid submitting passwords, government IDs, private keys, or sensitive personal data into AI prompts.
          </p>
          <p>
            <strong className="text-ink">Cookies &amp; Storage:</strong> {SITE_NAME} uses minimal session cookies/local storage required for authentication state and UI preferences. We do <strong className="text-ink">not</strong> sell your personal information to third parties or data brokers.
          </p>
          <p>
            <strong className="text-ink">Your Controls:</strong> You can review your privacy preferences and history settings anytime on the{" "}
            <Link href="/settings" className="text-[#FDBA74] underline underline-offset-4 hover:text-[#F97316]">
              Preferences &amp; Privacy
            </Link>{" "}
            page, or contact {CREATOR_NAME} via LinkedIn to request account or data deletion.
          </p>
        </div>
      </Card>

      {/* 3. AI & Content Disclaimer */}
      <Card id="ai-disclaimer" className="scroll-mt-24 p-6 sm:p-8 bg-surface space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border-strong bg-elevated text-[#38BDF8]">
            <FileText className="h-4 w-4" />
          </div>
          <h2 className="text-xl font-bold text-ink">3. AI Output &amp; Third-Party Disclaimer</h2>
        </div>
        <div className="space-y-3 text-sm text-ink-secondary leading-relaxed">
          <p>
            AI-generated prompts, code snippets, quality scores, and <code className="font-mono text-[#FDBA74]">SKILL.md</code> packs may contain inaccuracies or outdated recommendations. Always inspect and test generated instructions before deploying them to production systems or relying on them for critical decisions.
          </p>
          <p>
            Nothing on {SITE_NAME} constitutes formal legal, medical, financial, or security certification advice.
          </p>
          <p>
            <strong className="text-ink">Trademarks:</strong> References to third-party platforms—including ChatGPT (OpenAI), Google Gemini, Claude / Claude Code (Anthropic), DeepSeek, Microsoft Copilot, Cursor, and GitHub—are solely for compatibility description. {SITE_NAME} is an independent platform and is not affiliated with, endorsed by, or sponsored by those companies.
          </p>
        </div>
      </Card>

      {/* 4. Skill Licensing & Attribution */}
      <Card id="licensing" className="scroll-mt-24 p-6 sm:p-8 bg-surface space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border-strong bg-elevated text-[#34D399]">
            <FileText className="h-4 w-4" />
          </div>
          <h2 className="text-xl font-bold text-ink">4. Open-Source &amp; Skill Licensing</h2>
        </div>
        <div className="space-y-3 text-sm text-ink-secondary leading-relaxed">
          <p>
            Curated and imported agent skills preserve original author credit, repository source URLs, and declared license identifiers (such as MIT, Apache-2.0, or repository-specific terms) in metadata and exported <code className="font-mono text-[#FDBA74]">LICENSE.txt</code> files wherever specified.
          </p>
          <p>
            When exporting or reusing any third-party skill pack in your own projects, you are responsible for complying with its original license terms. If you are a copyright holder or maintainer who needs an attribution update or content removal, please message {CREATOR_NAME} directly on LinkedIn with the skill name and source URL.
          </p>
        </div>
      </Card>

      {/* 5. Security Practices */}
      <Card id="security" className="scroll-mt-24 p-6 sm:p-8 bg-surface space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border-strong bg-elevated text-[#EA580C]">
            <ShieldCheck className="h-4 w-4" />
          </div>
          <h2 className="text-xl font-bold text-ink">5. Security Practices</h2>
        </div>
        <ul className="list-disc pl-5 space-y-2 text-sm text-ink-secondary leading-relaxed">
          <li>HTTPS enforcement (HSTS), Content Security Policy (CSP), <code className="font-mono text-xs text-ink">X-Frame-Options: DENY</code>, and strict referrer policies on all routes.</li>
          <li>Server-side schema validation (Zod), API rate limiting, and SSRF host restrictions on GitHub skill imports.</li>
          <li>Deterministic security pattern scanning on imported or uploaded skill packs prior to preview/export.</li>
          <li>PostgreSQL Row Level Security (RLS) isolating optional user accounts, saved prompts, and saved skills in Supabase.</li>
        </ul>
      </Card>

      {/* 6. Contact & Creator Information */}
      <Card id="contact" className="scroll-mt-24 p-6 sm:p-8 bg-surface border-[#EA580C]/40 space-y-4">
        <h2 className="text-xl font-bold text-ink">6. Creator, Ownership &amp; Updates</h2>
        <div className="space-y-3 text-sm text-ink-secondary leading-relaxed">
          <p>
            {SITE_NAME} is created and maintained by <strong className="text-ink">{CREATOR_NAME}</strong>. We may update this Legal Document as features or applicable regulations evolve; the effective date at the top of this page reflects the latest revision.
          </p>
          <div className="rounded-xl border border-border-subtle bg-elevated/60 p-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-ink">{CREATOR_NAME}</p>
              <p className="text-xs font-mono text-ink-muted break-all">
                {CREATOR_LINKEDIN_URL}
              </p>
            </div>
            <a
              href={CREATOR_LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#F97316] hover:text-[#FDBA74] transition-colors"
            >
              <span>Open LinkedIn Profile</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </Card>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-6 text-xs text-ink-muted">
        <p>&copy; 2026 {SITE_NAME} &middot; Created by {CREATOR_NAME}.</p>
        <div className="flex flex-wrap items-center gap-4">
          <Link href="/about" className="hover:text-ink transition-colors">
            About
          </Link>
          <Link href="/docs" className="hover:text-ink transition-colors">
            Documentation
          </Link>
          <Link href="/settings" className="hover:text-ink transition-colors">
            Preferences &amp; Privacy
          </Link>
        </div>
      </div>
    </div>
  );
}
