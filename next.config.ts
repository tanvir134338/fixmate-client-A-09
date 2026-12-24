import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },

  cacheComponents: true,
  partialPrefetching: true,

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },

  // Proxy Better Auth requests through the frontend domain
  async rewrites() {
    return [
      {
        source: "/api/auth/:path*",
        destination: "https://fixmate-api-f9a1.onrender.com/api/auth/:path*",
      },
    ];
  },
};

export default nextConfig;
