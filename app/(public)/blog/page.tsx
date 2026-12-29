import type { Metadata } from "next";
import { getPosts } from "@/lib/v2/blog";
import BlogBrowser from "@/components/v2/BlogBrowser";
import CtaBanner from "@/components/v2/CtaBanner";
import { Body, Display, Eyebrow } from "@/components/v2/ui";
import { PageSchema } from "@/lib/schema";

// Ported from design blog.html — published posts from the DB
export const metadata: Metadata = {
  title: { absolute: "The Blog | Skins by Srishti" },
  description: "Insights, education and case studies from our aesthetic experts.",
};

// DB-backed: refresh at most every 5 minutes so admin edits show without a redeploy
export const revalidate = 300;

export default async function BlogPage() {
  const posts = await getPosts();
  return (
    <main>
      <PageSchema path="/blog" />
      <section className="flex flex-col gap-5 px-[5vw] pb-10 pt-[72px]">
        <Eyebrow>The journal</Eyebrow>
        <Display as="h1" className="text-[clamp(46px,6vw,92px)]">The blog</Display>
        <Body className="max-w-[520px]">Insights, education and case studies from our aesthetic experts.</Body>
      </section>
      <BlogBrowser posts={posts} />
      <CtaBanner eyebrow="Not sure where to start?" title="Let an expert read your skin"
        copy="Articles help you understand. A consultation builds a plan around you."
        primary={{ href: "/book-consultation", label: "Book a consultation" }} secondary={{ href: "/treatments", label: "Explore treatments" }}
        image="/images/home-01.jpg" imageAlt="Sunlit arched living room overlooking a lake" />
    </main>
  );
}
