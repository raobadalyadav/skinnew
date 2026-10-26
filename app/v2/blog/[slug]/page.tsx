import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, getPosts, TOPIC_LABEL } from "@/lib/v2/blog";
import "./styles.css";

// Ported from design blog-acne-treatment-at-home-delhi.html, driven by published DB posts.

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
  const html = content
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

export default async function BlogPostPage({ params }: Params) {
  const { slug } = await params;
  const [post, posts] = await Promise.all([getPost(slug), getPosts()]);
  if (!post) notFound();
  const { html, toc } = prepare(post.content);
  const i = posts.findIndex((p) => p.slug === slug);
  const prev = posts[i + 1];
  const next = i > 0 ? posts[i - 1] : undefined;
  const related = posts.filter((p) => p.slug !== slug && p.topic === post.topic).concat(posts.filter((p) => p.slug !== slug && p.topic !== post.topic)).slice(0, 3);
  const shareUrl = `https://www.skinsbysrishti.com/blog/${post.slug}`;

  return (
    <main className="pg-blog-acne-treatment-at-home-delhi">
      <section style={{ padding: "48px 5vw", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "24px" }}>
        <nav aria-label="Breadcrumb">
          <ol style={{ listStyle: "none", margin: "0px", padding: "0px", display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "10px" }}>
            <li><Link className="lbl" href="/v2/blog" style={{ color: "rgb(107, 93, 81)" }}>Blog</Link></li>
            <li className="lbl" aria-hidden="true" style={{ color: "rgb(156, 142, 128)" }}>/</li>
            <li><Link className="lbl" href="/v2/blog" style={{ color: "rgb(107, 93, 81)" }}>{TOPIC_LABEL[post.topic]}</Link></li>
          </ol>
        </nav>
        <h1 className="dsp" style={{ fontSize: "clamp(34px, 4.6vw, 68px)", maxWidth: "1040px", lineHeight: "1.05" }}>{post.title}</h1>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", gap: "10px 22px" }}>
          <span style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span className="ph t1" style={{ width: "36px", height: "36px", borderRadius: "50%" }}><img className="im" src="/v2/images/founder-23.jpg" alt="" /></span>
            <span className="lbl">By Srishti</span>
          </span>
          <span className="lbl" style={{ color: "rgb(107, 93, 81)" }}>{post.date}</span>
          <span className="lbl" style={{ color: "rgb(107, 93, 81)" }}>{post.minutes} min read</span>
        </div>
      </section>
      {post.coverImage && (
        <div style={{ padding: "0px 5vw" }}>
          <div className="ph t1" style={{ height: "clamp(280px, 42vw, 600px)", borderRadius: "min(400px, 40vw) min(400px, 40vw) 0px 0px" }}>
            <img className="im" src={post.coverImage} alt={post.coverImageAlt || ""} style={{ objectPosition: "50% 45%" }} />
          </div>
        </div>
      )}
      <section style={{ display: "flex", gap: "64px", padding: "64px 5vw 96px", alignItems: "flex-start" }}>
        <aside className="side" style={{ flex: "0 0 260px", alignSelf: "stretch" }}>
          <div className="toc-side" style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            {toc.length > 0 && (
              <>
                <p className="lbl" style={{ color: "rgb(107, 93, 81)" }}>In this article</p>
                <nav className="toc" aria-label="Table of contents">
                  {toc.map((t) => <a key={t.id} href={`#${t.id}`}>{t.text}</a>)}
                </nav>
              </>
            )}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", paddingTop: "20px", borderTop: "1px solid rgb(207, 196, 182)" }}>
              <p className="lbl" style={{ color: "rgb(107, 93, 81)" }}>Share</p>
              <div style={{ display: "flex", gap: "8px" }}>
                <a className="circ" href={`https://wa.me/?text=${encodeURIComponent(`${post.title} ${shareUrl}`)}`} aria-label="Share on WhatsApp">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z" /></svg>
                </a>
                <a className="circ" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`} aria-label="Share on LinkedIn">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M7 10v7M7 7v.01M11 17v-7M11 13c0-2 1.5-3 3-3s3 1 3 3v4" /></svg>
                </a>
                <button className="circ" data-copy={shareUrl} aria-label="Copy link">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></svg>
                </button>
              </div>
              <p className="lbl" role="status" data-copied="" style={{ color: "rgb(138, 90, 62)", minHeight: "15px" }} />
            </div>
          </div>
        </aside>
        <article className="art" style={{ flex: "1 1 0px", minWidth: "0px", maxWidth: "760px" }}>
          {toc.length > 0 && (
            <details className="toc-m">
              <summary>
                {"In this article "}
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
              </summary>
              <nav className="toc" aria-label="Table of contents">
                {toc.map((t) => <a key={t.id} href={`#${t.id}`}>{t.text}</a>)}
              </nav>
            </details>
          )}
          {/* Admin-authored post HTML, rendered as on v1's /blog/[slug] */}
          <div dangerouslySetInnerHTML={{ __html: html }} />
          <aside style={{ background: "rgb(20, 17, 15)", padding: "36px", margin: "36px 0px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "20px" }}>
            <div style={{ flex: "1 1 280px", minWidth: "0px" }}>
              <p className="lbl" style={{ color: "rgb(205, 185, 162)" }}>Get assessed properly</p>
              <p className="dsp" style={{ fontSize: "24px", color: "rgb(244, 240, 234)", marginTop: "10px", lineHeight: "1.15" }}>A plan built around you</p>
            </div>
            <Link className="btn lt" href="/v2/book-consultation">Customised plan</Link>
          </aside>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "20px", padding: "32px 0px", marginTop: "48px", borderTop: "1px solid rgb(207, 196, 182)", borderBottom: "1px solid rgb(207, 196, 182)" }}>
            <div className="ph t1" style={{ width: "72px", height: "72px", borderRadius: "50%", flex: "0 0 auto" }}><img className="im" src="/v2/images/founder-23.jpg" alt="Srishti" /></div>
            <div style={{ flex: "1 1 240px", minWidth: "0px" }}>
              <p className="lbl" style={{ color: "rgb(107, 93, 81)" }}>Written by</p>
              <p className="dsp" style={{ fontSize: "22px", margin: "6px 0px" }}>Srishti</p>
              <p style={{ margin: "0px", fontSize: "17px" }}>USA–IAO accredited, certified non-invasive cosmetologist and founder of Skins by Srishti.</p>
            </div>
            <Link className="btn ol" href="/v2/professional-journey">Her journey</Link>
          </div>
          {(prev || next) && (
            <nav aria-label="More articles" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "20px", paddingTop: "28px" }}>
              {prev ? (
                <Link href={`/v2/blog/${prev.slug}`} style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span className="lbl" style={{ color: "rgb(107, 93, 81)" }}>← Previous</span>
                  <span className="dsp" style={{ fontSize: "18px", lineHeight: "1.2" }}>{prev.title}</span>
                </Link>
              ) : <span />}
              {next && (
                <Link href={`/v2/blog/${next.slug}`} style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px", textAlign: "right" }}>
                  <span className="lbl" style={{ color: "rgb(107, 93, 81)" }}>Next →</span>
                  <span className="dsp" style={{ fontSize: "18px", lineHeight: "1.2" }}>{next.title}</span>
                </Link>
              )}
            </nav>
          )}
        </article>
      </section>
      {related.length > 0 && (
        <section style={{ background: "rgb(232, 225, 216)", padding: "96px 5vw", display: "flex", flexDirection: "column", gap: "40px" }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "20px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <p className="eb">Keep reading</p>
              <h2 className="dsp" style={{ fontSize: "clamp(30px, 3.4vw, 48px)" }}>Related articles</h2>
            </div>
            <Link className="btn ol" href="/v2/blog">All articles</Link>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", gap: "32px" }}>
            {related.map((r) => (
              <Link key={r.slug} className="rel" href={`/v2/blog/${r.slug}`} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <div className="ph t2" style={{ aspectRatio: "4 / 3" }}><img className="im" src={r.coverImage || "/v2/images/home-09.jpg"} alt={r.coverImageAlt || ""} loading="lazy" /></div>
                <p className="lbl" style={{ color: "rgb(107, 93, 81)" }}>{TOPIC_LABEL[r.topic]} · {r.date}</p>
                <h3 className="dsp ttl" style={{ fontSize: "21px", lineHeight: "1.18" }}>{r.title}</h3>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
