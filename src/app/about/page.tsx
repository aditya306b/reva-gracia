import type { Metadata } from "next";
import { ClosingBanner, Container, Eyebrow, PageHeader } from "@/components/ui";
import { FounderPhoto } from "@/components/founder-photo";
import { aboutPage as c, home } from "@/content/en";
import { site } from "@/config/site";
import { JsonLd } from "@/components/json-ld";
import { crumbsFor, pageMeta } from "@/lib/seo";


export const metadata: Metadata = pageMeta({
  title: "About Reva Gracia and Founder Dr. Himanshu Agrawal",
  description: "Why Reva Gracia exists, what the name means, and the experience of founder Dr. Himanshu Agrawal (MBA, PhD) in subscription services, digital payments research and customer retention.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={crumbsFor("/about")} />
      <PageHeader eyebrow={c.belief.eyebrow} title={c.belief.text} updated={site.updated} />

      <section id="founder" className="scroll-mt-28" aria-labelledby="founder-title">
        <Container className="grid gap-10 py-14 sm:py-20 md:grid-cols-[minmax(0,320px)_1fr] md:gap-14">
          <FounderPhoto className="aspect-[4/5] w-full max-w-[320px]" />
          <div>
            <Eyebrow>{site.founder.role}</Eyebrow>
            <h2 id="founder-title" className="mt-4 text-3xl font-medium sm:text-4xl">{site.founder.name}</h2>
            <div className="mt-6 grid max-w-2xl gap-4 text-lg">
              {c.founderBio.map((p) => (<p key={p}>{p}</p>))}
            </div>
          </div>
        </Container>
      </section>

      <section className="on-navy bg-navy text-on-navy" aria-labelledby="name-title">
        <Container className="grid gap-10 py-16 sm:py-20 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Eyebrow light>{site.tagline}</Eyebrow>
            <h2 id="name-title" className="mt-4 text-3xl font-medium sm:text-4xl">{c.name.title}</h2>
          </div>
          <dl className="grid gap-7">
            {c.name.items.map((n) => (
              <div key={n.term} className="border-t border-white/15 pt-5">
                <dt className="font-serif text-2xl text-on-navy">{n.term}</dt>
                <dd className="mt-2 text-on-navy-muted">{n.text}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section aria-label="Purpose, vision and mission">
        <Container className="py-14 sm:py-20">
          <dl className="grid gap-6 md:grid-cols-3">
            {c.purpose.map((p) => (
              <div key={p.term} className="rounded-2xl border border-line bg-paper p-6 sm:p-7">
                <dt className="text-sm font-medium uppercase tracking-[0.16em] text-teal">{p.term}</dt>
                <dd className="mt-3 font-serif text-xl leading-snug text-navy">{p.text}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="border-t border-line bg-sand/60" aria-labelledby="values-title">
        <Container className="py-14 sm:py-20">
          <h2 id="values-title" className="text-3xl font-medium sm:text-4xl">{c.values.title}</h2>
          <dl className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {c.values.items.map((v) => (
              <div key={v.term}>
                <span aria-hidden className="block h-0.5 w-10 bg-gold" />
                <dt className="mt-4 font-serif text-xl text-navy">{v.term}</dt>
                <dd className="mt-1 text-muted">{v.text}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <ClosingBanner title={home.closing.title} cta={home.closing.cta} />
    </>
  );
}
