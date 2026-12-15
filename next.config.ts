import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The JavaScript checker is stable with the TypeScript 5 toolchain used here.
  experimental: {
    useTypeScriptCli: false,
  },
};

export default nextConfig;
