export const SITE_NAME = "PromptX AI";
export const SITE_TAGLINE = "Intelligent AI Prompt Engineering Platform";
export const SITE_DESCRIPTION =
  "Transform simple thoughts and rough instructions into structured, high-precision AI prompts engineered for ChatGPT, Google Gemini, Claude, DeepSeek, Microsoft Copilot, and Grok.";

export function getSiteUrl(): string {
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

  return "https://promptx-rho.vercel.app";
}

export interface FaqEntry {
  q: string;
  a: string;
}

export const LANDING_FAQS: FaqEntry[] = [
  {
    q: "Do I need an account to try PromptX AI?",
    a: "No. Visitors can open the Prompt Studio or test the hero enhancer right away. Creating a free account unlocks saved prompt history, favorites, dashboard analytics, and synced preferences.",
  },
  {
    q: "Which AI assistants work with PromptX AI outputs?",
    a: "All of them. Universal mode is the default and produces clean, model-agnostic prompt structures that perform strongly in ChatGPT, Google Gemini, Claude, DeepSeek, Microsoft Copilot, and Grok.",
  },
  {
    q: "Does PromptX AI just wrap my text in a static template?",
    a: "No. Every enhancement is generated dynamically by an LLM prompt-architect pipeline on the server that inspects your intent, selects only relevant sections, and preserves your original goal.",
  },
  {
    q: "How are my API keys and saved prompts protected?",
    a: "Provider API keys remain strictly on the server in environment variables and are never shipped to the browser. Saved user prompts in Supabase are protected with Row Level Security (RLS) so only you can view or delete your records.",
  },
  {
    q: "What happens if an AI provider key is not configured yet?",
    a: "PromptX AI never fabricates fake AI results. If no server API key is configured, it displays a clear setup banner explaining which environment variable to add.",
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
        "PromptX",
        "PromptX Studio",
        "PromptX Prompt Optimizer",
        "PromptX Prompt Generator",
      ],
      url: siteUrl,
      description: SITE_DESCRIPTION,
      logo: `${siteUrl}/icon`,
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: SITE_NAME,
      alternateName: "PromptX",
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
      alternateName: ["PromptX", "PromptX Studio"],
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
      name: "How to turn a rough idea into a structured AI prompt with PromptX AI",
      description:
        "Three-step workflow to engineer high-precision prompts compatible with ChatGPT, Gemini, Claude, DeepSeek, Copilot, and Grok.",
      step: [
        {
          "@type": "HowToStep",
          position: 1,
          name: "Enter a Raw Idea or Draft",
          text: "Type a brief instruction or paste an existing prompt into the PromptX AI editor.",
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
      "Transparent PromptX AI Free tier (live today) alongside planned Pro and Premium roadmap milestones.",
    mainEntity: {
      "@type": "Offer",
      name: "PromptX AI Free Plan",
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: `${siteUrl}/studio`,
    },
  };
}
