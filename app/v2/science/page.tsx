import type { Metadata } from "next";
import Link from "next/link";
import "./styles.css";

// Ported from design science.html
export const metadata: Metadata = {
  title: { absolute: "Our Science | Skins by Srishti" },
  description: "Regenerative cell science, natural bio-actives and personalised protocols.",
};

export default function SciencePage() {
  return (
    <main className="pg-science">
      <section style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", background: "rgb(20, 17, 15)" }}>
        <div className="m-pad" style={{ flex: "1 1 460px", minWidth: "0px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "28px", padding: "96px 5vw" }}>
          <p className="eb" style={{ color: "rgb(205, 185, 162)" }}>
            Our science
          </p>
          <h1 className="dsp" style={{ fontSize: "clamp(44px, 5.6vw, 84px)", color: "rgb(244, 240, 234)" }}>
            The science of skin that renews itself
          </h1>
          <p className="bd" style={{ maxWidth: "460px", color: "rgb(217, 207, 195)" }}>
            Your skin already knows how to heal. Our work is to wake that ability up — with regenerative science, natural bio-actives and protocols written for one person: you.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
            <a className="btn lt" href="#approach">
              {"See how it works "}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M12 5v14M6 13l6 6 6-6" />
              </svg>
            </a>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "20px 40px", marginTop: "20px", paddingTop: "22px", borderTop: "1px solid rgb(59, 50, 44)", maxWidth: "540px" }}>
            <div>
              <p className="lbl" style={{ color: "rgb(168, 153, 139)" }}>
                01
              </p>
              <p className="lbl" style={{ color: "rgb(244, 240, 234)" }}>
                Cellular
                <br />
                renewal
              </p>
            </div>
            <div>
              <p className="lbl" style={{ color: "rgb(168, 153, 139)" }}>
                02
              </p>
              <p className="lbl" style={{ color: "rgb(244, 240, 234)" }}>
                Natural
                <br />
                bio-actives
              </p>
            </div>
            <div>
              <p className="lbl" style={{ color: "rgb(168, 153, 139)" }}>
                03
              </p>
              <p className="lbl" style={{ color: "rgb(244, 240, 234)" }}>
                Non-invasive
                <br />
                by design
              </p>
            </div>
          </div>
        </div>
        <div className="ph t3 m-round" style={{ flex: "1 1 560px", minWidth: "0px", minHeight: "680px", borderRadius: "300px 0px 0px" }}>
          <img className="im" src="/v2/images/home-08.jpg" alt="Glass sphere holding a white flower against a dark ground" />
        </div>
      </section>
      <section style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "40px", padding: "110px 5vw 80px" }}>
        <div style={{ flex: "1 1 560px", maxWidth: "860px", display: "flex", flexDirection: "column", gap: "24px" }}>
          <p className="eb">
            Our philosophy
          </p>
          <h2 className="dsp" style={{ fontSize: "clamp(32px, 3.8vw, 54px)" }}>
            We don’t change your face. We help your skin function at its best.
          </h2>
        </div>
        <p className="bd" style={{ flex: "0 1 380px" }}>
          Every protocol starts from biology, not trends. We read what your skin, hair and body are telling us, and respond with the gentlest intervention that will genuinely work.
        </p>
      </section>
      <section id="approach" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", gap: "40px", padding: "0px 5vw 110px" }}>
        <article style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div className="ph t1 arch" style={{ aspectRatio: "4 / 5" }}>
            <img className="im" src="/v2/images/home-05.jpg" alt="Close-up of glowing facial skin" />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", borderTop: "1px solid rgb(207, 196, 182)", paddingTop: "20px" }}>
            <p className="lbl" style={{ color: "rgb(107, 93, 81)" }}>
              Pillar 01
            </p>
            <h3 className="dsp" style={{ fontSize: "26px" }}>
              Regenerative cell science
            </h3>
            <p className="bd" style={{ fontSize: "17px" }}>
              We focus on signalling the skin’s own repair cycle — supporting collagen, barrier strength and healthy cell turnover rather than masking concerns on the surface.
            </p>
          </div>
        </article>
        <article style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div className="ph t2 arch" style={{ aspectRatio: "4 / 5" }}>
            <img className="im" src="/v2/images/founder-29.jpg" alt="A dried leaf in soft window light" />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", borderTop: "1px solid rgb(207, 196, 182)", paddingTop: "20px" }}>
            <p className="lbl" style={{ color: "rgb(107, 93, 81)" }}>
              Pillar 02
            </p>
            <h3 className="dsp" style={{ fontSize: "26px" }}>
              Natural bio-actives
            </h3>
            <p className="bd" style={{ fontSize: "17px" }}>
              Advanced formulations built on ingredients the skin recognises, selected for compatibility with your skin type, sensitivity and climate.
            </p>
          </div>
        </article>
        <article style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div className="ph t4 arch" style={{ aspectRatio: "4 / 5" }}>
            <img className="im" src="/v2/images/founder-24.jpg" alt="A pale stone with a flowering branch" />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", borderTop: "1px solid rgb(207, 196, 182)", paddingTop: "20px" }}>
            <p className="lbl" style={{ color: "rgb(107, 93, 81)" }}>
              Pillar 03
            </p>
            <h3 className="dsp" style={{ fontSize: "26px" }}>
              Personalised protocols
            </h3>
            <p className="bd" style={{ fontSize: "17px" }}>
              No two plans are the same. Frequency, intensity and home-care are set after your assessment and adjusted as your skin responds.
            </p>
          </div>
        </article>
      </section>
      <section style={{ background: "rgb(232, 225, 216)", padding: "100px 5vw", display: "flex", flexDirection: "column", gap: "56px" }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "24px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "640px" }}>
            <p className="eb">
              The method
            </p>
            <h2 className="dsp" style={{ fontSize: "clamp(34px, 4vw, 56px)" }}>
              Four stages to lasting results
            </h2>
          </div>
          <p className="bd" style={{ maxWidth: "380px" }}>
            Results that last come from a sequence, not a single session. Here is how every Skins protocol unfolds.
          </p>
        </div>
        <ol style={{ listStyle: "none", margin: "0px", padding: "0px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: "0px" }}>
          <li style={{ display: "flex", flexDirection: "column", gap: "16px", padding: "28px 28px 28px 0px", borderTop: "1px solid rgb(20, 17, 15)" }}>
            <span className="dsp" style={{ fontSize: "48px", color: "rgb(138, 90, 62)" }}>
              01
            </span>
            <h3 className="dsp" style={{ fontSize: "22px" }}>
              Assess
            </h3>
            <p className="bd" style={{ fontSize: "17px" }}>
              An in-depth consultation and skin analysis — concerns, lifestyle, history and goals.
            </p>
          </li>
          <li style={{ display: "flex", flexDirection: "column", gap: "16px", padding: "28px 28px 28px 0px", borderTop: "1px solid rgb(20, 17, 15)" }}>
            <span className="dsp" style={{ fontSize: "48px", color: "rgb(138, 90, 62)" }}>
              02
            </span>
            <h3 className="dsp" style={{ fontSize: "22px" }}>
              Prepare
            </h3>
            <p className="bd" style={{ fontSize: "17px" }}>
              We strengthen the skin barrier first, so it is ready to respond to active treatment.
            </p>
          </li>
          <li style={{ display: "flex", flexDirection: "column", gap: "16px", padding: "28px 28px 28px 0px", borderTop: "1px solid rgb(20, 17, 15)" }}>
            <span className="dsp" style={{ fontSize: "48px", color: "rgb(138, 90, 62)" }}>
              03
            </span>
            <h3 className="dsp" style={{ fontSize: "22px" }}>
              Regenerate
            </h3>
            <p className="bd" style={{ fontSize: "17px" }}>
              Targeted, non-invasive sessions at home or in our private studio, tracked visit by visit.
            </p>
          </li>
          <li style={{ display: "flex", flexDirection: "column", gap: "16px", padding: "28px 28px 28px 0px", borderTop: "1px solid rgb(20, 17, 15)" }}>
            <span className="dsp" style={{ fontSize: "48px", color: "rgb(138, 90, 62)" }}>
              04
            </span>
            <h3 className="dsp" style={{ fontSize: "22px" }}>
              Sustain
            </h3>
            <p className="bd" style={{ fontSize: "17px" }}>
              A maintenance and home-care routine so your results keep holding long after the program.
            </p>
          </li>
        </ol>
      </section>
      <section style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "56px", padding: "110px 5vw 110px 0px" }}>
        <div className="ph t2" style={{ flex: "1 1 440px", minWidth: "0px", minHeight: "560px", borderRadius: "0px 280px 280px 0px" }}>
          <img className="im" src="/v2/images/home-06.jpg" alt="Draped silk and a white flower on dark stone" />
        </div>
        <div className="m-pad" style={{ flex: "1 1 440px", minWidth: "0px", display: "flex", flexDirection: "column", gap: "26px" }}>
          <p className="eb">
            Non-invasive by design
          </p>
          <h2 className="dsp" style={{ fontSize: "clamp(34px, 4vw, 56px)" }}>
            Gentle on you. Serious about results.
          </h2>
          <p className="bd" style={{ maxWidth: "500px" }}>
            Every treatment we offer is non-surgical. That means you keep your routine, your natural expression and your peace of mind.
          </p>
          <ul style={{ listStyle: "none", margin: "8px 0px 0px", padding: "0px", display: "flex", flexDirection: "column" }}>
            <li style={{ display: "flex", gap: "18px", alignItems: "baseline", padding: "16px 0px", borderTop: "1px solid rgb(207, 196, 182)" }}>
              <span className="lbl" style={{ color: "rgb(107, 93, 81)", width: "28px" }}>
                01
              </span>
              <span className="bd">
                No surgery, no general anaesthesia
              </span>
            </li>
            <li style={{ display: "flex", gap: "18px", alignItems: "baseline", padding: "16px 0px", borderTop: "1px solid rgb(207, 196, 182)" }}>
              <span className="lbl" style={{ color: "rgb(107, 93, 81)", width: "28px" }}>
                02
              </span>
              <span className="bd">
                Comfortable sessions that fit around your day
              </span>
            </li>
            <li style={{ display: "flex", gap: "18px", alignItems: "baseline", padding: "16px 0px", borderTop: "1px solid rgb(207, 196, 182)" }}>
              <span className="lbl" style={{ color: "rgb(107, 93, 81)", width: "28px" }}>
                03
              </span>
              <span className="bd">
                Protocols adjusted as your skin responds
              </span>
            </li>
            <li style={{ display: "flex", gap: "18px", alignItems: "baseline", padding: "16px 0px", borderTop: "1px solid rgb(207, 196, 182)", borderBottom: "1px solid rgb(207, 196, 182)" }}>
              <span className="lbl" style={{ color: "rgb(107, 93, 81)", width: "28px" }}>
                04
              </span>
              <span className="bd">
                Clear guidance on process, timeline and costs
              </span>
            </li>
          </ul>
        </div>
      </section>
      <section style={{ background: "rgb(20, 17, 15)", padding: "100px 5vw", display: "flex", flexDirection: "column", gap: "56px" }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "24px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "640px" }}>
            <p className="eb" style={{ color: "rgb(205, 185, 162)" }}>
              Technologies & modalities
            </p>
            <h2 className="dsp" style={{ fontSize: "clamp(34px, 4vw, 56px)", color: "rgb(244, 240, 234)" }}>
              The tools behind the transformation
            </h2>
          </div>
          <Link className="btn lt" href="/v2/treatments">
            {"Browse treatments "}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))", gap: "2px", background: "rgb(42, 35, 31)" }}>
          <article style={{ background: "rgb(20, 17, 15)", padding: "32px 28px", display: "flex", flexDirection: "column", gap: "16px", minHeight: "280px" }}>
            <p className="lbl" style={{ color: "rgb(168, 153, 139)" }}>
              Body
            </p>
            <h3 className="dsp" style={{ fontSize: "28px", color: "rgb(244, 240, 234)" }}>
              HIFU
            </h3>
            <p className="bd" style={{ fontSize: "17px", color: "rgb(217, 207, 195)" }}>
              High-intensity focused ultrasound for non-invasive toning, sculpting and fat loss — no incisions.
            </p>
            <p className="lbl" style={{ color: "rgb(205, 185, 162)", marginTop: "auto" }}>
              Used in · Fat loss program
            </p>
          </article>
          <article style={{ background: "rgb(20, 17, 15)", padding: "32px 28px", display: "flex", flexDirection: "column", gap: "16px", minHeight: "280px" }}>
            <p className="lbl" style={{ color: "rgb(168, 153, 139)" }}>
              Skin
            </p>
            <h3 className="dsp" style={{ fontSize: "28px", color: "rgb(244, 240, 234)" }}>
              Carbon Laser
            </h3>
            <p className="bd" style={{ fontSize: "17px", color: "rgb(217, 207, 195)" }}>
              A liquid carbon layer followed by controlled laser energy — for excess oil, congestion, visible pores, dullness and superficial texture.
            </p>
            <p className="lbl" style={{ color: "rgb(205, 185, 162)", marginTop: "auto" }}>
              Used in · Acne, pigmentation
            </p>
          </article>
          <article style={{ background: "rgb(20, 17, 15)", padding: "32px 28px", display: "flex", flexDirection: "column", gap: "16px", minHeight: "280px" }}>
            <p className="lbl" style={{ color: "rgb(168, 153, 139)" }}>
              Hair
            </p>
            <h3 className="dsp" style={{ fontSize: "28px", color: "rgb(244, 240, 234)" }}>
              GFC
            </h3>
            <p className="bd" style={{ fontSize: "17px", color: "rgb(217, 207, 195)" }}>
              Growth Factor Concentrate, prepared from your own blood, used within selected scalp-regeneration protocols.
            </p>
            <p className="lbl" style={{ color: "rgb(205, 185, 162)", marginTop: "auto" }}>
              Used in · Hair loss, hair growth
            </p>
          </article>
          <article style={{ background: "rgb(20, 17, 15)", padding: "32px 28px", display: "flex", flexDirection: "column", gap: "16px", minHeight: "280px" }}>
            <p className="lbl" style={{ color: "rgb(168, 153, 139)" }}>
              Wellness
            </p>
            <h3 className="dsp" style={{ fontSize: "28px", color: "rgb(244, 240, 234)" }}>
              Plant-based IV
            </h3>
            <p className="bd" style={{ fontSize: "17px", color: "rgb(217, 207, 195)" }}>
              A vegan, plant-derived wellness IV protocol given after screening — distinct from medical stem-cell therapy.
            </p>
            <p className="lbl" style={{ color: "rgb(205, 185, 162)", marginTop: "auto" }}>
              Used in · Reversal program
            </p>
          </article>
        </div>
      </section>
      <section style={{ display: "flex", flexWrap: "wrap", gap: "56px", padding: "110px 5vw" }}>
        <div style={{ flex: "1 1 300px", maxWidth: "420px", display: "flex", flexDirection: "column", gap: "22px" }}>
          <p className="eb">
            Questions about the science
          </p>
          <h2 className="dsp" style={{ fontSize: "clamp(32px, 3.6vw, 50px)" }}>
            What people ask us first
          </h2>
          <p className="bd">
            Still curious? Bring every question to your consultation — that’s what it’s for.
          </p>
          <div>
            <Link className="btn ol" href="/v2/contact">
              Ask us directly
            </Link>
          </div>
        </div>
        <div style={{ flex: "2 1 520px", minWidth: "0px", borderBottom: "1px solid rgb(207, 196, 182)" }}>
          <details className="faq" open style={{ borderTop: "1px solid rgb(207, 196, 182)" }}>
            <summary className="faq-q">
              <span className="dsp" style={{ fontSize: "20px", lineHeight: "1.25" }}>
                <span className="sc-interp">
                  Is non-invasive treatment actually effective?
                </span>
              </span>
              <span className="circ" aria-hidden="true" style={{ width: "40px", height: "40px" }}>
                <svg className="faq-minus" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M5 12h14" />
                </svg>
                <svg className="faq-plus" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M5 12h14M12 5v14" />
                </svg>
              </span>
            </summary>
            <p className="bd" style={{ padding: "0px 64px 28px 0px", maxWidth: "720px" }}>
              <span className="sc-interp">
                Yes — when the protocol is matched to the person. We pair the right modality with the right frequency and home-care, then track progress at every visit so the plan evolves with your skin.
              </span>
            </p>
          </details>
          <details className="faq" style={{ borderTop: "1px solid rgb(207, 196, 182)" }}>
            <summary className="faq-q">
              <span className="dsp" style={{ fontSize: "20px", lineHeight: "1.25" }}>
                <span className="sc-interp">
                  Is it safe for Indian skin tones?
                </span>
              </span>
              <span className="circ" aria-hidden="true" style={{ width: "40px", height: "40px" }}>
                <svg className="faq-minus" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M5 12h14" />
                </svg>
                <svg className="faq-plus" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M5 12h14M12 5v14" />
                </svg>
              </span>
            </summary>
            <p className="bd" style={{ padding: "0px 64px 28px 0px", maxWidth: "720px" }}>
              <span className="sc-interp">
                Every protocol is calibrated for your skin type and tone after assessment. Indian skin can be more prone to post-inflammatory pigmentation, so laser settings, treatment intervals, sun protection and aftercare are chosen with particular care.
              </span>
            </p>
          </details>
          <details className="faq" style={{ borderTop: "1px solid rgb(207, 196, 182)" }}>
            <summary className="faq-q">
              <span className="dsp" style={{ fontSize: "20px", lineHeight: "1.25" }}>
                <span className="sc-interp">
                  How many sessions will I need?
                </span>
              </span>
              <span className="circ" aria-hidden="true" style={{ width: "40px", height: "40px" }}>
                <svg className="faq-minus" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M5 12h14" />
                </svg>
                <svg className="faq-plus" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M5 12h14M12 5v14" />
                </svg>
              </span>
            </summary>
            <p className="bd" style={{ padding: "0px 64px 28px 0px", maxWidth: "720px" }}>
              <span className="sc-interp">
                It depends on the concern and how your skin responds. Many programs are offered as 6, 8 or 10-session courses; your exact plan is shared, with costs, after your consultation.
              </span>
            </p>
          </details>
          <details className="faq" style={{ borderTop: "1px solid rgb(207, 196, 182)" }}>
            <summary className="faq-q">
              <span className="dsp" style={{ fontSize: "20px", lineHeight: "1.25" }}>
                <span className="sc-interp">
                  When will I start to see results?
                </span>
              </span>
              <span className="circ" aria-hidden="true" style={{ width: "40px", height: "40px" }}>
                <svg className="faq-minus" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M5 12h14" />
                </svg>
                <svg className="faq-plus" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M5 12h14M12 5v14" />
                </svg>
              </span>
            </summary>
            <p className="bd" style={{ padding: "0px 64px 28px 0px", maxWidth: "720px" }}>
              <span className="sc-interp">
                Results develop progressively over a treatment course rather than immediately, and timelines differ by treatment and concern. We photograph progress under consistent lighting so you can see it too.
              </span>
            </p>
          </details>
          <details className="faq" style={{ borderTop: "1px solid rgb(207, 196, 182)" }}>
            <summary className="faq-q">
              <span className="dsp" style={{ fontSize: "20px", lineHeight: "1.25" }}>
                <span className="sc-interp">
                  Can treatments really be done at home?
                </span>
              </span>
              <span className="circ" aria-hidden="true" style={{ width: "40px", height: "40px" }}>
                <svg className="faq-minus" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M5 12h14" />
                </svg>
                <svg className="faq-plus" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M5 12h14M12 5v14" />
                </svg>
              </span>
            </summary>
            <p className="bd" style={{ padding: "0px 64px 28px 0px", maxWidth: "720px" }}>
              <span className="sc-interp">
                Yes. Our specialist brings the treatment to you with the same professional equipment and protocols used in a clinic setting — you choose what suits your routine.
              </span>
            </p>
          </details>
        </div>
      </section>
      <section style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", background: "rgb(205, 185, 162)" }}>
        <div style={{ flex: "1 1 420px", minWidth: "0px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "24px", padding: "80px 5vw" }}>
          <p className="eb" style={{ color: "rgb(42, 33, 27)" }}>
            Begin with understanding
          </p>
          <h2 className="dsp" style={{ fontSize: "clamp(36px, 4.6vw, 66px)" }}>
            Let science read your skin first
          </h2>
          <p className="bd" style={{ maxWidth: "420px", color: "rgb(42, 33, 27)" }}>
            A personalised consultation is where every protocol begins — online, at home or at our private studio.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
            <Link className="btn dk" href="/v2/book-consultation">
              {"Book a consultation "}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
            <Link className="btn ol" href="/v2/transformations">
              See results
            </Link>
          </div>
        </div>
        <div className="ph t4 m-round" style={{ flex: "1.3 1 520px", minWidth: "0px", minHeight: "520px", borderRadius: "260px 0px 0px" }}>
          <img className="im" src="/v2/images/home-01.jpg" alt="Sunlit arched living room overlooking a lake" />
        </div>
      </section>
    </main>
  );
}
