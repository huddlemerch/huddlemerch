import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: { root: __dirname },
  // The photos are already small WebP files, so they're served as they are.
  // Nothing gets resized on request, so no photo depends on that step working.
  images: { unoptimized: true },
};

export default nextConfig;
