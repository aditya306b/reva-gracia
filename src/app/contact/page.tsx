import type { Metadata } from "next";
import { Container, Eyebrow } from "@/components/ui";
import { ContactForm } from "@/components/contact-form";
import { Ph } from "@/components/ph";
import { Calendar, LinkedIn, Mail, Phone, Pin, WhatsApp } from "@/components/icons";
import { contactPage as c } from "@/content/en";
import { site, whatsappHref } from "@/config/site";
import { JsonLd } from "@/components/json-ld";
import { crumbsFor, pageMeta } from "@/lib/seo";


export const metadata: Metadata = pageMeta({
  title: "Contact: Book a 30-minute Conversation (Bhopal and Indore)",
  description: `Book a 30-minute conversation with Reva Gracia, growth consultants for founder and family-led businesses in Bhopal, Indore and across India. Call or WhatsApp ${site.phone.value}.`,
  path: "/contact",
});

export default function ContactPage() {
  const row = "flex min-h-11 items-center gap-3 text-ink hover:text-teal";
  return (
    <section aria-labelledby="contact-title">
      <JsonLd data={crumbsFor("/contact")} />
      {/* Phones: intro, form, then direct details. Wide screens: intro and details left, form right. */}
      <Container className="grid gap-10 py-12 sm:py-16 lg:grid-cols-[0.85fr_1.15fr] lg:grid-rows-[auto_1fr] lg:gap-x-14">
        <div className="lg:col-start-1 lg:row-start-1">
          <Eyebrow>Contact</Eyebrow>
          <h1 id="contact-title" className="mt-4 text-[2.25rem] font-medium leading-tight sm:text-5xl">{c.title}</h1>
          <p className="mt-5 text-lg text-muted">{c.intro}</p>
          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-line bg-sand/60 p-5">
            <Calendar className="mt-0.5 h-6 w-6 shrink-0 text-teal" />
            <p>The first step is a 30-minute conversation about where you want your business to be.</p>
          </div>
        </div>
        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <ContactForm challenges={c.challenges} success={c.success} />
        </div>
        <div className="lg:col-start-1 lg:row-start-2">
          <h2 className="font-sans text-base font-medium text-navy">{c.other}</h2>
          <ul className="mt-3 grid">
            <li><a href={`mailto:${site.email.value}`} className={row}><Mail className="h-5 w-5 shrink-0 text-teal" /><Ph label="Email address" placeholder={site.email.placeholder} value={site.email.value} /></a></li>
            <li><a href={`tel:${site.phone.tel}`} className={row}><Phone className="h-5 w-5 shrink-0 text-teal" /><Ph label="Phone number" placeholder={site.phone.placeholder} value={site.phone.value} /></a></li>
            <li><a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className={row} data-track="whatsapp-contact"><WhatsApp className="h-5 w-5 shrink-0 text-teal" />Chat on WhatsApp</a></li>
            <li><a href={site.linkedin.value} target="_blank" rel="noopener noreferrer" className={row}><LinkedIn className="h-5 w-5 shrink-0 text-teal" />LinkedIn</a></li>
            <li className="flex min-h-11 items-center gap-3"><Pin className="h-5 w-5 shrink-0 text-teal" />{site.cities}</li>
          </ul>
        </div>
      </Container>
    </section>
  );
}
