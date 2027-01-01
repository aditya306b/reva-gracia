// THE ONE PLACE FOR BUSINESS DETAILS.
// Every value marked `placeholder: true` is not yet supplied by Reva Gracia. The site shows it in
// [square brackets] (the brief's own convention) until the real value is filled in here and the
// flag is set to false. Nothing else in the code holds an email, phone, domain or link.

type Detail = { value: string; placeholder: boolean };

export const site = {
  name: "Reva Gracia",
  tagline: "Grace in growth.",
  descriptor: "Advisory for founder-led and family businesses",
  description:
    "Reva Gracia helps founder and family-led businesses win customers, keep them and grow with discipline. Senior, practical growth advice from Bhopal and Indore.",
  locale: "en-IN",

  // Address of the live site, used for canonical links, the sitemap and structured data.
  // On GitHub Pages the workflow sets NEXT_PUBLIC_SITE_URL. Once the domain is real, set it here
  // (placeholder: false) and in the workflow; a placeholder domain is never published.
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3200").replace(/\/$/, ""),
  domain: { value: "revagracia.example", placeholder: true } satisfies Detail,
  // Date the site's pages were last revised (shown as "Last updated" and used in the sitemap).
  updated: "2026-12-27",

  email: { value: "hello@revagracia.example", placeholder: true } satisfies Detail,
  // Shown as written; `tel` is the same number in international form without spaces.
  phone: { value: "+91 91115 59755", tel: "+919111559755", placeholder: false },
  // WhatsApp number in international form, digits only (used for https://wa.me/<number>).
  whatsapp: { value: "919111559755", placeholder: false } satisfies Detail,
  // Dr. Himanshu Agrawal's own profile (given by Adi on 1 Jan 2027, tracking parameters removed); swap for a company page later if one is made.
  linkedin: { value: "https://www.linkedin.com/in/drhimanshuagrawal", placeholder: false } satisfies Detail,
  // Online calendar (for example a Calendly or Zoho Bookings link). Until it exists,
  // "Book a conversation" leads to the contact form.
  bookingUrl: { value: "", placeholder: true } satisfies Detail,

  cities: "Bhopal and Indore",
  region: "Madhya Pradesh",

  founder: {
    name: "Dr. Himanshu Agrawal",
    role: "Founder",
    // Put the photograph in public/brand/ and set its path here, e.g. "/brand/founder.jpg".
    photo: { value: "", placeholder: true } satisfies Detail,
  },
} as const;

/** The booking link, or the contact form while no calendar link is set. */
export const bookingHref = site.bookingUrl.value || "/contact";

export const nav = [
  { href: "/services", label: "What We Do" },
  { href: "/clients", label: "Who We Serve" },
  { href: "/about", label: "About" },
  { href: "/insights", label: "Insights" },
  { href: "/contact", label: "Contact" },
] as const;

/** Prefix for files in public/ (the site lives under /reva-gracia on GitHub Pages). */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

export const whatsappHref = (text = "Hello Reva Gracia, I would like to book a 30-minute conversation.") =>
  `https://wa.me/${site.whatsapp.value}?text=${encodeURIComponent(text)}`;
