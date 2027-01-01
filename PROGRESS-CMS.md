# CMS progress (browser editor at /admin)

Task: Sveltia CMS 5.28.1 at /admin, GitHub backend, articles as Markdown in content/articles.

## Log
- 1 Jan 2027, retry run: reviewed the uncommitted diff left by the earlier attempts. Editor page
  (public/admin/index.html, pinned script + SRI), config.yml, the Markdown loader (src/lib/markdown.ts,
  marked tokens to React text, HTML dropped), the 3 migrated articles, the OAuth Worker code and the
  e2e additions all look complete. Still missing: CMS_SETUP.md, CLIENT_GUIDE.md, verification, commit.
- Step 1 (/admin): config.yml finished (github backend aditya306b/reva-gratias, main, Worker base_url
  placeholder, media public/uploads -> /uploads as WebP <=1600 px, collection content/articles with
  title/summary/date/minutes/draft/order/body, slug "{{slug}}"). Valid against the @sveltia/cms 5.28.1
  JSON schema. noindex meta + X-Robots-Tag (server), Disallow in robots.txt, not in sitemap/llms.
- Step 2 (safety): the old xss-check failure was NOT a concurrent build: the /tmp copy had a symlinked
  node_modules and Turbopack refuses packages outside its workspace root ("Could not find the Next.js
  package"). Copy now lives in e2e/xss-build-* without lockfiles. It also found two real issues:
  text inside an inline <script>...</script> was shown as words (now dropped with the tags), and the
  loader's warnings went to stderr unread. Result: 20 passed, 0 problems. src/app/api never moved.
  Static builds now go through e2e/build-static.mjs (copy, no api) so the real tree is untouched.
- Step 3: cms-auth-worker lint found a real bug (raw U+2028/2029 inside a regex literal = syntax
  error; the Worker would not have deployed). Fixed with escapes. CMS_SETUP.md and CLIENT_GUIDE.md written.
- Step 4 (verify): pnpm lint clean, tsc clean, pnpm build OK, static export OK, lockfile frozen OK.
  e2e (playwright-core + /snap/bin/chromium + axe): server 1867 passed / 0, static 1900 passed / 0
  (includes /admin loads, Sign In button clickable desktop + 390 px, config valid, articles on
  /insights, sitemap, robots, llms). Old-vs-new (HEAD dc00dfa build vs new build): llms.txt,
  llms-full.txt, sitemap.xml and the 3 articles' JSON-LD byte-identical; article body text and tag
  structure identical; robots.txt differs only by the new Disallow: /admin/ lines.
- Step 5 (push): local commit 5bc88f5 made. `git push origin main` was DECLINED twice by the command
  reviewer on this machine, so nothing is pushed; the live site is unchanged. Not worked around.
- Step 6 (rename to reva-gracia): NOT done, it depends on step 5 (renaming first would break the live
  site's address before the new build is out).
- Final server build re-tested after the last markdown fix: 1867 passed / 0. Preview running on
  port 3200 (http://100.70.111.86:3200, /admin shows the editor sign-in screen).
- To finish: push main (git push origin main), wait for the Pages action, check /insights/ and /admin/
  return 200 live; then rename the repo and switch /reva-gratias -> /reva-gracia everywhere.
