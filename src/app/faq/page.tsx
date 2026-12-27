import type { Metadata } from "next";
import Link from "next/link";
import { ClosingBanner, Container, PageHeader } from "@/components/ui";
import { Arrow } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { faqPage as c, home } from "@/content/en";
import { site } from "@/config/site";
import { crumbsFor, faqSchema, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "FAQ: Growth Diagnostic, Fractional CMO and How We Work",
  description: "Answers about Reva Gracia: what a Growth Diagnostic and a fractional CMO are, who we work with in Bhopal, Indore and across India, how fees are agreed and how to get started.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqSchema()} />
      <JsonLd data={crumbsFor("/faq")} />
      <PageHeader eyebrow={c.eyebrow} title={c.title} intro={c.intro} updated={site.updated} />
      <Container className="grid gap-12 py-14 sm:py-20 lg:grid-cols-[minmax(0,280px)_1fr] lg:gap-16">
        {/* Jump list: every question on one screen, so the scope of the page is clear at once. */}
        <nav aria-label="Questions on this page" className="lg:sticky lg:top-28 lg:self-start">
          <ol className="grid gap-1 border-l-2 border-gold pl-4">
            {c.items.map((f) => (
              <li key={f.id}><a href={`#${f.id}`} className="inline-flex min-h-11 items-center text-[0.95rem] text-muted hover:text-teal">{f.q}</a></li>
            ))}
          </ol>
        </nav>
        <div className="grid gap-10">
          {c.items.map((f) => (
            <section key={f.id} id={f.id} aria-labelledby={`${f.id}-q`} className="scroll-mt-28 border-t border-line pt-8">
              <h2 id={`${f.id}-q`} className="text-2xl font-medium sm:text-3xl">{f.q}</h2>
              <p className="mt-4 text-lg font-medium text-navy">{f.a}</p>
              {f.more.map((m) => (<p key={m} className="mt-3 max-w-2xl text-muted">{m}</p>))}
              {f.link && (
                <Link href={f.link.href} className="mt-4 inline-flex min-h-11 items-center gap-2 font-medium text-teal hover:text-navy">
                  {f.link.label} <Arrow className="h-4 w-4" />
                </Link>
              )}
            </section>
          ))}
        </div>
      </Container>
      <ClosingBanner title={home.closing.title} cta={home.closing.cta} />
    </>
  );
}
