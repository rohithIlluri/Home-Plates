import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Silence workspace root warning by pointing tracing to repo root
  outputFileTracingRoot: "/Users/rohithilluri/Desktop/home-plates",
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "firebasestorage.googleapis.com" },
      { protocol: "https", hostname: "lh3.googleusercontent.com" }
    ],
  },
};

export default nextConfig;
