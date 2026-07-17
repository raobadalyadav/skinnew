import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/appointment',
        destination: '/contact',
        permanent: true,
      },
      {
        source: '/book',
        destination: '/contact',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
