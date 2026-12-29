import type { Metadata } from "next";
import preview from "@/app/opengraph-image.png";

// A page's own openGraph replaces the layout's whole block, preview picture included, so every page builds the full one here.
export function pageMetadata({ path, title, description }: { path: string; title: string; description: string }): Metadata {
  const images = [{ url: preview.src, width: preview.width, height: preview.height, alt: "DJ Braum, a free Discord music bot. The headline says Braum plays lofi in your Discord, above the bot's player." }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { siteName: "DJ Braum", type: "website", locale: "en_US", url: path, title, description, images },
  };
}
