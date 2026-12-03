import type { NextConfig } from "next";

// Static export to out/, served by GitHub Pages (see .github/workflows/ci-cd.yml).
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
