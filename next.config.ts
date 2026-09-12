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
      // Broken SEO URLs fixed via 301 Redirects
      {
        source: '/services/skin/hifu',
        destination: '/services/face/hifu-face-neck',
        permanent: true,
      },
      {
        source: '/services/face/pigmentation',
        destination: '/services/face/carbon-facial-laser-therapy',
        permanent: true,
      },
      {
        source: '/services/face/acne',
        destination: '/services/face/carbon-facial-laser-therapy',
        permanent: true,
      },
      {
        source: '/services/hair/gfc',
        destination: '/services/hair/gfc-therapy-hair',
        permanent: true,
      },
      {
        source: '/services/hair/gfc-with-mnrf',
        destination: '/services/hair/gfc-mnrf-hair',
        permanent: true,
      },
      {
        source: '/services/hair/gfc-with-amino-acids',
        destination: '/services/hair/gfc-amino-acids-hair',
        permanent: true,
      },
      {
        source: '/services/hair/gfc-with-mnrf-amino-acids',
        destination: '/services/hair/gfc-mnrf-amino-acids-hair',
        permanent: true,
      },
      {
        source: '/services/skin/carbon-laser-therapy',
        destination: '/services/face/carbon-facial-laser-therapy',
        permanent: true,
      },
      {
        source: '/acne-treatment',
        destination: '/services/face/carbon-facial-laser-therapy',
        permanent: true,
      },
      // Removed 404 pages — redirect to closest valid section
      {
        source: '/certifications',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/treatments/pigmentation',
        destination: '/services/face',
        permanent: true,
      },
      {
        source: '/body-contouring',
        destination: '/services/fat-loss',
        permanent: true,
      },
      {
        source: '/treatments/chemical-peels',
        destination: '/services/face',
        permanent: true,
      },
      {
        source: '/anti-ageing',
        destination: '/services/skin',
        permanent: true,
      },
      {
        source: '/hair-treatments',
        destination: '/services/hair',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
