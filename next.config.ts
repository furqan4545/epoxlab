import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 90 keeps small UI text sharp in the client screenshots.
    qualities: [75, 90],
  },
};

export default nextConfig;
