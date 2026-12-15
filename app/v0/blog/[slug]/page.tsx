import { notFound } from "next/navigation";
import { sanitizeRichText } from "@/lib/security";
import { Metadata } from "next";
import Image from "next/image";
import { headers } from "next/headers";
import Link from "next/link";
import { ArrowLeft, Clock, CalendarDays, User as UserIcon } from "lucide-react";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ slug: string }>;
};

async function fetchBlog(slug: string) {
  const headersList = await headers();
  const host = headersList.get("host");
  const protocol = process.env.NODE_ENV === "development" ? "http" : "https";
  
  const res = await fetch(`${protocol}://${host}/api/graphql`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query: `
        query {
          getBlogBySlug(slug: "${slug}") {
            id
            title
            seoTitle
            seoDescription
            keywords
            coverImage
            geoRegion
            geoPlacename
            geoPosition
            createdAt
            content
            author { 
              name
              role 
            }
          }
        }
      `,
    }),
    cache: "no-store",
  });
  const data = await res.json();
  return data.data?.getBlogBySlug;
}

// Generate Dynamic SEO Metadata
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const blog = await fetchBlog(slug);

  if (!blog) return { title: "Not Found" };

  return {
    title: blog.seoTitle || `${blog.title} | Skins By Srishti`,
    description: blog.seoDescription || "Read the latest insights from our aesthetic experts at Skins By Srishti in Delhi NCR.",
    keywords: blog.keywords?.length ? blog.keywords : undefined,
    alternates: {
      canonical: `/blog/${slug}`,
    },
    openGraph: {
      title: blog.seoTitle || blog.title,
      description: blog.seoDescription,
      images: blog.coverImage ? [{ url: blog.coverImage }] : undefined,
      type: "article",
    },
    other: {
      "geo.region": blog.geoRegion || "IN-UP",
      "geo.placename": blog.geoPlacename || "Delhi NCR",
      "geo.position": blog.geoPosition || "28.5355;77.3910",
      "ICBM": blog.geoPosition ? blog.geoPosition.replace(";", ", ") : "28.5355, 77.3910"
    }
  };
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const blog = await fetchBlog(slug);

  if (!blog) {
    notFound();
  }

  // Calculate rough reading time
  const wordCount = blog.content.replace(/<[^>]*>?/gm, '').split(/\s+/).length;
  const readingTime = Math.ceil(wordCount / 200);

  // Safe Date parsing
  const dateVal = isNaN(Number(blog.createdAt)) ? new Date(blog.createdAt) : new Date(Number(blog.createdAt));
  const formattedDate = dateVal.toLocaleDateString("en-GB", { month: "long", day: "numeric", year: "numeric" });

  return (
    <main className="min-h-screen bg-background">
      
      {/* ── Hero Section ──────────────────────────────────────────────────────── */}
      <section className="relative w-full h-[60vh] min-h-[400px] flex items-end">
        {blog.coverImage ? (
          <>
            <Image 
              src={blog.coverImage} 
              alt={blog.title} 
              fill 
              sizes="100vw"
              priority
              className="object-cover" 
            />
            {/* Elegant gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
          </>
        ) : (
          <div className="absolute inset-0 bg-muted/30" />
        )}

        <div className="relative z-10 w-full max-w-[900px] mx-auto px-6 md:px-12 pb-12 pt-32">
          <Link href="/blog" className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-bold text-muted-foreground hover:text-primary transition-colors mb-6 group">
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
            Back to Blog
          </Link>
          
          <h1 className="font-serif text-[clamp(40px,5vw,64px)] leading-[1.1] tracking-tight text-foreground mb-6 drop-shadow-sm">
            {blog.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground font-medium">
            <div className="flex items-center gap-2">
              <CalendarDays size={16} className="text-primary" />
              <span>{formattedDate}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={16} className="text-primary" />
              <span>{readingTime} min read</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Content Section ───────────────────────────────────────────────────── */}
      <section className="w-full max-w-[800px] mx-auto px-6 md:px-12 py-16 md:py-24">
        
        {/* Rich Text Content from Tiptap */}
        <article 
          className="prose dark:prose-invert prose-lg max-w-none 
          prose-headings:font-serif prose-headings:font-normal prose-headings:text-foreground
          prose-p:text-muted-foreground prose-p:leading-relaxed
          prose-a:text-primary prose-a:no-underline hover:prose-a:underline
          prose-img:rounded-2xl prose-img:shadow-lg prose-img:w-full
          prose-blockquote:border-l-primary prose-blockquote:bg-muted/30 prose-blockquote:p-4 prose-blockquote:rounded-r-xl prose-blockquote:not-italic prose-blockquote:text-foreground
          selection:bg-primary/20"
          dangerouslySetInnerHTML={{ __html: sanitizeRichText(blog.content).replace(/<h1/gi, "<h2").replace(/<\/h1>/gi, "</h2>") }}
        />

        {/* ── Author Bio Block ──────────────────────────────────────────────────── */}
        {blog.author && (
          <div className="mt-24 p-8 md:p-10 rounded-3xl bg-muted/20 border border-border flex flex-col md:flex-row items-center md:items-start gap-6 text-center md:text-left">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20">
              <UserIcon size={32} className="text-primary" />
            </div>
            <div>
              <p className="text-xs text-primary uppercase tracking-widest font-bold mb-2">Written By</p>
              <h3 className="font-serif text-3xl mb-2 text-foreground">{blog.author.name}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-xl capitalize">
                {blog.author.role?.toLowerCase() || "Clinical Author"}
              </p>
            </div>
          </div>
        )}

      </section>

    </main>
  );
}
