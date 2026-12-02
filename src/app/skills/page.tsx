import type { Metadata } from "next";
import { SkillsHubClient } from "@/components/skills/SkillsHubClient";

export const metadata: Metadata = {
  title: "PromptX Skills Hub — AI Agent Skills Marketplace & Generator",
  description:
    "Discover verified AI agent skills, import from GitHub or SKILL.md, transform them into original PromptX skills with AI, and export ready-to-install packs.",
  alternates: {
    canonical: "/skills",
  },
};

export default function SkillsHubPage() {
  return <SkillsHubClient />;
}
