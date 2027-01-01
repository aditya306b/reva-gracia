// Plain-text summaries for AI assistants (the llms.txt convention, https://llmstxt.org):
// /llms.txt is a short map of the site, /llms-full.txt carries the full wording of every page.
// Both are built from the same content files as the pages, so they never drift apart.
import { site } from "@/config/site";
import { aboutPage, clientsPage, contactPage, faqPage, home, services, servicesPage } from "@/content/en";
import { formatDate } from "@/content/articles";
import { articles } from "@/content/all-articles";
import { blockLines } from "@/lib/markdown";
import { pageUrl } from "@/lib/seo";

const contactLines = () =>
  [
    `- Phone and WhatsApp: ${site.phone.value} (https://wa.me/${site.whatsapp.value})`,
    site.email.placeholder ? null : `- Email: ${site.email.value}`,
    site.linkedin.placeholder ? null : `- LinkedIn: ${site.linkedin.value}`,
    `- Enquiry form: ${pageUrl("/contact")}`,
    `- Where: ${site.cities} (${site.region}), working with businesses across India`,
  ].filter((l): l is string => !!l);

function header() {
  return [
    `# ${site.name}`,
    "",
    `> ${site.name} is a growth consulting firm for founder-led and family businesses, starting in Bhopal and Indore (${site.region}) and working with businesses across India. It helps businesses win customers, keep them and grow with discipline. Tagline: "${site.tagline}"`,
    "",
    `- Services: ${services.map((s) => s.name).join(", ")}`,
    `- Founder: ${site.founder.name} (MBA, PhD)`,
    `- First step: a 30-minute conversation (${pageUrl("/contact")})`,
    ...contactLines().filter((l) => l.startsWith("- Phone")),
    `- Last updated: ${site.updated}`,
  ];
}

export function llmsTxt() {
  const page = (name: string, path: string, note: string) => `- [${name}](${pageUrl(path)}): ${note}`;
  return [
    ...header(),
    "",
    "## Pages",
    "",
    page("Home", "/", home.hero.sub),
    page("What We Do", "/services", servicesPage.lead),
    page("Who We Serve", "/clients", clientsPage.intro),
    page("About", "/about", `The firm's belief, the meaning of the name, and the background of founder ${site.founder.name}.`),
    page("Questions (FAQ)", "/faq", "What a Growth Diagnostic and a fractional CMO are, who we work with, fees and how to start."),
    page("Contact", "/contact", contactPage.intro),
    "",
    "## Insights",
    "",
    ...articles.map((a) => `- [${a.title}](${pageUrl(`/insights/${a.slug}`)}): ${a.summary} (${formatDate(a.date)})`),
    "",
    "## Optional",
    "",
    `- [Full text of the site](${site.url}/llms-full.txt): every page, the FAQ and all articles in plain text`,
    page("Privacy Policy", "/privacy", "Draft privacy policy."),
    page("Terms of Use", "/terms", "Draft terms of use."),
    "",
  ].join("\n");
}

export function llmsFullTxt() {
  const out: string[] = [...header(), ""];
  const h = (t: string) => out.push(`## ${t}`, "");
  const p = (...t: string[]) => out.push(...t, "");

  h("What Reva Gracia does");
  p(home.services.lead, `Problems we help with: ${home.problems.items.join(" ")}`);
  p(`How we look at growth: ${home.framework.intro} ${home.framework.steps.map((s) => `${s.key}: ${s.text}`).join(" ")}`);
  p(`Why ${site.name}: ${home.why.items.map((w) => `${w.title} ${w.text}`).join(" ")}`);

  h(`Services (${pageUrl("/services")})`);
  for (const s of services) {
    p(`### ${s.name}${s.prominent ? "" : " (supporting service)"}`, s.copy, `Typical duration: ${s.duration}.${s.deliverables ? ` You receive: ${s.deliverables.join(", ").toLowerCase()}.` : ""}`);
  }
  p(`How an engagement runs: ${servicesPage.process.steps.map((s) => `${s.key}: ${s.text}`).join(" ")}`, servicesPage.feesNote);

  h(`Who we serve (${pageUrl("/clients")})`);
  p(clientsPage.intro, ...clientsPage.segments.map((s) => `- ${s.title}: ${s.text}`));
  p(`${clientsPage.people.title}:`, ...clientsPage.people.items.map((i) => `- ${i}`));
  p(clientsPage.where.text);

  h(`About (${pageUrl("/about")})`);
  p(`Our belief: ${aboutPage.belief.text}`);
  p(`### Founder: ${site.founder.name}`, ...aboutPage.founderBio);
  p("### The name", ...aboutPage.name.items.map((n) => `- ${n.term}: ${n.text}`));
  p(...aboutPage.purpose.map((x) => `- ${x.term}: ${x.text}`));
  p(`### ${aboutPage.values.title}`, ...aboutPage.values.items.map((v) => `- ${v.term}: ${v.text}`));

  h(`Questions and answers (${pageUrl("/faq")})`);
  for (const f of faqPage.items) p(`### ${f.q}`, [f.a, ...f.more].join(" "));

  h(`Insights (${pageUrl("/insights")})`);
  for (const a of articles) {
    p(`### ${a.title}`, `${pageUrl(`/insights/${a.slug}`)} | Published ${formatDate(a.date)} | ${a.minutes} min read`, a.summary);
    for (const b of a.body) {
      const lines = blockLines(b);
      if (!lines.length) continue;
      if (b.t === "h2" || b.t === "h3") p(`#### ${lines[0]}`);
      else p(...lines);
    }
  }

  h("Contact");
  p(contactPage.title, contactPage.intro, ...contactLines());
  return out.join("\n");
}
