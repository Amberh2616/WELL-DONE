import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Server external packages for Prisma
  serverExternalPackages: ["@prisma/client"],
};

export default nextConfig;
