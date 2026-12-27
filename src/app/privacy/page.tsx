import type { Metadata } from "next";
import Link from "next/link";
import { Container, PageHeader } from "@/components/ui";
import { DraftNote } from "@/components/draft-note";
import { Ph } from "@/components/ph";
import { site } from "@/config/site";
import { JsonLd } from "@/components/json-ld";
import { crumbsFor, pageMeta } from "@/lib/seo";


export const metadata: Metadata = pageMeta({
  title: "Privacy Policy",
  description: "How Reva Gracia collects, uses and protects the personal details you share through this website, in plain language.",
  path: "/privacy",
});

export default function Privacy() {
  const email = <Ph label="Email address" placeholder={site.email.placeholder} value={site.email.value} />;
  return (
    <>
      <JsonLd data={crumbsFor("/privacy")} />
      <PageHeader eyebrow="Legal" title="Privacy Policy" intro="How we handle the details you share with us." />
      <Container className="legal max-w-3xl py-12 sm:py-16">
        <DraftNote />
        <h2>Who we are</h2>
        <p>This website belongs to {site.name}, a consulting firm for founder-led and family businesses. When this policy says &ldquo;we&rdquo;, it means {site.name}. You can reach us at {email}.</p>

        <h2>What we collect</h2>
        <p>We collect only what you choose to give us when you fill in the contact form, write to us or message us on WhatsApp:</p>
        <ul>
          <li>your name, company, phone number, email address and city;</li>
          <li>the main challenge you choose and any message you write.</li>
        </ul>
        <p>This website does not use advertising or tracking cookies.</p>

        <h2>Why we use it</h2>
        <p>We use your details to reply to your enquiry and, if you wish, to arrange a conversation. We do not use them for anything else without asking you first, and we do not sell them.</p>

        <h2>Your consent</h2>
        <p>The contact form asks for your consent before you send it. You can withdraw your consent at any time by writing to {email}. Withdrawing it does not affect anything we did with your consent before that.</p>

        <h2>Who else sees it</h2>
        <p>Only the people at {site.name} who handle your enquiry, and the service providers that run our email and website for us, under a duty to keep it confidential. We share details with authorities only where the law requires it.</p>

        <h2>How long we keep it</h2>
        <p>We keep your details for as long as we need them to deal with your enquiry or any work that follows, and then delete them, unless the law requires us to keep them longer.</p>

        <h2>Your rights</h2>
        <p>Under India&rsquo;s Digital Personal Data Protection Act, 2023, you can ask us to tell you what details we hold about you, correct or complete them, or erase them. You can also raise a grievance with us, and you may nominate someone to act for you. Write to {email}; we will reply within a reasonable time.</p>

        <h2>Grievances</h2>
        <p>Contact for privacy questions and grievances: <Ph label="Name of the person responsible" placeholder />, {email}. If you are not satisfied with our response, you may approach the Data Protection Board of India.</p>

        <h2>Keeping it safe</h2>
        <p>We take reasonable care to protect your details, including restricted access and secure (HTTPS) connections to this website.</p>

        <h2>Changes</h2>
        <p>If we change this policy, we will publish the new version on this page with its date. See also our <Link href="/terms">Terms</Link>.</p>
        <p>Last updated: <Ph label="Date of the final version" placeholder /></p>
      </Container>
    </>
  );
}
