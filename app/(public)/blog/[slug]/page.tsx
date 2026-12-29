import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { getPost, getPosts, TOPIC_LABEL } from "@/lib/v2/blog";
import { sanitizeRichText } from "@/lib/security";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import CopyLinkButton from "@/components/v2/CopyLinkButton";
import { Display, Eyebrow, Label, Photo, PillLink } from "@/components/v2/ui";
import { BlogPostSchema } from "@/lib/schema";
import { absoluteUrl } from "@/lib/site";

// Ported from design blog-acne-treatment-at-home-delhi.html, driven by published DB posts.

// Cache each article for 5 minutes (was a DB hit on every request, incl. random slugs)
export const revalidate = 300;
// Empty list = render each article on first visit, then serve it from cache (ISR)
export function generateStaticParams() {
  return [];
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  return { title: { absolute: post.seoTitle || `${post.title} | Skins by Srishti` }, description: post.seoDescription || post.excerpt };
}

const slugify = (t: string) => t.toLowerCase().replace(/<[^>]+>/g, "").replace(/&[a-z#0-9]+;/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// Demote <h1> (the page owns it), give every <h2> an id, and collect them for the table of contents
function prepare(content: string) {
  const toc: { id: string; text: string }[] = [];
  const html = sanitizeRichText(content)
    .replace(/<h1/gi, "<h2").replace(/<\/h1>/gi, "</h2>")
    .replace(/<h2([^>]*)>([\s\S]*?)<\/h2>/gi, (_m, attrs: string, inner: string) => {
      const text = inner.replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").trim();
      const existing = attrs.match(/id="([^"]+)"/)?.[1];
      const id = existing || slugify(text) || `section-${toc.length + 1}`;
      if (text) toc.push({ id, text });
      return existing ? `<h2${attrs}>${inner}</h2>` : `<h2${attrs} id="${id}">${inner}</h2>`;
    });
  return { html, toc };
}

// Design article typography on top of Tailwind Typography
const prose = "prose prose-lg max-w-none font-garamond text-bark prose-headings:text-ink prose-h2:mb-[18px] prose-h2:mt-16 prose-h2:scroll-mt-28 prose-h2:font-bodoni prose-h2:text-[clamp(26px,2.6vw,34px)] prose-h2:font-normal prose-h2:uppercase prose-h2:leading-[1.12] prose-h3:mb-3 prose-h3:mt-8 prose-h3:font-jost prose-h3:text-[11px] prose-h3:font-medium prose-h3:uppercase prose-h3:tracking-[0.2em] prose-p:text-[19px] prose-p:leading-[1.7] prose-li:text-[19px] prose-li:leading-[1.7] prose-strong:font-medium prose-strong:text-ink prose-a:underline-offset-4 prose-img:rounded-none";
const tocLink = "block border-l border-stone py-2.5 pl-4 font-garamond text-[17px] leading-snug text-umber! hover:border-ink hover:text-ink!";

export default async function BlogPostPage({ params }: Params) {
  const { slug } = await params;
  const [post, posts] = await Promise.all([getPost(slug), getPosts()]);
  if (!post) notFound();
  const { html, toc } = prepare(post.content);
  const i = posts.findIndex((p) => p.slug === slug);
  const prev = posts[i + 1];
  const next = i > 0 ? posts[i - 1] : undefined;
  const related = [...posts.filter((p) => p.slug !== slug && p.topic === post.topic), ...posts.filter((p) => p.slug !== slug && p.topic !== post.topic)].slice(0, 3);
  const shareUrl = absoluteUrl(`/blog/${post.slug}`);
  const tocLinks = toc.map((t) => <a key={t.id} href={`#${t.id}`} className={tocLink}>{t.text}</a>);

  return (
    <main>
      <BlogPostSchema slug={post.slug} title={post.title} published={post.publishedAt ?? post.createdAt} />
      <section className="flex flex-col items-center gap-6 px-[5vw] py-12 text-center">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap justify-center gap-2.5">
            <li><Link href="/blog" className="font-jost text-[10px] font-medium uppercase tracking-[0.2em] text-taupe!">Blog</Link></li>
            <li aria-hidden className="text-[#9C8E80]">/</li>
            <li><Label className="text-taupe">{TOPIC_LABEL[post.topic]}</Label></li>
          </ol>
        </nav>
        <Display as="h1" className="max-w-[1040px] text-[clamp(34px,4.6vw,68px)] leading-[1.05]">{post.title}</Display>
        <div className="flex flex-wrap items-center justify-center gap-x-[22px] gap-y-2.5">
          <span className="flex items-center gap-2.5">
            <Photo src="/images/founder-23.jpg" sizes="36px" className="size-9 rounded-full" />
            <Label>By Srishti</Label>
          </span>
          <Label className="text-taupe">{post.date}</Label>
          <Label className="text-taupe">{post.minutes} min read</Label>
        </div>
      </section>

      {post.coverImage && (
        <div className="px-[5vw]">
          <Photo src={post.coverImage} alt={post.coverImageAlt || ""} priority sizes="90vw" imgClassName="object-[50%_45%]"
            className="h-[clamp(280px,42vw,600px)] rounded-t-[min(400px,40vw)]" />
        </div>
      )}

      <section className="flex gap-16 px-[5vw] pb-24 pt-16">
        <aside className="hidden w-[260px] flex-none self-stretch lg:block">
          <div className="sticky top-32 flex flex-col gap-6">
            {toc.length > 0 && (<><Label className="text-taupe">In this article</Label><nav aria-label="Table of contents">{tocLinks}</nav></>)}
            <div className="flex flex-col gap-3 border-t border-stone pt-5">
              <Label className="text-taupe">Share</Label>
              <div className="flex gap-2">
                <a href={`https://wa.me/?text=${encodeURIComponent(`${post.title} ${shareUrl}`)}`} aria-label="Share on WhatsApp" className="flex size-12 items-center justify-center rounded-full border border-ink text-ink! hover:bg-ink hover:text-ivory!"><FaWhatsapp className="size-4" /></a>
                <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`} aria-label="Share on LinkedIn" className="flex size-12 items-center justify-center rounded-full border border-ink text-ink! hover:bg-ink hover:text-ivory!"><FaLinkedinIn className="size-4" /></a>
                <CopyLinkButton url={shareUrl} />
              </div>
            </div>
          </div>
        </aside>

        <article className="min-w-0 max-w-[760px] flex-1">
          {toc.length > 0 && (
            <Accordion className="mb-8 border border-stone px-5 lg:hidden">
              <AccordionItem value="toc">
                <AccordionTrigger className="min-h-[52px] items-center font-jost text-[10.5px] font-medium uppercase tracking-[0.2em] hover:no-underline">In this article</AccordionTrigger>
                <AccordionContent><nav aria-label="Table of contents">{tocLinks}</nav></AccordionContent>
              </AccordionItem>
            </Accordion>
          )}
          {/* Admin-authored post HTML, rendered as on v1's /blog/[slug] */}
          <div className={prose} dangerouslySetInnerHTML={{ __html: html }} />

          <aside className="my-9 flex flex-wrap items-center justify-between gap-5 bg-ink p-9">
            <div className="min-w-0 flex-[1_1_280px]">
              <Label className="text-sand">Get assessed properly</Label>
              <p className="mt-2.5 font-bodoni text-2xl uppercase leading-tight text-ivory">A plan built around you</p>
            </div>
            <PillLink href="/book-consultation" tone="light">Customised plan</PillLink>
          </aside>

          <div className="mt-12 flex flex-wrap items-center gap-5 border-y border-stone py-8">
            <Photo src="/images/founder-23.jpg" alt="Srishti" sizes="72px" className="size-[72px] flex-none rounded-full" />
            <div className="min-w-0 flex-[1_1_240px]">
              <Label className="text-taupe">Written by</Label>
              <p className="my-1.5 font-bodoni text-[22px] uppercase">Srishti</p>
              <p className="font-garamond text-[17px] text-bark">USA–IAO accredited, certified non-invasive cosmetologist and founder of Skins by Srishti.</p>
            </div>
            <PillLink href="/professional-journey" tone="outline">Her journey</PillLink>
          </div>

          {(prev || next) && (
            <nav aria-label="More articles" className="flex flex-wrap justify-between gap-5 pt-7">
              {prev ? (
                <Link href={`/blog/${prev.slug}`} className="flex flex-[1_1_240px] flex-col gap-2 text-ink!">
                  <Label className="text-taupe">← Previous</Label>
                  <span className="font-bodoni text-lg uppercase leading-tight">{prev.title}</span>
                </Link>
              ) : <span />}
              {next && (
                <Link href={`/blog/${next.slug}`} className="flex flex-[1_1_240px] flex-col gap-2 text-right text-ink!">
                  <Label className="text-taupe">Next →</Label>
                  <span className="font-bodoni text-lg uppercase leading-tight">{next.title}</span>
                </Link>
              )}
            </nav>
          )}
        </article>
      </section>

      {related.length > 0 && (
        <section className="flex flex-col gap-10 bg-linen px-[5vw] py-24">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div className="flex flex-col gap-4">
              <Eyebrow>Keep reading</Eyebrow>
              <Display className="text-[clamp(30px,3.4vw,48px)]">Related articles</Display>
            </div>
            <PillLink href="/blog" tone="outline">All articles</PillLink>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <Link key={r.slug} href={`/blog/${r.slug}`} className="group flex flex-col gap-4 text-ink!">
                <Photo src={r.coverImage || "/images/home-09.jpg"} alt={r.coverImageAlt || ""} sizes="(min-width: 1024px) 33vw, 50vw" className="aspect-[4/3]" />
                <Label className="text-taupe">{TOPIC_LABEL[r.topic]} · {r.date}</Label>
                <Display as="h3" className="text-[21px] leading-[1.18] group-hover:underline group-hover:underline-offset-4">{r.title}</Display>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
