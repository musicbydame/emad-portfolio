import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Same as dame27: a build cache restored on Netlify/Vercel compiled stale globals.css there.
  experimental: { turbopackFileSystemCacheForBuild: false },
  turbopack: {
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
};

export default nextConfig;
