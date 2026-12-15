import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { LogoRevealIntro } from "@/components/layout/LogoRevealIntro";
import { Navbar } from "@/components/layout/Navbar";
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
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-editorial",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

const siteUrl = getSiteUrl();

export const viewport: Viewport = {
  themeColor: "#07090B",
  width: "device-width",
  initialScale: 1,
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
      className={`${inter.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable} dark h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <style
          dangerouslySetInnerHTML={{
            __html:
              'html[data-intro-pending="1"],html[data-intro-pending="1"] body{overflow:hidden!important}html[data-intro-pending="1"] body::before{content:"";position:fixed;inset:0;z-index:2147483646;background:#07090B;pointer-events:auto}',
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{if(!sessionStorage.getItem("skillwick_intro_seen_v4")){document.documentElement.setAttribute("data-intro-pending","1");var c=function(){document.documentElement.removeAttribute("data-intro-pending");};if(!document.prerendering&&document.visibilityState!=="hidden"){setTimeout(c,4000);}else{document.addEventListener("prerenderingchange",function(){setTimeout(c,4000);},{once:true});document.addEventListener("visibilitychange",function(){if(document.visibilityState==="visible")setTimeout(c,4000);},{once:true});}}}catch(e){}',
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-canvas text-ink">
        <AppProviders>
          <LogoRevealIntro />
          <Navbar />
          <main className="flex-1 flex flex-col w-full">{children}</main>
          <Footer />
        </AppProviders>
      </body>
    </html>
  );
}
