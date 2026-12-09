import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The site has no backend, so it is exported as static files (portable across hosts).
  output: "export",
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
