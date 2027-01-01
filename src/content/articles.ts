// Article shape and date format. Every article, the three launch articles of 26 December 2026
// included, is a Markdown file in content/articles, written in the editor at /admin or by hand
// (see CLIENT_GUIDE.md and BLOG_GUIDE.md). They are read in src/content/all-articles.ts.
import type { Block } from "@/lib/markdown";

export type { Block };

export type Article = {
  slug: string;
  title: string;
  summary: string;
  date: string; // ISO date
  minutes: number;
  body: Block[];
};

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00+05:30`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });
