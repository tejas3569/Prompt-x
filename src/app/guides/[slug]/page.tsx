import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Sparkles } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { Badge } from "@/components/ui/Badge";
import { buttonVariants } from "@/components/ui/button-variants";
import { Card } from "@/components/ui/Card";
import {
  CARD_HOVER_CLASS,
  FloatingWindow,
  Reveal,
  Stagger,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";
import { cn } from "@/lib/utils/cn";
import { getGuideBySlug, SKILLWICK_GUIDES } from "@/lib/seo/guides";
import { getSiteUrl, SITE_NAME } from "@/lib/seo/site";

export function generateStaticParams() {
  return SKILLWICK_GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};

  return {
    title: guide.title,
    description: guide.shortDescription,
    keywords: [...guide.keywords, "Skillwick", "Skillwick AI"],
    alternates: {
      canonical: `/guides/${guide.slug}`,
    },
    openGraph: {
      title: `${guide.title} | ${SITE_NAME}`,
      description: guide.shortDescription,
      url: `/guides/${guide.slug}`,
    },
  };
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const siteUrl = getSiteUrl();
  const related = SKILLWICK_GUIDES.filter((g) => g.slug !== guide.slug).slice(0, 3);

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Skillwick AI", item: siteUrl },
        {
          "@type": "ListItem",
          position: 2,
          name: "Skillwick Guides",
          item: `${siteUrl}/guides`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: guide.headline,
          item: `${siteUrl}/guides/${guide.slug}`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: guide.faqs.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ];

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
      <JsonLd data={structuredData} />

      <div className="space-y-4">
        <Link
          href="/guides"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All Skillwick Guides
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline">{guide.badge}</Badge>
          <Badge variant="default">Mode: {guide.mode}</Badge>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink">
          {guide.headline}
        </h1>
        <p className="text-base text-ink-secondary leading-relaxed max-w-3xl">
          {guide.shortDescription}
        </p>

        <div className="pt-2">
          <Link
            href={`/studio?mode=${guide.mode}&idea=${encodeURIComponent(guide.rawExample)}`}
            className={buttonVariants({ size: "lg" })}
          >
            <Sparkles className="h-4 w-4" />
            Try This in Skillwick Studio
          </Link>
        </div>
      </div>

      {/* Why Skillwick */}
      <Card className="p-6 space-y-3">
        <h2 className="text-lg font-semibold text-ink">
          Why use Skillwick AI for {guide.badge.replace(" Compatible", "")}
        </h2>
        <ul className="space-y-2">
          {guide.whySkillwickHelps.map((point) => (
            <li
              key={point}
              className="flex items-start gap-2.5 text-sm text-ink-secondary"
            >
              <Check className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </Card>

      {/* Before / After Example */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <FloatingWindow title="Before (Raw Idea)" animateIn={false} className="h-full">
            <div className="p-5">
              <div className="rounded-xl border border-dashed border-border-strong bg-elevated/50 p-4 font-mono text-sm text-ink">
                “{guide.rawExample}”
              </div>
            </div>
          </FloatingWindow>
        </div>

        <div className="lg:col-span-8">
          <FloatingWindow
            title="After (Skillwick Output)"
            highlighted
            rightSlot={
              <Link
                href={`/studio?mode=${guide.mode}&idea=${encodeURIComponent(guide.rawExample)}`}
                className="text-xs font-semibold text-[#CC5500] hover:underline inline-flex items-center gap-1"
              >
                Open in Studio
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            }
            animateIn={false}
          >
            <div className="p-5">
              <pre className="whitespace-pre-wrap rounded-xl border border-border-subtle bg-elevated/60 p-4 font-mono text-xs sm:text-[13px] text-ink leading-relaxed">
                {guide.enhancedExample}
              </pre>
            </div>
          </FloatingWindow>
        </div>
      </div>

      {/* FAQs */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-ink">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {guide.faqs.map((faq) => (
            <Card key={faq.q} className="p-5 space-y-1.5">
              <h3 className="text-sm sm:text-base font-semibold text-ink">{faq.q}</h3>
              <p className="text-sm text-ink-secondary leading-relaxed">{faq.a}</p>
            </Card>
          ))}
        </div>
      </div>

      {/* Related Guides */}
      <div className="pt-4 border-t border-border-subtle space-y-4">
        <Reveal>
          <h2 className="text-lg font-semibold text-ink">More Skillwick Guides</h2>
        </Reveal>
        <Stagger className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {related.map((item) => (
            <StaggerItem key={item.slug}>
              <Link
                href={`/guides/${item.slug}`}
                className={cn(
                  CARD_HOVER_CLASS,
                  "block rounded-xl border border-border-subtle bg-surface p-4 space-y-1.5"
                )}
              >
                <span className="text-[11px] font-medium text-ink-muted">
                  {item.badge}
                </span>
                <div className="text-sm font-semibold text-ink">{item.title}</div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </div>
  );
}
