// Builds the GitHub Pages static export like the workflow does (PAGES=1, no src/app/api, the workflow's
// upload filter), but from a copy inside e2e/ so the real src/app/api is never moved. The result is
// written to out/ in the project, ready for `node e2e/run.mjs http://127.0.0.1:<port>/<base> static`.
//
// Usage: node e2e/build-static.mjs [basePath-site-url]
//   default site URL: https://aditya306b.github.io/<basePath from next.config.ts>
import fs from "node:fs";
import path from "node:path";
import { spawnSync, execFileSync } from "node:child_process";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const base = fs.readFileSync(path.join(root, "next.config.ts"), "utf8").match(/basePath: "(\/[^"]+)"/)?.[1];
if (!base) throw new Error("basePath not found in next.config.ts");
const siteUrl = process.argv[2] ?? `https://aditya306b.github.io${base}`;

// No lockfile in the copy, so Turbopack takes the project as workspace root and finds node_modules.
const tmp = fs.mkdtempSync(path.join(root, "e2e", "static-build-"));
process.on("exit", () => fs.rmSync(tmp, { recursive: true, force: true }));
for (const e of fs.readdirSync(root)) {
  if ([".next", "out", "node_modules", ".git", "e2e", "pnpm-lock.yaml", "pnpm-workspace.yaml", "tsconfig.tsbuildinfo", "cms-auth-worker"].includes(e)) continue;
  fs.cpSync(path.join(root, e), path.join(tmp, e), { recursive: true });
}
fs.rmSync(path.join(tmp, "src/app/api"), { recursive: true, force: true });

const env = { ...process.env, PAGES: "1", NEXT_PUBLIC_STATIC: "1", NEXT_PUBLIC_SITE_URL: siteUrl };
const build = spawnSync("pnpm", ["exec", "next", "build"], { cwd: tmp, env, encoding: "utf8", maxBuffer: 64 << 20 });
const log = `${build.stdout}\n${build.stderr}`;
if (build.status !== 0) {
  console.error(log);
  process.exit(1);
}
const filter = fs.readFileSync(path.join(root, ".github/workflows/pages.yml"), "utf8").match(/^\s*(find out\/uploads .*)$/m)?.[1];
if (filter && fs.existsSync(path.join(tmp, "out/uploads"))) execFileSync("bash", ["-c", filter], { cwd: tmp });
fs.writeFileSync(path.join(tmp, "out/.nojekyll"), "");
fs.rmSync(path.join(root, "out"), { recursive: true, force: true });
fs.cpSync(path.join(tmp, "out"), path.join(root, "out"), { recursive: true });
const warnings = [...new Set(log.split("\n").filter((l) => l.includes("[articles]")))];
console.log(`static export OK: out/ (basePath ${base}, site ${siteUrl}); article warnings: ${warnings.length}`);
for (const w of warnings) console.log(" ", w);
