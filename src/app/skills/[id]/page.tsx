import type { Metadata } from "next";
import { SkillDetailClient } from "@/components/skills/SkillDetailClient";

export const metadata: Metadata = {
  title: "Skill Editor — Skillwick Skills Hub",
  description:
    "Edit, version, score, translate, and export AI agent skills in Skillwick Skills Hub.",
};

export default async function SkillDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <SkillDetailClient id={id} />;
}
