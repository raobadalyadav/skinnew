import type { Metadata } from "next";
import Link from "next/link";
import "./styles.css";

// Ported from design founder.html
export const metadata: Metadata = {
  title: { absolute: "Her Journey \u2014 Srishti, Founder | Skins by Srishti" },
  description: "From personal healing to a purpose: the story of Srishti, founder of Skins by Srishti.",
};

export default function FounderPage() {
  return (
    <main className="pg-founder">
      <section className="ph t4" style={{ minHeight: "640px", display: "flex", flexDirection: "column", backgroundColor: "rgb(227, 201, 168)" }}>
        <img className="im hero-img" src="/v2/images/founder-23.jpg" alt="Srishti seated with chin on hand in a cream blazer, in warm light" style={{ inset: "0px 0px 0px auto", width: "min(46%, 640px)", objectPosition: "50% 25%" }} />
        <div style={{ position: "relative", flex: "1 1 0%", display: "flex", flexDirection: "column", justifyContent: "center", gap: "24px", padding: "32px 5vw 80px", background: "linear-gradient(90deg, rgba(242, 238, 232, 0.94) 0%, rgba(242, 238, 232, 0.6) 40%, rgba(242, 238, 232, 0) 70%)" }} className="m0">
          <p className="eb">
            Meet Srishti
          </p>
          <h1 className="dsp" style={{ fontSize: "clamp(48px, 6.4vw, 96px)" }}>
            The founder
          </h1>
          <p className="bd" style={{ fontSize: "22px", maxWidth: "420px", color: "rgb(20, 17, 15)" }}>
            A journey that began with healing — and grew into a purpose.
          </p>
          <p className="bd" style={{ maxWidth: "420px", fontSize: "17px" }}>
            What started as a personal journey through health and skin challenges, turned into a deep passion for understanding the science of regenerative aesthetics and helping others feel confident in their own skin.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "24px" }}>
            <a className="btn dk" href="#story">
              {"Our story "}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <span aria-hidden="true" style={{ fontFamily: "var(--v2-script), cursive", fontSize: "42px", lineHeight: "0.95", width: "140px", transform: "rotate(-8deg)", color: "rgb(20, 17, 15)" }}>
              More Than Skin Deep
            </span>
          </div>
        </div>
      </section>
      <section id="story" style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", background: "rgb(242, 238, 232)" }}>
        <div className="ph t1" style={{ flex: "1 1 360px", maxWidth: "560px", minHeight: "520px" }}>
          <img className="im" src="/v2/images/founder-27.jpg" alt="Srishti in profile among sunlit leaves" />
        </div>
        <div style={{ flex: "2 1 520px", minWidth: "0px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "40px", padding: "72px 5vw" }}>
          <div style={{ flex: "1.3 1 320px", display: "flex", flexDirection: "column", gap: "22px" }}>
            <h2 className="dsp" style={{ fontSize: "clamp(28px, 3.2vw, 44px)" }}>
              From personal challenges to a bigger purpose
            </h2>
            <p className="bd" style={{ fontSize: "17px" }}>
              Like many, I faced a phase in my life where my health felt out of balance — dealing with PCOD, skin concerns, hair fall and several metabolic issues. It was during this time that I realised how deeply our inner health, outer appearance and self-confidence are connected.
            </p>
            <p className="bd" style={{ fontSize: "17px" }}>
              This personal experience led me to explore cosmetology, skin science and regenerative wellness — not just for myself, but for everyone who feels unseen in their struggles.
            </p>
          </div>
          <figure style={{ flex: "1 1 260px", margin: "0px", borderLeft: "1px solid rgb(207, 196, 182)", paddingLeft: "32px", display: "flex", flexDirection: "column", gap: "18px" }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="#14110F" aria-hidden="true">
              <path d="M4 18v-6c0-4 2-6 5-7l1 2c-2 1-3 2-3 4h3v7H4zm10 0v-6c0-4 2-6 5-7l1 2c-2 1-3 2-3 4h3v7h-6z" />
            </svg>
            <blockquote className="dsp" style={{ margin: "0px", fontSize: "24px", lineHeight: "1.3", textTransform: "none", fontStyle: "italic" }}>
              My journey started with healing myself. My purpose is to help others discover confidence in becoming the healthiest version of themselves.
            </blockquote>
            <figcaption className="lbl">
              — Srishti
            </figcaption>
          </figure>
        </div>
      </section>
      <section style={{ background: "rgb(232, 225, 216)", padding: "56px 5vw", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "28px 48px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: "440px" }}>
          <p className="eb">
            Her own transformation
          </p>
          <p className="bd">
            Through non-invasive procedures, nutrition and regenerative wellness, Srishti rebuilt her own health — the experience that shapes every protocol today.
          </p>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "20px 32px", flexWrap: "wrap" }}>
          <div>
            <p className="lbl" style={{ color: "rgb(107, 93, 81)" }}>
              Before
            </p>
            <p className="dsp" style={{ fontSize: "clamp(44px, 5vw, 72px)" }}>
              86 kg
            </p>
          </div>
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#14110F" strokeWidth="1" aria-hidden="true">
            <path d="M4 12h16M14 6l6 6-6 6" />
          </svg>
          <div>
            <p className="lbl" style={{ color: "rgb(107, 93, 81)" }}>
              Today
            </p>
            <p className="dsp" style={{ fontSize: "clamp(44px, 5vw, 72px)" }}>
              49 kg
            </p>
          </div>
        </div>
        <Link className="btn dk" href="/v2/professional-journey">
          Her professional journey
        </Link>
      </section>
      <section className="ph t3" style={{ padding: "72px 5vw", display: "flex", flexDirection: "column", gap: "48px", backgroundColor: "rgb(30, 22, 18)" }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "24px 48px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <p className="eb" style={{ color: "rgb(207, 196, 182)" }}>
              My journey
            </p>
            <h2 className="dsp" style={{ fontSize: "clamp(34px, 4.4vw, 64px)", color: "rgb(244, 240, 234)" }}>
              A path shaped by experience
            </h2>
          </div>
          <p className="bd" style={{ flex: "0 1 440px", color: "rgb(228, 219, 207)", fontSize: "17px" }}>
            Every challenge taught me something — about the body, the mind and the power of personalised care. This journey continues to inspire me to create a space where science, empathy and aesthetics come together.
          </p>
        </div>
        <ol style={{ position: "relative", listStyle: "none", margin: "0px", padding: "0px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(220px, 100%), 1fr))", gap: "32px" }}>
          <li style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div className="ph t1" style={{ aspectRatio: "1 / 1", maxWidth: "200px" }}>
              <img className="im" src="/v2/images/founder-19.jpg" alt="Black and white portrait" />
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <span aria-hidden="true" style={{ width: "10px", height: "10px", borderRadius: "50%", border: "2px solid rgb(244, 240, 234)", flex: "0 0 auto" }} />
              <span aria-hidden="true" style={{ height: "1px", background: "rgb(107, 93, 81)", flex: "1 1 0%" }} />
            </div>
            <h3 className="lbl" style={{ color: "rgb(244, 240, 234)", fontSize: "11px" }}>
              The challenges
            </h3>
            <p className="bd" style={{ fontSize: "16px", color: "rgb(217, 207, 194)" }}>
              Navigating PCOD, skin concerns, hair fall and metabolic health issues in my own life.
            </p>
          </li>
          <li style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div className="ph t2" style={{ aspectRatio: "1 / 1", maxWidth: "200px" }}>
              <img className="im" src="/v2/images/founder-21.jpg" alt="Writing notes at a desk" />
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <span aria-hidden="true" style={{ width: "10px", height: "10px", borderRadius: "50%", border: "2px solid rgb(244, 240, 234)", flex: "0 0 auto" }} />
              <span aria-hidden="true" style={{ height: "1px", background: "rgb(107, 93, 81)", flex: "1 1 0%" }} />
            </div>
            <h3 className="lbl" style={{ color: "rgb(244, 240, 234)", fontSize: "11px" }}>
              The curiosity
            </h3>
            <p className="bd" style={{ fontSize: "16px", color: "rgb(217, 207, 194)" }}>
              A deep interest in understanding skin science, regenerative aesthetics and holistic wellness.
            </p>
          </li>
          <li style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div className="ph t2" style={{ aspectRatio: "1 / 1", maxWidth: "200px" }}>
              <img className="im" src="/v2/images/founder-28.jpg" alt="Studying at a desk" />
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <span aria-hidden="true" style={{ width: "10px", height: "10px", borderRadius: "50%", border: "2px solid rgb(244, 240, 234)", flex: "0 0 auto" }} />
              <span aria-hidden="true" style={{ height: "1px", background: "rgb(107, 93, 81)", flex: "1 1 0%" }} />
            </div>
            <h3 className="lbl" style={{ color: "rgb(244, 240, 234)", fontSize: "11px" }}>
              The learning
            </h3>
            <p className="bd" style={{ fontSize: "16px", color: "rgb(217, 207, 194)" }}>
              Years of training, certifications and hands-on experience in non-invasive cosmetology.
            </p>
          </li>
          <li style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div className="ph t4" style={{ aspectRatio: "1 / 1", maxWidth: "200px" }}>
              <img className="im" src="/v2/images/founder-20.jpg" alt="Srishti today" />
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <span aria-hidden="true" style={{ width: "10px", height: "10px", borderRadius: "50%", border: "2px solid rgb(244, 240, 234)", flex: "0 0 auto" }} />
              <span aria-hidden="true" style={{ height: "1px", background: "rgb(107, 93, 81)", flex: "1 1 0%" }} />
            </div>
            <h3 className="lbl" style={{ color: "rgb(244, 240, 234)", fontSize: "11px" }}>
              The purpose
            </h3>
            <p className="bd" style={{ fontSize: "16px", color: "rgb(217, 207, 194)" }}>
              To help others through personalised, science-backed care that enhances their natural confidence.
            </p>
          </li>
        </ol>
      </section>
      <section style={{ padding: "72px 5vw", display: "flex", flexDirection: "column", gap: "48px" }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", gap: "40px" }}>
          <div style={{ flex: "1.6 1 400px", display: "flex", flexDirection: "column", gap: "22px", justifyContent: "center" }}>
            <p className="eb">
              Our philosophy
            </p>
            <h2 className="dsp" style={{ fontSize: "clamp(34px, 4.4vw, 64px)" }}>
              Beauty, viewed through a wider lens
            </h2>
            <p className="bd" style={{ maxWidth: "620px" }}>
              Beauty is not just about how you look — it’s about how you feel, how you function and how confidently you live your life. At Skins by Srishti, we take a holistic and individual approach to every journey.
            </p>
          </div>
          <div className="ph t2" style={{ flex: "1 1 300px", minHeight: "260px", borderRadius: "0px" }}>
            <img className="im" src="/v2/images/founder-24.jpg" alt="Stone with dried botanicals in sunlight" />
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))", gap: "32px" }}>
          <article style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div className="ph t1" style={{ aspectRatio: "16 / 10" }}>
              <img className="im" src="/v2/images/founder-26.jpg" alt="Neck and shoulder in warm light" />
            </div>
            <p className="lbl" style={{ color: "rgb(107, 93, 81)" }}>
              01
            </p>
            <h3 className="dsp" style={{ fontSize: "22px" }}>
              Individuality
            </h3>
            <p className="bd" style={{ fontSize: "16px" }}>
              Every person is unique, and so is their treatment journey.
            </p>
          </article>
          <article style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div className="ph t2" style={{ aspectRatio: "16 / 10" }}>
              <img className="im" src="/v2/images/founder-29.jpg" alt="Dried leaf against a stone wall" />
            </div>
            <p className="lbl" style={{ color: "rgb(107, 93, 81)" }}>
              02
            </p>
            <h3 className="dsp" style={{ fontSize: "22px" }}>
              Informed care
            </h3>
            <p className="bd" style={{ fontSize: "16px" }}>
              We combine advanced science with personalised plans.
            </p>
          </article>
          <article style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div className="ph t1" style={{ aspectRatio: "16 / 10" }}>
              <img className="im" src="/v2/images/founder-25.jpg" alt="Shoulder with glowing skin" />
            </div>
            <p className="lbl" style={{ color: "rgb(107, 93, 81)" }}>
              03
            </p>
            <h3 className="dsp" style={{ fontSize: "22px" }}>
              Natural-looking results
            </h3>
            <p className="bd" style={{ fontSize: "16px" }}>
              Enhancing your natural self, never changing who you are.
            </p>
          </article>
        </div>
      </section>
      <section className="ph t4" style={{ minHeight: "520px", display: "flex", flexWrap: "wrap", alignItems: "center", backgroundColor: "rgb(227, 201, 168)" }}>
        <img className="im hero-img" src="/v2/images/founder-22.jpg" alt="Srishti seated on stone by the water beneath an arch" style={{ inset: "0px 0px 0px auto", width: "min(58%, 820px)", objectPosition: "50% 40%" }} />
        <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: "22px", padding: "72px 5vw", maxWidth: "620px" }}>
          <p className="eb">
            Your journey can begin too
          </p>
          <h2 className="dsp" style={{ fontSize: "clamp(34px, 4.2vw, 60px)" }}>
            Let’s create a personalised plan for you
          </h2>
          <p className="bd" style={{ maxWidth: "420px", color: "rgb(20, 17, 15)" }}>
            Book a one-on-one consultation to discuss your concerns, understand your goals and explore a treatment plan designed just for you.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
            <Link className="btn dk" href="/v2/book-consultation">
              {"Book a consultation "}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
            <Link className="btn" href="/v2/professional-journey" style={{ border: "1px solid rgb(20, 17, 15)", color: "rgb(20, 17, 15)" }}>
              Professional journey
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
