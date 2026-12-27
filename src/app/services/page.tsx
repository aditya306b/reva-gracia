import type { Metadata } from "next";
import { ClosingBanner, Container, PageHeader } from "@/components/ui";
import { ServiceCard } from "@/components/cards";
import { Reveal } from "@/components/reveal";
import Link from "next/link";
import { Arrow } from "@/components/icons";
import { site } from "@/config/site";
import { home, services, servicesPage as c } from "@/content/en";
import { JsonLd } from "@/components/json-ld";
import { crumbsFor, pageMeta } from "@/lib/seo";


export const metadata: Metadata = pageMeta({
  title: "Growth Diagnostic, Fractional CMO and Retention Services",
  description: "Growth consulting services for founder and family-led businesses in Bhopal, Indore and across India: a 4-week Growth Diagnostic, Fractional CMO leadership, Retention and Loyalty programmes, KPIs and founder mentoring.",
  path: "/services",
});

export default function ServicesPage() {
  const core = services.filter((s) => s.prominent);
  const supporting = services.filter((s) => !s.prominent);
  return (
    <>
      <JsonLd data={crumbsFor("/services")} />
      <PageHeader eyebrow={c.title} title={c.intro} intro={c.lead} updated={site.updated} />

      <section aria-labelledby="core-title">
        <Container className="py-14 sm:py-20">
          <h2 id="core-title" className="text-2xl font-medium sm:text-3xl">{c.core}</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {core.map((s, i) => (<Reveal key={s.id} delay={i * 90}><ServiceCard s={s} index={i} /></Reveal>))}
          </div>

          <h2 id="supporting-title" className="mt-16 text-2xl font-medium sm:text-3xl">{c.supporting}</h2>
          <p className="mt-2 text-muted">{c.supportingNote}</p>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {supporting.map((s) => (
              <li key={s.id} id={s.id} className="scroll-mt-28 rounded-2xl border border-line bg-paper/60 p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="text-xl font-medium">{s.name}</h3>
                  <span className="text-sm text-muted"><span className="sr-only">{c.durationLabel}: </span>{s.duration}</span>
                </div>
                <p className="mt-2 text-muted">{s.copy}</p>
              </li>
            ))}
          </ul>
          <p className="mt-10 max-w-2xl border-l-2 border-gold pl-4 text-muted">{c.feesNote}</p>
          <Link href="/faq" className="mt-6 inline-flex min-h-11 items-center gap-2 font-medium text-teal hover:text-navy">
            {c.faqLink} <Arrow className="h-4 w-4" />
          </Link>
        </Container>
      </section>

      <section className="on-navy bg-navy text-on-navy" aria-labelledby="process-title">
        <Container className="py-16 sm:py-20">
          <h2 id="process-title" className="text-3xl font-medium sm:text-4xl">{c.process.title}</h2>
          <ol className="relative mt-10 grid gap-8 md:grid-cols-4 md:gap-6">
            {/* The connecting current: vertical on phones, horizontal on wider screens. */}
            <span aria-hidden className="absolute bottom-4 left-[1.1rem] top-4 w-px bg-gradient-to-b from-[#8cc5bf] to-gold md:bottom-auto md:left-6 md:right-[24%] md:top-[1.1rem] md:h-px md:w-auto md:bg-gradient-to-r" />
            {c.process.steps.map((s, i) => (
              <li key={s.key} className="relative flex gap-4 md:block">
                <span aria-hidden className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-gold bg-navy text-sm font-semibold">{i + 1}</span>
                <div>
                  <h3 className="text-xl font-medium md:mt-5">{s.key}{i < c.process.steps.length - 1 && <span className="sr-only">, then</span>}</h3>
                  <p className="mt-1.5 text-on-navy-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <ClosingBanner title={home.closing.title} cta={home.closing.cta} />
    </>
  );
}
