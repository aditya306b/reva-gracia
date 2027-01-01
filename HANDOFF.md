# Handoff: Reva Gracia rebuild (27 Dec 2026)

## What changed

The old "Reva Gratias" real-estate boutique demo (dummy services, ROI calculator, skyline hero, fake stats,
clients, testimonials, blog, dark mode) is gone. The site is rebuilt from Reva Gracia's real materials:
Website Requirements Brief, Launch Articles (26 Dec 2026), Brand Book v1.0 and the logo pack.

Pages (all copy from the brief and Brand Book; nothing invented about the firm):

| Page | Address | Contents |
|---|---|---|
| Home | `/` | Hero "Win customers. Keep them. Grow with discipline.", "Does this sound familiar?", Adopt/Use/Stay/Refer loop graphic, 3 service cards, Why Reva Gracia, founder snapshot, closing banner |
| What We Do | `/services` | 3 core services with typical duration (no fees), 2 supporting services, Diagnose/Design/Deliver/Review strip |
| Who We Serve | `/clients` | The 4 segments, audiences, Bhopal and Indore then India |
| About | `/about` | Belief, full founder bio of Dr. Himanshu Agrawal, the name and symbol, purpose/vision/mission, values |
| Insights | `/insights` + 3 articles | Full article text word for word, 26 December 2026, 3 min read |
| Contact | `/contact` | Heading from the brief, form (name, company, phone, email, city, challenge dropdown, optional message, unticked consent linked to privacy), success "Thank you. We will reply within two working days." |
| Legal | `/privacy`, `/terms` | Plain-language drafts in the DPDP Act 2023 context, marked "Draft, to be reviewed by a lawyer" |

Design: Brand Book palette (River Navy, Ivory, Narmada Teal, Grace Gold for rules/accents only, Ink body),
Lora headings + Poppins 16 px body via next/font, river-line SVG motif (no stock photos), mostly ivory pages
with navy sections, no dark mode, no carousels, autoplay or popups. Header uses the horizontal logo (232 px,
above the 220 px minimum), the footer the reversed logo on navy (200 px, above 180 px). Subtle motion only
(lines draw in, a bead travels the loop, cards fade in); all of it is off with prefers-reduced-motion, and
content is visible without JavaScript. WhatsApp click-to-chat: bottom bar on phones (with the booking
button), round button on larger screens. Unique titles and descriptions, sitemap, robots, Open Graph image,
JSON-LD. Copy lives in `src/content/en.ts` so a Hindi `hi.ts` can be added later.

The specialist real-estate desk from the Brand Book is NOT on the site: the brief's sitemap does not include
it and the Brand Book says to present it separately with its own terms after legal checks.

## Placeholders (all in `src/config/site.ts`)

Shown on the site in [square brackets] until filled in; set the value and flip `placeholder` to `false`.

- Email address, phone number, WhatsApp number, LinkedIn page link, domain
- Online booking link (`bookingUrl`): until set, every "Book a conversation" button goes to `/contact`
- Founder photograph (`founder.photo`): put the file in `public/brand/`; a marked frame shows until then
- In the legal pages: name of the privacy contact, jurisdiction city, date of the final version

## Not done (needs Reva Gracia or a later phase)

- CMS for staff to edit pages and publish articles (brief section 6), online calendar booking with email
  confirmation, enquiries emailed to an inbox and stored as leads, analytics. Buttons and links carry
  `data-track` attributes ready for analytics. On GitHub Pages the form opens the visitor's mail app.
- Real founder photo and Indian business-setting photographs.
- Lawyer review of the privacy policy and terms; cookie notice is not needed while no cookies are set.
- The repo and Pages path were renamed from `reva-gratias` to `reva-gracia` on 1 Jan 2027 (basePath `/reva-gracia`).

## Verification (27 Dec 2026)

- `pnpm build` passes; the static export (`PAGES=1 NEXT_PUBLIC_STATIC=1`, api folder removed, as the
  workflow does) builds in a temporary copy. `pnpm lint`: no errors.
- `e2e/run.mjs` with playwright-core driving headless system Chromium (`/snap/bin/chromium`) and axe-core:
  - server build (http://127.0.0.1:3200): 1242 checks passed, 0 problems
  - static export served locally under `/reva-gracia` (python http.server): 1263 checks passed, 0 problems
  - covers: all 11 pages at 390 px (phone emulation), 768, 1024 and 1440 px; HTTP 200; no console or network
    errors; axe WCAG 2.0/2.1 A and AA; no horizontal overflow; header, nav, booking, WhatsApp, footer links
    visibly rendered and not covered (element at their centre is the element); logo minimum widths; one h1;
    Lora/Poppins 16 px; no lorem/old brand text; images load with alt text; unique titles and descriptions;
    every internal link and anchor answers 200; sitemap/robots/OG image/icon; 404 page; phone menu opens,
    navigates, closes with Escape; form errors, consent unticked by default and required, success message;
    API rejects enquiries without consent; reduced motion; no-JavaScript visibility.
  - results: `e2e/results-server.json`, `e2e/results-static.json` (git-ignored); screenshots:
    `~/snap/chromium/common/reva-gracia-shots/{server,static}/`
- NOT tested: a real phone or tablet, Safari/Firefox, real screen readers, actual email delivery (mailto opens
  a mail app; the server API only validates), the live GitHub Pages site (nothing was pushed).

## Not pushed

Committed locally on `main` only. Pushing `main` triggers the Pages workflow and replaces the live site at
https://aditya306b.github.io/reva-gracia/, so push only after Adi approves.
Preview: `pnpm exec next start -H 0.0.0.0 -p 3200` -> http://100.70.111.86:3200 (not a permanent service).
