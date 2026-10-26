import type { Metadata } from "next";
import Link from "next/link";
import "./styles.css";

// Ported from design experiences.html
export const metadata: Metadata = {
  title: { absolute: "Client Experiences | Skins by Srishti" },
  description: "Stories from clients across skin, hair, body and wellness programs.",
};

export default function ExperiencesPage() {
  return (
    <main className="pg-experiences">
      <section style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "56px", padding: "32px 5vw 100px" }}>
        <div style={{ flex: "1 1 440px", minWidth: "0px", display: "flex", flexDirection: "column", gap: "28px" }}>
          <p className="eb">
            Client experiences
          </p>
          <h1 className="dsp" style={{ fontSize: "clamp(44px, 5.6vw, 84px)" }}>
            Trusted by remarkable individuals
          </h1>
          <p className="bd" style={{ maxWidth: "460px" }}>
            Client stories are shared here only with consent, in their own words. Until then, this is what the Skins experience looks like, start to finish.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
            <a className="btn dk" href="#experience">
              The experience
            </a>
            <Link className="btn ol" href="/v2/book-consultation">
              Book a consultation
            </Link>
          </div>
        </div>
        <div style={{ flex: "1 1 520px", minWidth: "0px", display: "flex", alignItems: "flex-end", gap: "24px" }}>
          <div className="ph t4 arch" style={{ flex: "1 1 58%", aspectRatio: "3 / 4.2" }}>
            <img className="im" src="/v2/images/home-04.jpg" alt="A woman in profile with a long ponytail in warm light" />
          </div>
          <div style={{ flex: "1 1 40%", display: "flex", flexDirection: "column", gap: "22px" }}>
            <span aria-hidden="true" style={{ fontFamily: "var(--v2-script), cursive", fontSize: "48px", lineHeight: "0.95", transform: "rotate(-8deg)", color: "rgb(20, 17, 15)" }}>
              Real stories, real confidence
            </span>
            <div className="ph t2 arch" style={{ aspectRatio: "3 / 4" }}>
              <img className="im" src="/v2/images/home-00.jpg" alt="Potted plant casting shadows in window light" />
            </div>
          </div>
        </div>
      </section>
      {/* Stories, quotes and video stories hidden until real, consented testimonials exist (design placeholders) */}
      <section id="experience" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "56px", padding: "110px 5vw 110px 0px" }}>
        <div className="ph t2" style={{ flex: "1 1 440px", minWidth: "0px", minHeight: "600px", borderRadius: "0px 280px 280px 0px" }}>
          <img className="im" src="/v2/images/book-18.jpg" alt="A soft linen sofa in a calm, warm room" />
        </div>
        <div className="sk-mpad" style={{ flex: "1 1 440px", minWidth: "0px", display: "flex", flexDirection: "column", gap: "26px", paddingLeft: "5vw" }}>
          <p className="eb">
            What to expect
          </p>
          <h2 className="dsp" style={{ fontSize: "clamp(34px, 4vw, 56px)" }}>
            The Skins experience, start to finish
          </h2>
          <ol style={{ listStyle: "none", margin: "8px 0px 0px", padding: "0px", display: "flex", flexDirection: "column" }}>
            <li style={{ display: "flex", gap: "22px", padding: "20px 0px", borderTop: "1px solid rgb(207, 196, 182)" }}>
              <span className="dsp" style={{ fontSize: "28px", color: "rgb(138, 90, 62)", width: "44px", flex: "0 0 auto" }}>
                01
              </span>
              <div>
                <h3 className="lbl" style={{ fontSize: "11px" }}>
                  Consultation
                </h3>
                <p className="bd" style={{ fontSize: "17px" }}>
                  Online, at home or in studio — we listen first.
                </p>
              </div>
            </li>
            <li style={{ display: "flex", gap: "22px", padding: "20px 0px", borderTop: "1px solid rgb(207, 196, 182)" }}>
              <span className="dsp" style={{ fontSize: "28px", color: "rgb(138, 90, 62)", width: "44px", flex: "0 0 auto" }}>
                02
              </span>
              <div>
                <h3 className="lbl" style={{ fontSize: "11px" }}>
                  Your personalised plan
                </h3>
                <p className="bd" style={{ fontSize: "17px" }}>
                  A clear protocol with sessions, timeline and costs upfront.
                </p>
              </div>
            </li>
            <li style={{ display: "flex", gap: "22px", padding: "20px 0px", borderTop: "1px solid rgb(207, 196, 182)" }}>
              <span className="dsp" style={{ fontSize: "28px", color: "rgb(138, 90, 62)", width: "44px", flex: "0 0 auto" }}>
                03
              </span>
              <div>
                <h3 className="lbl" style={{ fontSize: "11px" }}>
                  Sessions, your way
                </h3>
                <p className="bd" style={{ fontSize: "17px" }}>
                  At-home luxury or our private studio — same care, same standards.
                </p>
              </div>
            </li>
            <li style={{ display: "flex", gap: "22px", padding: "20px 0px", borderTop: "1px solid rgb(207, 196, 182)", borderBottom: "1px solid rgb(207, 196, 182)" }}>
              <span className="dsp" style={{ fontSize: "28px", color: "rgb(138, 90, 62)", width: "44px", flex: "0 0 auto" }}>
                04
              </span>
              <div>
                <h3 className="lbl" style={{ fontSize: "11px" }}>
                  Aftercare & follow-up
                </h3>
                <p className="bd" style={{ fontSize: "17px" }}>
                  Progress check-ins and a home routine to keep results lasting.
                </p>
              </div>
            </li>
          </ol>
        </div>
      </section>
      <section style={{ margin: "0px 5vw 110px", padding: "48px", border: "1px solid rgb(207, 196, 182)", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "24px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: "620px" }}>
          <p className="eb">
            Already a client?
          </p>
          <h2 className="dsp" style={{ fontSize: "clamp(26px, 2.6vw, 36px)" }}>
            Share your experience
          </h2>
          <p className="bd">
            Your words help someone else take their first step.
          </p>
        </div>
        <a className="btn ol" href="https://www.google.com/maps">
          {"Leave a Google review "}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M7 17L17 7M9 7h8v8" />
          </svg>
        </a>
      </section>
      <section style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", background: "rgb(205, 185, 162)" }}>
        <div style={{ flex: "1 1 420px", minWidth: "0px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "24px", padding: "80px 5vw" }}>
          <p className="eb" style={{ color: "rgb(42, 33, 27)" }}>
            Your story begins here
          </p>
          <h2 className="dsp" style={{ fontSize: "clamp(36px, 4.6vw, 66px)" }}>
            Beauty at home, on your terms
          </h2>
          <p className="bd" style={{ maxWidth: "420px", color: "rgb(42, 33, 27)" }}>
            World-class non-invasive cosmetology, in the comfort of your home or at our private studio.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
            <Link className="btn dk" href="/v2/book-consultation">
              {"Book a consultation "}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
            <Link className="btn ol" href="/v2/transformations">
              View transformations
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
