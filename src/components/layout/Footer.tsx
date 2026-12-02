import React from "react";
import Link from "next/link";
import { BrandLogo } from "@/components/layout/BrandLogo";

export function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-surface/60">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-3">
            <BrandLogo showTagline />
            <p className="text-sm text-ink-secondary leading-relaxed">
              PromptX AI (PromptX) turns rough thoughts into structured, high-precision
              prompts engineered for ChatGPT, Gemini, Claude, DeepSeek, Copilot, and
              Grok.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Platform
            </h4>
            <ul className="space-y-2 text-sm text-ink-secondary">
              <li>
                <Link href="/studio" className="hover:text-ink transition-colors">
                  PromptX Studio
                </Link>
              </li>
              <li>
                <Link href="/skills" className="hover:text-ink transition-colors">
                  Skills Hub
                </Link>
              </li>
              <li>
                <Link href="/prompts" className="hover:text-ink transition-colors">
                  PromptX Guides
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-ink transition-colors">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-ink transition-colors">
                  Pricing &amp; Roadmap
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              PromptX Use Cases
            </h4>
            <ul className="space-y-2 text-sm text-ink-secondary">
              <li>
                <Link
                  href="/prompts/promptx-for-chatgpt"
                  className="hover:text-ink transition-colors"
                >
                  PromptX for ChatGPT
                </Link>
              </li>
              <li>
                <Link
                  href="/prompts/promptx-for-gemini"
                  className="hover:text-ink transition-colors"
                >
                  PromptX for Gemini
                </Link>
              </li>
              <li>
                <Link
                  href="/prompts/promptx-for-claude"
                  className="hover:text-ink transition-colors"
                >
                  PromptX for Claude
                </Link>
              </li>
              <li>
                <Link
                  href="/prompts/promptx-developer-prompts"
                  className="hover:text-ink transition-colors"
                >
                  PromptX Developer Mode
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
                  Sign in / Register
                </Link>
              </li>
              <li>
                <Link href="/settings" className="hover:text-ink transition-colors">
                  Preferences &amp; Privacy
                </Link>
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
            © {new Date().getFullYear()} PromptX AI. Model-agnostic prompt engineering
            workspace.
          </p>
          <p>Server-side AI abstraction · Row-level security ready</p>
        </div>
      </div>
    </footer>
  );
}
