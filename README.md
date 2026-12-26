# Reva Gracia website

Launch website for Reva Gracia, advisory for founder-led and family businesses ("Grace in growth.").
Next.js 16 (App Router), Tailwind CSS 4, TypeScript, pnpm. No database.

## Run

```
pnpm install
pnpm dev                                  # http://localhost:3000
pnpm build && pnpm exec next start -p 3200
```

GitHub Pages build (what `.github/workflows/pages.yml` runs on every push to `main`):
`PAGES=1 NEXT_PUBLIC_STATIC=1 pnpm build` after removing `src/app/api`, output in `out/` under `/reva-gratias`.

## Where things are

- `src/config/site.ts`: the ONE file with business details (email, phone, WhatsApp, LinkedIn, domain, booking link, founder photo). Placeholders are flagged there and shown on the site in [square brackets].
- `src/content/en.ts`: all page copy. `src/content/articles.ts`: the Insights articles (add new ones at the top).
- `public/brand/`: logo files (cropped and resized from the brand pack).
- `src/components/`: header, footer, contact form, WhatsApp bar, river-line graphics, framework loop.
- `src/app/api/contact/route.ts`: validates enquiries on a server host; not used on GitHub Pages (the form opens the visitor's mail app there).

## Test

`node e2e/run.mjs` (server on :3200) or `node e2e/run.mjs http://127.0.0.1:3300/reva-gratias static` (static export served locally).
Playwright core + system Chromium + axe-core. See HANDOFF.md for what it covers.
