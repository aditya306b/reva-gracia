// Renders an article's blocks (src/lib/markdown.ts). Everything is React text and elements, never
// raw HTML, so nothing an editor writes can run as script.
import { Fragment } from "react";
import { asset } from "@/config/site";
import type { Block, Inline, ListBlock } from "@/lib/markdown";

function Text({ c }: { c: Inline[] }) {
  return c.map((i, k) => {
    switch (i.t) {
      case "text":
        return <Fragment key={k}>{i.v}</Fragment>;
      case "strong":
        return <strong key={k}><Text c={i.c} /></strong>;
      case "em":
        return <em key={k}><Text c={i.c} /></em>;
      case "del":
        return <del key={k}><Text c={i.c} /></del>;
      case "code":
        return <code key={k}>{i.v}</code>;
      case "br":
        return <br key={k} />;
      case "a": {
        const external = /^https?:/i.test(i.href);
        const href = i.href.startsWith("/") ? asset(i.href) : i.href;
        return (
          <a key={k} href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
            <Text c={i.c} />
          </a>
        );
      }
    }
  });
}

function List({ l }: { l: ListBlock }) {
  const items = l.items.map((it, k) => (
    <li key={k}>
      <Text c={it.c} />
      {it.sub && <List l={it.sub} />}
    </li>
  ));
  return l.t === "ol" ? <ol start={l.start}>{items}</ol> : <ul>{items}</ul>;
}

export function ArticleBody({ blocks }: { blocks: Block[] }) {
  return blocks.map((b, i) => {
    switch (b.t) {
      case "h2":
        return <h2 key={i}><Text c={b.c} /></h2>;
      case "h3":
        return <h3 key={i}><Text c={b.c} /></h3>;
      case "p":
        return <p key={i}><Text c={b.c} /></p>;
      case "ul":
      case "ol":
        return <List key={i} l={b} />;
      case "img":
        return (
          <figure key={i}>
            {/* Plain img: uploads are already resized to WebP by the editor, and the static export has no image optimiser. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={b.src.startsWith("/") ? asset(b.src) : b.src} alt={b.alt} loading="lazy" decoding="async" />
          </figure>
        );
      case "pre":
        return <pre key={i}><code>{b.v}</code></pre>;
      case "hr":
        return <hr key={i} />;
      case "close":
        return (
          <p key={i} className="!mt-10 border-l-2 border-gold pl-5 font-serif !text-[1.4rem] !leading-snug text-navy"><Text c={b.c} /></p>
        );
    }
  });
}
