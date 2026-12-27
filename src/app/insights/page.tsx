import type { Metadata } from "next";
import { ClosingBanner, Container, PageHeader } from "@/components/ui";
import { ArticleCard } from "@/components/cards";
import { articles } from "@/content/all-articles";
import { home } from "@/content/en";
import { JsonLd } from "@/components/json-ld";
import { crumbsFor, pageMeta } from "@/lib/seo";


export const metadata: Metadata = pageMeta({
  title: "Insights: Customer Growth and Retention Articles",
  description: "Short, practical articles from Reva Gracia on why customers do not return, what builds trust in a digital service and what subscription businesses teach about retention.",
  path: "/insights",
});

export default function InsightsPage() {
  return (
    <>
      <JsonLd data={crumbsFor("/insights")} />
      <PageHeader eyebrow="Insights" title="Notes on winning customers and keeping them." intro="Short, practical articles for founders and family businesses." />
      <Container className="py-14 sm:py-20">
        <ul className="grid gap-5 md:grid-cols-3">
          {articles.map((a) => (<li key={a.slug}><ArticleCard a={a} /></li>))}
        </ul>
      </Container>
      <ClosingBanner title={home.closing.title} cta={home.closing.cta} />
    </>
  );
}
