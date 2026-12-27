// Usage: pnpm new-post "Why customers leave"
import fs from "node:fs";
const title = process.argv.slice(2).join(" ").trim();
if (!title) { console.error('Usage: pnpm new-post "Your article title"'); process.exit(1); }
const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const date = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
const file = `content/articles/${slug}.md`;
if (fs.existsSync(file)) { console.error(`${file} already exists`); process.exit(1); }
const tpl = fs.readFileSync("content/articles/_template.md", "utf8")
  .replace("Your article title", title).replace("2027-01-15", date);
fs.writeFileSync(file, tpl);
console.log(`Created ${file}. Edit it, then run: pnpm preview-post`);
