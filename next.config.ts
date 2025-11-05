import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.sndcdn.com", // SoundCloud artwork CDN
      },
      {
        protocol: "https",
        hostname: "sndcdn.com", // fallback
      },
    ],
  },
};

export default nextConfig;
