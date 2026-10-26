import type { Metadata } from "next";
import Link from "next/link";
import "./styles.css";

// Ported from design professional-journey.html
export const metadata: Metadata = {
  title: { absolute: "The Professional Journey of Srishti | Skins by Srishti" },
  description: "USA\u2013IAO accredited, certified non-invasive cosmetologist. Mission, vision, milestones and credentials.",
};

export default function ProfessionalJourneyPage() {
  return (
    <main className="pg-professional-journey">
      <section className="sk-mflush" style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", gap: "40px", padding: "0px 0px 0px 5vw" }}>
        <div className="sk-mpad" style={{ flex: "1 1 460px", minWidth: "0px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "26px", padding: "64px 0px" }}>
          <p className="eb">
            About · Professional journey
          </p>
          <h1 className="dsp" style={{ fontSize: "clamp(42px, 5.4vw, 82px)" }}>
            The professional journey of Srishti
          </h1>
          <p className="bd" style={{ maxWidth: "480px" }}>
            USA–IAO accredited and certified non-invasive celebrity cosmetologist, and founder of Skins by Srishti — at-home clinical aesthetics for Delhi NCR.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
            <Link className="btn dk" href="/v2/book-consultation">
              {"Book a consultation "}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
            <Link className="btn ol" href="/v2/founder">
              Read her story
            </Link>
          </div>
          <dl className="sk-m2" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0px, 1fr))", gap: "20px", margin: "18px 0px 0px", paddingTop: "24px", borderTop: "1px solid rgb(207, 196, 182)", maxWidth: "560px" }}>
            <div>
              <dd className="dsp" style={{ margin: "0px", fontSize: "40px" }}>
                100%
              </dd>
              <dt className="lbl" style={{ color: "rgb(107, 93, 81)", marginTop: "8px" }}>
                Non-invasive
              </dt>
            </div>
            <div>
              <dd className="dsp" style={{ margin: "0px", fontSize: "40px" }}>
                16+
              </dd>
              <dt className="lbl" style={{ color: "rgb(107, 93, 81)", marginTop: "8px" }}>
                Advanced therapies
              </dt>
            </div>
            <div>
              <dd className="dsp" style={{ margin: "0px", fontSize: "40px" }}>
                1000+
              </dd>
              <dt className="lbl" style={{ color: "rgb(107, 93, 81)", marginTop: "8px" }}>
                Transformations
              </dt>
            </div>
          </dl>
        </div>
        <div className="ph t1 sk-round sk-mh" style={{ flex: "1 1 480px", minWidth: "0px", minHeight: "680px", borderRadius: "280px 0px 0px" }}>
          <img className="im" src="/v2/images/founder-23.jpg" alt="Srishti, seated, chin resting on her hand in warm light" style={{ objectPosition: "50% 25%" }} />
        </div>
      </section>
      <section className="sk-mvp" style={{ display: "flex", flexWrap: "wrap", gap: "56px", alignItems: "flex-start", padding: "110px 5vw" }}>
        <div style={{ flex: "1 1 360px", maxWidth: "460px", display: "flex", flexDirection: "column", gap: "22px" }}>
          <p className="eb">
            Meet Srishti
          </p>
          <h2 className="dsp" style={{ fontSize: "clamp(32px, 3.8vw, 54px)" }}>
            Expertise, precision and care
          </h2>
        </div>
        <div style={{ flex: "1.4 1 480px", minWidth: "0px", display: "flex", flexDirection: "column", gap: "22px" }}>
          <p className="bd">
            Srishti is a cosmetology and aesthetic wellness professional focused on skin health, graceful ageing and confidence through evidence-based treatments. Her clientele includes entrepreneurs, corporate leaders, professionals and celebrities — people who see beauty as part of overall wellness.
          </p>
          <p className="bd">
            Her approach was shaped by her own health journey: years of self-directed research, professional education and advanced training in skin science, aesthetic medicine, nutrition, regenerative wellness and preventive healthcare.
          </p>
          <blockquote style={{ margin: "16px 0px 0px", padding: "28px 0px 0px 28px", borderLeft: "1px solid rgb(20, 17, 15)" }}>
            <p className="dsp" style={{ fontSize: "clamp(22px, 2.2vw, 30px)", lineHeight: "1.2", textTransform: "none", fontStyle: "italic" }}>
              “Because timeless beauty is not created by chance — it is cultivated through expertise, precision, and care.”
            </p>
            <p className="lbl" style={{ marginTop: "16px", color: "rgb(107, 93, 81)" }}>
              — Srishti, Founder
            </p>
          </blockquote>
        </div>
      </section>
      <section className="sk-mvp" style={{ background: "rgb(20, 17, 15)", padding: "100px 5vw" }}>
        <div className="sk-m1" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0px, 1fr))", gap: "2px", background: "rgb(42, 35, 31)" }}>
          <article className="mv" style={{ background: "rgb(20, 17, 15)", padding: "8px 48px 8px 0px", display: "flex", flexDirection: "column", gap: "20px" }}>
            <p className="eb" style={{ color: "rgb(205, 185, 162)" }}>
              Our mission
            </p>
            <h2 className="dsp" style={{ fontSize: "clamp(28px, 3.2vw, 44px)", color: "rgb(244, 240, 234)" }}>
              Empowering true transformation
            </h2>
            <p className="bd" style={{ color: "rgb(217, 207, 195)" }}>
              To help every client build lasting confidence, optimal wellness and timeless beauty through science-backed aesthetic, regenerative and holistic health solutions — addressing what lies beneath, not only the visible signs of ageing.
            </p>
          </article>
          <article className="mv" style={{ background: "rgb(20, 17, 15)", padding: "8px 0px 8px 48px", display: "flex", flexDirection: "column", gap: "20px" }}>
            <p className="eb" style={{ color: "rgb(205, 185, 162)" }}>
              Our vision
            </p>
            <h2 className="dsp" style={{ fontSize: "clamp(28px, 3.2vw, 44px)", color: "rgb(244, 240, 234)" }}>
              Redefining modern aesthetics
            </h2>
            <p className="bd" style={{ color: "rgb(217, 207, 195)" }}>
              To become one of India’s most trusted destinations for aesthetic, regenerative and wellness solutions — including a vegan stem cell therapy derived from orchid flowers and apple.
            </p>
          </article>
        </div>
      </section>
      <section className="sk-mvp" style={{ padding: "110px 5vw", display: "flex", flexDirection: "column", gap: "56px" }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "24px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "640px" }}>
            <p className="eb">
              Milestones
            </p>
            <h2 className="dsp" style={{ fontSize: "clamp(34px, 4vw, 56px)" }}>
              From healing herself to helping others
            </h2>
          </div>
          <p className="bd" style={{ maxWidth: "380px" }}>
            Every step built on the last — personal experience, then study, then a practice built around clients’ lives.
          </p>
        </div>
        <ol style={{ listStyle: "none", margin: "0px", padding: "0px", display: "flex", flexDirection: "column" }}>
          <li className="tl">
            <p className="dsp tl-year" style={{ fontSize: "28px", color: "rgb(138, 90, 62)", padding: "4px 0px 40px" }}>
              <span className="sc-interp">
                I
              </span>
            </p>
            <div className="tl-rail" style={{ position: "relative", display: "flex", justifyContent: "center" }}>
              <span aria-hidden="true" style={{ position: "absolute", top: "0px", bottom: "0px", left: "50%", width: "1px", background: "rgb(207, 196, 182)" }} />
              <span className="tl-dot" aria-hidden="true" />
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "24px", padding: "0px 0px 48px" }}>
              <div style={{ flex: "1 1 320px", minWidth: "0px", display: "flex", flexDirection: "column", gap: "10px" }}>
                <p className="lbl" style={{ color: "rgb(107, 93, 81)" }}>
                  <span className="sc-interp">
                    01
                  </span>
                  {" \u00b7 "}
                  <span className="sc-interp">
                    The beginning
                  </span>
                </p>
                <h3 className="dsp" style={{ fontSize: "26px" }}>
                  <span className="sc-interp">
                    Healing herself first
                  </span>
                </h3>
                <p className="bd" style={{ fontSize: "17px", maxWidth: "560px" }}>
                  <span className="sc-interp">
                    Living with PCOD — weight gain, persistent acne, hair loss and metabolic concerns — led Srishti to look for answers beyond quick fixes.
                  </span>
                </p>
              </div>
              <div className="ph t3" style={{ flex: "0 0 160px", height: "120px" }}>
                <img className="im" src="/v2/images/founder-19.jpg" alt="" />
              </div>
            </div>
          </li>
          <li className="tl">
            <p className="dsp tl-year" style={{ fontSize: "28px", color: "rgb(138, 90, 62)", padding: "4px 0px 40px" }}>
              <span className="sc-interp">
                II
              </span>
            </p>
            <div className="tl-rail" style={{ position: "relative", display: "flex", justifyContent: "center" }}>
              <span aria-hidden="true" style={{ position: "absolute", top: "0px", bottom: "0px", left: "50%", width: "1px", background: "rgb(207, 196, 182)" }} />
              <span className="tl-dot" aria-hidden="true" />
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "24px", padding: "0px 0px 48px" }}>
              <div style={{ flex: "1 1 320px", minWidth: "0px", display: "flex", flexDirection: "column", gap: "10px" }}>
                <p className="lbl" style={{ color: "rgb(107, 93, 81)" }}>
                  <span className="sc-interp">
                    02
                  </span>
                  {" \u00b7 "}
                  <span className="sc-interp">
                    Study
                  </span>
                </p>
                <h3 className="dsp" style={{ fontSize: "26px" }}>
                  <span className="sc-interp">
                    Learning the science
                  </span>
                </h3>
                <p className="bd" style={{ fontSize: "17px", maxWidth: "560px" }}>
                  <span className="sc-interp">
                    Self-directed research and professional education in skin science, aesthetic medicine, nutrition and preventive healthcare.
                  </span>
                </p>
              </div>
              <div className="ph t3" style={{ flex: "0 0 160px", height: "120px" }}>
                <img className="im" src="/v2/images/founder-21.jpg" alt="" />
              </div>
            </div>
          </li>
          <li className="tl">
            <p className="dsp tl-year" style={{ fontSize: "28px", color: "rgb(138, 90, 62)", padding: "4px 0px 40px" }}>
              <span className="sc-interp">
                III
              </span>
            </p>
            <div className="tl-rail" style={{ position: "relative", display: "flex", justifyContent: "center" }}>
              <span aria-hidden="true" style={{ position: "absolute", top: "0px", bottom: "0px", left: "50%", width: "1px", background: "rgb(207, 196, 182)" }} />
              <span className="tl-dot" aria-hidden="true" />
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "24px", padding: "0px 0px 48px" }}>
              <div style={{ flex: "1 1 320px", minWidth: "0px", display: "flex", flexDirection: "column", gap: "10px" }}>
                <p className="lbl" style={{ color: "rgb(107, 93, 81)" }}>
                  <span className="sc-interp">
                    03
                  </span>
                  {" \u00b7 "}
                  <span className="sc-interp">
                    Accreditation
                  </span>
                </p>
                <h3 className="dsp" style={{ fontSize: "26px" }}>
                  <span className="sc-interp">
                    USA–IAO accredited cosmetologist
                  </span>
                </h3>
                <p className="bd" style={{ fontSize: "17px", maxWidth: "560px" }}>
                  <span className="sc-interp">
                    Advanced training and certification in non-invasive cosmetology and regenerative wellness.
                  </span>
                </p>
              </div>
              <div className="ph t3" style={{ flex: "0 0 160px", height: "120px" }}>
                <img className="im" src="/v2/images/founder-28.jpg" alt="" />
              </div>
            </div>
          </li>
          <li className="tl">
            <p className="dsp tl-year" style={{ fontSize: "28px", color: "rgb(138, 90, 62)", padding: "4px 0px 40px" }}>
              <span className="sc-interp">
                IV
              </span>
            </p>
            <div className="tl-rail" style={{ position: "relative", display: "flex", justifyContent: "center" }}>
              <span aria-hidden="true" style={{ position: "absolute", top: "0px", bottom: "0px", left: "50%", width: "1px", background: "rgb(207, 196, 182)" }} />
              <span className="tl-dot" aria-hidden="true" />
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "24px", padding: "0px 0px 48px" }}>
              <div style={{ flex: "1 1 320px", minWidth: "0px", display: "flex", flexDirection: "column", gap: "10px" }}>
                <p className="lbl" style={{ color: "rgb(107, 93, 81)" }}>
                  <span className="sc-interp">
                    04
                  </span>
                  {" \u00b7 "}
                  <span className="sc-interp">
                    Founding
                  </span>
                </p>
                <h3 className="dsp" style={{ fontSize: "26px" }}>
                  <span className="sc-interp">
                    Skins by Srishti is born
                  </span>
                </h3>
                <p className="bd" style={{ fontSize: "17px", maxWidth: "560px" }}>
                  <span className="sc-interp">
                    A premium, clinic-free cosmetology brand bringing clinic-grade equipment and one consistent practitioner into clients’ homes across Delhi NCR.
                  </span>
                </p>
              </div>
              <div className="ph t1" style={{ flex: "0 0 160px", height: "120px" }}>
                <img className="im" src="/v2/images/founder-20.jpg" alt="" />
              </div>
            </div>
          </li>
          <li className="tl">
            <p className="dsp tl-year" style={{ fontSize: "28px", color: "rgb(138, 90, 62)", padding: "4px 0px 40px" }}>
              <span className="sc-interp">
                Today
              </span>
            </p>
            <div className="tl-rail" style={{ position: "relative", display: "flex", justifyContent: "center" }}>
              <span aria-hidden="true" style={{ position: "absolute", top: "0px", bottom: "0px", left: "50%", width: "1px", background: "rgb(207, 196, 182)" }} />
              <span className="tl-dot" aria-hidden="true" />
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "24px", padding: "0px 0px 48px" }}>
              <div style={{ flex: "1 1 320px", minWidth: "0px", display: "flex", flexDirection: "column", gap: "10px" }}>
                <p className="lbl" style={{ color: "rgb(107, 93, 81)" }}>
                  <span className="sc-interp">
                    05
                  </span>
                  {" \u00b7 "}
                  <span className="sc-interp">
                    Regenerative wellness
                  </span>
                </p>
                <h3 className="dsp" style={{ fontSize: "26px" }}>
                  <span className="sc-interp">
                    Beyond the skin
                  </span>
                </h3>
                <p className="bd" style={{ fontSize: "17px", maxWidth: "560px" }}>
                  <span className="sc-interp">
                    16+ advanced therapies — from HIFU and laser toning to vegan stem cell IV drips — and more than 1000 transformations.
                  </span>
                </p>
              </div>
              <div className="ph t4" style={{ flex: "0 0 160px", height: "120px" }}>
                <img className="im" src="/v2/images/founder-24.jpg" alt="" />
              </div>
            </div>
          </li>
        </ol>
      </section>
      <section className="sk-mvp" style={{ background: "rgb(232, 225, 216)", padding: "100px 5vw", display: "flex", flexWrap: "wrap", gap: "56px" }}>
        <div style={{ flex: "1 1 320px", maxWidth: "440px", display: "flex", flexDirection: "column", gap: "22px" }}>
          <p className="eb">
            Areas of expertise
          </p>
          <h2 className="dsp" style={{ fontSize: "clamp(32px, 3.6vw, 50px)" }}>
            Five disciplines, one approach
          </h2>
          <p className="bd">
            Beauty treated as a whole-body outcome — which is why her training goes beyond the skin.
          </p>
        </div>
        <div style={{ flex: "1.6 1 520px", minWidth: "0px", display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: "20px", padding: "22px 0px", borderTop: "1px solid rgb(20, 17, 15)" }}>
            <h3 className="dsp" style={{ fontSize: "22px" }}>
              Skin science
            </h3>
            <span className="lbl" style={{ color: "rgb(107, 93, 81)" }}>
              01
            </span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", gap: "20px", padding: "22px 0px", borderTop: "1px solid rgb(191, 178, 163)" }}>
            <h3 className="dsp" style={{ fontSize: "22px" }}>
              Aesthetic medicine
            </h3>
            <span className="lbl" style={{ color: "rgb(107, 93, 81)" }}>
              02
            </span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", gap: "20px", padding: "22px 0px", borderTop: "1px solid rgb(191, 178, 163)" }}>
            <h3 className="dsp" style={{ fontSize: "22px" }}>
              Nutrition
            </h3>
            <span className="lbl" style={{ color: "rgb(107, 93, 81)" }}>
              03
            </span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", gap: "20px", padding: "22px 0px", borderTop: "1px solid rgb(191, 178, 163)" }}>
            <h3 className="dsp" style={{ fontSize: "22px" }}>
              Regenerative wellness
            </h3>
            <span className="lbl" style={{ color: "rgb(107, 93, 81)" }}>
              04
            </span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", gap: "20px", padding: "22px 0px", borderTop: "1px solid rgb(191, 178, 163)", borderBottom: "1px solid rgb(191, 178, 163)" }}>
            <h3 className="dsp" style={{ fontSize: "22px" }}>
              Preventive healthcare
            </h3>
            <span className="lbl" style={{ color: "rgb(107, 93, 81)" }}>
              05
            </span>
          </div>
          <p className="lbl" style={{ margin: "36px 0px 14px", color: "rgb(107, 93, 81)" }}>
            Signature protocols
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            <span className="pill">
              Vegan stem cell IV drip
            </span>
            <span className="pill">
              HIFU lifting
            </span>
            <span className="pill">
              Carbon laser facial
            </span>
            <span className="pill">
              Nd:YAG toning
            </span>
            <span className="pill">
              Anti-ageing protocols
            </span>
            <span className="pill">
              Non-invasive fat loss
            </span>
          </div>
        </div>
      </section>
      <section className="sk-mvp" style={{ padding: "110px 5vw", display: "flex", flexDirection: "column", gap: "48px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "640px" }}>
          <p className="eb">
            Credentials
          </p>
          <h2 className="dsp" style={{ fontSize: "clamp(32px, 3.6vw, 50px)" }}>
            Accredited. Certified. Continually learning.
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))", gap: "20px" }}>
          <article style={{ border: "1px solid rgb(20, 17, 15)", padding: "32px 28px", display: "flex", flexDirection: "column", gap: "16px", minHeight: "230px" }}>
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#14110F" strokeWidth="1.2" aria-hidden="true">
              <circle cx="12" cy="9" r="6" />
              <path d="M8.5 14L7 22l5-3 5 3-1.5-8" />
            </svg>
            <h3 className="dsp" style={{ fontSize: "22px" }}>
              USA–IAO accreditation
            </h3>
            <p className="bd" style={{ fontSize: "17px" }}>
              Accredited and certified non-invasive cosmetologist.
            </p>
          </article>
          <article style={{ border: "1px solid rgb(207, 196, 182)", padding: "32px 28px", display: "flex", flexDirection: "column", gap: "16px", minHeight: "230px" }}>
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#14110F" strokeWidth="1.2" aria-hidden="true">
              <path d="M12 3l2.5 5 5.5.8-4 3.9.9 5.5L12 15.6 7.1 18.2l.9-5.5-4-3.9 5.5-.8z" />
            </svg>
            <h3 className="dsp" style={{ fontSize: "22px" }}>
              First in India
            </h3>
            <p className="bd" style={{ fontSize: "17px" }}>
              The first aesthetics brand in India to introduce Vegan Stem Cell (Placenta) therapy.
            </p>
          </article>
        </div>
      </section>
      <section style={{ borderTop: "1px solid rgb(207, 196, 182)", borderBottom: "1px solid rgb(207, 196, 182)", padding: "40px 5vw", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "24px 40px" }}>
        <p className="lbl" style={{ color: "rgb(107, 93, 81)" }}>
          As featured in
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px 44px" }}>
          <span className="dsp" style={{ fontSize: "24px", letterSpacing: "0.04em" }}>
            Forbes
          </span>
          <span className="dsp" style={{ fontSize: "18px", textTransform: "none", fontStyle: "italic" }}>
            The Times of India
          </span>
          <span className="dsp" style={{ fontSize: "20px", textTransform: "none" }}>
            The Hindu
          </span>
          <span className="dsp" style={{ fontSize: "18px" }}>
            Hindustan Times
          </span>
          <span className="dsp" style={{ fontSize: "22px", textTransform: "none", fontWeight: "500" }}>
            Mid-Day
          </span>
        </div>
        <Link className="btn ol" href="/v2/magazines">
          View press
        </Link>
      </section>
      <section style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", background: "rgb(205, 185, 162)" }}>
        <div style={{ flex: "1 1 420px", minWidth: "0px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "24px", padding: "80px 5vw" }}>
          <p className="eb" style={{ color: "rgb(42, 33, 27)" }}>
            Your journey can begin too
          </p>
          <h2 className="dsp" style={{ fontSize: "clamp(36px, 4.6vw, 66px)" }}>
            Begin your own transformation
          </h2>
          <p className="bd" style={{ maxWidth: "420px", color: "rgb(42, 33, 27)" }}>
            Clinic-grade, non-invasive care at home across Delhi, Noida, Gurgaon, Ghaziabad and Faridabad.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
            <Link className="btn dk" href="/v2/book-consultation">
              Book a consultation
            </Link>
            <a className="btn ol" href="https://wa.me/919773579126">
              WhatsApp us
            </a>
          </div>
        </div>
        <div className="ph t4 sk-round" style={{ flex: "1.3 1 480px", minWidth: "0px", minHeight: "480px", borderRadius: "260px 0px 0px" }}>
          <img className="im" src="/v2/images/founder-22.jpg" alt="Srishti seated in white beneath stone arches by a lake" />
        </div>
      </section>
    </main>
  );
}
