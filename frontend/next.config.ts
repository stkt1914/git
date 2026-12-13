import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  agentRules: false,
  devIndicators: false,
  distDir: process.env.NEXT_DIST_DIR || ".next",
  output: process.env.NEXT_OUTPUT === "export" ? "export" : "standalone",
  trailingSlash: process.env.NEXT_OUTPUT === "export",
  reactStrictMode: true,
};

export default nextConfig;
