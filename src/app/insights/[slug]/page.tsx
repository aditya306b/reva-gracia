import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button, Container } from "@/components/ui";
import { ArticleCard } from "@/components/cards";
import { Arrow, Clock } from "@/components/icons";
import { articles, formatDate, getArticle } from "@/content/articles";
import { bookingHref, site } from "@/config/site";
import { home } from "@/content/en";

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const a = getArticle((await params).slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.summary,
    alternates: { canonical: `/insights/${a.slug}` },
    openGraph: { type: "article", title: a.title, description: a.summary, publishedTime: a.date },
  };
}

export default async function ArticlePage({ params }: PageProps<"/insights/[slug]">) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  const others = articles.filter((x) => x.slug !== a.slug);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.summary,
    datePublished: a.date,
    author: { "@type": "Organization", name: site.name },
    publisher: { "@type": "Organization", name: site.name },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article>
        <header className="border-b border-line">
          <Container className="max-w-3xl py-12 sm:py-16">
            <nav aria-label="Breadcrumb">
              <Link href="/insights" className="inline-flex min-h-11 items-center gap-2 text-[0.95rem] font-medium text-teal hover:text-navy">
                <Arrow className="h-4 w-4 rotate-180" /> All insights
              </Link>
            </nav>
            <h1 className="mt-4 text-[2.1rem] font-medium leading-tight sm:text-5xl">{a.title}</h1>
            <p className="mt-5 text-xl text-muted">{a.summary}</p>
            <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
              <span>{site.name} Insights</span>
              <span aria-hidden>&middot;</span>
              <time dateTime={a.date}>{formatDate(a.date)}</time>
              <span aria-hidden>&middot;</span>
              <span className="inline-flex items-center gap-1"><Clock className="h-4 w-4" />{a.minutes} min read</span>
            </p>
          </Container>
        </header>
        <Container className="article max-w-3xl py-10 sm:py-14">
          {a.body.map((b, i) => {
            if (b.t === "h2") return <h2 key={i}>{b.v}</h2>;
            if (b.t === "p") return <p key={i}>{b.v}</p>;
            if (b.t === "ul") return <ul key={i}>{b.v.map((li) => (<li key={li}>{li}</li>))}</ul>;
            return (
              <p key={i} className="!mt-10 border-l-2 border-gold pl-5 font-serif !text-[1.4rem] !leading-snug text-navy">{b.v}</p>
            );
          })}
          <div className="mt-12 rounded-2xl border border-line bg-paper p-6 sm:p-8">
            <p className="!m-0 font-serif !text-2xl text-navy">Want to talk this through for your business?</p>
            <div className="mt-5"><Button href={bookingHref} arrow track="cta-article">{home.hero.cta}</Button></div>
          </div>
        </Container>
      </article>
      <section className="border-t border-line bg-sand/60" aria-labelledby="more-title">
        <Container className="py-14">
          <h2 id="more-title" className="text-2xl font-medium sm:text-3xl">More insights</h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-2">
            {others.map((o) => (<li key={o.slug}><ArticleCard a={o} /></li>))}
          </ul>
        </Container>
      </section>
    </>
  );
}
