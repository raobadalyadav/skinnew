import type { Metadata } from "next";
import Link from "next/link";
import { CONCERNS } from "@/lib/concerns";
import { V2_CONCERNS } from "@/lib/v2/concern-meta";
import { getAllConcernPrices } from "@/lib/v2/concern-data";
import "./styles.css";

// DB-backed: refresh at most every 5 minutes so admin edits show without a redeploy
export const revalidate = 300;

// The 13th programme is the banner below the grid
const GRID = Object.entries(V2_CONCERNS).filter(([id]) => id !== "reversal-fat-loss");
const BEST_SELLERS = new Set(Object.values(CONCERNS).flat().filter((c) => c.bestSeller).map((c) => c.id));
const CONCERN_PRICE_TEXT = Object.values(CONCERNS).flat().find((c) => c.id === "reversal-fat-loss")?.priceText;

// Ported from design treatments.html
export const metadata: Metadata = {
  title: { absolute: "Treatments | Skins by Srishti" },
  description: "Personalised, non-invasive treatments for skin, hair, body and wellness.",
};

export default async function TreatmentsPage() {
  const prices = await getAllConcernPrices();
  return (
    <main className="pg-treatments">
      <section className="ph t4" style={{ minHeight: "560px", display: "flex", flexDirection: "column", backgroundColor: "rgb(201, 164, 127)" }}>
        <img className="im hero-img" src="/v2/images/treatments-13.jpg" alt="Woman with face lifted to the light" style={{ inset: "0px 0px 0px auto", width: "min(48%, 680px)", objectPosition: "50% 30%" }} />
        <div style={{ position: "relative", flex: "1 1 0%", display: "flex", flexDirection: "column", justifyContent: "center", gap: "24px", padding: "40px 5vw 72px", background: "linear-gradient(90deg, rgba(242, 238, 232, 0.92) 0%, rgba(242, 238, 232, 0.55) 45%, rgba(242, 238, 232, 0) 75%)" }} className="m0">
          <p className="eb">
            Personalised treatments
          </p>
          <h1 className="dsp" style={{ fontSize: "clamp(44px, 6vw, 88px)", maxWidth: "760px" }}>
            Real concerns. Real transformations.
          </h1>
          <p className="bd" style={{ maxWidth: "380px" }}>
            Advanced, non-invasive treatments designed around your unique biology, lifestyle and goals.
          </p>
        </div>
      </section>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "12px 24px", padding: "14px 5vw", borderBottom: "1px solid rgb(217, 207, 194)", background: "rgb(247, 244, 239)" }}>
        <div data-chips="cat" data-on="border-color:#14110F" data-off="border-color:transparent" role="group" aria-label="Filter treatments by concern" style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
          <button className="chip" data-chip="all" aria-pressed="true" style={{ borderColor: "rgb(20, 17, 15)" }}>
            <span className="sc-interp">
              All concerns
            </span>
          </button>
          <button className="chip" data-chip="skin" aria-pressed="false" style={{ borderColor: "transparent" }}>
            <span className="sc-interp">
              Skin
            </span>
          </button>
          <button className="chip" data-chip="hair" aria-pressed="false" style={{ borderColor: "transparent" }}>
            <span className="sc-interp">
              Hair
            </span>
          </button>
          <button className="chip" data-chip="body" aria-pressed="false" style={{ borderColor: "transparent" }}>
            <span className="sc-interp">
              Body
            </span>
          </button>
          <button className="chip" data-chip="wellness" aria-pressed="false" style={{ borderColor: "transparent" }}>
            <span className="sc-interp">
              Wellness & health reversal
            </span>
          </button>
          <button className="chip" data-chip="pigmented" aria-pressed="false" style={{ borderColor: "transparent" }}>
            <span className="sc-interp">
              Pigmented areas
            </span>
          </button>
        </div>
        <p className="lbl">
          <span className="dsp" style={{ fontSize: "26px", verticalAlign: "middle", marginRight: "10px" }}>
            13
          </span>
          Personalised
          <br />
          programs
        </p>
      </div>
      <section style={{ padding: "72px 5vw 80px" }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "28px 48px", marginBottom: "56px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <p className="eb">
              Explore by concern
            </p>
            <h2 className="dsp" style={{ fontSize: "clamp(36px, 4.6vw, 66px)" }}>
              How can we transform you?
            </h2>
          </div>
          <div style={{ flex: "0 1 420px", display: "flex", flexDirection: "column", gap: "20px" }}>
            <p className="bd">
              Explore our specialised treatments designed for real concerns. Each program is personalised, non-invasive and backed by regenerative science.
            </p>
            <div>
              <Link className="btn ol" href="/v2/book-consultation">
                {"Book a consultation "}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(230px, 100%), 1fr))", gap: "56px 28px" }}>
          {GRID.map(([id, m], i) => (
            <article key={id} data-cat={m.group} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              <div className={`ph arch ${m.tone}`} style={{ aspectRatio: "3 / 3.5" }}>
                <img className="im" src={m.image} alt="" />
                {BEST_SELLERS.has(id) && <span className="v2-best">Best seller</span>}
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <p className="lbl" style={{ color: "rgb(107, 93, 81)" }}>{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="dsp" style={{ fontSize: "22px", lineHeight: "1.08" }}>{m.name}</h3>
                  {m.sub && <p className="bd" style={{ fontSize: "15px", color: "rgb(107, 93, 81)" }}>{m.sub}</p>}
                  <p className="bd" style={{ fontSize: "16px", lineHeight: "1.5", marginTop: "4px" }}>{m.blurb}</p>
                  {prices[id] && <p className="lbl" style={{ marginTop: "6px" }}>Treatment starts from ₹{prices[id].toLocaleString("en-IN")}</p>}
                </div>
                <Link className="circ" href={`/v2/treatments/${id}`} aria-label={`View ${m.name}`}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="ph t3" style={{ minHeight: "360px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "32px", padding: "64px 5vw" }}>
        <img className="im" src="/v2/images/home-06.jpg" alt="Draped silk and a white flower on dark stone" style={{ filter: "brightness(0.42)" }} />
        <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: "20px", maxWidth: "460px" }}>
          <h2 className="dsp" style={{ fontSize: "clamp(28px, 3.4vw, 46px)", color: "rgb(244, 240, 234)" }}>
            <span style={{ marginRight: "14px" }}>
              13
            </span>
            Reversal of symptoms + fat loss
          </h2>
          <p className="bd" style={{ color: "rgb(228, 219, 207)" }}>
            A complete transformation program to reverse symptoms and achieve sustainable fat loss.
          </p>
          <p className="lbl" style={{ color: "rgb(244, 240, 234)", display: "flex", alignItems: "center", gap: "12px" }}>
            <span className="v2-best" style={{ position: "static" }}>Best seller</span>
            {CONCERN_PRICE_TEXT}
          </p>
          <div>
            <Link className="circ" href="/v2/treatments/reversal-fat-loss" aria-label="View the reversal of symptoms and fat loss program" style={{ borderColor: "rgb(244, 240, 234)", color: "rgb(244, 240, 234)" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
          </div>
        </div>
        <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: "12px" }}>
          <span className="lbl" style={{ color: "rgb(244, 240, 234)" }}>
            Heal
          </span>
          <span className="lbl" style={{ color: "rgb(244, 240, 234)" }}>
            Balance
          </span>
          <span className="lbl" style={{ color: "rgb(244, 240, 234)" }}>
            Transform
          </span>
          <span className="lbl" style={{ color: "rgb(244, 240, 234)" }}>
            In a more
            <br />
            confident you
          </span>
        </div>
      </section>
    </main>
  );
}
