import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/:lang(ar|en)/works/held-by-monsters",
        destination: "/:lang/works/perfect-depression",
        permanent: true,
      },
      {
        source: "/:lang(ar|en)/works/two-halves",
        destination: "/:lang/works/union",
        permanent: true,
      },
      {
        source: "/:lang(ar|en)/works/aura",
        destination: "/:lang/works/passion",
        permanent: true,
      },
      {
        source: "/:lang(ar|en)/works/rays",
        destination: "/:lang/works/liberation",
        permanent: true,
      },
    ];
  },
  experimental: {
    agentFeedback: true,
    globalNotFound: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 640, 828, 1080, 1280, 1600, 1920, 2560],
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
