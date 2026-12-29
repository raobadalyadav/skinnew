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
        source: '/acne-treatment',
        destination: '/treatments/acne',
        permanent: true,
      },
      // v1 URLs that the old sitemap submitted to Google
      {
        source: '/about',
        destination: '/founder',
        permanent: true,
      },
      {
        source: '/pages/:slug(privacy-policy|terms-of-use|refund-policy)',
        destination: '/:slug',
        permanent: true,
      },
      // Removed 404 pages — redirect to closest valid section
      {
        source: '/certifications',
        destination: '/professional-journey',
        permanent: true,
      },
      {
        source: '/body-contouring',
        destination: '/treatments/inch-loss',
        permanent: true,
      },
      {
        source: '/treatments/chemical-peels',
        destination: '/treatments/acne',
        permanent: true,
      },
      {
        source: '/anti-ageing',
        destination: '/treatments/pigmentation',
        permanent: true,
      },
      {
        source: '/hair-treatments',
        destination: '/treatments/hair-loss',
        permanent: true,
      },
      // Old /services/* redirects -> new /treatments/*
      {
        source: '/services/vegan-stem-cell-iv-drip',
        destination: '/treatments/reversal-of-symptoms',
        permanent: true,
      },
      {
        source: '/services/skin-brightening-iv-drip',
        destination: '/treatments/pigmentation',
        permanent: true,
      },
      {
        source: '/services/gfc-hair-treatment',
        destination: '/treatments/hair-loss',
        permanent: true,
      },
      {
        source: '/services/carbon-facial-laser-therapy',
        destination: '/treatments/acne',
        permanent: true,
      },
      {
        source: '/services/hifu-face-neck',
        destination: '/treatments/pigmentation',
        permanent: true,
      },
      {
        source: '/services/skin/hifu',
        destination: '/treatments/hifu-fat-loss',
        permanent: true,
      },
      {
        source: '/services/face/pigmentation',
        destination: '/treatments/pigmentation',
        permanent: true,
      },
      {
        source: '/services/face/acne',
        destination: '/treatments/acne',
        permanent: true,
      },
      {
        source: '/services/hair/gfc',
        destination: '/treatments/hair-loss',
        permanent: true,
      },
      {
        source: '/services/hair/gfc-with-mnrf',
        destination: '/treatments/hair-loss-growth',
        permanent: true,
      },
      {
        source: '/services/hair/gfc-with-amino-acids',
        destination: '/treatments/hair-growth',
        permanent: true,
      },
      {
        source: '/services/hair/gfc-with-mnrf-amino-acids',
        destination: '/treatments/hair-loss-growth',
        permanent: true,
      },
      {
        source: '/services/skin/carbon-laser-therapy',
        destination: '/treatments/pigmentation',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
