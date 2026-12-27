// Server-only: merges the launch articles with Markdown posts from content/articles/*.md.
// Newest first. See BLOG_GUIDE.md for how to add a post.
import fs from "node:fs";
import path from "node:path";
import { launchArticles, type Article, type Block } from "./articles";

const dir = path.join(process.cwd(), "content", "articles");

function parseBody(md: string): Block[] {
  const blocks: Block[] = [];
  let para: string[] = [];
  let list: string[] = [];
  const flushPara = () => {
    if (para.length) blocks.push({ t: "p", v: para.join(" ") });
    para = [];
  };
  const flushList = () => {
    if (list.length) blocks.push({ t: "ul", v: list });
    list = [];
  };
  for (const raw of md.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) {
      flushPara();
      flushList();
    } else if (line.startsWith("## ")) {
      flushPara();
      flushList();
      blocks.push({ t: "h2", v: line.slice(3).trim() });
    } else if (/^[-*] /.test(line)) {
      flushPara();
      list.push(line.slice(2).trim());
    } else if (line.startsWith("> ")) {
      flushPara();
      flushList();
      blocks.push({ t: "close", v: line.slice(2).trim() });
    } else {
      flushList();
      para.push(line);
    }
  }
  flushPara();
  flushList();
  return blocks;
}

function readPost(file: string): Article {
  const text = fs.readFileSync(path.join(dir, file), "utf8");
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) throw new Error(`${file}: start the file with a --- front-matter block (title, summary, date, minutes).`);
  const meta: Record<string, string> = {};
  for (const l of m[1].split(/\r?\n/)) {
    const i = l.indexOf(":");
    if (i > 0) meta[l.slice(0, i).trim()] = l.slice(i + 1).trim().replace(/^["']|["']$/g, "");
  }
  for (const k of ["title", "summary", "date", "minutes"]) {
    if (!meta[k]) throw new Error(`${file}: front matter is missing "${k}".`);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(meta.date)) throw new Error(`${file}: date must look like 2027-01-15.`);
  return {
    slug: meta.slug || file.replace(/\.md$/, ""),
    title: meta.title,
    summary: meta.summary,
    date: meta.date,
    minutes: Number(meta.minutes) || 3,
    body: parseBody(m[2]),
  };
}

const posts = fs.existsSync(dir)
  ? fs.readdirSync(dir).filter((f) => f.endsWith(".md") && !f.startsWith("_")).map(readPost)
  : [];

export const articles: Article[] = [...posts, ...launchArticles].sort((a, b) => b.date.localeCompare(a.date));

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
