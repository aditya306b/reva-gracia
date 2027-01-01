import type { NextConfig } from "next";

// GitHub Pages build: PAGES=1 gives a static export under /reva-gratias.
const pages = process.env.PAGES === "1";

const nextConfig: NextConfig = {
  ...(pages ? { output: "export" as const, basePath: "/reva-gratias", trailingSlash: true, images: { unoptimized: true } } : {}),
  // Lets plain asset paths (logos in public/brand) carry the basePath on GitHub Pages.
  env: { NEXT_PUBLIC_BASE_PATH: pages ? "/reva-gratias" : "", NEXT_PUBLIC_TRAILING_SLASH: pages ? "1" : "" },
  // The article editor is a static page in public/admin. GitHub Pages serves /admin/ as its index.html;
  // the Node server needs a rewrite for that (rewrites and headers don't exist in a static export).
  ...(pages
    ? {}
    : {
        rewrites: async () => [{ source: "/admin", destination: "/admin/index.html" }],
        headers: async () => [{ source: "/admin/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }],
      }),
  poweredByHeader: false,
  allowedDevOrigins: ["127.0.0.1"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
