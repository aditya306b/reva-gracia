// Login helper for the article editor at /admin (Sveltia CMS, GitHub backend).
//
// GitHub's OAuth needs a client secret, which must never be in the browser or the repository. This
// Cloudflare Worker keeps it (as a Worker secret) and does the one step that needs it: exchanging the
// code GitHub returns for an access token, which it hands to the editor window.
//
//   /auth      opened by the editor in a popup; sends the user to GitHub to approve
//   /callback  GitHub sends the user back here; the token goes to the editor via postMessage
//
// Settings (see CMS_SETUP.md):
//   secrets  GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET   set with `wrangler secret put`, never in a file
//   vars     ALLOWED_ORIGINS  comma-separated sites allowed to receive a token, e.g.
//                             "https://aditya306b.github.io,https://revagracia.in"
//            GITHUB_SCOPE     default "public_repo" (use "repo" if the repository becomes private)
//
// Safety: the state value is checked against an HttpOnly cookie (stops forged callbacks), and the
// token is only posted to a window whose origin is in ALLOWED_ORIGINS (stops another site from
// opening the popup and catching the token).

const COOKIE = "cms_oauth_state";

const origins = (env) =>
  String(env.ALLOWED_ORIGINS || "")
    .split(",")
    .map((s) => s.trim().replace(/\/$/, ""))
    .filter(Boolean);

const readCookie = (request, name) => {
  const header = request.headers.get("Cookie") || "";
  for (const part of header.split(";")) {
    const [k, ...v] = part.trim().split("=");
    if (k === name) return v.join("=");
  }
  return "";
};

// JSON that is safe inside a <script>: no "<", ">", "&" or line separators can end the script early.
const scriptJson = (value) =>
  JSON.stringify(value).replace(/[<>&\u2028\u2029]/g, (c) => `\\u${c.charCodeAt(0).toString(16).padStart(4, "0")}`);

function reply(env, { token, error }) {
  const status = error ? "error" : "success";
  const content = error ? { provider: "github", error } : { provider: "github", token };
  const message = `authorization:github:${status}:${JSON.stringify(content)}`;
  // The editor window announces itself ("authorizing:github"); only then, and only to an allowed
  // origin, is the result posted back to it.
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex">
<title>Signing in…</title></head><body><p>${error ? "Sign-in failed. You can close this window and try again." : "Signed in. This window will close."}</p>
<script>
(function () {
  var allowed = ${scriptJson(origins(env))};
  var message = ${scriptJson(message)};
  window.addEventListener("message", function (e) {
    if (allowed.indexOf(e.origin) === -1 || e.data !== "authorizing:github") return;
    window.opener && window.opener.postMessage(message, e.origin);
    setTimeout(function () { window.close(); }, 500);
  });
  if (window.opener) window.opener.postMessage("authorizing:github", "*");
})();
</script></body></html>`;
  return new Response(html, {
    status: error ? 400 : 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "Referrer-Policy": "no-referrer",
      "X-Content-Type-Options": "nosniff",
      "Set-Cookie": `${COOKIE}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax`,
    },
  });
}

async function handle(request, env) {
  const url = new URL(request.url);
  if (request.method !== "GET") return new Response("Method not allowed", { status: 405 });

  if (url.pathname === "/auth") {
    if (!env.GITHUB_CLIENT_ID || !env.GITHUB_CLIENT_SECRET) return reply(env, { error: "The login helper is not set up yet (missing GitHub client ID or secret)." });
    if ((url.searchParams.get("provider") || "github") !== "github") return reply(env, { error: "Only GitHub sign-in is supported." });
    const state = crypto.randomUUID();
    const github = new URL("https://github.com/login/oauth/authorize");
    github.searchParams.set("client_id", env.GITHUB_CLIENT_ID);
    github.searchParams.set("scope", env.GITHUB_SCOPE || "public_repo");
    github.searchParams.set("state", state);
    github.searchParams.set("redirect_uri", `${url.origin}/callback`);
    return new Response(null, {
      status: 302,
      headers: {
        Location: github.toString(),
        "Cache-Control": "no-store",
        "Set-Cookie": `${COOKIE}=${state}; Path=/; Max-Age=600; HttpOnly; Secure; SameSite=Lax`,
      },
    });
  }

  if (url.pathname === "/callback") {
    const code = url.searchParams.get("code");
    const state = url.searchParams.get("state");
    const expected = readCookie(request, COOKIE);
    if (url.searchParams.get("error")) return reply(env, { error: url.searchParams.get("error_description") || "GitHub did not approve the sign-in." });
    if (!code || !state || !expected || state !== expected) return reply(env, { error: "The sign-in link expired or did not match. Please try again." });
    let data;
    try {
      const res = await fetch("https://github.com/login/oauth/access_token", {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json", "User-Agent": "reva-gracia-cms-auth" },
        body: JSON.stringify({
          client_id: env.GITHUB_CLIENT_ID,
          client_secret: env.GITHUB_CLIENT_SECRET,
          code,
          redirect_uri: `${url.origin}/callback`,
        }),
      });
      data = await res.json();
    } catch {
      return reply(env, { error: "Could not reach GitHub. Please try again." });
    }
    if (!data || !data.access_token) return reply(env, { error: (data && data.error_description) || "GitHub did not return a token." });
    return reply(env, { token: data.access_token });
  }

  return new Response("Reva Gracia editor login helper. Nothing to see here.", {
    status: url.pathname === "/" ? 200 : 404,
    headers: { "Content-Type": "text/plain; charset=utf-8", "X-Robots-Tag": "noindex" },
  });
}

const worker = { fetch: handle };
export default worker;
