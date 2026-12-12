import type { NextConfig } from "next";

const nextConfig: NextConfig = {
};

export default nextConfig;

// Lets `next dev` use Cloudflare bindings (like ASSETS) locally.
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
initOpenNextCloudflareForDev();
