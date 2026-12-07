import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

// Static-first: `next build` pre-renders the entire site into ./out (no server, no database).
// Omitting `output: "export"` during `next dev` ensures newly added or updated Markdown records
// resolve on-demand without stale boot-time `generateStaticParams` 404s.
const nextConfig: NextConfig = {
  ...(isProd ? { output: "export" } : {}),
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
