import type { MetadataRoute } from "next";
import { getChapters, latestUpdate } from "@/lib/content";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, lastModified: latestUpdate(), changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/index.md`, lastModified: latestUpdate() },
    ...getChapters().filter((c) => c.n > 1).map((c) => ({ url: `${site.url}/${c.slug}.md`, lastModified: c.updated })),
  ];
}
