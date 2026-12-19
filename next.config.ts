import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */

  allowedDevOrigins: ["192.168.56.1"],

  async redirects() {
    return [
      {
        source: "/tools/photo-metadata-viewer",
        destination: "/tools/image-metadata-viewer",
        permanent: true,
      },
      {
        source: "/tools/check-photo-metadata",
        destination: "/tools/image-metadata-viewer",
        permanent: true,
      },
    ];
  },

  experimental: {
    agentFeedback: true,
  },
  cacheComponents: false,
  partialPrefetching: false,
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