import { notFound } from "next/navigation";
import dbConnect from "@/lib/db";
import { Page } from "@/models/Page";

// Design's legal-page shell (pg-hero + pg-body) around the live policy text from the DB,
// rendered the same way as v1's /pages/[slug] so v1 and v2 always show the same policy.
export async function getLegalPage(slug: string) {
  await dbConnect();
  return Page.findOne({ slug, isActive: true }).select("title content seoTitle seoDescription updatedAt")
    .lean<{ title: string; content: string; seoTitle?: string; seoDescription?: string; updatedAt: Date }>();
}

export default async function LegalPage({ slug, className }: { slug: string; className: string }) {
  const page = await getLegalPage(slug);
  if (!page) notFound();
  const updated = new Date(page.updatedAt).toLocaleDateString("en-GB", { month: "long", year: "numeric" });
  return (
    <main className={className}>
      <div className="pg-hero">
        <p className="eb">Legal</p>
        <h1 className="dsp" style={{ fontSize: "clamp(34px,4.5vw,60px)", marginTop: "14px" }}>{page.title}</h1>
        <p className="bd" style={{ marginTop: "16px", color: "#6B5D51" }}>Last updated: {updated}</p>
      </div>
      <div className="pg-body" dangerouslySetInnerHTML={{ __html: page.content.replace(/<h1/gi, "<h2").replace(/<\/h1>/gi, "</h2>") }} />
    </main>
  );
}
