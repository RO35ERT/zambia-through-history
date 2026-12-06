import type { NextConfig } from "next";

// Static-first: the whole site is pre-rendered into ./out (no server, no database).
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
