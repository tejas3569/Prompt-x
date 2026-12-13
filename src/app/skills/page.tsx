import type { Metadata } from "next";
import { SkillsHubClient } from "@/components/skills/SkillsHubClient";
import { getInitialUnifiedHubData } from "@/lib/skills/unified-catalog";

export const metadata: Metadata = {
  title: "Skills Hub — AI Agent Skills Marketplace & Generator",
  description:
    "Discover verified AI agent skills, import from GitHub or SKILL.md, transform them into original Skillwick skills with AI, and export ready-to-install packs.",
  alternates: {
    canonical: "/skills",
  },
};

export default function SkillsHubPage() {
  const initialCatalog = getInitialUnifiedHubData();
  return <SkillsHubClient initialCatalog={initialCatalog} />;
}
