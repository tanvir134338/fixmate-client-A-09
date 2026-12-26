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

  // Proxy API requests through the frontend domain
  async rewrites() {
    return [
      // Better Auth Proxy
      {
        source: "/api/auth/:path*",
        destination: "https://fixmate-api-f9a1.onrender.com/api/auth/:path*",
      },

      // Admin API Proxy
      {
        source: "/api/admin/:path*",
        destination: "https://fixmate-api-f9a1.onrender.com/api/admin/:path*",
      },
    ];
  },
};

export default nextConfig;
