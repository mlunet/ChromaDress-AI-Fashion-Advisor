import type { NextConfig } from "next";
import "./src/lib/env";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/", destination: "/wardrobe", permanent: false }];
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
};

export default nextConfig;
