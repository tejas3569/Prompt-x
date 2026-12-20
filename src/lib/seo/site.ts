import { TOTAL_SKILLS_LABEL } from "../constants/site-stats.ts";

export const SITE_NAME = "Skillwick AI";
export const SITE_TAGLINE = "Structured prompts and SKILL.md packs.";
export const SITE_SUB_TAGLINE = "Structured prompts & audited agent skills.";
export const SITE_DESCRIPTION =
  `Discover ${TOTAL_SKILLS_LABEL} audited AI agent skills, build portable SKILL.md packs, and convert rough notes into clear prompts for ChatGPT, Claude, Cursor, Gemini, and DeepSeek. Free to try.`;

export function getSiteUrl(): string {
  const site = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (site && site.startsWith("http")) {
    return site.replace(/\/+$/, "");
  }

  const explicit = process.env.NEXT_PUBLIC_APP_URL?.trim();
  if (explicit && explicit.startsWith("http")) {
    return explicit.replace(/\/+$/, "");
  }

  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) {
    return `https://${vercelProd.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  }

  const vercelUrl = process.env.VERCEL_URL?.trim();
  if (vercelUrl) {
    return `https://${vercelUrl.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  }

  return "http://localhost:3000";
}

export interface FaqEntry {
  q: string;
  a: string;
}

export const LANDING_FAQS: FaqEntry[] = [
  {
    q: "What is an AI Skill and how do beginners use it?",
    a: "An AI Skill (SKILL.md) is a ready-made instruction guide you give to AI assistants like Claude Code, Cursor, or ChatGPT so they follow proven steps automatically. Simply open Skills Hub, click View & Use on any skill, and copy or download it.",
  },
  {
    q: "Do I need an account or coding experience to use Skillwick AI?",
    a: "No. Anyone can browse Skills Hub, test the quick prompt helper, and open Skillwick Studio right away. Creating a free account lets you save your own skills and prompts across devices.",
  },
  {
    q: "Which AI assistants work with Skillwick Skills and Prompts?",
    a: "All major assistants—including ChatGPT, Claude, Claude Code, Cursor, Google Gemini, DeepSeek, Microsoft Copilot, and Grok.",
  },
  {
    q: "Can I create my own custom skill or improve an existing one?",
    a: "Yes. Inside Skills Hub you can use AI Skill Generator to describe what you want in plain English, or click Transform with AI on any skill to tailor it for your workflow.",
  },
  {
    q: "How are my API keys and saved library kept safe?",
    a: "Provider API keys stay strictly on the server and are never sent to the browser. Your saved skills and prompts in Supabase are isolated with Row Level Security (RLS).",
  },
];

export function buildHomeJsonLd() {
  const siteUrl = getSiteUrl();

  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: SITE_NAME,
      alternateName: [
        "Skillwick",
        "Skillwick Studio",
        "Skillwick prompt generator",
        "Skillwick prompt optimizer",
      ],
      url: siteUrl,
      description: SITE_DESCRIPTION,
      logo: {
        "@type": "ImageObject",
        "@id": `${siteUrl}/#logo`,
        url: `${siteUrl}/icon-512.png`,
        contentUrl: `${siteUrl}/icon-512.png`,
        width: 512,
        height: 512,
        caption: SITE_NAME,
      },
      image: `${siteUrl}/icon-512.png`,
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: SITE_NAME,
      alternateName: "Skillwick",
      url: siteUrl,
      description: SITE_DESCRIPTION,
      publisher: { "@id": `${siteUrl}/#organization` },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${siteUrl}/studio?idea={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "@id": `${siteUrl}/#application`,
      name: SITE_NAME,
      alternateName: ["Skillwick", "Skillwick Studio"],
      applicationCategory: "DeveloperApplication",
      applicationSubCategory: "AI Prompt Engineering Platform",
      operatingSystem: "Web",
      url: siteUrl,
      description: SITE_DESCRIPTION,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
      },
      featureList: [
        "7 specialized prompt enhancement modes (Quick, Professional, Expert, Developer, Creative, Academic, Business)",
        "6 AI platform compatibility targets (Universal AI, ChatGPT, Google Gemini, Claude, DeepSeek, Microsoft Copilot)",
        "Improve existing prompt auditing with categorized change explanations",
        "Editable enhanced prompt output with alternative versions and regeneration",
        "One-click Copy to Clipboard and export to Markdown (.md) and plain text (.txt)",
        "Optional Supabase Auth and Row-Level-Security prompt library",
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: "How to turn a rough idea into a structured AI prompt with Skillwick AI",
      description:
        "Three-step workflow to engineer high-precision prompts compatible with ChatGPT, Gemini, Claude, DeepSeek, Copilot, and Grok.",
      step: [
        {
          "@type": "HowToStep",
          position: 1,
          name: "Enter a Raw Idea or Draft",
          text: "Type a brief instruction or paste an existing prompt into the Skillwick Studio editor.",
          url: `${siteUrl}/studio`,
        },
        {
          "@type": "HowToStep",
          position: 2,
          name: "Choose Mode & Target AI",
          text: "Select from 7 enhancement modes, 3 output detail depths, and Universal or model-specific compatibility.",
          url: `${siteUrl}/studio`,
        },
        {
          "@type": "HowToStep",
          position: 3,
          name: "Edit, Export, or Save",
          text: "Review the structured prompt and improvement explanation, refine inline, copy to clipboard, export to .md or .txt, or save to your library.",
          url: `${siteUrl}/studio`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: LANDING_FAQS.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    },
  ];
}

export function buildStudioJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `${SITE_NAME} Prompt Studio`,
    url: `${siteUrl}/studio`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
    description:
      "Interactive AI prompt engineering workspace with 7 enhancement modes, existing-prompt auditing, improvement explanations, alternative versions, and Markdown/TXT export.",
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };
}

export function buildPricingJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `Pricing & Roadmap — ${SITE_NAME}`,
    url: `${siteUrl}/pricing`,
    description:
      "Transparent Skillwick AI Free tier (live today) alongside planned Pro and Premium roadmap milestones.",
    mainEntity: {
      "@type": "Offer",
      name: "Skillwick AI Free Plan",
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: `${siteUrl}/studio`,
    },
  };
}
