// Server-only: reads every article from content/articles/*.md (written in the editor at /admin or by
// hand, see CLIENT_GUIDE.md and BLOG_GUIDE.md). Newest first; articles of the same date follow their
// optional `order` (lower first, default 0). `draft: true` keeps an article off the site.
import fs from "node:fs";
import path from "node:path";
import { parse } from "yaml";
import { toBlocks } from "@/lib/markdown";
import type { Article } from "./articles";

const dir = path.join(process.cwd(), "content", "articles");

type Post = Article & { order: number; draft: boolean };

function readPost(file: string): Post {
  const text = fs.readFileSync(path.join(dir, file), "utf8").replace(/^﻿/, "");
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)([\s\S]*)$/);
  if (!m) throw new Error(`${file}: start the file with a --- front-matter block (title, summary, date, minutes).`);
  const meta = (parse(m[1]) ?? {}) as Record<string, unknown>;
  const str = (k: string) => {
    const v = meta[k];
    if (v instanceof Date) return v.toISOString().slice(0, 10);
    return v == null ? "" : String(v).trim();
  };
  for (const k of ["title", "summary", "date"]) {
    if (!str(k)) throw new Error(`${file}: front matter is missing "${k}".`);
  }
  const date = str("date").slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error(`${file}: date must look like 2027-01-15.`);
  const slug = str("slug") || file.replace(/\.md$/, "");
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw new Error(`${file}: the address (slug) may only use a-z, 0-9 and hyphens.`);
  const { blocks, problems } = toBlocks(m[2]);
  for (const p of problems) console.warn(`[articles] ${file}: ${p}`);
  return {
    slug,
    title: str("title"),
    summary: str("summary"),
    date,
    minutes: Math.max(1, Math.round(Number(meta.minutes) || 3)),
    body: blocks,
    order: Number(meta.order) || 0,
    draft: meta.draft === true,
  };
}

const posts = fs.existsSync(dir)
  ? fs.readdirSync(dir).filter((f) => f.endsWith(".md") && !f.startsWith("_") && !f.startsWith(".")).map(readPost)
  : [];

const seen = new Set<string>();
for (const p of posts) {
  if (seen.has(p.slug)) throw new Error(`Two articles use the address "${p.slug}"; change the slug of one.`);
  seen.add(p.slug);
}

export const articles: Article[] = posts
  .filter((p) => !p.draft)
  .sort((a, b) => b.date.localeCompare(a.date) || a.order - b.order || a.slug.localeCompare(b.slug))
  .map(({ slug, title, summary, date, minutes, body }) => ({ slug, title, summary, date, minutes, body }));

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
