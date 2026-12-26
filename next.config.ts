import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Emits a static site to `out/`, served by Cloudflare Pages.
  output: "export",
  // The image optimizer needs a server, so images ship as they are in src/assets.
  images: { unoptimized: true },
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
