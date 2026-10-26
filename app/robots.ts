import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.skinsbysrishti.com';

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/wp-admin/', '/api/', '/login/', '/v2/'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
