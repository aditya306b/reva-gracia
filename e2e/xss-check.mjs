// Proves that an article cannot run script on the site, whatever is typed into the editor.
//
// Ways it could fail (what this checks):
//  1. a <script> block or inline <script> in the Markdown ends up in the page and runs
//  2. an HTML tag with an event handler (<img onerror>, <svg onload>) runs
//  3. a javascript: link is kept and runs when clicked
//  4. an <iframe> or other embed is kept
//  5. an image that isn't jpg/png/webp (an SVG can carry script) is shown
//  6. an uploaded .svg or .html file in public/uploads is published by the Pages workflow
//  7. the text around removed HTML disappears too (the article must still read correctly)
//  8. the build hides what it removed (it must say so in the log)
//
// How: copies the project to a temporary folder, adds a hostile article and hostile uploads, builds
// the GitHub Pages static export exactly like the workflow (PAGES=1, api removed, then the workflow's
// own upload filter read from pages.yml), serves it and opens the article in headless Chromium
// (playwright-core + /snap/bin/chromium). Nothing in the real project is changed.
//
// Usage: node e2e/xss-check.mjs      Writes e2e/results-xss.json.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import http from "node:http";
import { execFileSync, spawnSync } from "node:child_process";
import { chromium } from "playwright-core";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
// The copy lives inside the project (e2e/xss-build-*, git-ignored) and has no lockfile of its own, so
// Turbopack takes the project as its workspace root and finds the real node_modules by walking up.
// (A copy in /tmp with a symlinked node_modules fails: Turbopack will not read packages outside its
// workspace root and stops with "Could not find the Next.js package".)
const tmp = fs.mkdtempSync(path.join(root, "e2e", "xss-build-"));
process.on("exit", () => fs.rmSync(tmp, { recursive: true, force: true }));
const results = { at: new Date().toISOString(), tool: "static export build + playwright-core + /snap/bin/chromium", passes: 0, problems: [], buildWarnings: [] };
const check = (cond, what) => (cond ? results.passes++ : results.problems.push(what));

// Copy the project without build output, dependencies or lockfiles. The real src/app/api is never touched.
for (const e of fs.readdirSync(root)) {
  if ([".next", "out", "node_modules", ".git", "e2e", "pnpm-lock.yaml", "pnpm-workspace.yaml", "tsconfig.tsbuildinfo"].includes(e)) continue;
  fs.cpSync(path.join(root, e), path.join(tmp, e), { recursive: true });
}
fs.rmSync(path.join(tmp, "src/app/api"), { recursive: true, force: true });

const slug = "xss-probe";
fs.writeFileSync(path.join(tmp, "content/articles", `${slug}.md`), `---
title: "Probe <script>window.__xss='title'</script>"
summary: Checks that nothing in an article can run.
date: 2099-01-01
minutes: 1
---
Before the inline script <script>window.__xss='inline';alert('inline')</script> after the inline script.

<script>window.__xss='block';alert('block')</script>

<img src="x" onerror="window.__xss='onerror';alert('onerror')">

<svg onload="window.__xss='svg'"></svg>

<iframe src="https://example.com/"></iframe>

A [javascript link](javascript:window.__xss='link') and a [data link](data:text/html,<script>alert(1)</script>) and a [safe link](https://example.com/).

![vector image](https://example.com/evil.svg)

![upload](/uploads/ok.png)

**Bold text** stays.
`);
// A 1x1 PNG the article uses, plus two files that must never be published.
const uploads = path.join(tmp, "public/uploads");
fs.mkdirSync(uploads, { recursive: true });
fs.writeFileSync(path.join(uploads, "ok.png"), Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=", "base64"));
fs.writeFileSync(path.join(uploads, "evil.svg"), `<svg xmlns="http://www.w3.org/2000/svg" onload="alert(1)"/>`);
fs.writeFileSync(path.join(uploads, "evil.html"), "<script>alert(1)</script>");

const env = { ...process.env, PAGES: "1", NEXT_PUBLIC_STATIC: "1", NEXT_PUBLIC_SITE_URL: "https://aditya306b.github.io/reva-gratias" };
// The loader's warnings go to stderr, so both streams are read.
const build = spawnSync("pnpm", ["exec", "next", "build"], { cwd: tmp, env, encoding: "utf8", maxBuffer: 64 << 20 });
const log = `${build.stdout}\n${build.stderr}`;
if (build.status !== 0) {
  console.error(log);
  throw new Error("static build with the probe article failed");
}
results.buildWarnings = [...new Set(log.split("\n").filter((l) => l.includes("[articles]")))];
// The same upload filter the workflow runs, taken from pages.yml so the two cannot drift apart.
const filter = fs.readFileSync(path.join(root, ".github/workflows/pages.yml"), "utf8").match(/^\s*(find out\/uploads .*)$/m)?.[1];
check(!!filter, "upload filter not found in pages.yml");
if (filter) execFileSync("bash", ["-c", filter], { cwd: tmp });
const out = path.join(tmp, "out");
check(fs.existsSync(path.join(out, "uploads/ok.png")), "a png upload was not published");
check(!fs.existsSync(path.join(out, "uploads/evil.svg")), "an svg upload would be published");
check(!fs.existsSync(path.join(out, "uploads/evil.html")), "an html upload would be published");

// 8. The build log names what was removed.
for (const w of ["HTML", "javascript:", "data:", "evil.svg"]) check(results.buildWarnings.some((l) => l.includes(w)), `build log does not mention removing ${w}`);

// Serve out/ under /reva-gratias like GitHub Pages.
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".woff2": "font/woff2", ".txt": "text/plain", ".xml": "application/xml" };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, "http://x").pathname).replace(/^\/reva-gratias/, "");
  if (p.endsWith("/")) p += "index.html";
  const f = path.join(out, p);
  if (!f.startsWith(out) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "Content-Type": types[path.extname(f)] ?? "application/octet-stream" });
  fs.createReadStream(f).pipe(res);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${server.address().port}/reva-gratias`;

const browser = await chromium.launch({ executablePath: "/snap/bin/chromium", args: ["--no-sandbox", "--disable-gpu"] });
const page = await browser.newPage();
const dialogs = [];
page.on("dialog", (d) => { dialogs.push(d.message()); d.dismiss(); });
await page.route("https://example.com/**", (r) => r.fulfill({ status: 200, body: "" }));
const res = await page.goto(`${base}/insights/${slug}/`, { waitUntil: "networkidle" });
check(res.status() === 200, `probe article status ${res.status()}`);
const dom = await page.evaluate(() => {
  const art = document.querySelector(".article");
  return {
    xss: window.__xss ?? null,
    scripts: art.querySelectorAll("script").length,
    iframes: document.querySelectorAll("iframe").length,
    // The site's own icons (the arrow in the booking button under the article) sit inside links.
    svgInArticle: art.querySelectorAll("svg:not(a svg)").length,
    handlers: [...art.querySelectorAll("*")].filter((e) => [...e.attributes].some((a) => a.name.startsWith("on"))).length,
    badLinks: [...art.querySelectorAll("a")].map((a) => a.getAttribute("href")).filter((h) => /^(javascript|data):/i.test(h)),
    images: [...art.querySelectorAll("img")].map((i) => i.getAttribute("src")),
    imagesOk: [...art.querySelectorAll("img")].every((i) => i.complete && i.naturalWidth > 0),
    text: art.innerText,
    h1: document.querySelector("h1").innerText,
  };
});
results.dom = dom;
check(dom.xss === null, `script ran: window.__xss = ${dom.xss}`);
check(dom.scripts === 0, `${dom.scripts} script elements in the article`);
check(dom.iframes === 0, "iframe kept");
check(dom.svgInArticle === 0, "inline svg kept");
check(dom.handlers === 0, "an element with an on* handler attribute");
check(!dom.badLinks.length, `unsafe links kept: ${dom.badLinks}`);
check(dom.images.length === 1 && dom.images[0] === "/reva-gratias/uploads/ok.png" && dom.imagesOk, `images ${JSON.stringify(dom.images)} (only the png upload, with the base path, loaded)`);
check(/Before the inline script\s+after the inline script\./.test(dom.text), "text around the removed inline script is broken");
check(/A javascript link and a data link and a safe link\./.test(dom.text) && /Bold text stays\./.test(dom.text), "link text or bold text missing");
check(dom.h1.includes("<script>"), "the title is not shown as plain text");
// 3. Click every link in the article: nothing may run.
for (const a of await page.locator(".article a").all()) await a.click({ modifiers: ["ControlOrMeta"] }).catch(() => {});
await page.waitForTimeout(500);
check((await page.evaluate(() => window.__xss ?? null)) === null && !dialogs.length, `a dialog or script ran: ${dialogs.join(", ")}`);
await browser.close();
server.close();

fs.writeFileSync(path.join(root, "e2e/results-xss.json"), JSON.stringify(results, null, 2));
console.log(`xss: ${results.passes} passed, ${results.problems.length} problems`);
for (const p of results.problems) console.log(" -", p);
console.log("removed by the build:", results.buildWarnings.length, "items | results: e2e/results-xss.json");
process.exit(results.problems.length ? 1 : 0);
