import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    // The marketing site (landing page, hat shop, disclaimer) is a static page in /public.
    return [{ source: "/", destination: "/site.html" }];
  },
};

export default nextConfig;
