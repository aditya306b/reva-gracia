import type { MetadataRoute } from "next";
import { articles } from "@/content/all-articles";
import { pageUrl, sitePages } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...sitePages.map((p) => ({ url: pageUrl(p.path), lastModified: p.updated, changeFrequency: "monthly" as const, priority: p.priority })),
    ...articles.map((a) => ({ url: pageUrl(`/insights/${a.slug}`), lastModified: a.date, changeFrequency: "yearly" as const, priority: 0.6 })),
  ];
}
