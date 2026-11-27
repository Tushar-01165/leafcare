import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep pages fast and resilient on slow rural connections
  poweredByHeader: false,
};

export default nextConfig;
