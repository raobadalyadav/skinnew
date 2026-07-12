import dbConnect from "@/lib/db";
import Blog from "@/models/Blog";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { notFound } from "next/navigation";
import { Metadata } from "next";

export const dynamic = "force-dynamic";

type Props = {
  params: { slug: string };
};

// Generate Dynamic SEO Metadata
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  await dbConnect();
  const blog = await Blog.findOne({ slug: params.slug, status: "PUBLISHED" });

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
  await dbConnect();
  const blog = await Blog.findOne({ slug: params.slug, status: "PUBLISHED" }).populate("author");

  if (!blog) {
    notFound();
  }

  return (
    <main className="bg-black min-h-screen overflow-x-hidden flex flex-col pt-[120px]">
      <Navbar />

      <article className="flex-1 w-full max-w-[800px] mx-auto px-6 md:px-12 py-12 md:py-20 text-white">
        
        {/* Header */}
        <div className="mb-12">
          <p className="text-[10px] text-[#2dd4bf] uppercase tracking-widest font-bold mb-6 text-center">
            {new Date(blog.createdAt).toLocaleDateString("en-GB", { month: "long", day: "numeric", year: "numeric" })}
          </p>
          <h1 className="font-serif text-[clamp(40px,6vw,72px)] leading-[1.1] tracking-tight mb-8 text-center">
            {blog.title}
          </h1>
          
          {blog.coverImage && (
            <div className="w-full aspect-video rounded-lg overflow-hidden mt-10 shadow-2xl">
              <img src={blog.coverImage} alt={blog.title} className="w-full h-full object-cover" />
            </div>
          )}
        </div>

        {/* Rich Text Content from Tiptap */}
        <div 
          className="prose prose-invert prose-lg max-w-none prose-headings:font-serif prose-headings:font-normal prose-a:text-[#2dd4bf] prose-img:rounded-lg"
          dangerouslySetInnerHTML={{ __html: blog.content }}
        />

        <div className="mt-20 pt-10 border-t border-white/10 flex flex-col items-center">
          <p className="text-xs text-gray-400 uppercase tracking-widest font-bold mb-2">Written By</p>
          <p className="font-serif text-xl">{blog.author?.name || "Georgina Sexton"}</p>
        </div>

      </article>

      <Footer />
    </main>
  );
}
