import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // English lives at the root; the "en" segment is an internal path only.
  async rewrites() {
    return [
      { source: "/", destination: "/en" },
      { source: "/work/:slug", destination: "/en/work/:slug" },
      // Links shared before the preview image moved under the language folder.
      { source: "/opengraph-image", destination: "/en/opengraph-image" },
    ];
  },
  async redirects() {
    return [
      { source: "/en", destination: "/", permanent: true },
      { source: "/en/work/:slug", destination: "/work/:slug", permanent: true },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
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
