import Link from "next/link";
import type { ReactNode } from "react";
import { Arrow } from "./icons";
import { RiverRule } from "./river";
import { bookingHref } from "@/config/site";
import { formatDate } from "@/content/articles";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

type Variant = "primary" | "gold" | "outline" | "outline-light";
const variants: Record<Variant, string> = {
  primary: "bg-navy text-on-navy hover:bg-navy-2",
  gold: "bg-gold text-navy hover:bg-[#d0ab62]",
  outline: "border border-navy/30 text-navy hover:border-navy hover:bg-navy/5",
  "outline-light": "border border-on-navy/40 text-on-navy hover:border-on-navy hover:bg-white/5",
};

export function Button({ href, children, variant = "primary", arrow = false, className = "", track }: { href: string; children: ReactNode; variant?: Variant; arrow?: boolean; className?: string; track?: string }) {
  const cls = `group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-[0.95rem] font-medium leading-tight transition-colors ${variants[variant]} ${className}`;
  const inner = (
    <>
      {children}
      {arrow && <Arrow className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" />}
    </>
  );
  if (/^https?:/.test(href)) return <a href={href} className={cls} data-track={track} target="_blank" rel="noopener noreferrer">{inner}</a>;
  return <Link href={href} className={cls} data-track={track}>{inner}</Link>;
}

/** Small label above a heading. Teal on light, gold on navy (gold text is never used on light backgrounds). */
export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`flex items-center gap-3 text-sm font-medium tracking-wide ${light ? "text-gold" : "text-teal"}`}>
      <span aria-hidden className="h-px w-8 bg-gold" />
      {children}
    </p>
  );
}

export function PageHeader({ eyebrow, title, intro, updated }: { eyebrow?: string; title: string; intro?: string; updated?: string }) {
  return (
    <header className="relative overflow-hidden border-b border-line">
      <Container className="relative py-14 sm:py-20">
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h1 className="mt-4 max-w-3xl text-[2.25rem] font-medium sm:text-5xl">{title}</h1>
        {intro && <p className="mt-5 max-w-2xl text-lg text-muted">{intro}</p>}
        {updated && <p className="mt-5 text-sm text-muted">Last updated <time dateTime={updated}>{formatDate(updated)}</time></p>}
      </Container>
      <RiverRule className="absolute inset-x-0 bottom-0 h-10 w-full" />
    </header>
  );
}

export function ClosingBanner({ title, cta }: { title: string; cta: string }) {
  return (
    <section className="on-navy relative overflow-hidden bg-navy text-on-navy" aria-labelledby="closing-title">
      <RiverRule className="absolute inset-x-0 top-0 h-10 w-full opacity-70" light />
      <Container className="relative flex flex-col items-start gap-7 py-16 sm:py-20 md:flex-row md:items-center md:justify-between">
        <h2 id="closing-title" className="max-w-2xl text-3xl font-medium sm:text-4xl">{title}</h2>
        <Button href={bookingHref} variant="gold" arrow className="shrink-0" track="cta-closing">{cta}</Button>
      </Container>
    </section>
  );
}
