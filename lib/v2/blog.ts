import dbConnect from "@/lib/db";
import Blog from "@/models/Blog";

// Read-only blog access for v2. The DB's categories are SEO keywords, so v2 groups posts into
// the design's five topics by title keywords (first match wins).

export type BlogTopic = "skin" | "regen" | "hairbody" | "home" | "guides";
export const TOPIC_LABEL: Record<BlogTopic, string> = {
  skin: "Skin", regen: "Regenerative & IV", hairbody: "Hair & body", home: "At-home care", guides: "Guides",
};
const RULES: [BlogTopic, RegExp][] = [
  ["regen", /stem cell|iv drip|iv therapy|glutathione|regenerative|placenta|pcos|gut health/i],
  ["hairbody", /hair|prp|body contour|fat|inch loss|weight|wedding/i],
  ["home", /at[- ]home|home vs|living room|clinic[- ]grade/i],
  ["skin", /skin|acne|pigment|hifu|laser|pollution|polynucleotide|ageing|aging|face/i],
];
export const topicFor = (title: string): BlogTopic => RULES.find(([, re]) => re.test(title))?.[0] ?? "guides";

export interface V2Post {
  slug: string;
  title: string;
  excerpt: string;
  coverImage?: string;
  coverImageAlt?: string;
  date: string;
  topic: BlogTopic;
}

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
