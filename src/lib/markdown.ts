// Article Markdown -> plain data that React renders as text. Nothing here ever becomes raw HTML:
// HTML written in an article (a <script>, an <iframe>, a <b>) is dropped, links keep only safe
// schemes and images only come from /uploads (jpg, png, webp) or https. Used by the article loader
// (src/content/all-articles.ts); the editor at /admin writes the Markdown.
import { Lexer, type Token, type Tokens } from "marked";

export type Inline =
  | { t: "text"; v: string }
  | { t: "strong" | "em" | "del"; c: Inline[] }
  | { t: "code"; v: string }
  | { t: "a"; href: string; c: Inline[] }
  | { t: "br" };
export type ListItem = { c: Inline[]; sub?: ListBlock };
export type ListBlock = { t: "ul" | "ol"; start?: number; items: ListItem[] };
export type Block =
  | { t: "p" | "h2" | "h3" | "close"; c: Inline[] }
  | ListBlock
  | { t: "img"; src: string; alt: string }
  | { t: "pre"; v: string }
  | { t: "hr" };

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
const decode = (s: string) =>
  s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e: string) => {
    if (e[0] === "#") {
      const n = e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return Number.isFinite(n) && n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : m;
    }
    return ENTITIES[e.toLowerCase()] ?? m;
  });

const IMAGE_EXT = /\.(jpe?g|png|webp)$/i;

/** Links: http(s), mailto, tel, site paths and #anchors. Anything else (javascript:, data:) is dropped. */
export function safeHref(raw: string): string | null {
  const href = decode(raw).trim();
  if (/^(https?:|mailto:|tel:)/i.test(href)) return href;
  if (/^\/(?!\/)/.test(href) || href.startsWith("#")) return href;
  return null;
}

/** Images: files uploaded through the editor (/uploads/...) or https, as jpg, png or webp only. */
export function safeImage(raw: string): string | null {
  const src = decode(raw).trim();
  const path = src.split(/[?#]/)[0];
  if (!IMAGE_EXT.test(path)) return null;
  if (/^\/uploads\/[^\s]+$/.test(path) && !path.includes("..")) return src;
  if (/^https:\/\//i.test(src)) return src;
  return null;
}

export type Problems = string[];

function inlines(tokens: Token[] | undefined, problems: Problems, images?: Block[]): Inline[] {
  const out: Inline[] = [];
  const text = (v: string) => {
    if (!v) return;
    const last = out[out.length - 1];
    if (last?.t === "text") last.v += v;
    else out.push({ t: "text", v });
  };
  const add = (i: Inline) => {
    if (i.t === "text") text(i.v);
    else out.push(i);
  };
  // Inside <script>, <style>, <iframe> and the like, the text between the tags is code, not words:
  // drop it with the tags (marked gives the tags as html tokens and what is between them as text).
  let skipping = "";
  for (const tok of tokens ?? []) {
    const t = tok as Tokens.Generic;
    if (t.type === "html") {
      const tag = String(t.text).trim();
      const close = tag.match(/^<\/\s*([a-z]+)/i)?.[1]?.toLowerCase();
      if (skipping) {
        if (close === skipping) skipping = "";
        continue;
      }
      const open = tag.match(/^<\s*(script|style|iframe|object|embed|noscript|textarea|template|svg|math|select|title)\b/i)?.[1]?.toLowerCase();
      if (open && !/\/\s*>$/.test(tag) && !new RegExp(`</\\s*${open}\\s*>$`, "i").test(tag)) skipping = open;
    } else if (skipping) continue;
    switch (t.type) {
      case "text":
        if (t.tokens?.length) for (const i of inlines(t.tokens, problems, images)) add(i);
        else text(decode(t.text).replace(/\s*\n\s*/g, " "));
        break;
      case "escape":
        text(t.text);
        break;
      case "strong":
      case "em":
      case "del":
        out.push({ t: t.type, c: inlines(t.tokens, problems, images) });
        break;
      case "codespan":
        out.push({ t: "code", v: decode(t.text) });
        break;
      case "br":
        out.push({ t: "br" });
        break;
      case "link": {
        const href = safeHref(t.href);
        const c = inlines(t.tokens, problems, images);
        if (href) out.push({ t: "a", href, c });
        else {
          problems.push(`link "${t.href}" removed (only https, mailto, tel and site links are allowed)`);
          for (const i of c) add(i);
        }
        break;
      }
      case "image": {
        const src = safeImage(t.href);
        if (!src) problems.push(`image "${t.href}" removed (use a jpg, png or webp uploaded in the editor)`);
        else if (images) images.push({ t: "img", src, alt: decode(t.text) });
        else problems.push(`image "${t.href}" removed (images must be on their own line)`);
        break;
      }
      case "html":
        problems.push(`HTML "${String(t.text).trim().slice(0, 40)}" removed (HTML is not allowed in articles)`);
        break;
      default:
        if (t.tokens?.length) for (const i of inlines(t.tokens, problems, images)) add(i);
        else if (typeof t.text === "string") text(decode(t.text));
    }
  }
  // Trim the edges so a paragraph that held only an image or removed HTML leaves nothing behind.
  const first = out[0];
  if (first?.t === "text") first.v = first.v.replace(/^\s+/, "");
  const last = out[out.length - 1];
  if (last?.t === "text") last.v = last.v.replace(/\s+$/, "");
  return out.filter((i) => i.t !== "text" || i.v);
}

function list(t: Tokens.List, problems: Problems): ListBlock {
  const items = t.items.map((it): ListItem => {
    const c: Inline[] = [];
    let sub: ListBlock | undefined;
    for (const child of it.tokens) {
      if (child.type === "list") sub = list(child as Tokens.List, problems);
      else {
        const part = inlines(child.type === "paragraph" || child.type === "text" ? (child as Tokens.Text).tokens ?? [child] : [child], problems);
        if (part.length && c.length) c.push({ t: "text", v: " " });
        c.push(...part);
      }
    }
    return sub ? { c, sub } : { c };
  });
  return t.ordered ? { t: "ol", start: typeof t.start === "number" && t.start !== 1 ? t.start : undefined, items } : { t: "ul", items };
}

function blocks(tokens: Token[], problems: Problems): Block[] {
  const out: Block[] = [];
  for (const tok of tokens) {
    const t = tok as Tokens.Generic;
    switch (t.type) {
      case "space":
      case "def":
        break;
      case "paragraph": {
        const images: Block[] = [];
        const c = inlines(t.tokens, problems, images);
        if (c.length) out.push({ t: "p", c });
        out.push(...images);
        break;
      }
      case "heading": {
        const c = inlines(t.tokens, problems);
        if (c.length) out.push({ t: t.depth <= 2 ? "h2" : "h3", c });
        break;
      }
      case "list":
        out.push(list(t as Tokens.List, problems));
        break;
      case "blockquote": {
        // A quote is the highlighted closing line of an article; its paragraphs join into one.
        const c: Inline[] = [];
        for (const b of blocks(t.tokens ?? [], problems)) {
          if (b.t === "p" || b.t === "h2" || b.t === "h3" || b.t === "close") {
            if (c.length) c.push({ t: "text", v: " " });
            c.push(...b.c);
          }
        }
        if (c.length) out.push({ t: "close", c });
        break;
      }
      case "code":
        out.push({ t: "pre", v: t.text });
        break;
      case "hr":
        out.push({ t: "hr" });
        break;
      case "html":
        problems.push(`HTML block "${String(t.text).trim().slice(0, 40)}" removed (HTML is not allowed in articles)`);
        break;
      default:
        problems.push(`"${t.type}" is not supported in articles and was left out`);
    }
  }
  return out;
}

/** Parses article Markdown. `problems` lists what was removed, so the build log can say why. */
export function toBlocks(md: string): { blocks: Block[]; problems: Problems } {
  const problems: Problems = [];
  return { blocks: blocks(Lexer.lex(md, { gfm: true }), problems), problems };
}

export const inlineText = (c: Inline[]): string =>
  c.map((i) => (i.t === "text" || i.t === "code" ? i.v : i.t === "br" ? " " : "c" in i ? inlineText(i.c) : "")).join("");

const listLines = (l: ListBlock, depth = 0): string[] =>
  l.items.flatMap((it) => [`${"  ".repeat(depth)}- ${inlineText(it.c)}`, ...(it.sub ? listLines(it.sub, depth + 1) : [])]);

const listTexts = (l: ListBlock): string[] => l.items.flatMap((it) => [inlineText(it.c), ...(it.sub ? listTexts(it.sub) : [])]);

/** The readable text of a block, without list markers (for word counts). */
export const blockTexts = (b: Block): string[] => (b.t === "ul" || b.t === "ol" ? listTexts(b) : blockLines(b));

/** Plain-text lines of a block, for llms-full.txt and word counts. */
export function blockLines(b: Block): string[] {
  switch (b.t) {
    case "ul":
    case "ol":
      return listLines(b);
    case "img":
      return b.alt ? [`(Image: ${b.alt})`] : [];
    case "pre":
      return [b.v];
    case "hr":
      return [];
    default:
      return [inlineText(b.c)];
  }
}
