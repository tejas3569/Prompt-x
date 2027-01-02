import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { SkillwickOpeningSplash } from "@/components/motion/SkillwickOpeningSplash";
import { AppProviders } from "@/components/providers/AppProviders";
import {
  getSiteUrl,
  SITE_DESCRIPTION,
  SITE_NAME,
} from "@/lib/seo/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-editorial",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = getSiteUrl();

export const viewport: Viewport = {
  themeColor: "#F2E4D4",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Skillwick AI: AI Agent Skills Hub & Beginner-Friendly Prompt Studio",
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  category: "Technology",
  keywords: [
    "Skillwick",
    "Skillwick AI",
    "Skillwick Studio",
    "Skillwick prompt generator",
    "Skillwick prompt optimizer",
    "Skillwick prompt enhancer",
    "Skillwick for ChatGPT",
    "Skillwick for Gemini",
    "Skillwick for Claude",
    "AI prompt engineering",
    "prompt optimizer",
    "improve AI prompts",
  ],
  authors: [{ name: SITE_NAME, url: siteUrl }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: SITE_NAME,
    title: "Skillwick AI: AI Agent Skills Hub & Beginner-Friendly Prompt Studio",
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "Skillwick AI: AI Agent Skills Hub & Beginner-Friendly Prompt Studio",
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "FeSduPNEO2WSkI7fgBVCL_7hj5SrV7DQdbTQSHdcSM4",
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-icon", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable} light h-full antialiased`}
      suppressHydrationWarning
    >
      <head />
      <body className="min-h-[100dvh] flex flex-col bg-canvas text-ink pb-[env(safe-area-inset-bottom)]">
        <AppProviders>
          <SkillwickOpeningSplash />
          <Navbar />
          <main className="flex-1 flex flex-col w-full">{children}</main>
          <Footer />
        </AppProviders>
      </body>
    </html>
  );
}
