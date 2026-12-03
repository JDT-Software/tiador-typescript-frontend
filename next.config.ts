import type { NextConfig } from "next";

// Static export to out/, served by GitHub Pages (see .github/workflows/ci-cd.yml).
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  // Dev server only: let phones on the local network (http://192.168.x.x:3000)
  // load the dev scripts. Without this Next blocks them with a 403, so the
  // page renders but nothing interactive or animated runs.
  allowedDevOrigins: ["192.168.*.*"],
};

export default nextConfig;
