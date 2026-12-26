import type { NextConfig } from "next";

// GitHub Pages build: PAGES=1 gives a static export under /reva-gratias.
const pages = process.env.PAGES === "1";

const nextConfig: NextConfig = {
  ...(pages ? { output: "export" as const, basePath: "/reva-gratias", trailingSlash: true, images: { unoptimized: true } } : {}),
  // Lets plain asset paths (logos in public/brand) carry the basePath on GitHub Pages.
  env: { NEXT_PUBLIC_BASE_PATH: pages ? "/reva-gratias" : "" },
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
