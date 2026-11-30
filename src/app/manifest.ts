import type { MetadataRoute } from "next";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/seo/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_NAME} — Prompt Engineering Platform`,
    short_name: "PromptX",
    description: SITE_DESCRIPTION,
    start_url: "/",
    display: "standalone",
    background_color: "#121713",
    theme_color: "#121713",
    icons: [
      {
        src: "/icon",
        sizes: "32x32",
        type: "image/png",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
