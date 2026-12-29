import { notFound } from "next/navigation";
import dbConnect from "@/lib/db";
import { Page } from "@/models/Page";
import { PageSchema } from "@/lib/schema";
import { sanitizeRichText } from "@/lib/security";
import { Body, Display, Eyebrow } from "./ui";

// Design's legal-page shell (pg-hero + pg-body) around the live policy text from the DB,
// rendered the same way as v1's /pages/[slug] so v1 and v2 always show the same policy.
export async function getLegalPage(slug: string) {
  await dbConnect();
  return Page.findOne({ slug, isActive: true }).select("title content seoTitle seoDescription updatedAt")
    .lean<{ title: string; content: string; seoTitle?: string; seoDescription?: string; updatedAt: Date }>();
}

const prose = "prose prose-lg max-w-none font-garamond text-bark prose-headings:text-ink prose-h2:mb-4 prose-h2:mt-12 prose-h2:font-bodoni prose-h2:text-[clamp(22px,2.6vw,30px)] prose-h2:font-normal prose-h2:uppercase prose-h2:leading-[1.15] prose-h2:first:mt-0 prose-p:text-lg prose-p:leading-[1.7] prose-li:text-lg prose-li:leading-[1.7] prose-a:text-clay prose-a:underline-offset-[3px] prose-strong:font-medium prose-strong:text-ink";

export default async function LegalPage({ slug }: { slug: string }) {
  const page = await getLegalPage(slug);
  if (!page) notFound();
  const updated = new Date(page.updatedAt).toLocaleDateString("en-GB", { month: "long", year: "numeric" });
  return (
    <main>
      <PageSchema path={`/${slug}`} />
      <div className="mx-auto max-w-[780px] border-b border-[#E2DAD0] px-[5vw] pb-10 pt-14 sm:pb-14 sm:pt-20">
        <Eyebrow>Legal</Eyebrow>
        <Display as="h1" className="mt-3.5 text-[clamp(34px,4.5vw,60px)]">{page.title}</Display>
        <Body className="mt-4 text-taupe">Last updated: {updated}</Body>
      </div>
      <div className={`mx-auto max-w-[780px] px-[5vw] pb-20 pt-14 ${prose}`}
        dangerouslySetInnerHTML={{ __html: sanitizeRichText(page.content).replace(/<h1/gi, "<h2").replace(/<\/h1>/gi, "</h2>") }} />
    </main>
  );
}
