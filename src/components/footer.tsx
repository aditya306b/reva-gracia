import Link from "next/link";
import { LogoReversed } from "./logo";
import { Ph } from "./ph";
import { RiverRule } from "./river";
import { LinkedIn, Mail, Phone, Pin, WhatsApp } from "./icons";
import { nav, site, whatsappHref } from "@/config/site";

export function Footer() {
  const year = new Date().getFullYear();
  const link = "inline-flex min-h-11 items-center gap-2.5 text-on-navy-muted transition-colors hover:text-on-navy";
  return (
    <footer className="on-navy relative bg-navy pb-28 text-on-navy md:pb-24 xl:pb-10">
      <RiverRule className="absolute inset-x-0 top-0 h-10 w-full opacity-60" light />
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 pb-10 pt-16 sm:px-8 md:grid-cols-[1.3fr_1fr_1.3fr]">
        <div>
          {/* Reversed lockup on navy, above the 180 px minimum. */}
          <Link href="/" aria-label="Reva Gracia, home" className="inline-block p-1">
            <LogoReversed width={200} />
          </Link>
          <p className="mt-6 max-w-xs text-on-navy-muted">{site.descriptor}.</p>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-sans text-sm font-medium uppercase tracking-[0.18em] text-gold">Explore</h2>
          <ul className="mt-3 grid">
            <li><Link href="/" className={link}>Home</Link></li>
            {nav.map((n) => (<li key={n.href}><Link href={n.href} className={link}>{n.label}</Link></li>))}
            <li><Link href="/faq" className={link}>Questions (FAQ)</Link></li>
          </ul>
        </nav>

        <div>
          <h2 className="font-sans text-sm font-medium uppercase tracking-[0.18em] text-gold">Contact</h2>
          <ul className="mt-3 grid">
            <li><a href={`mailto:${site.email.value}`} className={link}><Mail className="h-5 w-5 shrink-0" /><Ph label="Email address" placeholder={site.email.placeholder} value={site.email.value} /></a></li>
            <li><a href={`tel:${site.phone.tel}`} className={link}><Phone className="h-5 w-5 shrink-0" /><Ph label="Phone number" placeholder={site.phone.placeholder} value={site.phone.value} /></a></li>
            <li><a href={whatsappHref()} className={link} target="_blank" rel="noopener noreferrer" data-track="whatsapp-footer"><WhatsApp className="h-5 w-5 shrink-0" />WhatsApp{site.whatsapp.placeholder && <> <Ph label="number" placeholder /></>}</a></li>
            <li><a href={site.linkedin.value} className={link} target="_blank" rel="noopener noreferrer"><LinkedIn className="h-5 w-5 shrink-0" />LinkedIn{site.linkedin.placeholder && <> <Ph label="page link" placeholder /></>}</a></li>
            <li className="flex min-h-11 items-center gap-2.5 text-on-navy-muted"><Pin className="h-5 w-5 shrink-0" />{site.cities}</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 border-t border-white/10 px-5 pt-6 text-sm text-on-navy-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>&copy; {year} {site.name}. {site.tagline}</p>
        <ul className="flex gap-5">
          <li><Link href="/privacy" className="inline-flex min-h-11 items-center hover:text-on-navy">Privacy Policy</Link></li>
          <li><Link href="/terms" className="inline-flex min-h-11 items-center hover:text-on-navy">Terms</Link></li>
        </ul>
      </div>
    </footer>
  );
}
