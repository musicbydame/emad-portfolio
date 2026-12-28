import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Same as dame27: a build cache restored on Netlify/Vercel compiled stale globals.css there.
  experimental: { turbopackFileSystemCacheForBuild: false },
  turbopack: {
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
  async redirects() {
    return [
      {
        source: "/work/music-by-dame",
        destination: "/work/dame",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
