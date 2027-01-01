import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export const dynamic = "force-static";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// Search engines and AI assistants are welcome to read and cite the site. Named groups replace the
// "*" group for that crawler, so each repeats the /api/ and /admin/ rules. /admin/ is the article
// editor; its page also says noindex.
const crawlers = [
  "Googlebot", "Google-Extended", "Bingbot", "DuckDuckBot", "Applebot", "Applebot-Extended", "YandexBot",
  "GPTBot", "ChatGPT-User", "OAI-SearchBot",
  "ClaudeBot", "Claude-User", "Claude-SearchBot", "anthropic-ai",
  "PerplexityBot", "Perplexity-User",
  "Meta-ExternalAgent", "Amazonbot", "cohere-ai", "MistralAI-User", "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/", `${base}/admin/`] },
      { userAgent: crawlers, allow: "/", disallow: ["/api/", `${base}/admin/`] },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
