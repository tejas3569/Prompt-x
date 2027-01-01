import React from "react";
import Link from "next/link";
import { BrandLogo } from "@/components/layout/BrandLogo";

export function Footer() {
  return (
    <footer className="cv-auto border-t border-border-strong bg-[#E9D7C4]/85">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-3">
            <BrandLogo showTagline />
            <p className="text-sm text-ink-secondary leading-relaxed">
              Skillwick AI turns rough ideas into structured prompts and reusable AI
              agent skills for ChatGPT, Gemini, Claude, DeepSeek, Copilot, and Cursor.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Platform
            </h4>
            <ul className="space-y-2 text-sm text-ink-secondary">
              <li>
                <Link href="/finder" className="hover:text-ink transition-colors">
                  Idea Matcher
                </Link>
              </li>
              <li>
                <Link href="/studio" className="hover:text-ink transition-colors">
                  Skillwick Studio
                </Link>
              </li>
              <li>
                <Link href="/prompts" className="hover:text-ink transition-colors">
                  Prompt Library
                </Link>
              </li>
              <li>
                <Link href="/skills" className="hover:text-ink transition-colors">
                  Skills Hub
                </Link>
              </li>
              <li>
                <Link href="/guides" className="hover:text-ink transition-colors">
                  Skillwick Guides
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-ink transition-colors">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link href="/docs" className="hover:text-ink transition-colors">
                  Documentation
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-ink transition-colors">
                  Pricing &amp; Roadmap
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-ink transition-colors">
                  About Skillwick
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Skillwick Use Cases
            </h4>
            <ul className="space-y-2 text-sm text-ink-secondary">
              <li>
                <Link
                  href="/guides/skillwick-for-chatgpt"
                  className="hover:text-ink transition-colors"
                >
                  Skillwick for ChatGPT
                </Link>
              </li>
              <li>
                <Link
                  href="/guides/skillwick-for-gemini"
                  className="hover:text-ink transition-colors"
                >
                  Skillwick for Gemini
                </Link>
              </li>
              <li>
                <Link
                  href="/guides/skillwick-for-claude"
                  className="hover:text-ink transition-colors"
                >
                  Skillwick for Claude
                </Link>
              </li>
              <li>
                <Link
                  href="/guides/skillwick-developer-prompts"
                  className="hover:text-ink transition-colors"
                >
                  Skillwick Developer Mode
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Account &amp; Security
            </h4>
            <ul className="space-y-2 text-sm text-ink-secondary">
              <li>
                <Link href="/auth" className="hover:text-ink transition-colors">
                  Sign in / Sign up
                </Link>
              </li>
              <li>
                <Link href="/settings" className="hover:text-ink transition-colors">
                  Preferences &amp; Privacy
                </Link>
              </li>
              <li>
                <Link href="/legal" className="hover:text-ink transition-colors">
                  Legal Document
                </Link>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/tejas-kommana-224019437"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-ink transition-colors"
                >
                  Creator LinkedIn (Tejas Kommana)
                </a>
              </li>
              <li>
                <Link href="/#faq" className="hover:text-ink transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-border-subtle pt-6 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p>
            © 2026 Skillwick AI · Built by{" "}
            <a
              href="https://www.linkedin.com/in/tejas-kommana-224019437"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink underline decoration-[#675243]/50 underline-offset-2 hover:text-[#C2410C] transition-colors"
            >
              Tejas Kommana
            </a>
            .
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/legal" className="hover:text-ink transition-colors">
              Legal
            </Link>
            <p>Free guest access · Model-agnostic workspace</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
