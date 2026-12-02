import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentUpgrade: "security",
  },
  turbopack: {
    root: __dirname,
  },
  // other config options can be added here
};

export default nextConfig;
