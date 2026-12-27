import type { Metadata } from "next";
import { Button, ClosingBanner, Container, PageHeader } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { clientsPage as c, home } from "@/content/en";
import { bookingHref, site } from "@/config/site";
import { JsonLd } from "@/components/json-ld";
import { crumbsFor, pageMeta } from "@/lib/seo";


export const metadata: Metadata = pageMeta({
  title: "Who We Serve: Family Business and Founder-led Growth Consulting",
  description: "Reva Gracia works with family businesses, founder-led companies, SMEs, digital and subscription businesses, and consumer, education and healthcare businesses in Bhopal, Indore and across India.",
  path: "/clients",
});

export default function ClientsPage() {
  return (
    <>
      <JsonLd data={crumbsFor("/clients")} />
      <PageHeader eyebrow={c.title} title={c.intro} intro={c.lead} updated={site.updated} />
      <section aria-label="Businesses we serve">
        <Container className="py-14 sm:py-20">
          <ul className="grid gap-5 md:grid-cols-2">
            {c.segments.map((s, i) => (
              <Reveal as="li" key={s.id} delay={(i % 2) * 90} className="rounded-2xl border border-line bg-paper p-6 shadow-[var(--shadow)] sm:p-8">
                <span aria-hidden className="block h-0.5 w-10 bg-gold" />
                <h2 className="mt-5 text-2xl font-medium">{s.title}</h2>
                <p className="mt-3 text-lg text-muted">{s.text}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-y border-line bg-sand/60" aria-labelledby="people-title">
        <Container className="grid gap-10 py-14 sm:py-20 md:grid-cols-2">
          <div>
            <h2 id="people-title" className="text-2xl font-medium sm:text-3xl">{c.people.title}</h2>
            <ul className="mt-6 grid gap-4">
              {c.people.items.map((p) => (
                <li key={p} className="flex gap-3"><span aria-hidden className="mt-3 h-px w-5 shrink-0 bg-teal" /><span>{p}</span></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-medium sm:text-3xl">{c.where.title}</h2>
            <p className="mt-6 text-lg text-muted">{c.where.text}</p>
            <p className="mt-8 font-serif text-xl text-navy">{c.recognise}</p>
            <div className="mt-6"><Button href={bookingHref} arrow track="cta-clients">{home.hero.cta}</Button></div>
          </div>
        </Container>
      </section>
      <ClosingBanner title={home.closing.title} cta={home.closing.cta} />
    </>
  );
}
