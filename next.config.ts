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
      // Flat SEO-brief URLs -> real nested /services/[category]/[slug] pages
      {
        source: '/services/vegan-stem-cell-iv-drip',
        destination: '/services/stem-cell-iv-drips/vegan-stem-cell-placenta-iv-drip',
        permanent: true,
      },
      {
        source: '/services/skin-brightening-iv-drip',
        destination: '/services/skin/skin-lightening-iv-drip',
        permanent: true,
      },
      {
        source: '/services/gfc-hair-treatment',
        destination: '/services/hair/gfc-therapy-hair',
        permanent: true,
      },
      {
        source: '/services/carbon-facial-laser-therapy',
        destination: '/services/face/carbon-facial-laser-therapy',
        permanent: true,
      },
      {
        source: '/services/hifu-face-neck',
        destination: '/services/face/hifu-face-neck',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
