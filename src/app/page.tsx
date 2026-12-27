import type { Metadata } from "next";
import Link from "next/link";
import { homeSeo, pageMeta } from "@/lib/seo";
import { Button, ClosingBanner, Container, Eyebrow } from "@/components/ui";
import { HeroRiver } from "@/components/river";
import { FrameworkLoop } from "@/components/framework";
import { ServiceCard } from "@/components/cards";
import { FounderPhoto } from "@/components/founder-photo";
import { Reveal } from "@/components/reveal";
import { Arrow } from "@/components/icons";
import { aboutPage, home, services } from "@/content/en";
import { bookingHref, site } from "@/config/site";

export const metadata: Metadata = pageMeta({ ...homeSeo, path: "/", absoluteTitle: true });

export default function Home() {
  const core = services.filter((s) => s.prominent);
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden" aria-labelledby="hero-title">
        <Container className="grid items-center gap-8 pb-14 pt-12 sm:pt-16 lg:grid-cols-[1.05fr_1fr] lg:gap-6 lg:pb-24 lg:pt-20">
          <div>
            <Eyebrow>{site.descriptor}</Eyebrow>
            <h1 id="hero-title" className="mt-5 text-[2.5rem] font-medium leading-[1.08] sm:text-6xl lg:text-[4.1rem]">
              {home.hero.title}
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted sm:text-xl">{home.hero.sub}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button href={bookingHref} arrow track="cta-hero">{home.hero.cta}</Button>
              <Button href="/services" variant="outline">{home.hero.secondary}</Button>
            </div>
          </div>
          <HeroRiver className="mx-auto h-auto w-full max-w-xl" />
        </Container>
      </section>

      {/* Does this sound familiar? */}
      <section className="border-y border-line bg-paper" aria-labelledby="problems-title">
        <Container className="py-16 sm:py-20">
          <h2 id="problems-title" className="text-3xl font-medium sm:text-4xl">{home.problems.title}</h2>
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {home.problems.items.map((p, i) => (
              <Reveal as="li" key={p} delay={i * 90} className="border-t-2 border-gold pt-5">
                <p className="font-serif text-[1.35rem] leading-snug text-navy">{p}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* How we look at growth */}
      <section className="on-navy bg-navy text-on-navy" aria-labelledby="framework-title">
        <Container className="grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-2">
          <div>
            <Eyebrow light>{home.framework.eyebrow}</Eyebrow>
            <h2 id="framework-title" className="mt-4 text-3xl font-medium sm:text-4xl">{home.framework.title}</h2>
            <p className="mt-5 max-w-md text-on-navy-muted">{home.framework.intro}</p>
            <ol className="mt-8 grid gap-5 sm:grid-cols-2">
              {home.framework.steps.map((s, i) => (
                <li key={s.key} className="flex gap-4">
                  <span aria-hidden className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-gold text-sm font-semibold">{i + 1}</span>
                  <p className="text-on-navy-muted"><strong className="block font-serif text-xl font-medium text-on-navy">{s.key}</strong>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <FrameworkLoop steps={home.framework.steps} />
        </Container>
      </section>

      {/* Services */}
      <section aria-labelledby="services-title">
        <Container className="py-16 sm:py-24">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Eyebrow>{home.services.eyebrow}</Eyebrow>
              <h2 id="services-title" className="mt-4 max-w-2xl text-3xl font-medium sm:text-4xl">{home.services.title}</h2>
              <p className="mt-5 max-w-2xl text-lg text-muted">{home.services.lead}</p>
            </div>
            <Link href="/services" className="inline-flex min-h-11 items-center gap-2 font-medium text-teal hover:text-navy">
              {home.services.more} <Arrow className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {core.map((s, i) => (
              <Reveal key={s.id} delay={i * 90}><ServiceCard s={s} index={i} linkToServices /></Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Why Reva Gracia */}
      <section className="border-y border-line bg-sand/60" aria-labelledby="why-title">
        <Container className="grid gap-10 py-16 sm:py-20 lg:grid-cols-[0.8fr_1.2fr]">
          <h2 id="why-title" className="text-3xl font-medium sm:text-4xl">{home.why.title}</h2>
          <ul className="grid gap-8 sm:grid-cols-3">
            {home.why.items.map((w) => (
              <li key={w.title}>
                <span aria-hidden className="block h-0.5 w-10 bg-gold" />
                <h3 className="mt-4 text-xl font-medium">{w.title}</h3>
                <p className="mt-2 text-muted">{w.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Founder snapshot */}
      <section aria-labelledby="founder-title">
        <Container className="grid items-center gap-8 py-16 sm:py-24 md:grid-cols-[minmax(0,300px)_1fr] md:gap-14">
          <FounderPhoto className="aspect-[4/5] w-full max-w-[300px]" />
          <div>
            <Eyebrow>{home.founder.eyebrow}</Eyebrow>
            <h2 id="founder-title" className="mt-4 text-3xl font-medium sm:text-4xl">{site.founder.name}</h2>
            <p className="mt-2 font-medium text-teal">{site.founder.role}, {site.name}</p>
            <p className="mt-5 max-w-2xl text-lg text-muted">{aboutPage.founderShort}</p>
            <Link href="/about" className="mt-6 inline-flex min-h-11 items-center gap-2 font-medium text-teal hover:text-navy">
              {home.founder.link} <Arrow className="h-4 w-4" />
            </Link>
          </div>
        </Container>
      </section>

      <ClosingBanner title={home.closing.title} cta={home.closing.cta} />
    </>
  );
}
