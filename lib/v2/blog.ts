import dbConnect from "@/lib/db";
import Blog from "@/models/Blog";
import { topicFor, type V2Post } from "./blog-topics";

export { TOPIC_LABEL, topicFor, type BlogTopic, type V2Post } from "./blog-topics";

// Read-only blog access for v2. The DB's categories are SEO keywords, so v2 groups posts into
// the design's five topics by title keywords (first match wins).

const fmt = (d?: string | Date) =>
  d ? new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "";

export async function getPosts(): Promise<V2Post[]> {
  await dbConnect();
  const docs = await Blog.find({ status: "PUBLISHED" })
    .select("slug title excerpt coverImage coverImageAlt publishedAt createdAt")
    .sort({ publishedAt: -1, createdAt: -1 })
    .lean<{ slug: string; title: string; excerpt?: string; coverImage?: string; coverImageAlt?: string; publishedAt?: Date; createdAt: Date }[]>();
  return docs.map((d) => ({
    slug: d.slug,
    title: d.title,
    excerpt: d.excerpt ?? "",
    coverImage: d.coverImage,
    coverImageAlt: d.coverImageAlt,
    date: fmt(d.publishedAt ?? d.createdAt),
    topic: topicFor(d.title),
  }));
}

export async function getPost(slug: string) {
  await dbConnect();
  const d = await Blog.findOne({ slug, status: "PUBLISHED" })
    .select("slug title excerpt content coverImage coverImageAlt seoTitle seoDescription publishedAt createdAt")
    .lean<{ slug: string; title: string; excerpt?: string; content: string; coverImage?: string; coverImageAlt?: string; seoTitle?: string; seoDescription?: string; publishedAt?: Date; createdAt: Date }>();
  if (!d) return null;
  const words = d.content.replace(/<[^>]*>/g, " ").split(/\s+/).filter(Boolean).length;
  return { ...d, date: fmt(d.publishedAt ?? d.createdAt), topic: topicFor(d.title), minutes: Math.max(1, Math.round(words / 220)) };
}
