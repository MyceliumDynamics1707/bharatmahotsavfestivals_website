import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // Storyblok serves every uploaded asset from this host.
      { protocol: "https", hostname: "a.storyblok.com" },
    ],
  },
};

export default nextConfig;
