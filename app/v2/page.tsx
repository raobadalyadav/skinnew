import type { Metadata } from "next";
import Link from "next/link";
import "./home.css";

// Ported from design index.html
export const metadata: Metadata = {
  title: { absolute: "Skins by Srishti \u2014 At-Home Clinical Aesthetics in Delhi NCR" },
  description: "Non-invasive regenerative aesthetics for skin, hair and body \u2014 delivered at home across Delhi, Noida, Gurgaon, Ghaziabad and Faridabad.",
};

export default function IndexPage() {
  return (
    <main className="pg-index">
      <section className="home-hero" style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", gap: "40px", padding: "0px 0px 0px 5vw", minHeight: "720px" }}>
        <div style={{ flex: "1 1 440px", minWidth: "0px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "28px", padding: "40px 0px" }}>
          <p className="eb">
            Regenerative aesthetics
          </p>
          <h1 className="dsp" style={{ fontSize: "clamp(46px, 6.2vw, 92px)" }}>
            Skin that lives differently
          </h1>
          <p className="bd" style={{ maxWidth: "420px" }}>
            A non-invasive approach where science, artistry and personalised care come together to reveal your most radiant self.
          </p>
          <div>
            <Link className="btn dk" href="/v2/book-consultation">
              {"Begin your journey "}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "20px 36px", marginTop: "24px", paddingTop: "20px", borderTop: "1px solid rgb(207, 196, 182)", maxWidth: "520px" }}>
            <div>
              <p className="lbl" style={{ color: "rgb(107, 93, 81)" }}>
                01
              </p>
              <p className="lbl">
                Science led
              </p>
            </div>
            <div>
              <p className="lbl" style={{ color: "rgb(107, 93, 81)" }}>
                02
              </p>
              <p className="lbl">
                Personalised{" "}
                <br />
                protocols
              </p>
            </div>
            <div>
              <p className="lbl" style={{ color: "rgb(107, 93, 81)" }}>
                03
              </p>
              <p className="lbl">
                At-home{" "}
                <br />
                luxury
              </p>
            </div>
            <div>
              <p className="lbl" style={{ color: "rgb(107, 93, 81)" }}>
                04
              </p>
              <p className="lbl">
                Natural{" "}
                <br />
                results
              </p>
            </div>
          </div>
        </div>
        <div className="ph t1" style={{ flex: "1 1 520px", minWidth: "0px", minHeight: "640px", borderRadius: "260px 0px 0px" }}>
          <img className="im" src="/v2/images/home-02.jpg" alt="Woman with eyes closed, face lifted to warm light" style={{ objectPosition: "50% 20%" }} />
          <div style={{ position: "absolute", right: "5vw", top: "120px", display: "flex", flexDirection: "column", gap: "12px", alignItems: "flex-end" }}>
            <span className="lbl" style={{ color: "rgb(255, 255, 255)" }}>
              Science
            </span>
            <span className="lbl" style={{ color: "rgb(255, 255, 255)" }}>
              Artistry
            </span>
            <span className="lbl" style={{ color: "rgb(255, 255, 255)" }}>
              Wellness
            </span>
            <span className="lbl" style={{ color: "rgb(255, 255, 255)" }}>
              At-home luxury
            </span>
          </div>
        </div>
      </section>
      <section style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "48px", padding: "0px 5vw 0px 0px", marginTop: "20px" }} className="m3">
        <div className="ph t2" style={{ flex: "1 1 420px", minWidth: "0px", minHeight: "420px", borderRadius: "0px 220px 220px 0px" }}>
          <img className="im" src="/v2/images/home-06.jpg" alt="Draped silk and a white flower on dark stone" />
        </div>
        <div style={{ flex: "1 1 420px", minWidth: "0px", display: "flex", flexDirection: "column", gap: "22px", padding: "40px 0px" }}>
          <p className="eb">
            Personalised treatments
          </p>
          <h2 className="dsp" style={{ fontSize: "clamp(34px, 4vw, 56px)" }}>
            Crafted around your unique biology
          </h2>
          <p className="bd" style={{ maxWidth: "520px" }}>
            From advanced skin rejuvenation to hair restoration and body sculpting — every treatment is designed around your individual needs, lifestyle and goals.
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <Link className="circ" href="/v2/treatments" aria-label="Explore all treatments">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
            <span className="lbl">
              Explore
              <br />
              all treatments
            </span>
          </div>
        </div>
      </section>
      <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: "32px", padding: "56px 5vw 72px" }} className="m5">
        <article style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
          <div className="ph t1 arch" style={{ aspectRatio: "3 / 4" }}>
            <img className="im" src="/v2/images/home-05.jpg" alt="Close-up of a face with glowing skin" />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px", borderTop: "1px solid rgb(207, 196, 182)", paddingTop: "18px" }}>
            <div>
              <p className="lbl" style={{ color: "rgb(107, 93, 81)" }}>
                01
              </p>
              <h3 className="dsp" style={{ fontSize: "22px", margin: "6px 0px 12px" }}>
                Face
              </h3>
              <p className="bd" style={{ fontSize: "16px", lineHeight: "1.6" }}>
                Acne
                <br />
                Pigmentation
                <br />
                Acne scars
                <br />
                Anti-ageing
              </p>
            </div>
            <Link className="circ" href="/v2/treatments?cat=skin" aria-label="Face treatments">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
          </div>
        </article>
        <article style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
          <div className="ph t4 arch" style={{ aspectRatio: "3 / 4" }}>
            <img className="im" src="/v2/images/home-04.jpg" alt="Woman in profile with a long ponytail" />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px", borderTop: "1px solid rgb(207, 196, 182)", paddingTop: "18px" }}>
            <div>
              <p className="lbl" style={{ color: "rgb(107, 93, 81)" }}>
                02
              </p>
              <h3 className="dsp" style={{ fontSize: "22px", margin: "6px 0px 12px" }}>
                Hair
              </h3>
              <p className="bd" style={{ fontSize: "16px", lineHeight: "1.6" }}>
                Hair loss
                <br />
                Hair growth
                <br />
                Scalp rejuvenation
              </p>
            </div>
            <Link className="circ" href="/v2/treatments?cat=hair" aria-label="Hair treatments">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
          </div>
        </article>
        <article style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
          <div className="ph t1 arch" style={{ aspectRatio: "3 / 4" }}>
            <img className="im" src="/v2/images/home-11.jpg" alt="Bare shoulder in warm light" />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px", borderTop: "1px solid rgb(207, 196, 182)", paddingTop: "18px" }}>
            <div>
              <p className="lbl" style={{ color: "rgb(107, 93, 81)" }}>
                03
              </p>
              <h3 className="dsp" style={{ fontSize: "22px", margin: "6px 0px 12px" }}>
                Body
              </h3>
              <p className="bd" style={{ fontSize: "16px", lineHeight: "1.6" }}>
                Non-invasive fat loss
                <br />
                Toning
                <br />
                Sculpting
              </p>
            </div>
            <Link className="circ" href="/v2/treatments?cat=body" aria-label="Body treatments">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
          </div>
        </article>
        <article style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
          <div className="ph t2 arch" style={{ aspectRatio: "3 / 4" }}>
            <img className="im" src="/v2/images/home-09.jpg" alt="Linen curtain beside a window with mountain view" />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px", borderTop: "1px solid rgb(207, 196, 182)", paddingTop: "18px" }}>
            <div>
              <p className="lbl" style={{ color: "rgb(107, 93, 81)" }}>
                04
              </p>
              <h3 className="dsp" style={{ fontSize: "22px", margin: "6px 0px 12px" }}>
                Specialised concerns
              </h3>
              <p className="bd" style={{ fontSize: "16px", lineHeight: "1.6" }}>
                Dark neck
                <br />
                Underarms
                <br />
                Pubic area
                <br />
                Dark back
              </p>
            </div>
            <Link className="circ" href="/v2/treatments?cat=pigmented" aria-label="Specialised concerns">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
          </div>
        </article>
      </section>
      <section id="science" style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", background: "rgb(232, 225, 216)" }}>
        <div className="ph t3" style={{ flex: "1 1 480px", minWidth: "0px", minHeight: "560px" }}>
          <img className="im" src="/v2/images/home-08.jpg" alt="Glass sphere holding a white flower against a dark ground" />
          <div style={{ position: "absolute", left: "5vw", bottom: "70px", display: "flex", flexDirection: "column", gap: "14px" }}>
            <span className="lbl" style={{ color: "rgb(255, 255, 255)" }}>
              Cellular
              <br />
              renewal
            </span>
            <span className="lbl" style={{ color: "rgb(255, 255, 255)" }}>
              Natural
              <br />
              bio-actives
            </span>
            <span className="lbl" style={{ color: "rgb(255, 255, 255)" }}>
              Visible
              <br />
              results
            </span>
          </div>
        </div>
        <div style={{ flex: "1 1 480px", minWidth: "0px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "40px", padding: "72px 5vw" }}>
          <div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "22px" }}>
            <p className="eb">
              Our philosophy
            </p>
            <h2 className="dsp" style={{ fontSize: "clamp(34px, 4vw, 56px)" }}>
              Science meets beauty
            </h2>
            <p className="bd">
              We combine regenerative science, advanced formulations and personalised protocols to enhance your natural beauty — gracefully and safely.
            </p>
            <div>
              <Link className="btn ol" href="/v2/science">
                {"Explore our science "}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
            </div>
          </div>
          <ul style={{ flex: "0 1 190px", listStyle: "none", margin: "0px", padding: "0px 0px 0px 24px", borderLeft: "1px solid rgb(191, 178, 163)", display: "flex", flexDirection: "column", gap: "26px" }} className="m2">
            <li className="lbl">
              Regenerative
              <br />
              cell science
            </li>
            <li className="lbl">
              Natural
              <br />
              bio-actives
            </li>
            <li className="lbl">
              Personalised
              <br />
              protocols
            </li>
            <li className="lbl">
              Visible,
              <br />
              lasting results
            </li>
          </ul>
        </div>
      </section>
      <section id="transformations" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "48px", padding: "80px 5vw" }}>
        <div style={{ flex: "1 1 300px", maxWidth: "420px", display: "flex", flexDirection: "column", gap: "22px" }}>
          <p className="eb">
            Transformations
          </p>
          <h2 className="dsp" style={{ fontSize: "clamp(34px, 4vw, 56px)" }}>
            Real people. Real results.
          </h2>
          <p className="bd">
            Natural, healthy and long-lasting transformations designed around your unique biology.
          </p>
          <div>
            <Link className="btn ol" href="/v2/treatments">
              View transformations
            </Link>
          </div>
        </div>
        <div style={{ flex: "2 1 520px", minWidth: "0px", position: "relative", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2px" }}>
          <div className="ph t1" style={{ aspectRatio: "1 / 0.95" }}>
            <img className="im" src="/v2/images/home-10.jpg" alt="Skin around the eye before treatment" />
            <span className="pl" style={{ background: "rgb(20, 17, 15)", padding: "8px 12px", borderRadius: "6px", left: "14px" }}>
              Before
            </span>
          </div>
          <div className="ph t4" style={{ aspectRatio: "1 / 0.95" }}>
            <img className="im" src="/v2/images/home-07.jpg" alt="Skin around the eye after treatment" />
            <span className="pl" style={{ background: "rgb(20, 17, 15)", padding: "8px 12px", borderRadius: "6px", left: "auto", right: "14px", color: "rgb(255, 255, 255)" }}>
              After
            </span>
          </div>
          <span aria-hidden="true" style={{ position: "absolute", left: "50%", top: "50%", width: "44px", height: "44px", margin: "-22px 0px 0px -22px", borderRadius: "50%", background: "rgb(242, 238, 232)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#14110F" strokeWidth="1.5">
              <path d="M9 7l-5 5 5 5M15 7l5 5-5 5" />
            </svg>
          </span>
        </div>
      </section>
      <section style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "48px", padding: "0px 5vw 80px" }} className="m4">
        <div style={{ flex: "1 1 420px", minWidth: "0px", display: "flex", alignItems: "flex-end", gap: "24px" }}>
          <div className="ph t1 arch" style={{ flex: "1 1 60%", aspectRatio: "3 / 4.2" }}>
            <img className="im" src="/v2/images/home-12.jpg" alt="Portrait of a woman in warm light beside white flowers" />
          </div>
          <div className="ph t3 arch" style={{ flex: "1 1 38%", aspectRatio: "3 / 4.4", borderRadius: "999px 999px 0px 0px" }}>
            <img className="im" src="/v2/images/home-03.jpg" alt="Black and white portrait from behind" />
          </div>
        </div>
        <div style={{ flex: "1 1 420px", minWidth: "0px", display: "flex", flexDirection: "column", gap: "22px", position: "relative" }}>
          <p className="eb">
            About the founder
          </p>
          <h2 className="dsp" style={{ fontSize: "clamp(34px, 4vw, 56px)" }}>
            A journey of healing and purpose
          </h2>
          <p className="bd" style={{ maxWidth: "480px" }}>
            From personal health challenges to a deeper understanding of regenerative wellness — this is a journey of science, self-belief and helping others rediscover their most confident selves.
          </p>
          <div>
            <Link className="btn ol" href="/v2/founder">
              Know the story
            </Link>
          </div>
          <span aria-hidden="true" style={{ fontFamily: "var(--v2-script), cursive", fontSize: "44px", lineHeight: "0.95", color: "rgb(20, 17, 15)", alignSelf: "flex-end", transform: "rotate(-8deg)", width: "150px" }} className="m0">
            More Than Skin Deep
          </span>
        </div>
      </section>
      {/* Client experiences section hidden until real, consented testimonials exist (design placeholder) */}
      <section style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", background: "rgb(205, 185, 162)" }} className="m1">
        <div style={{ flex: "1 1 420px", minWidth: "0px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "24px", padding: "80px 5vw" }}>
          <p className="eb" style={{ color: "rgb(42, 33, 27)" }}>
            The Skins experience
          </p>
          <h2 className="dsp" style={{ fontSize: "clamp(36px, 4.6vw, 66px)" }}>
            Beauty at home, on your terms
          </h2>
          <p className="bd" style={{ maxWidth: "420px", color: "rgb(42, 33, 27)" }}>
            Experience world-class non-invasive cosmetology, in the comfort of your home or at our private studio.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
            <Link className="btn dk" href="/v2/book-consultation">
              {"Book a consultation "}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
            <Link className="btn ol" href="/v2/book-consultation">
              Explore the experience
            </Link>
          </div>
        </div>
        <div className="ph t4" style={{ flex: "1.3 1 520px", minWidth: "0px", minHeight: "520px", borderRadius: "260px 0px 0px" }}>
          <img className="im" src="/v2/images/home-01.jpg" alt="Sunlit arched living room overlooking a lake" />
        </div>
      </section>
    </main>
  );
}
