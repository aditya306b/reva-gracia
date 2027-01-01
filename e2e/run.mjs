// End-to-end check for the Reva Gracia site: Playwright (playwright-core driving the system Chromium at
// /snap/bin/chromium) plus axe-core. Not a real phone: phones are emulated (390 px, touch, mobile UA).
//
// Usage:
//   node e2e/run.mjs                                     # server build at http://127.0.0.1:3200
//   node e2e/run.mjs http://127.0.0.1:3300/reva-gratias static   # the PAGES=1 static export
// Writes e2e/results-<mode>.json and screenshots to ~/snap/chromium/common/reva-gracia-shots/<mode>/.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import { chromium } from "playwright-core";
import { parse as parseYaml } from "yaml";

const require = createRequire(import.meta.url);
const axeSource = fs.readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");
const BASE = (process.argv[2] ?? "http://127.0.0.1:3200").replace(/\/$/, "");
const MODE = process.argv[3] ?? "server";
const STATIC = MODE === "static";
const OUT = path.join(os.homedir(), "snap/chromium/common/reva-gracia-shots", MODE);
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

const articles = ["why-customers-try-but-do-not-return", "what-builds-trust-in-a-digital-service", "what-subscription-businesses-teach-about-retention"];
const pages = ["/", "/services", "/clients", "/about", "/faq", "/insights", ...articles.map((a) => `/insights/${a}`), "/contact", "/privacy", "/terms"];
const url = (p) => BASE + (STATIC && p !== "/" ? `${p}/` : p);
const viewports = {
  phone: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
  tablet: { viewport: { width: 768, height: 1024 }, hasTouch: true },
  laptop: { viewport: { width: 1024, height: 768 } },
  desktop: { viewport: { width: 1440, height: 900 } },
};
const BANNED = /lorem|ipsum|Gratias|\[object/i;
const BANNED_CS = /\bTODO\b|\bundefined\b|\bNaN\b/;

const results = { base: BASE, mode: MODE, at: new Date().toISOString(), tool: "playwright-core + /snap/bin/chromium (headless) + axe-core", passes: 0, problems: [], placeholders: {}, shots: [] };
const fail = (where, what) => results.problems.push(`${where}: ${what}`);
const check = (cond, where, what) => (cond ? results.passes++ : fail(where, what));

const browser = await chromium.launch({ executablePath: "/snap/bin/chromium", args: ["--no-sandbox", "--disable-gpu"] });

function watch(page) {
  const errs = [];
  page.on("console", (m) => { if (m.type() === "error") errs.push(`console: ${m.text()}`); });
  page.on("pageerror", (e) => errs.push(`pageerror: ${e.message}`));
  page.on("requestfailed", (r) => { if (!r.url().startsWith("mailto:")) errs.push(`requestfailed: ${r.url()}`); });
  page.on("response", (r) => { if (r.status() >= 400) errs.push(`http ${r.status()}: ${r.url()}`); });
  return errs;
}
async function scrollThrough(page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += 400) { window.scrollTo({ top: y, behavior: "instant" }); await new Promise((r) => setTimeout(r, 50)); }
    window.scrollTo({ top: 0, behavior: "instant" });
    await new Promise((r) => setTimeout(r, 400));
  });
}
// Visible, not zero-sized, not covered by anything (e.g. the sticky header or bottom bar): the element at its centre is itself.
async function clickable(loc) {
  if (!(await loc.count())) return false;
  return loc.first().evaluate((el) => {
    el.scrollIntoView({ block: "center", behavior: "instant" });
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    if (r.width < 1 || r.height < 1 || cs.visibility === "hidden" || +cs.opacity < 0.5) return false;
    const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    return !!top && (top === el || el.contains(top));
  });
}
const shot = async (page, name) => {
  const f = path.join(OUT, `${name}.png`);
  await page.screenshot({ path: f, fullPage: true });
  results.shots.push(f);
};

// Search metadata and schema.org data of one page. Required fields follow schema.org and Google's
// structured data documentation for each type; placeholder values must never appear.
const canonicals = new Map();
const ldRequired = {
  ProfessionalService: ["@id", "name", "url", "telephone", "areaServed", "address", "founder"],
  Person: ["@id", "name", "jobTitle", "worksFor"],
  WebSite: ["@id", "name", "url", "inLanguage", "publisher"],
  BreadcrumbList: ["itemListElement"],
  BlogPosting: ["headline", "datePublished", "dateModified", "author", "publisher", "image", "mainEntityOfPage"],
  FAQPage: ["mainEntity"],
};
async function checkSeo(page, p) {
  const where = `${p} [seo]`;
  const m = await page.evaluate(() => ({
    canonical: document.querySelector('link[rel="canonical"]')?.href ?? "",
    hreflang: [...document.querySelectorAll('link[rel="alternate"][hreflang]')].map((l) => l.getAttribute("hreflang")),
    og: Object.fromEntries([...document.querySelectorAll('meta[property^="og:"]')].map((e) => [e.getAttribute("property"), e.content])),
    tw: Object.fromEntries([...document.querySelectorAll('meta[name^="twitter:"]')].map((e) => [e.getAttribute("name"), e.content])),
    ld: [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => s.textContent),
    h2: document.querySelectorAll("main h2").length,
  }));
  check(/^https?:\/\//.test(m.canonical), where, `canonical "${m.canonical}"`);
  check(!canonicals.has(m.canonical), where, `canonical shared with ${canonicals.get(m.canonical)}`);
  canonicals.set(m.canonical, p);
  check(m.hreflang.includes("en-IN") && m.hreflang.includes("x-default"), where, `hreflang ${m.hreflang}`);
  check(m.og["og:title"] && m.og["og:description"] && m.og["og:url"].replace(/\/$/, "") === m.canonical.replace(/\/$/, "") && m.og["og:locale"] === "en_IN", where, `og tags ${JSON.stringify(m.og)}`);
  check(/\/og\.png$/.test(m.og["og:image"] ?? "") && /\/og\.png$/.test(m.tw["twitter:image"] ?? ""), where, `social image ${m.og["og:image"]} / ${m.tw["twitter:image"]}`);
  check(m.tw["twitter:card"] === "summary_large_image", where, "twitter card");
  const types = [];
  for (const raw of m.ld) {
    let data;
    try { data = JSON.parse(raw); } catch (e) { fail(where, `JSON-LD does not parse: ${e.message}`); continue; }
    check(data["@context"] === "https://schema.org", where, "JSON-LD @context");
    check(!/\.example|\[[A-Z][a-z]+ [a-z]+\]|undefined|null/.test(raw), where, `placeholder or empty value in JSON-LD: ${raw.slice(0, 200)}`);
    for (const node of data["@graph"] ?? [data]) {
      const t = node["@type"];
      types.push(t);
      for (const f of ldRequired[t] ?? []) check(node[f] !== undefined && node[f] !== "" && !(Array.isArray(node[f]) && !node[f].length), where, `${t} missing ${f}`);
      if (t === "BreadcrumbList") node.itemListElement.forEach((it, i) => check(it.position === i + 1 && it.name && /^https?:\/\//.test(it.item), where, `breadcrumb ${i}`));
      if (t === "FAQPage") node.mainEntity.forEach((q) => check(q["@type"] === "Question" && q.name?.endsWith("?") && q.acceptedAnswer?.text?.length > 40, where, `FAQ item ${q.name}`));
      if (t === "BlogPosting") check(node.datePublished.startsWith("2026-12-26") && node.author?.name === "Reva Gracia", where, "BlogPosting date/author");
    }
  }
  for (const t of ["ProfessionalService", "Person", "WebSite"]) check(types.includes(t), where, `no ${t} JSON-LD`);
  if (p !== "/") check(types.includes("BreadcrumbList"), where, "no BreadcrumbList");
  if (p.startsWith("/insights/")) check(types.includes("BlogPosting"), where, "no BlogPosting");
  if (p === "/faq") check(types.includes("FAQPage") && m.h2 >= 8, where, `FAQPage missing or only ${m.h2} questions`);
  results.ld ??= {};
  results.ld[p] = types;
}

const titles = new Map();
const descriptions = new Map();
const internalLinks = new Set();

// 1. Every page at phone (390), tablet (768), small laptop (1024) and desktop (1440) widths
for (const [vp, opts] of Object.entries(viewports)) {
  const ctx = await browser.newContext(opts);
  for (const p of pages) {
    const where = `${p} [${vp}]`;
    const page = await ctx.newPage();
    const errs = watch(page);
    const res = await page.goto(url(p), { waitUntil: "networkidle" });
    check(res.status() === 200, where, `status ${res.status()}`);
    await scrollThrough(page);

    const info = await page.evaluate(() => ({
      title: document.title,
      desc: document.querySelector('meta[name="description"]')?.content ?? "",
      lang: document.documentElement.lang,
      h1: document.querySelectorAll("h1").length,
      text: document.body.innerText,
      hiddenReveals: document.querySelectorAll(".reveal:not(.in)").length,
      overflow: document.documentElement.scrollWidth - window.innerWidth,
      badImgs: [...document.images].filter((i) => !i.complete || i.naturalWidth === 0 || !i.hasAttribute("alt")).map((i) => i.src),
      links: [...document.querySelectorAll("a[href]")].map((a) => a.href),
      placeholders: [...document.querySelectorAll("[data-placeholder]")].map((e) => e.dataset.placeholder),
      h1Font: getComputedStyle(document.querySelector("h1")).fontFamily,
      bodyFont: getComputedStyle(document.body).fontFamily,
      bodySize: getComputedStyle(document.body).fontSize,
      autoplay: document.querySelectorAll("video[autoplay], [aria-roledescription='carousel'], dialog[open], [role='dialog']").length,
    }));
    if (vp === "desktop") {
      titles.set(p, info.title);
      descriptions.set(p, info.desc);
      results.placeholders[p] = [...new Set(info.placeholders)];
      await checkSeo(page, p);
    }
    check(info.lang === "en-IN", where, `lang="${info.lang}"`);
    check(info.h1 === 1, where, `${info.h1} h1 elements`);
    check(!BANNED.test(info.text) && !BANNED_CS.test(info.text), where, `banned text: ${info.text.match(BANNED)?.[0] ?? info.text.match(BANNED_CS)?.[0]}`);
    check(/Reva Gracia/.test(info.text), where, "brand name missing");
    check(!info.hiddenReveals, where, `${info.hiddenReveals} reveal blocks never became visible`);
    check(info.overflow <= 1, where, `horizontal overflow ${info.overflow}px`);
    check(!info.badImgs.length, where, `images not loaded or without alt: ${info.badImgs.join(", ")}`);
    check(/Lora/.test(info.h1Font), where, `h1 font ${info.h1Font}`);
    check(/Poppins/.test(info.bodyFont) && info.bodySize === "16px", where, `body font ${info.bodyFont} ${info.bodySize}`);
    check(!info.autoplay, where, "carousel, autoplay video or dialog present");
    info.links.forEach((l) => internalLinks.add(l));

    await page.addScriptTag({ content: axeSource });
    const v = await page.evaluate(async () => (await window.axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] })).violations.map((x) => ({ id: x.id, n: x.nodes.length, sample: x.nodes[0]?.html.slice(0, 120) })));
    check(!v.length, where, "axe " + JSON.stringify(v));

    // Header: logo (horizontal, >= 220 px wide per the Brand Book) and the booking button or menu
    const logoW = await page.locator("header a[aria-label='Reva Gracia, home'] img").evaluate((i) => i.getBoundingClientRect().width);
    check(logoW >= 220, where, `header logo ${logoW}px wide (< 220)`);
    check(await clickable(page.locator("header a[aria-label='Reva Gracia, home']")), where, "header logo link not clickable");
    if (vp === "desktop") {
      for (const label of ["What We Do", "Who We Serve", "About", "Insights", "Contact"]) {
        check(await clickable(page.locator("header nav[aria-label='Main']").first().getByRole("link", { name: label, exact: true })), where, `nav "${label}" not clickable`);
      }
      check(await clickable(page.locator("header").getByRole("link", { name: "Book a Conversation" })), where, "header Book a Conversation not clickable");
      check(await clickable(page.locator("a[data-track='whatsapp-float']")), where, "floating WhatsApp not clickable");
    } else {
      check(await clickable(page.getByRole("button", { name: "Open menu" })), where, "menu button not clickable");
      if (vp === "phone") {
        check(await clickable(page.locator("a[data-track='cta-bar']")), where, "bottom Book button not clickable");
        check(await clickable(page.locator("a[data-track='whatsapp-bar']")), where, "bottom WhatsApp not clickable");
      } else {
        check(await clickable(page.locator("header").getByRole("link", { name: "Book a Conversation" })), where, "header Book a Conversation not clickable");
      }
    }
    // Footer: legal links, LinkedIn, contact details, copyright; reversed logo >= 180 px
    const footer = page.locator("footer");
    for (const name of ["Privacy Policy", "Terms"]) check(await clickable(footer.getByRole("link", { name })), where, `footer "${name}" not clickable`);
    check(await clickable(footer.getByRole("link", { name: /LinkedIn/ })), where, "footer LinkedIn not clickable");
    check(await clickable(footer.locator("a[href^='mailto:']")), where, "footer email not clickable");
    check(await clickable(footer.locator("a[href^='tel:']")), where, "footer phone not clickable");
    check(/©\s?\d{4} Reva Gracia/.test(await footer.innerText()), where, "copyright missing");
    const flogo = await footer.locator("img").first().evaluate((i) => i.getBoundingClientRect().width);
    check(flogo >= 180, where, `footer logo ${flogo}px wide (< 180)`);

    if (["/", "/contact", "/insights/why-customers-try-but-do-not-return", "/services"].includes(p)) await shot(page, `${vp}-${p.replace(/\W+/g, "_").replace(/^_|_$/g, "") || "home"}`);
    check(!errs.length, where, "console/network " + errs.slice(0, 3).join(" | "));
    await page.close();
  }
  await ctx.close();
}

// 2. Unique titles and descriptions
check(new Set(titles.values()).size === titles.size, "titles", `not unique: ${JSON.stringify([...titles])}`);
check(new Set(descriptions.values()).size === descriptions.size && [...descriptions.values()].every((d) => d.length > 50), "descriptions", "missing or not unique");

// 3. Every internal link answers 200 and every #anchor exists; external links are well formed (not fetched)
{
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  const origin = new URL(BASE).origin;
  for (const l of [...internalLinks].sort()) {
    const u = new URL(l);
    if (u.protocol === "mailto:" || u.protocol === "tel:") { check(/^(mailto:[^@]+@[^@]+\.\w+|tel:\+\d{10,})/.test(l), "link", `bad ${l}`); continue; }
    if (u.origin !== origin) { check(/^https:\/\/(wa\.me\/\d{10,15}\?text=|www\.linkedin\.com\/)/.test(l), "link", `unexpected external ${l}`); continue; }
    if (STATIC) check(u.pathname.startsWith(new URL(BASE).pathname), "link", `missing basePath ${l}`);
    const r = await page.request.get(u.origin + u.pathname);
    check(r.status() === 200, "link", `${r.status()} ${l}`);
    if (u.hash) {
      await page.goto(u.origin + u.pathname, { waitUntil: "domcontentloaded" });
      check(await page.locator(u.hash).count(), "link", `anchor ${u.hash} missing on ${u.pathname}`);
    }
  }
  for (const f of ["/sitemap.xml", "/robots.txt", "/og.png", "/icon.png", "/llms.txt", "/llms-full.txt"]) {
    const r = await page.request.get(BASE + f);
    check(r.status() === 200, f, `status ${r.status()}`);
    const type = r.headers()["content-type"] ?? "";
    if (f === "/sitemap.xml") {
      const xml = await r.text();
      for (const p of pages) check(xml.includes(`${p === "/" ? "" : p}${STATIC && p !== "/" ? "/" : ""}</loc>`) || p === "/", f, `missing ${p}`);
      check(!/Gratias|work|tools/.test(xml.replace(/reva-gratias/g, "")), f, "old pages listed");
      check((xml.match(/<lastmod>/g) ?? []).length === (xml.match(/<loc>/g) ?? []).length, f, "a URL without lastmod");
      check(!/\.example/.test(xml), f, "placeholder domain in sitemap");
    }
    if (f === "/robots.txt") {
      const txt = await r.text();
      for (const bot of ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "ClaudeBot", "Google-Extended", "Bingbot"]) check(txt.includes(`User-Agent: ${bot}`), f, `${bot} not listed`);
      check(/Sitemap: https?:\/\/\S+\/sitemap\.xml/.test(txt) && !/Disallow: \/\s*$/m.test(txt), f, "sitemap line or blanket disallow");
    }
    if (f === "/og.png") check(type.startsWith("image/png"), f, `content-type ${type}`);
    if (f.startsWith("/llms")) {
      const txt = await r.text();
      check(type.startsWith("text/plain") && txt.startsWith("# Reva Gracia\n\n> "), f, `type ${type} or heading`);
      check(!/\.example|\[|undefined/.test(txt.replace(/\[[^\]]+\]\(http/g, "")), f, "placeholder in llms text");
      check(txt.includes("+91 91115 59755") && txt.includes("Fractional CMO") && txt.includes("Bhopal"), f, "key facts missing");
      if (f === "/llms-full.txt") check(txt.includes("What is a fractional CMO?") && txt.includes("Which early behaviour is most common among those who stay?"), f, "FAQ or article text missing");
    }
  }
  // 404
  if (!STATIC) {
    const r = await page.goto(BASE + "/nope-404");
    check(r.status() === 404 && (await page.locator("h1").innerText()).includes("could not find"), "/nope-404", "404 page wrong");
  } else {
    const r = await page.request.get(BASE + "/404.html");
    check(r.status() === 200, "/404.html", `status ${r.status()}`);
  }
  await ctx.close();
}

// 4. Phone menu: opens, shows every page, navigates, closes
{
  const ctx = await browser.newContext(viewports.phone);
  const page = await ctx.newPage();
  await page.goto(url("/"), { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Open menu" }).click();
  const menu = page.locator("#mobile-nav");
  check(await menu.isVisible(), "phone menu", "did not open");
  for (const label of ["What We Do", "Who We Serve", "About", "Insights", "Contact", "Book a Conversation"]) check(await clickable(menu.getByRole("link", { name: label, exact: true })), "phone menu", `"${label}" not clickable`);
  await shot(page, "phone-menu-open");
  await menu.getByRole("link", { name: "Who We Serve" }).click();
  await page.waitForURL(/clients/);
  check(await page.locator("h1").innerText().then((t) => /outgrown informal/.test(t)), "phone menu", "did not reach Who We Serve");
  check(!(await menu.isVisible()), "phone menu", "stayed open after navigating");
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.keyboard.press("Escape");
  check(!(await menu.isVisible()), "phone menu", "Escape did not close");
  await ctx.close();
}

// 5. Contact form: consent unticked by default and required; errors; success message
for (const vp of ["phone", "desktop"]) {
  const where = `contact form [${vp}]`;
  const ctx = await browser.newContext(viewports[vp]);
  const page = await ctx.newPage();
  const errs = watch(page);
  await page.goto(url("/contact"), { waitUntil: "networkidle" });
  const consent = page.locator("#consent");
  check(!(await consent.isChecked()), where, "consent ticked by default");
  check((await page.locator("label[for='consent'] a").getAttribute("href"))?.includes("/privacy"), where, "consent does not link to privacy");
  const options = await page.locator("#challenge option:not([disabled])").allInnerTexts();
  check(JSON.stringify(options) === JSON.stringify(["Winning customers", "Keeping customers", "Profitability", "Team and processes", "Other"]), where, `dropdown options ${options}`);
  for (const id of ["name", "company", "phone", "email", "city", "challenge", "message"]) check(await page.locator(`#${id}`).isVisible(), where, `field ${id} missing`);
  const submit = page.getByRole("button", { name: "Send" });
  check(await clickable(submit), where, "Send button not clickable");
  await submit.click();
  for (const id of ["name", "phone", "email", "challenge", "consent"]) check((await page.locator(`#${id}`).getAttribute("aria-invalid")) === "true", where, `${id} not flagged when empty`);
  check((await page.evaluate(() => document.activeElement?.id)) === "name", where, "focus did not move to first error");
  await page.fill("#name", "Test Person");
  await page.fill("#company", "Test Company");
  await page.fill("#phone", "+91 98765 43210");
  await page.fill("#email", "test@example.com");
  await page.fill("#city", "Indore");
  await page.selectOption("#challenge", "Keeping customers");
  await page.fill("#message", "End-to-end test message.");
  await submit.click();
  check(await page.locator("#consent-err").isVisible(), where, "sent without consent");
  check((await page.locator("#name").getAttribute("aria-invalid")) === "false", where, "name still flagged after filling");
  await consent.check();
  const apiResp = STATIC ? null : page.waitForResponse((r) => r.url().endsWith("/api/contact"));
  await submit.click();
  if (apiResp) check((await apiResp).status() === 200, where, "API did not accept a valid enquiry");
  await page.waitForSelector("[role='status']", { timeout: 5000 }).catch(() => {});
  const status = await page.locator("[role='status']").innerText().catch(() => "");
  check(status.includes("Thank you. We will reply within two working days."), where, `success message: "${status}"`);
  await shot(page, `${vp}-contact-success`);
  check(!errs.filter((e) => !/mailto/.test(e)).length, where, errs.join(" | "));
  await ctx.close();
}

// 6. API (server mode only): rejects incomplete enquiries
if (!STATIC) {
  const ctx = await browser.newContext();
  const bad = await ctx.request.post(BASE + "/api/contact", { data: { name: "A", email: "a@b.co", phone: "9876543210", challenge: "Other" } });
  check(bad.status() === 422, "api", `missing consent accepted (${bad.status()})`);
  const good = await ctx.request.post(BASE + "/api/contact", { data: { name: "A", email: "a@b.co", phone: "9876543210", challenge: "Other", consent: "yes" } });
  check(good.status() === 200, "api", `valid enquiry ${good.status()}`);
  await ctx.close();
}

// 7. Reduced motion: no travelling bead, no line drawing. No JavaScript: everything still visible.
{
  const ctx = await browser.newContext({ ...viewports.desktop, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto(url("/"), { waitUntil: "networkidle" });
  const rm = await page.evaluate(() => ({
    bead: getComputedStyle(document.querySelector(".bead")).display,
    draw: getComputedStyle(document.querySelector(".river-draw")).animationName,
  }));
  check(rm.bead === "none" && rm.draw === "none", "reduced motion", JSON.stringify(rm));
  await ctx.close();
  const nojs = await browser.newContext({ ...viewports.phone, javaScriptEnabled: false });
  const p2 = await nojs.newPage();
  await p2.goto(url("/"), { waitUntil: "networkidle" });
  const op = await p2.evaluate(() => [...document.querySelectorAll(".reveal")].map((e) => +getComputedStyle(e).opacity));
  check(op.length > 0 && op.every((o) => o === 1), "no javascript", `hidden blocks: ${op}`);
  await nojs.close();
}

// 8. Article editor (/admin, Sveltia CMS) and the articles it edits. The real GitHub sign-in and a real
// publish round trip are NOT covered: they need the OAuth app and the login Worker (CMS_SETUP.md).
{
  const where = "admin";
  const ctx = await browser.newContext(viewports.desktop);
  const page = await ctx.newPage();
  const errs = [];
  page.on("pageerror", (e) => errs.push(`pageerror: ${e.message}`));
  page.on("response", (r) => { if (r.status() >= 400) errs.push(`http ${r.status()}: ${r.url()}`); });
  // Both address forms work: /admin (redirected or rewritten) and /admin/.
  for (const p of ["/admin", "/admin/"]) {
    const r = await page.request.get(BASE + p);
    const html = await r.text();
    check(r.status() === 200 && html.includes("sveltia-cms.js"), where, `${p}: status ${r.status()} or editor script missing`);
    check(/<meta name="robots" content="noindex, nofollow"/.test(html), where, `${p}: noindex meta missing`);
    check(/integrity="sha384-[A-Za-z0-9+/=]{64}"/.test(html) && /@sveltia\/cms@\d+\.\d+\.\d+\//.test(html), where, `${p}: script not pinned with an integrity hash`);
  }
  // Settings file: parses, points at the right repo and folders, matches the article loader, holds no secret.
  const cfgRes = await page.request.get(BASE + "/admin/config.yml");
  check(cfgRes.status() === 200, where, `config.yml status ${cfgRes.status()}`);
  const cfgText = await cfgRes.text();
  let cfg = {};
  try { cfg = parseYaml(cfgText); results.passes++; } catch (e) { fail(where, `config.yml does not parse: ${e.message}`); }
  const col = cfg.collections?.find((c) => c.name === "articles") ?? {};
  const fields = Object.fromEntries((col.fields ?? []).map((f) => [f.name, f]));
  check(cfg.backend?.name === "github" && cfg.backend?.repo === "aditya306b/reva-gratias" && cfg.backend?.branch === "main", where, `backend ${JSON.stringify(cfg.backend)}`);
  check(/^https:\/\//.test(cfg.backend?.base_url ?? ""), where, "backend.base_url is not an https address");
  check(cfg.media_folder === "public/uploads" && cfg.public_folder === "/uploads", where, `media ${cfg.media_folder} ${cfg.public_folder}`);
  check(col.folder === "content/articles" && col.extension === "md" && col.format === "frontmatter" && col.create === true, where, `collection ${JSON.stringify({ folder: col.folder, extension: col.extension, format: col.format })}`);
  for (const f of ["title", "summary", "date", "minutes", "draft", "order", "body"]) check(fields[f], where, `field ${f} missing`);
  check(fields.date?.format === "YYYY-MM-DD" && fields.date?.type === "date", where, "date field does not store YYYY-MM-DD");
  check(fields.body?.widget === "richtext" && !fields.body?.buttons?.includes("code") && !fields.body?.editor_components?.includes("code-block"), where, "body editor allows code");
  check(cfg.media_libraries?.default?.config?.transformations?.raster_image?.format === "webp" && cfg.media_libraries?.default?.config?.max_file_size > 0, where, "uploads are not size-limited and converted to WebP");
  check(!/client_secret|secret:|token:|password|ghp_|github_pat_/i.test(cfgText), where, "config.yml looks like it holds a secret");
  // Against Sveltia's own JSON schema for the pinned version (fetched from the same CDN as the editor).
  const version = cfgText && (await (await page.request.get(BASE + "/admin/")).text()).match(/@sveltia\/cms@(\d+\.\d+\.\d+)\//)?.[1];
  try {
    const schema = await (await fetch(`https://unpkg.com/@sveltia/cms@${version}/schema/sveltia-cms.json`)).json();
    const Ajv = createRequire(require.resolve("eslint/package.json"))("ajv");
    const validate = new Ajv({ allErrors: true, schemaId: "auto", unknownFormats: "ignore" }).compile(schema);
    const ok = validate(cfg);
    check(ok, where, `config.yml fails the Sveltia ${version} schema: ${JSON.stringify(validate.errors?.slice(0, 5))}`);
    results.adminSchema = ok ? `valid against @sveltia/cms@${version} schema` : validate.errors;
  } catch (e) { fail(where, `could not validate config.yml against the schema: ${e.message}`); }

  // The editor itself loads the settings and shows its sign-in screen without a configuration error.
  await page.goto(BASE + "/admin/", { waitUntil: "networkidle" });
  const signIn = page.getByRole("button", { name: /Sign In with\W{0,2}GitHub/i });
  await signIn.waitFor({ timeout: 30000 }).catch(() => {});
  check(await clickable(signIn), where, "Sign In with GitHub button not visible and clickable");
  const adminText = await page.evaluate(() => document.body.innerText);
  results.adminScreen = adminText.replace(/\s+/g, " ").slice(0, 300);
  check(!/configuration (file )?(error|is invalid)|error in the configuration|could not be loaded/i.test(adminText), where, `editor shows a configuration error: ${results.adminScreen}`);
  const robotsMeta = await page.evaluate(() => [...document.querySelectorAll('meta[name="robots"]')].map((m) => m.content));
  check(robotsMeta.some((c) => /noindex/.test(c)), where, "no noindex in the live editor page");
  await shot(page, "admin-sign-in");
  const phone = await browser.newContext(viewports.phone);
  const pp = await phone.newPage();
  await pp.goto(BASE + "/admin/", { waitUntil: "networkidle" });
  const phoneSignIn = pp.getByRole("button", { name: /Sign In with\W{0,2}GitHub/i });
  await phoneSignIn.waitFor({ timeout: 30000 }).catch(() => {});
  check(await clickable(phoneSignIn), "admin [phone]", "Sign In with GitHub not clickable at 390 px");
  await shot(pp, "admin-sign-in-phone");
  await phone.close();
  check(!errs.length, where, errs.slice(0, 3).join(" | "));

  // Articles: every Markdown file in content/articles is on /insights, in the sitemap and in llms.txt;
  // the editor is in none of them.
  const mdDir = path.join(path.dirname(new URL(import.meta.url).pathname), "..", "content", "articles");
  const slugs = fs.readdirSync(mdDir).filter((f) => f.endsWith(".md") && !f.startsWith("_")).map((f) => f.replace(/\.md$/, ""));
  check(slugs.length >= 3 && articles.every((a) => slugs.includes(a)), "articles", `launch articles not all Markdown files: ${slugs}`);
  await page.goto(url("/insights"), { waitUntil: "networkidle" });
  const listed = await page.evaluate(() => [...document.querySelectorAll("main a[href*='/insights/']")].map((a) => new URL(a.href).pathname.replace(/\/$/, "").split("/").pop()));
  for (const s of slugs) check(listed.includes(s), "articles", `/insights does not list ${s}`);
  const sitemap = await (await page.request.get(BASE + "/sitemap.xml")).text();
  for (const s of slugs) check(sitemap.includes(`/insights/${s}`), "articles", `sitemap misses ${s}`);
  check(!/admin|uploads/.test(sitemap), "articles", "sitemap lists the editor or uploads");
  const robots = await (await page.request.get(BASE + "/robots.txt")).text();
  check(new RegExp(`Disallow: ${STATIC ? new URL(BASE).pathname : ""}/admin/`).test(robots), "robots", "editor not disallowed in robots.txt");
  const llms = await (await page.request.get(BASE + "/llms.txt")).text();
  check(!/\/admin/.test(llms), "llms.txt", "editor listed");
  await ctx.close();
}

await browser.close();
const file = path.join(path.dirname(new URL(import.meta.url).pathname), `results-${MODE}.json`);
fs.writeFileSync(file, JSON.stringify(results, null, 2));
console.log(`${MODE}: ${results.passes} passed, ${results.problems.length} problems`);
for (const p of results.problems.slice(0, 40)) console.log(" -", p);
console.log("placeholders shown:", JSON.stringify(results.placeholders));
console.log("results:", file, "| screenshots:", OUT);
process.exit(results.problems.length ? 1 : 0);
