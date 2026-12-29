import type { MetadataRoute } from "next";
import { links, pages } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: links.site }, ...Object.values(pages).map((p) => ({ url: `${links.site}${p.href}` }))];
}
