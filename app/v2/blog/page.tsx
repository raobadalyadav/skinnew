import type { Metadata } from "next";
import Link from "next/link";
import { getPosts, TOPIC_LABEL, type BlogTopic } from "@/lib/v2/blog";
import "./styles.css";

// DB-backed: refresh at most every 5 minutes so admin edits show without a redeploy
export const revalidate = 300;

// Ported from design blog.html
export const metadata: Metadata = {
  title: { absolute: "The Blog | Skins by Srishti" },
  description: "Insights, education and case studies from our aesthetic experts.",
};

export default async function BlogPage() {
  const posts = await getPosts();
  const featured = posts[0];
  const count = (t: BlogTopic) => posts.filter((p) => p.topic === t).length;
  return (
    <main className="pg-blog">
      <section style={{ padding: "72px 5vw 40px", display: "flex", flexDirection: "column", gap: "36px" }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "28px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "22px", maxWidth: "760px" }}>
            <p className="eb">
              The journal
            </p>
            <h1 className="dsp" style={{ fontSize: "clamp(56px, 8vw, 128px)" }}>
              The blog
            </h1>
            <p className="bd" style={{ maxWidth: "520px" }}>
              Insights, education and case studies from our aesthetic experts.
            </p>
          </div>
          <label className="srch">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-4-4" />
            </svg>
            <span style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0px, 0px, 0px, 0px)" }}>
              Search articles
            </span>
            <input type="search" data-search="" placeholder="Search articles" defaultValue="" />
          </label>
        </div>
        <div className="chips" data-chips="cat" data-on="background:#14110F;color:#F4F0EA;border-color:#14110F" data-off="" role="group" aria-label="Filter by topic">
          <button className="chip" data-chip="all" aria-pressed="true" style={{ background: "rgb(20, 17, 15)", color: "rgb(244, 240, 234)", borderColor: "rgb(20, 17, 15)" }}>
            <span className="sc-interp">
              All
            </span>
            {" "}
            <span style={{ opacity: "0.6", marginLeft: "4px" }}>
              <span className="sc-interp">
                {posts.length}
              </span>
            </span>
          </button>
          <button className="chip" data-chip="skin" aria-pressed="false">
            <span className="sc-interp">
              Skin
            </span>
            {" "}
            <span style={{ opacity: "0.6", marginLeft: "4px" }}>
              <span className="sc-interp">
                {count("skin")}
              </span>
            </span>
          </button>
          <button className="chip" data-chip="regen" aria-pressed="false">
            <span className="sc-interp">
              Regenerative & IV
            </span>
            {" "}
            <span style={{ opacity: "0.6", marginLeft: "4px" }}>
              <span className="sc-interp">
                {count("regen")}
              </span>
            </span>
          </button>
          <button className="chip" data-chip="hairbody" aria-pressed="false">
            <span className="sc-interp">
              Hair & body
            </span>
            {" "}
            <span style={{ opacity: "0.6", marginLeft: "4px" }}>
              <span className="sc-interp">
                {count("hairbody")}
              </span>
            </span>
          </button>
          <button className="chip" data-chip="home" aria-pressed="false">
            <span className="sc-interp">
              At-home care
            </span>
            {" "}
            <span style={{ opacity: "0.6", marginLeft: "4px" }}>
              <span className="sc-interp">
                {count("home")}
              </span>
            </span>
          </button>
          <button className="chip" data-chip="guides" aria-pressed="false">
            <span className="sc-interp">
              Guides
            </span>
            {" "}
            <span style={{ opacity: "0.6", marginLeft: "4px" }}>
              <span className="sc-interp">
                {count("guides")}
              </span>
            </span>
          </button>
        </div>
      </section>
      {featured && (
        <section data-featured="" style={{ padding: "0px 5vw 64px" }}>
          <Link className="post" href={`/v2/blog/${featured.slug}`} style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", background: "rgb(20, 17, 15)", color: "rgb(244, 240, 234)" }}>
            <div className="ph t1" style={{ flex: "1.3 1 460px", minWidth: "0px", minHeight: "420px" }}>
              <img className="im" src={featured.coverImage || "/v2/images/treatments-13.jpg"} alt={featured.coverImageAlt || ""} />
            </div>
            <div style={{ flex: "1 1 380px", minWidth: "0px", padding: "48px 44px", display: "flex", flexDirection: "column", gap: "20px", justifyContent: "center" }}>
              <p className="lbl" style={{ color: "rgb(205, 185, 162)" }}>Latest · {TOPIC_LABEL[featured.topic]}</p>
              <h2 className="dsp ttl" style={{ fontSize: "clamp(26px, 2.8vw, 40px)", lineHeight: "1.1", color: "rgb(244, 240, 234)" }}>{featured.title}</h2>
              {featured.excerpt && <p className="bd" style={{ color: "rgb(217, 207, 195)", fontSize: "17px" }}>{featured.excerpt}</p>}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", paddingTop: "18px", borderTop: "1px solid rgb(59, 50, 44)", marginTop: "8px" }}>
                <span className="lbl" style={{ color: "rgb(191, 178, 163)" }}>{featured.date} · By Srishti</span>
                <span className="lbl" style={{ color: "rgb(244, 240, 234)", display: "flex", gap: "10px", alignItems: "center" }}>
                  {"Read "}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </span>
              </div>
            </div>
          </Link>
        </section>
      )}
      <section style={{ padding: "0px 5vw 40px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", paddingBottom: "20px", borderBottom: "1px solid rgb(207, 196, 182)", marginBottom: "40px" }}>
          <p className="lbl" data-heading="">
            <span className="sc-interp">
              All articles
            </span>
          </p>
          <p className="lbl" data-result="" style={{ color: "rgb(107, 93, 81)" }}>
            <span className="sc-interp">
              {posts.length} articles
            </span>
          </p>
        </div>
        <div data-empty="" style={{ display: "none" }}>
          <div style={{ padding: "64px 0px", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "18px" }}>
            <h3 className="dsp" style={{ fontSize: "30px" }}>
              No articles found
            </h3>
            <p className="bd">
              Try a different word, or browse all topics.
            </p>
            <button className="btn ol" data-clear="">
              Clear search
            </button>
          </div>
        </div>
        <div data-grid="" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(320px, 100%), 1fr))", gap: "56px 32px" }}>
          {posts.map((p, i) => (
            <Link key={p.slug} className="post" href={`/v2/blog/${p.slug}`} data-post="" data-cat={p.topic} data-title={p.title} style={{ display: i > 0 && i <= 9 ? "flex" : "none", flexDirection: "column", gap: "18px" }}>
              <div className="ph t1" style={{ aspectRatio: "4 / 3" }}>
                <img className="im" src={p.coverImage || "/v2/images/treatments-13.jpg"} alt={p.coverImageAlt || ""} loading="lazy" />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <p className="lbl" style={{ color: "rgb(107, 93, 81)" }}>{TOPIC_LABEL[p.topic]} · {p.date}</p>
                <h3 className="dsp ttl" style={{ fontSize: "21px", lineHeight: "1.18" }}>{p.title}</h3>
                <span className="lbl" style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "4px" }}>
                  {"Read article "}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <nav aria-label="Pagination" data-pager="" style={{ padding: "40px 5vw 110px", display: "flex", justifyContent: "center", alignItems: "center", gap: "10px" }}>
        <button className="circ" disabled aria-label="Previous page">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M19 12H5M11 6l-6 6 6 6" />
          </svg>
        </button>
        <button className="circ" aria-label="Next page">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </nav>
      <section style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", background: "rgb(205, 185, 162)" }}>
        <div style={{ flex: "1 1 420px", minWidth: "0px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "24px", padding: "72px 5vw" }}>
          <p className="eb" style={{ color: "rgb(42, 33, 27)" }}>
            Not sure where to start?
          </p>
          <h2 className="dsp" style={{ fontSize: "clamp(34px, 4.2vw, 60px)" }}>
            Let an expert read your skin
          </h2>
          <p className="bd" style={{ maxWidth: "420px", color: "rgb(42, 33, 27)" }}>
            Articles help you understand. A consultation builds a plan around you.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
            <Link className="btn dk" href="/v2/book-consultation">
              Book a consultation
            </Link>
            <Link className="btn ol" href="/v2/treatments">
              Explore treatments
            </Link>
          </div>
        </div>
        <div className="ph t4 sk-round" style={{ flex: "1.3 1 480px", minWidth: "0px", minHeight: "440px", borderRadius: "240px 0px 0px" }}>
          <img className="im" src="/v2/images/home-01.jpg" alt="Sunlit arched living room overlooking a lake" />
        </div>
      </section>
    </main>
  );
}
