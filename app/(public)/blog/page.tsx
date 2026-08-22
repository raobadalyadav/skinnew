import dbConnect from "@/lib/db";
import Blog from "@/models/Blog";
import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Blog | Skins By Srishti",
  description: "Read the latest insights on aesthetics, anti-aging, vegan stem cell regeneration, and skin rejuvenation from Skins By Srishti in Delhi NCR.",
  alternates: {
    canonical: "/blog",
  },
};

export default async function BlogListingPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  await dbConnect();

  const resolvedParams = await searchParams;
  const page = Number(resolvedParams?.page) || 1;
  const limit = 9; // 3 columns x 3 rows
  const skip = (page - 1) * limit;

  // Only fetch published blogs
  const [blogs, totalCount] = await Promise.all([
    Blog.find({ status: "PUBLISHED" }).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Blog.countDocuments({ status: "PUBLISHED" })
  ]);
  const totalPages = Math.ceil(totalCount / limit) || 1;

  return (
    <main className="min-h-screen overflow-x-hidden flex flex-col pt-[120px]">


      <div className="flex-1 w-full max-w-[1400px] mx-auto px-6 md:px-16 py-12 md:py-20 text-foreground">
        <div className="mb-16 md:mb-24">
          <h1 className="font-serif text-[clamp(48px,8vw,90px)] leading-none tracking-tight mb-4">
            The Blog.
          </h1>
          <p className="text-muted-foreground text-xs md:text-sm tracking-widest uppercase font-bold max-w-lg">
            Insights, education, and case studies from our aesthetic experts.
          </p>
        </div>

        {blogs.length === 0 ? (
          <div className="text-muted-foreground py-20 text-center text-sm tracking-widest uppercase border border-border rounded-lg">
            No articles published yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            {blogs.map((blog) => (
              <Link href={`/blog/${blog.slug}`} key={blog._id.toString()} className="group flex flex-col gap-4">
                <div className="w-full aspect-[4/3] rounded-lg overflow-hidden bg-card relative">
                  {blog.coverImage ? (
                    <Image
                      src={blog.coverImage}
                      alt={blog.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-muted-foreground/30">
                      <span className="text-xs uppercase tracking-widest">No Image</span>
                    </div>
                  )}
                </div>
                <div>
                  <p className="text-[10px] text-primary uppercase tracking-widest font-bold mb-2">
                    {new Date(blog.createdAt).toLocaleDateString("en-GB", { month: "long", day: "numeric", year: "numeric" })}
                  </p>
                  <h2 className="font-serif text-2xl leading-[1.2] group-hover:text-muted-foreground transition-colors">
                    {blog.title}
                  </h2>
                  {blog.excerpt && (
                    <p className="text-muted-foreground text-sm mt-3 line-clamp-2 leading-relaxed">
                      {blog.excerpt}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-4 mt-20">
            {page > 1 ? (
              <Link href={`/blog?page=${page - 1}`} className="px-6 py-2.5 border border-border rounded-full hover:bg-accent text-xs font-bold uppercase tracking-widest transition-colors">
                Previous
              </Link>
            ) : (
              <span className="px-6 py-2.5 border border-border/40 text-muted-foreground/40 rounded-full text-xs font-bold uppercase tracking-widest cursor-not-allowed">
                Previous
              </span>
            )}

            <span className="text-xs text-muted-foreground font-medium uppercase tracking-widest px-2">
              Page {page} of {totalPages}
            </span>

            {page < totalPages ? (
              <Link href={`/blog?page=${page + 1}`} className="px-6 py-2.5 border border-border rounded-full hover:bg-accent text-xs font-bold uppercase tracking-widest transition-colors">
                Next
              </Link>
            ) : (
              <span className="px-6 py-2.5 border border-border/40 text-muted-foreground/40 rounded-full text-xs font-bold uppercase tracking-widest cursor-not-allowed">
                Next
              </span>
            )}
          </div>
        )}
      </div>

    </main>
  );
}
