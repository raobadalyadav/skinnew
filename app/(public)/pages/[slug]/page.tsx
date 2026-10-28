import { Page } from "@/models/Page";
import { sanitizeRichText } from "@/lib/security";
import mongoose from "mongoose";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  
  if (mongoose.connection.readyState !== 1) {
    await mongoose.connect(process.env.MONGODB_URI as string);
  }

  const page = await Page.findOne({ slug, isActive: true }).lean();

  if (!page) {
    return {
      title: "Page Not Found",
    };
  }

  return {
    title: page.seoTitle || `${page.title} | Skins By Srishti`,
    description: page.seoDescription || `Read about ${page.title} at Skins by Srishti`,
    alternates: {
      canonical: `https://www.skinsbysrishti.com/pages/${slug}`,
    },
  };
}

export default async function DynamicPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  if (mongoose.connection.readyState !== 1) {
    await mongoose.connect(process.env.MONGODB_URI as string);
  }

  const page = await Page.findOne({ slug, isActive: true }).lean();

  if (!page) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-background pt-[120px] pb-24 px-6 md:px-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-serif font-medium text-foreground mb-12 border-b border-border/40 pb-8">
          {page.title}
        </h1>
        <div 
          className="prose prose-neutral dark:prose-invert max-w-none prose-headings:font-serif prose-a:text-primary prose-a:no-underline hover:prose-a:underline"
          dangerouslySetInnerHTML={{ __html: sanitizeRichText(page.content).replace(/<h1/gi, "<h2").replace(/<\/h1>/gi, "</h2>") }}
        />
      </div>
    </main>
  );
}
