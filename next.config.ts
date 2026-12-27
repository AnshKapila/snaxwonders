import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // One address only, so a cart started on www is not lost on the main domain.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.snaxwonders.com" }],
        destination: "https://snaxwonders.com/:path*",
        permanent: true,
      },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
