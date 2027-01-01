# How to publish a blog article (Insights)

Articles are Markdown files in `content/articles/`. No code to edit.

The easiest way is the browser editor at `/admin` (see CLIENT_GUIDE.md; one-time setup in
CMS_SETUP.md). This page is the developer way, with git and a terminal.

## Steps
1. Create the file (this fills in today's date):
   `pnpm new-post "Your article title"`
   Or copy `content/article-template.md` by hand and rename it, e.g. `my-article.md`.
2. Edit the file. The top block between `---` lines is required:
   - `title`: the article title
   - `summary`: 1 to 2 sentences, shown on the list and in Google
   - `date`: `YYYY-MM-DD` (newest first on the Insights page)
   - `minutes`: reading time, e.g. 3
   - `slug` (optional): the web address; default is the file name
3. Write the body below the second `---`:
   - blank line = new paragraph
   - `## Heading` = section heading
   - lines starting with `- ` = bullet list
   - a line starting with `> ` = the closing line
4. Preview: `pnpm build && pnpm start` and open /insights.
5. Publish: `git add -A && git commit -m "New article: <title>" && git push`
   GitHub Pages rebuilds in about a minute. The article page, Insights list, sitemap, llms.txt and
   article structured data (for Google and AI assistants) are all generated automatically.

## Notes
- Files in content/articles starting with `_` are ignored. The template lives outside that folder (content/article-template.md).
- A wrong or missing front-matter field stops the build with a clear message naming the file.
- Plain words, no guaranteed-growth claims, no invented statistics (see the brand book).
- Aim for about two articles a month (see SEO_PLAN.md).
