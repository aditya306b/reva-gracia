# Article editor: one-time setup (for Adi)

The editor is Sveltia CMS at **`/admin`** (today: https://aditya306b.github.io/reva-gratias/admin/).
It saves articles as Markdown files in `content/articles/` of the GitHub repository, and every save is
a commit on `main`, which redeploys the site through GitHub Actions in 2 to 4 minutes.

Nothing in these steps costs money (GitHub Free, Cloudflare Workers free plan). The repository stays
**public**: GitHub Pages is free only for public repositories on the Free plan.

What is already done: the editor page (`public/admin/`), its settings (`public/admin/config.yml`), the
login helper code (`cms-auth-worker/`), and the safety filter that drops HTML, scripts and unsafe
links/images from articles.

What you have to do, once, in this order: (1) Cloudflare Worker, (2) GitHub OAuth app, (3) secrets,
(4) put the Worker address in config.yml, (5) invite the client, (6) protect `main`, (7) test.

Why a Worker: GitHub sign-in needs a client *secret*. It must never be in the browser or the repository
(this repository is public). The Worker keeps it and does the one step that needs it.

---

## 1. Create the login helper (Cloudflare Worker)

1. Make a free Cloudflare account at https://dash.cloudflare.com/sign-up (if you do not have one).
2. Workers & Pages → pick your free `*.workers.dev` subdomain when asked (for example `adi`).
3. On this machine, from the project folder:

```
cd cms-auth-worker
```

```
pnpm dlx wrangler login
```

```
pnpm dlx wrangler deploy
```

   It prints the Worker address, for example `https://reva-gracia-cms-auth.adi.workers.dev`.
   Opening it in a browser shows "Reva Gracia editor login helper. Nothing to see here."

## 2. Create the GitHub OAuth app

GitHub → your profile picture → Settings → Developer settings → OAuth Apps → **New OAuth App**
(direct link: https://github.com/settings/applications/new).

| Field | Value |
|---|---|
| Application name | `Reva Gracia editor` |
| Homepage URL | `https://aditya306b.github.io/reva-gratias/` (later: the real domain) |
| Authorization callback URL | `<Worker address>/callback`, e.g. `https://reva-gracia-cms-auth.adi.workers.dev/callback` |
| Enable Device Flow | leave off |

Register, then copy the **Client ID**, and click **Generate a new client secret** and copy it.
Do not paste the secret into any file, chat or commit.

## 3. Give the secrets to the Worker (only there)

Still in `cms-auth-worker/`:

```
pnpm dlx wrangler secret put GITHUB_CLIENT_ID
```

```
pnpm dlx wrangler secret put GITHUB_CLIENT_SECRET
```

Each command asks for the value; paste it there. They are stored encrypted in Cloudflare only.

`wrangler.toml` holds the two non-secret settings:
- `ALLOWED_ORIGINS`: sites allowed to receive a login token. Today `https://aditya306b.github.io`.
  When the real domain exists, add it: `"https://aditya306b.github.io,https://revagracia.in"`, then
  run `pnpm dlx wrangler deploy` again.
- `GITHUB_SCOPE`: `public_repo` (enough for a public repository).

## 4. Tell the editor where the Worker is

In `public/admin/config.yml`, replace the placeholder:

```yaml
  base_url: https://reva-gracia-cms-auth.REPLACE-WITH-YOUR-SUBDOMAIN.workers.dev
```

with your Worker address (no `/callback`, no trailing slash). Commit and push `main`. After the deploy,
`/admin` → **Sign In with GitHub** opens a GitHub window and comes back signed in.

Until then, **Sign In Using Access Token** works for testing: a fine-grained token
(https://github.com/settings/personal-access-tokens/new) for this one repository with
*Contents: Read and write*. Use it yourself only; do not give tokens to the client.

## 5. Invite the client

1. The client makes a GitHub account (https://github.com/signup) and turns on two-factor
   authentication: Settings → Password and authentication → Enable two-factor authentication
   (an authenticator app is best). GitHub requires 2FA for accounts that contribute code, and on a
   personal repository you cannot force it yourself, so check it with them.
2. Repository → Settings → Collaborators → **Add people** → their GitHub username.
   (On a personal repository every collaborator gets write access; that is what the editor needs.)
3. They accept the e-mail invitation (it expires after 7 days).
4. Send them `CLIENT_GUIDE.md` (or its text) and the `/admin` address.

To remove access later: Settings → Collaborators → Remove. They can also revoke the app under their
GitHub Settings → Applications → Authorized OAuth Apps.

## 6. Protect `main` without blocking the editor

The editor commits straight to `main`. So **do not** require pull requests, reviews or status checks on
`main`: every save would fail. What is safe and still useful:

Repository → Settings → Rules → Rulesets → **New branch ruleset**:
- Name `protect main`, Enforcement **Active**, Target: *Include default branch*.
- Turn on **Restrict deletions** and **Block force pushes**. Leave everything else off.
- No bypass list needed.

This stops anyone (or a mistake) from deleting `main` or rewriting its history, while normal saves keep
working. Every change stays in the history (Code → Commits), so any article can be restored.

## 7. Test once, end to end

1. Open `/admin`, Sign In with GitHub, approve the app.
2. Articles → the 3 launch articles are listed. Open one, change a word, **Save**.
3. Repository → Actions: a "Deploy to GitHub Pages" run starts and turns green in 2 to 4 minutes.
4. The article on the site shows the change. Change it back the same way.

If the Action fails, its log names the article and the problem (for example a missing title).

---

## Notes for later

- **Real domain.** When the domain is bought and set in Pages: update `site_url` and `logo.src` in
  `config.yml`, the OAuth app's Homepage URL, `ALLOWED_ORIGINS` in `wrangler.toml` (and redeploy the
  Worker), plus the site settings described in SEO_PLAN.md. The editor page itself needs no change: it
  finds its settings from its own address, at a sub-path or at the domain root.
- **What the client can put in an article**: headings, paragraphs, bold/italic, links (https, mailto,
  tel, site pages), bulleted and numbered lists, a closing quote, and jpg/png/webp images (resized to
  WebP, at most 1600 px wide, in `public/uploads/`). HTML, embeds, scripts, SVG and `javascript:` links
  are dropped when the site is built and named in the build log; `e2e/xss-check.mjs` proves it.
  The Pages workflow also refuses to publish any upload that is not jpg, png or webp.
- **Upgrading Sveltia CMS.** The script in `public/admin/index.html` is pinned to a version with an
  integrity hash. To upgrade, change the version in the address and the hash together. Hash:

```
curl -sL https://unpkg.com/@sveltia/cms@NEW_VERSION/dist/sveltia-cms.js | openssl dgst -sha384 -binary | openssl base64 -A
```

  Then run `node e2e/run.mjs <url> server` (it checks config.yml against that version's schema).
- **Drafts.** The "Draft" switch saves an article without showing it on the site.
- **Web address of an article** comes from its title when first saved and never changes afterwards, so
  links keep working after a title edit.
