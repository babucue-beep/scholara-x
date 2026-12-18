import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@scholara-x/schemas", "@scholara-x/sim-engine"],
};

export default nextConfig;
