import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Temporary stock photos. Remove once the client's own photos are in /public/images.
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
};

export default nextConfig;
