import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  // Deliver the Tailwind stylesheet in HTML to remove its blocking request.
  experimental: { inlineCss: true },
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
};

export default nextConfig;
