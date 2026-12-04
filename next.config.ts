import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Use standalone output when building inside Docker/container environments,
  // while keeping default Vercel compatibility untouched.
  output: process.env.DOCKER_BUILD === "true" ? "standalone" : undefined,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
