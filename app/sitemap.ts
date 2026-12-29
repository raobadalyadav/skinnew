import { MetadataRoute } from 'next';
import dbConnect from '@/lib/db';
import { absoluteUrl } from '@/lib/site';
import { V2_CONCERNS } from '@/lib/v2/concern-meta';
import Blog from '@/models/Blog';
import { Page } from '@/models/Page';

// DB-backed: refresh at most every 5 minutes so new posts appear without a redeploy
export const revalidate = 300;

// Only final URLs that return 200 belong here: no redirects (/services/*, /about) and no 404s.
const STATIC_ROUTES = [
  '/treatments',
  '/founder',
  '/professional-journey',
  '/science',
  '/transformations',
  '/experiences',
  '/magazines',
  '/blog',
  '/contact',
  '/book-consultation',
];
const LEGAL_SLUGS = ['privacy-policy', 'terms-of-use', 'refund-policy'];

type Doc = { slug: string; updatedAt?: Date };

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await dbConnect();
  const [blogs, legal] = await Promise.all([
    Blog.find({ status: 'PUBLISHED' }).select('slug updatedAt').lean<Doc[]>(),
    Page.find({ slug: { $in: LEGAL_SLUGS }, isActive: true }).select('slug updatedAt').lean<Doc[]>(),
  ]);

  return [
    { url: absoluteUrl('/'), changeFrequency: 'weekly', priority: 1 },
    ...STATIC_ROUTES.map((route) => ({ url: absoluteUrl(route), changeFrequency: 'weekly' as const, priority: 0.8 })),
    ...Object.keys(V2_CONCERNS).map((id) => ({ url: absoluteUrl(`/treatments/${id}`), changeFrequency: 'weekly' as const, priority: 0.9 })),
    ...blogs.map((b) => ({ url: absoluteUrl(`/blog/${b.slug}`), lastModified: b.updatedAt, changeFrequency: 'weekly' as const, priority: 0.7 })),
    ...legal.map((p) => ({ url: absoluteUrl(`/${p.slug}`), lastModified: p.updatedAt, changeFrequency: 'monthly' as const, priority: 0.3 })),
  ];
}
