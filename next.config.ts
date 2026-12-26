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

      // Services API Proxy
      {
        source: "/api/services/:path*",
        destination:
          "https://fixmate-api-f9a1.onrender.com/api/services/:path*",
      },

      // Image Upload Proxy
      {
        source: "/api/upload/image",
        destination: "https://fixmate-api-f9a1.onrender.com/api/upload/image",
      },
    ];
  },
};

export default nextConfig;
