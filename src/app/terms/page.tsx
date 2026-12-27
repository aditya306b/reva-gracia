import type { Metadata } from "next";
import Link from "next/link";
import { Container, PageHeader } from "@/components/ui";
import { DraftNote } from "@/components/draft-note";
import { Ph } from "@/components/ph";
import { site } from "@/config/site";
import { JsonLd } from "@/components/json-ld";
import { crumbsFor, pageMeta } from "@/lib/seo";


export const metadata: Metadata = pageMeta({
  title: "Terms of Use",
  description: "The terms for using the Reva Gracia website, in plain language.",
  path: "/terms",
});

export default function Terms() {
  return (
    <>
      <JsonLd data={crumbsFor("/terms")} />
      <PageHeader eyebrow="Legal" title="Terms of Use" intro="The simple rules for using this website." />
      <Container className="legal max-w-3xl py-12 sm:py-16">
        <DraftNote />
        <h2>About these terms</h2>
        <p>These terms apply to your use of this website, which belongs to {site.name}. By using the website you accept them. If you do not agree, please do not use the website.</p>

        <h2>Information, not advice</h2>
        <p>The articles and pages on this website share general ideas about growing a business. They are not advice for your particular situation, and they are not a promise of any result. Any consulting work is agreed separately, in writing, with its own scope and terms.</p>

        <h2>No guarantees</h2>
        <p>We take care to keep the website accurate and available, but we cannot promise that it will always be complete, current or free of errors. To the extent the law allows, we are not responsible for losses that come from relying on the website alone.</p>

        <h2>Our content</h2>
        <p>The text, logo and design of this website belong to {site.name}. You are welcome to share links to our pages and to quote short passages with credit. Please ask us before copying anything else.</p>

        <h2>Links to other sites</h2>
        <p>Some links lead to services we do not control, such as WhatsApp and LinkedIn. Their own terms and privacy policies apply there.</p>

        <h2>Your details</h2>
        <p>How we handle what you send us is explained in our <Link href="/privacy">Privacy Policy</Link>.</p>

        <h2>Governing law</h2>
        <p>These terms are governed by the laws of India. Courts at <Ph label="City for jurisdiction" placeholder /> will have jurisdiction.</p>

        <h2>Contact</h2>
        <p>Questions about these terms: <Ph label="Email address" placeholder={site.email.placeholder} value={site.email.value} />.</p>
        <p>Last updated: <Ph label="Date of the final version" placeholder /></p>
      </Container>
    </>
  );
}
