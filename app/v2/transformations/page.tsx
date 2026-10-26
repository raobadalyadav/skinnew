import type { Metadata } from "next";
import Link from "next/link";
import dbConnect from "@/lib/db";
import Transformation from "@/models/Transformation";
import "./styles.css";

// DB-backed: refresh at most every 5 minutes so admin edits show without a redeploy
export const revalidate = 300;

// Ported from design transformations.html
export const metadata: Metadata = {
  title: { absolute: "Transformations | Skins by Srishti" },
  description: "Real people, real results \u2014 before and after stories shared with consent.",
};

export default async function TransformationsPage() {
  await dbConnect();
  const items = await Transformation.find().sort({ createdAt: 1 }).select("name title beforeImage afterImage").lean<{ name: string; title: string; beforeImage: string; afterImage: string }[]>();
  const hero = items[0];
  return (
    <main className="pg-transformations">
      <section style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "56px", padding: "40px 5vw 96px" }}>
        <div style={{ flex: "1 1 360px", maxWidth: "460px", display: "flex", flexDirection: "column", gap: "26px" }}>
          <p className="eb">
            Transformations
          </p>
          <h1 className="dsp" style={{ fontSize: "clamp(44px, 5.4vw, 80px)" }}>
            Real people. Real results.
          </h1>
          <p className="bd">
            Natural, healthy, long-lasting change — documented honestly, shared only with each client’s consent.
          </p>
          <p className="lbl" style={{ display: "flex", alignItems: "center", gap: "12px", color: "rgb(107, 93, 81)" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M9 7l-5 5 5 5M15 7l5 5-5 5" />
            </svg>
            Drag the image to compare
          </p>
        </div>
        <div style={{ flex: "2 1 560px", minWidth: "0px", display: "flex", flexDirection: "column", gap: "18px" }}>
          <div className="ph t1 cmp" data-compare="" style={{ aspectRatio: "16 / 10", borderRadius: "4px" }}>
            <img className="im" src={hero?.afterImage || "/v2/images/home-07.jpg"} alt={hero ? `${hero.name} — after` : ""} />
            <img className="im" src={hero?.beforeImage || "/v2/images/home-10.jpg"} alt={hero ? `${hero.name} — before` : ""} data-cmp-before="" style={{ clipPath: "inset(0px 50% 0px 0px)" }} />
            <span aria-hidden="true" data-cmp-move="" style={{ position: "absolute", top: "0px", bottom: "0px", left: "50%", width: "1px", background: "rgb(244, 240, 234)" }} />
            <span aria-hidden="true" data-cmp-move="" style={{ position: "absolute", top: "50%", left: "50%", width: "48px", height: "48px", margin: "-24px 0px 0px -24px", borderRadius: "50%", background: "rgb(242, 238, 232)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#14110F" strokeWidth="1.5">
                <path d="M9 7l-5 5 5 5M15 7l5 5-5 5" />
              </svg>
            </span>
            <span className="tag" style={{ left: "14px" }}>
              Before
            </span>
            <span className="tag" style={{ right: "14px" }}>
              After
            </span>
            <input type="range" min="0" max="100" aria-label="Before and after comparison" defaultValue="50" />
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "12px", paddingTop: "6px" }}>
            <div>
              <p className="lbl" style={{ color: "rgb(107, 93, 81)" }}>
                {hero?.name}
              </p>
              <p className="bd" style={{ fontSize: "16px" }}>
                {hero?.title}
              </p>
            </div>
            <Link className="lbl" href="/v2/treatments/reversal-of-symptoms" style={{ display: "flex", alignItems: "center", gap: "10px", alignSelf: "center" }}>
              {"View program "}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
      {items.length > 1 && (
        <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(400px, 100%), 1fr))", gap: "56px 40px", padding: "64px 5vw 110px" }}>
          {items.map((t, i) => (
            <article key={t.name} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0px, 1fr))", gap: "2px" }}>
                <div className="ph t1" style={{ aspectRatio: "4 / 5" }}>
                  <img className="im" src={t.beforeImage} alt={`${t.name} — before`} loading="lazy" />
                  <span className="tag" style={{ left: "12px" }}>Before</span>
                </div>
                <div className="ph t4" style={{ aspectRatio: "4 / 5" }}>
                  <img className="im" src={t.afterImage} alt={`${t.name} — after`} loading="lazy" />
                  <span className="tag" style={{ right: "12px" }}>After</span>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px", borderTop: "1px solid rgb(207, 196, 182)", paddingTop: "18px" }}>
                <p className="lbl" style={{ color: "rgb(107, 93, 81)" }}>{String(i + 1).padStart(2, "0")}</p>
                <h3 className="dsp" style={{ fontSize: "24px" }}>{t.name}</h3>
                <p className="bd" style={{ fontSize: "16px" }}>{t.title}</p>
              </div>
            </article>
          ))}
        </section>
      )}
      <section style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", background: "rgb(20, 17, 15)" }}>
        <div className="ph t1" style={{ flex: "1 1 440px", minWidth: "0px", minHeight: "600px" }}>
          <img className="im" src="/v2/images/founder-27.jpg" alt="A woman with her face turned to the sun among branches" />
          <span className="lbl" style={{ position: "absolute", left: "5vw", bottom: "40px", color: "rgb(255, 255, 255)" }}>
            Featured story
          </span>
        </div>
        <div style={{ flex: "1 1 520px", minWidth: "0px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "28px", padding: "88px 5vw" }}>
          <p className="eb" style={{ color: "rgb(205, 185, 162)" }}>
            Featured story · {hero?.name}
          </p>
          <p className="dsp" style={{ margin: "0px", fontSize: "clamp(26px, 2.8vw, 40px)", lineHeight: "1.15", color: "rgb(244, 240, 234)" }}>
            {hero?.title}
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0px, 1fr))", gap: "24px", paddingTop: "24px", borderTop: "1px solid rgb(59, 50, 44)", maxWidth: "560px" }}>
            <div>
              <p className="lbl" style={{ color: "rgb(168, 153, 139)" }}>
                Concern
              </p>
              <p className="bd" style={{ color: "rgb(244, 240, 234)", fontSize: "17px" }}>
                PCOD, diabetes, thyroid & more
              </p>
            </div>
            <div>
              <p className="lbl" style={{ color: "rgb(168, 153, 139)" }}>
                Program
              </p>
              <p className="bd" style={{ color: "rgb(244, 240, 234)", fontSize: "17px" }}>
                Reversal of all symptoms
              </p>
            </div>
          </div>
          <div>
            <Link className="btn lt" href="/v2/experiences">
              {"Client experiences "}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
      <section style={{ display: "flex", flexWrap: "wrap", gap: "56px", padding: "110px 5vw" }}>
        <div style={{ flex: "1 1 300px", maxWidth: "420px", display: "flex", flexDirection: "column", gap: "22px" }}>
          <p className="eb">
            Our promise
          </p>
          <h2 className="dsp" style={{ fontSize: "clamp(32px, 3.6vw, 50px)" }}>
            Honest results, honestly shown
          </h2>
        </div>
        <div style={{ flex: "2 1 560px", minWidth: "0px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(220px, 100%), 1fr))", gap: "32px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px", borderTop: "1px solid rgb(20, 17, 15)", paddingTop: "22px" }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#14110F" strokeWidth="1.3" aria-hidden="true">
              <rect x="3" y="7" width="18" height="13" rx="2" />
              <circle cx="12" cy="13.5" r="3.5" />
              <path d="M8 7l1.5-3h5L16 7" />
            </svg>
            <h3 className="lbl" style={{ fontSize: "11px" }}>
              Same light, same angle
            </h3>
            <p className="bd" style={{ fontSize: "17px" }}>
              Before and after photos are taken in matching conditions — no filters, no retouching.
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px", borderTop: "1px solid rgb(20, 17, 15)", paddingTop: "22px" }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#14110F" strokeWidth="1.3" aria-hidden="true">
              <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" />
              <path d="M9 12l2 2 4-4" />
            </svg>
            <h3 className="lbl" style={{ fontSize: "11px" }}>
              Shared with consent
            </h3>
            <p className="bd" style={{ fontSize: "17px" }}>
              Every image here is published with the client’s written permission. Identities stay private on request.
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px", borderTop: "1px solid rgb(20, 17, 15)", paddingTop: "22px" }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#14110F" strokeWidth="1.3" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 2" />
            </svg>
            <h3 className="lbl" style={{ fontSize: "11px" }}>
              Results vary
            </h3>
            <p className="bd" style={{ fontSize: "17px" }}>
              Every body responds in its own time. Your consultation sets realistic expectations for you.
            </p>
          </div>
        </div>
      </section>
      <section style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", background: "rgb(205, 185, 162)" }}>
        <div style={{ flex: "1 1 420px", minWidth: "0px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "24px", padding: "80px 5vw" }}>
          <p className="eb" style={{ color: "rgb(42, 33, 27)" }}>
            Your story next
          </p>
          <h2 className="dsp" style={{ fontSize: "clamp(36px, 4.6vw, 66px)" }}>
            Begin your own transformation
          </h2>
          <p className="bd" style={{ maxWidth: "420px", color: "rgb(42, 33, 27)" }}>
            Tell us your concern and we’ll design a protocol around your unique biology.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
            <Link className="btn dk" href="/v2/book-consultation">
              {"Book a consultation "}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
            <Link className="btn ol" href="/v2/treatments">
              Explore treatments
            </Link>
          </div>
        </div>
        <div className="ph t4" style={{ flex: "1.3 1 520px", minWidth: "0px", minHeight: "520px", borderRadius: "260px 0px 0px" }}>
          <img className="im" src="/v2/images/book-16.jpg" alt="Stone arches opening onto a lake at sunset" />
        </div>
      </section>
    </main>
  );
}
