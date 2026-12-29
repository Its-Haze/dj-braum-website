import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // The club art shows up large, so it keeps more detail than the default 75.
  images: { qualities: [75, 92] },
  // Without this the browser asks for every picture again each time the demo switches.
  headers: async () => [
    { source: "/:folder(objects|suite|art)/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }] },
  ],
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
