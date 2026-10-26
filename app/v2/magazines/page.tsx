import type { Metadata } from "next";
import Link from "next/link";
import { getMagazines } from "@/lib/v2/magazines";
import "./styles.css";

// DB-backed: refresh at most every 5 minutes so admin edits show without a redeploy
export const revalidate = 300;

// Ported from design magazines.html
export const metadata: Metadata = {
  title: { absolute: "Magazines & Press | Skins by Srishti" },
  description: "Print features covering clinical breakthroughs, signature protocols and the science behind Skins by Srishti.",
};

export default async function MagazinesPage() {
  const magazines = await getMagazines();
  const lead = magazines[0];
  return (
    <main className="pg-magazines">
      <section className="sk-mvp" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "56px", padding: "72px 5vw 96px" }}>
        <div style={{ flex: "1 1 420px", minWidth: "0px", display: "flex", flexDirection: "column", gap: "26px" }}>
          <p className="eb">
            Publications
          </p>
          <h1 className="dsp" style={{ fontSize: "clamp(46px, 6vw, 92px)" }}>
            Explore our magazines
          </h1>
          <p className="bd" style={{ maxWidth: "460px" }}>
            Print features covering clinical breakthroughs, signature protocols and the science behind Skins by Srishti.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
            <a className="btn dk" href="#archive">
              Browse features
            </a>
            <a className="btn ol" href="#press">
              Press enquiries
            </a>
          </div>
        </div>
        <div className="hero-stack" style={{ flex: "1 1 480px", minWidth: "0px", position: "relative", minHeight: "560px" }}>
          <div className="cover t3" style={{ position: "absolute", width: "44%", left: "4%", top: "14%", transform: "rotate(-6deg)" }}>
            <img className="im" src="/v2/images/home-03.jpg" alt="" />
            <span className="mast">
              Skins
            </span>
          </div>
          <div className="cover t1" style={{ position: "absolute", width: "44%", right: "4%", top: "10%", transform: "rotate(5deg)" }}>
            <img className="im" src="/v2/images/founder-27.jpg" alt="" />
            <span className="mast">
              Skins
            </span>
          </div>
          <div className="cover t4" style={{ position: "absolute", width: "50%", left: "25%", top: "0px", zIndex: "2" }}>
            <img className="im" src={lead?.cover || "/v2/images/founder-23.jpg"} alt={lead ? `${lead.title} — ${lead.issue} cover` : ""} />
            {!lead && <span className="mast">Skins</span>}
            {lead && <span className="cl">{lead.issue}</span>}
          </div>
        </div>
      </section>
      <section style={{ background: "rgb(20, 17, 15)", padding: "44px 5vw", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "20px 40px" }}>
        <p className="lbl" style={{ color: "rgb(168, 153, 139)" }}>
          As featured in
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px 48px" }}>
          <span className="dsp" style={{ fontSize: "26px", letterSpacing: "0.04em", color: "rgb(244, 240, 234)" }}>
            Forbes
          </span>
          <span className="dsp" style={{ fontSize: "19px", textTransform: "none", fontStyle: "italic", color: "rgb(244, 240, 234)" }}>
            The Times of India
          </span>
          <span className="dsp" style={{ fontSize: "21px", textTransform: "none", color: "rgb(244, 240, 234)" }}>
            The Hindu
          </span>
          <span className="dsp" style={{ fontSize: "18px", color: "rgb(244, 240, 234)" }}>
            Hindustan Times
          </span>
          <span className="dsp" style={{ fontSize: "22px", textTransform: "none", fontWeight: "500", color: "rgb(244, 240, 234)" }}>
            Mid-Day
          </span>
        </div>
      </section>
      <section id="archive" className="sk-mvp" style={{ padding: "96px 5vw 110px", display: "flex", flexDirection: "column", gap: "40px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <p className="eb">The archive</p>
          <h2 className="dsp" style={{ fontSize: "clamp(32px, 3.8vw, 54px)" }}>Skins by Srishti, in print</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(280px, 100%), 1fr))", gap: "48px 32px" }}>
          {magazines.map((m) => (
            <article key={m.id} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              <a href={m.pdfUrl} target="_blank" rel="noopener noreferrer" className="cover t1" style={{ position: "relative", display: "block", aspectRatio: "3 / 4" }} aria-label={`Read ${m.title} — ${m.issue} (PDF)`}>
                <img className="im" src={m.cover} alt={`${m.title} — ${m.issue} cover`} loading="lazy" />
              </a>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <p className="lbl" style={{ color: "rgb(107, 93, 81)" }}>{m.issue} · {m.pageCount} pages</p>
                <h3 className="dsp" style={{ fontSize: "24px" }}>{m.title}</h3>
                {m.description && <p className="bd" style={{ fontSize: "17px" }}>{m.description}</p>}
                <a className="lbl" href={m.pdfUrl} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "8px", marginTop: "6px", textDecoration: "underline", textUnderlineOffset: "4px" }}>
                  Read the magazine
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section id="press" style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", background: "rgb(232, 225, 216)" }}>
        <div className="ph t2 sk-mh" style={{ flex: "1 1 420px", minWidth: "0px", minHeight: "460px", borderRadius: "0px 230px 230px 0px" }}>
          <img className="im" src="/v2/images/founder-24.jpg" alt="A pale stone with a flowering branch in soft light" />
        </div>
        <div style={{ flex: "1 1 440px", minWidth: "0px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "24px", padding: "80px 5vw" }}>
          <p className="eb">
            Press & collaborations
          </p>
          <h2 className="dsp" style={{ fontSize: "clamp(32px, 3.8vw, 54px)" }}>
            Writing about regenerative aesthetics?
          </h2>
          <p className="bd" style={{ maxWidth: "460px" }}>
            For interviews, expert quotes and editorial collaborations with Srishti, write to us — we respond to press enquiries personally.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
            <a className="btn dk" href="mailto:info@skinsbysrishti.com?subject=Press%20enquiry">
              Email press team
            </a>
            <Link className="btn ol" href="/v2/professional-journey">
              Srishti’s profile
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
