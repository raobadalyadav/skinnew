import { notFound } from "next/navigation";
import { Metadata } from "next";
import Image from "next/image";
import { headers } from "next/headers";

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
            author { name }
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
    title: blog.seoTitle || `${blog.title} | Shrishti's Aesthetics`,
    description: blog.seoDescription || "Read the latest insights from our aesthetic experts.",
    keywords: blog.keywords?.length ? blog.keywords : undefined,
    openGraph: {
      title: blog.seoTitle || blog.title,
      description: blog.seoDescription,
      images: blog.coverImage ? [{ url: blog.coverImage }] : undefined,
      type: "article",
    },
    other: {
      "geo.region": blog.geoRegion || "GB-BKM",
      "geo.placename": blog.geoPlacename || "Milton Keynes",
      "geo.position": blog.geoPosition || "52.0406;-0.7594",
      "ICBM": blog.geoPosition ? blog.geoPosition.replace(";", ", ") : "52.0406, -0.7594"
    }
  };
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const blog = await fetchBlog(slug);

  if (!blog) {
    notFound();
  }

  return (
    <main className="min-h-screen overflow-x-hidden flex flex-col pt-[120px]">

      <article className="flex-1 w-full max-w-[800px] mx-auto px-6 md:px-12 py-12 md:py-20 text-foreground">
        
        {/* Header */}
        <div className="mb-12">
          <p className="text-[10px] text-primary uppercase tracking-widest font-bold mb-6 text-center">
            {new Date(blog.createdAt).toLocaleDateString("en-GB", { month: "long", day: "numeric", year: "numeric" })}
          </p>
          <h1 className="font-serif text-[clamp(40px,6vw,72px)] leading-[1.1] tracking-tight mb-8 text-center">
            {blog.title}
          </h1>
          
          {blog.coverImage && (
            <div className="w-full aspect-video rounded-lg overflow-hidden mt-10 shadow-2xl relative">
              <Image src={blog.coverImage} alt={blog.title} fill sizes="(max-width: 768px) 100vw, 800px" className="object-cover" />
            </div>
          )}
        </div>

        {/* Rich Text Content from Tiptap */}
        <div 
          className="prose dark:prose-invert prose-lg max-w-none prose-headings:font-serif prose-headings:font-normal prose-a:text-primary prose-img:rounded-lg"
          dangerouslySetInnerHTML={{ __html: blog.content }}
        />

        <div className="mt-20 pt-10 border-t border-border flex flex-col items-center">
          <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold mb-2">Written By</p>
          <p className="font-serif text-xl">{blog.author?.name || "Georgina Sexton"}</p>
        </div>

      </article>

    </main>
  );
}
