import { MetadataRoute } from 'next';
import Blog from '@/models/Blog';
import Service from '@/models/Service';
import Category from '@/models/Category';
import { Page } from '@/models/Page';
import mongoose from 'mongoose';

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) return;
  await mongoose.connect(process.env.MONGODB_URI as string);
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.skinsbysrishti.com';

  await connectDB();

  // Static routes
  const staticRoutes = [
    '',
    '/about',
    '/contact',
    '/services',
    '/blog',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1.0 : 0.8,
  }));

  // Fetch dynamic content
  const [blogs, services, categories, pages] = await Promise.all([
    Blog.find({ status: 'PUBLISHED' }).select('slug updatedAt').lean(),
    Service.find({ isActive: true }).select('slug updatedAt category signatureCategory').lean(),
    Category.find().select('slug updatedAt').lean(),
    Page.find({ isActive: true }).select('slug updatedAt').lean(),
  ]);

  const blogRoutes = blogs.map((blog: any) => ({
    url: `${baseUrl}/blog/${blog.slug}`,
    lastModified: blog.updatedAt || new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  const serviceRoutes = services.map((service: any) => ({
    url: `${baseUrl}/services/${service.signatureCategory || service.category}/${service.slug}`,
    lastModified: service.updatedAt || new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }));

  const categoryRoutes = categories.map((category: any) => ({
    url: `${baseUrl}/services/${category.slug}`,
    lastModified: category.updatedAt || new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  const pageRoutes = pages.map((page: any) => ({
    url: `${baseUrl}/${page.slug}`,
    lastModified: page.updatedAt || new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.5,
  }));

  return [...staticRoutes, ...serviceRoutes, ...blogRoutes, ...categoryRoutes, ...pageRoutes];
}
