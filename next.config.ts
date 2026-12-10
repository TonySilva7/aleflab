import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The site has no backend, so it is exported as static files (portable across hosts).
  output: "export",
  // Every route is exported as a folder with an index.html (/quiz/dagesh/index.html), the form that
  // every static host serves without rewrite rules (Netlify, GitHub Pages, S3, CloudFront, Cloud Storage).
  trailingSlash: true,
  // Only for a host that serves the site under a subpath (for instance GitHub Pages: "/repository").
  // Empty means the root of the domain. It must be set when the site is built.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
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
