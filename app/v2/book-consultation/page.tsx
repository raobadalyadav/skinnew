import type { Metadata } from "next";
import Link from "next/link";
import { CONCERNS, findConcern } from "@/lib/concerns";
import { V2_CONCERNS } from "@/lib/v2/concern-meta";
import "./styles.css";

const ALL_CONCERNS = Object.values(CONCERNS).flat().sort((a, b) => Object.keys(V2_CONCERNS).indexOf(a.id) - Object.keys(V2_CONCERNS).indexOf(b.id));

// Ported from design book-consultation.html
export const metadata: Metadata = {
  title: { absolute: "Book a Consultation | Skins by Srishti" },
  description: "Book a personalised consultation \u2014 online, at home or at our private studio.",
};

export default async function BookConsultationPage({ searchParams }: { searchParams: Promise<{ concern?: string; area?: string }> }) {
  const sp = await searchParams;
  const selected = findConcern(sp.concern ?? null);
  const area = selected?.areas?.includes(sp.area ?? "") ? sp.area : selected?.areas?.[0];
  return (
    <main className="pg-book-consultation">
      <section className="ph t4" style={{ minHeight: "560px", display: "flex", flexDirection: "column", backgroundColor: "rgb(232, 211, 184)" }}>
        <img className="im hero-img" src="/v2/images/home-02.jpg" alt="Woman with face lifted in dappled light" style={{ inset: "0px 0px 0px auto", width: "min(48%, 680px)", objectPosition: "50% 25%" }} />
        <div style={{ position: "relative", flex: "1 1 0%", display: "flex", flexDirection: "column", justifyContent: "center", gap: "26px", padding: "32px 5vw 64px", background: "linear-gradient(90deg, rgba(242, 238, 232, 0.94) 0%, rgba(242, 238, 232, 0.6) 45%, rgba(242, 238, 232, 0) 75%)" }} className="m1">
          <p className="eb">
            Your journey begins here
          </p>
          <h1 className="dsp" style={{ fontSize: "clamp(44px, 5.6vw, 80px)", maxWidth: "640px" }}>
            Book your consultation
          </h1>
          <p className="bd" style={{ maxWidth: "520px" }}>
            A personalised consultation to understand your concerns, evaluate your unique biology, and design the most suitable non-invasive treatment plan for you.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "20px 36px", marginTop: "12px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#14110F" strokeWidth="1.2" aria-hidden="true">
                <circle cx="12" cy="8" r="4" />
                <path d="M4.5 20c.8-4 3.6-6 7.5-6s6.700 2 7.500 6z" />
              </svg>
              <span className="lbl">
                Personalised
                <br />
                assessment
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#14110F" strokeWidth="1.2" aria-hidden="true">
                <path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.800 3h10.400A2 2 0 0 0 19 18l-5-9V3" />
                <path d="M7.500 14h9" />
              </svg>
              <span className="lbl">
                Science-backed
                <br />
                recommendations
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#14110F" strokeWidth="1.2" aria-hidden="true">
                <path d="M12 3l7 3v6c0 4.500-3 7.500-7 9-4-1.500-7-4.500-7-9V6z" />
              </svg>
              <span className="lbl">
                Discreet &
                <br />
                confidential
              </span>
            </div>
          </div>
        </div>
      </section>
      <section style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", background: "rgb(242, 238, 232)" }}>
        <div className="ph t1" style={{ flex: "1 1 300px", maxWidth: "520px", minHeight: "560px", borderRadius: "260px 0px 0px", marginTop: "-1px" }}>
          <img className="im" src="/v2/images/book-14.jpg" alt="Face with glowing skin beside white petals" />
          <p className="dsp" style={{ position: "absolute", left: "36px", bottom: "56px", fontSize: "15px", lineHeight: "1.5", color: "rgb(244, 240, 234)", maxWidth: "180px" }}>
            A personalised approach, because you are unique.
          </p>
        </div>
        <form data-wa-form="booking" aria-label="Book a consultation" style={{ flex: "3 1 560px", minWidth: "0px", background: "rgb(247, 244, 239)", padding: "48px 5vw 56px", display: "flex", flexDirection: "column", gap: "36px" }}>
          <ol style={{ listStyle: "none", margin: "0px", padding: "0px", display: "flex", flexWrap: "wrap", gap: "16px 28px", alignItems: "center" }}>
            <li style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ width: "34px", height: "34px", borderRadius: "50%", background: "rgb(20, 17, 15)", color: "rgb(244, 240, 234)", display: "flex", alignItems: "center", justifyContent: "center", font: "500 10px var(--v2-jost), sans-serif" }}>
                01
              </span>
              <span className="lbl">
                Your details
              </span>
            </li>
            <li style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ width: "34px", height: "34px", borderRadius: "50%", border: "1px solid rgb(138, 125, 112)", display: "flex", alignItems: "center", justifyContent: "center", font: "500 10px var(--v2-jost), sans-serif", color: "rgb(74, 63, 55)" }}>
                02
              </span>
              <span className="lbl" style={{ color: "rgb(74, 63, 55)" }}>
                Your concerns
              </span>
            </li>
            <li style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ width: "34px", height: "34px", borderRadius: "50%", border: "1px solid rgb(138, 125, 112)", display: "flex", alignItems: "center", justifyContent: "center", font: "500 10px var(--v2-jost), sans-serif", color: "rgb(74, 63, 55)" }}>
                03
              </span>
              <span className="lbl" style={{ color: "rgb(74, 63, 55)" }}>
                Preferences
              </span>
            </li>
            <li style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ width: "34px", height: "34px", borderRadius: "50%", border: "1px solid rgb(138, 125, 112)", display: "flex", alignItems: "center", justifyContent: "center", font: "500 10px var(--v2-jost), sans-serif", color: "rgb(74, 63, 55)" }}>
                04
              </span>
              <span className="lbl" style={{ color: "rgb(74, 63, 55)" }}>
                Confirmation
              </span>
            </li>
          </ol>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "40px" }}>
            <div style={{ flex: "3 1 400px", minWidth: "0px", display: "flex", flexDirection: "column", gap: "28px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <h2 className="dsp" style={{ fontSize: "clamp(24px, 2.4vw, 32px)" }}>
                  Tell us a little about yourself
                </h2>
                <p className="bd" style={{ fontSize: "16px" }}>
                  This helps us personalise your consultation experience.
                </p>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: "24px 28px" }}>
                <div className="fld">
                  <label htmlFor="nm">
                    Full name *
                  </label>
                  <input id="nm" name="name" required type="text" placeholder="Enter your full name" autoComplete="name" />
                </div>
                <div className="fld">
                  <label htmlFor="ph">
                    Phone number *
                  </label>
                  <div style={{ display: "flex", gap: "12px" }}>
                    <select name="code" aria-label="Country code" style={{ flex: "0 0 76px", width: "76px" }}>
                      <option>
                        +91
                      </option>
                    </select>
                    <input id="ph" name="phone" required type="tel" placeholder="Enter your number" autoComplete="tel-national" />
                  </div>
                </div>
                <div className="fld">
                  <label htmlFor="em">
                    Email address *
                  </label>
                  <input id="em" name="email" required type="email" placeholder="Enter your email" autoComplete="email" />
                </div>
                <div className="fld">
                  <label htmlFor="ct">
                    City *
                  </label>
                  <select id="ct" name="city">
                    <option value="">
                      Select your city
                    </option>
                    <option>
                      Delhi
                    </option>
                    <option>
                      Noida
                    </option>
                    <option>
                      Gurgaon
                    </option>
                    <option>
                      Ghaziabad
                    </option>
                    <option>
                      Faridabad
                    </option>
                    <option>
                      Other / online
                    </option>
                  </select>
                </div>
              </div>
              {/* Lead fields (newchanges.md §10): selected concern, area, concern in detail, callback time */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: "24px 28px" }}>
                <div className="fld">
                  <label htmlFor="cn">
                    Your concern
                  </label>
                  <select id="cn" name="concern" data-concern-select defaultValue={selected?.id ?? ""}>
                    <option value="">Not sure yet — guide me</option>
                    {ALL_CONCERNS.map((c) => (
                      <option key={c.id} value={c.id} data-title={c.title} data-areas={JSON.stringify(c.areas ?? [])}>{V2_CONCERNS[c.id]?.name ?? c.title}</option>
                    ))}
                  </select>
                </div>
                <div className="fld" data-area-wrap style={{ display: selected?.areas ? undefined : "none" }}>
                  <label htmlFor="ar">
                    Area of concern *
                  </label>
                  <select id="ar" name="area" data-area-select defaultValue={area} required={!!selected?.areas}>
                    {(selected?.areas ?? []).map((a) => <option key={a} value={a}>{a}</option>)}
                  </select>
                </div>
              </div>
              <div className="fld">
                <label htmlFor="msg">
                  Tell us your concern in detail *
                </label>
                <textarea id="msg" name="message" required rows={3} placeholder="How long, how it affects you, anything you have tried before" />
              </div>
              <div className="fld" style={{ maxWidth: "360px" }}>
                <label htmlFor="cb">
                  Preferred callback time
                </label>
                <select id="cb" name="callbackTime" defaultValue="">
                  <option value="">Any time</option>
                  <option>Morning (9am – 12pm)</option>
                  <option>Afternoon (12pm – 4pm)</option>
                  <option>Evening (4pm – 8pm)</option>
                </select>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <span className="fl" id="gl">
                  Gender *
                </span>
                <div data-chips="gender" data-on="background:#14110F;color:#F4F0EA;border-color:#14110F" data-off="background:transparent;color:#14110F;border-color:#B8AC9D" role="group" aria-labelledby="gl" style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                  <button type="button" className="pill" data-chip="Female" aria-pressed="true" style={{ background: "rgb(20, 17, 15)", color: "rgb(244, 240, 234)", borderColor: "rgb(20, 17, 15)" }}>
                    <span className="sc-interp">
                      Female
                    </span>
                  </button>
                  <button type="button" className="pill" data-chip="Male" aria-pressed="false" style={{ background: "transparent", color: "rgb(20, 17, 15)", borderColor: "rgb(184, 172, 157)" }}>
                    <span className="sc-interp">
                      Male
                    </span>
                  </button>
                  <button type="button" className="pill" data-chip="Prefer not to say" aria-pressed="false" style={{ background: "transparent", color: "rgb(20, 17, 15)", borderColor: "rgb(184, 172, 157)" }}>
                    <span className="sc-interp">
                      Prefer not to say
                    </span>
                  </button>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <span className="fl" id="al">
                  Age range *
                </span>
                <div data-chips="age" data-on="background:#14110F;color:#F4F0EA;border-color:#14110F" data-off="background:transparent;color:#14110F;border-color:#B8AC9D" role="group" aria-labelledby="al" style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                  <button type="button" className="pill" data-chip="18–25" aria-pressed="false" style={{ background: "transparent", color: "rgb(20, 17, 15)", borderColor: "rgb(184, 172, 157)" }}>
                    <span className="sc-interp">
                      18–25
                    </span>
                  </button>
                  <button type="button" className="pill" data-chip="26–35" aria-pressed="true" style={{ background: "rgb(20, 17, 15)", color: "rgb(244, 240, 234)", borderColor: "rgb(20, 17, 15)" }}>
                    <span className="sc-interp">
                      26–35
                    </span>
                  </button>
                  <button type="button" className="pill" data-chip="36–45" aria-pressed="false" style={{ background: "transparent", color: "rgb(20, 17, 15)", borderColor: "rgb(184, 172, 157)" }}>
                    <span className="sc-interp">
                      36–45
                    </span>
                  </button>
                  <button type="button" className="pill" data-chip="45+" aria-pressed="false" style={{ background: "transparent", color: "rgb(20, 17, 15)", borderColor: "rgb(184, 172, 157)" }}>
                    <span className="sc-interp">
                      45+
                    </span>
                  </button>
                </div>
              </div>
              <p data-form-error role="alert" className="bd" style={{ fontSize: "15px", color: "#C62828", margin: 0 }} />
              <div>
                <button type="submit" className="btn dk">
                  {"Request consultation "}
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </button>
              </div>
            </div>
            <aside style={{ flex: "1 1 200px", minWidth: "0px", borderLeft: "1px solid rgb(207, 196, 182)", paddingLeft: "28px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "16px" }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="#14110F" aria-hidden="true">
                <path d="M4 18v-6c0-4 2-6 5-7l1 2c-2 1-3 2-3 4h3v7H4zm10 0v-6c0-4 2-6 5-7l1 2c-2 1-3 2-3 4h3v7h-6z" />
              </svg>
              <p className="dsp" style={{ fontSize: "24px", lineHeight: "1.2", textTransform: "none", fontStyle: "italic" }}>
                Every transformation begins with a conversation.
              </p>
            </aside>
          </div>
        </form>
      </section>
      <section className="ph t2" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "36px 56px", padding: "80px 5vw", backgroundColor: "rgb(216, 202, 184)" }}>
        <h2 className="dsp" style={{ flex: "1 1 260px", maxWidth: "360px", fontSize: "clamp(30px, 3.4vw, 46px)" }}>
          What happens after you book?
        </h2>
        <div style={{ position: "relative", flex: "3 1 560px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(200px, 100%), 1fr))", gap: "32px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", paddingLeft: "24px", borderLeft: "1px solid rgb(138, 125, 112)" }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#14110F" strokeWidth="1.2" aria-hidden="true">
              <rect x="4" y="5" width="16" height="15" rx="2" />
              <path d="M4 10h16M8 3v4M16 3v4" />
            </svg>
            <p className="lbl">
              We confirm
            </p>
            <p className="bd" style={{ fontSize: "16px" }}>
              Our team will get in touch to confirm your slot.
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", paddingLeft: "24px", borderLeft: "1px solid rgb(138, 125, 112)" }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#14110F" strokeWidth="1.2" aria-hidden="true">
              <path d="M4 5h16v11H9l-5 4z" />
              <path d="M8 9h8M8 12h5" />
            </svg>
            <p className="lbl">
              Expert consultation
            </p>
            <p className="bd" style={{ fontSize: "16px" }}>
              A detailed discussion with our specialist to understand your concerns and goals.
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", paddingLeft: "24px", borderLeft: "1px solid rgb(138, 125, 112)" }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#14110F" strokeWidth="1.2" aria-hidden="true">
              <rect x="5" y="3" width="14" height="18" rx="2" />
              <path d="M9 8h6M9 12h6M9 16h3" />
            </svg>
            <p className="lbl">
              Personalised plan
            </p>
            <p className="bd" style={{ fontSize: "16px" }}>
              Receive a curated, science-backed treatment plan designed for you — with complete guidance and transparency.
            </p>
          </div>
        </div>
      </section>
      <section style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", gap: "40px", padding: "72px 0px 72px 5vw", background: "rgb(242, 238, 232)" }}>
        <div style={{ flex: "1 1 280px", maxWidth: "380px", display: "flex", flexDirection: "column", gap: "20px", justifyContent: "center" }}>
          <p className="eb">
            Why book with us
          </p>
          <h2 className="dsp" style={{ fontSize: "clamp(32px, 3.8vw, 52px)" }}>
            A consultation designed around you
          </h2>
        </div>
        <ul style={{ flex: "1.4 1 360px", listStyle: "none", margin: "0px", padding: "0px 0px 0px 40px", borderLeft: "1px solid rgb(207, 196, 182)", display: "flex", flexDirection: "column", justifyContent: "center", gap: "26px" }}>
          <li style={{ display: "flex", gap: "18px", alignItems: "flex-start" }}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#14110F" strokeWidth="1.2" aria-hidden="true">
              <path d="M7 4h10l4 5-9 11L3 9z" />
              <path d="M3 9h18" />
            </svg>
            <div>
              <p className="lbl">
                Expert guidance
              </p>
              <p className="bd" style={{ fontSize: "16px" }}>
                One-on-one with our specialist
              </p>
            </div>
          </li>
          <li style={{ display: "flex", gap: "18px", alignItems: "flex-start" }}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#14110F" strokeWidth="1.2" aria-hidden="true">
              <circle cx="12" cy="12" r="2.500" />
              <circle cx="12" cy="4.500" r="1.800" />
              <circle cx="5" cy="16.500" r="1.800" />
              <circle cx="19" cy="16.500" r="1.800" />
            </svg>
            <div>
              <p className="lbl">
                Personalised assessment
              </p>
              <p className="bd" style={{ fontSize: "16px" }}>
                Based on your unique biology
              </p>
            </div>
          </li>
          <li style={{ display: "flex", gap: "18px", alignItems: "flex-start" }}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#14110F" strokeWidth="1.2" aria-hidden="true">
              <path d="M5 20c0-9 6-14 15-15 0 9-5 15-15 15zM5 20l8-8" />
            </svg>
            <div>
              <p className="lbl">
                Non-invasive solutions
              </p>
              <p className="bd" style={{ fontSize: "16px" }}>
                Safe, effective and advanced
              </p>
            </div>
          </li>
          <li style={{ display: "flex", gap: "18px", alignItems: "flex-start" }}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#14110F" strokeWidth="1.2" aria-hidden="true">
              <path d="M12 20s-8-5-8-11a4.500 4.500 0 0 1 8-2.800A4.500 4.500 0 0 1 20 9c0 6-8 11-8 11z" />
            </svg>
            <div>
              <p className="lbl">
                Complete transparency
              </p>
              <p className="bd" style={{ fontSize: "16px" }}>
                Clear guidance on process, timeline and costs
              </p>
            </div>
          </li>
        </ul>
        <div className="ph t3" style={{ flex: "1 1 280px", maxWidth: "420px", minHeight: "340px", borderRadius: "0px 0px 0px 160px" }}>
          <img className="im" src="/v2/images/book-17.jpg" alt="Black and white study of a shoulder in soft light" style={{ filter: "brightness(0.7)" }} />
          <div style={{ position: "absolute", right: "28px", top: "50%", display: "flex", flexDirection: "column", gap: "10px", alignItems: "flex-end" }}>
            <span className="lbl" style={{ color: "rgb(244, 240, 234)" }}>
              Science
            </span>
            <span className="lbl" style={{ color: "rgb(244, 240, 234)" }}>
              Artistry
            </span>
            <span className="lbl" style={{ color: "rgb(244, 240, 234)" }}>
              Wellness
            </span>
            <span className="lbl" style={{ color: "rgb(244, 240, 234)" }}>
              You
            </span>
          </div>
        </div>
      </section>
      <section style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "40px", padding: "72px 5vw", background: "rgb(20, 17, 15)" }}>
        <div style={{ flex: "1 1 280px", maxWidth: "340px", display: "flex", flexDirection: "column", gap: "22px" }}>
          <p className="eb" style={{ color: "rgb(207, 196, 182)" }}>
            Consultation modes
          </p>
          <h2 className="dsp" style={{ fontSize: "clamp(32px, 3.8vw, 52px)", color: "rgb(244, 240, 234)" }}>
            Choose what works best for you
          </h2>
          <p className="bd" style={{ color: "rgb(217, 207, 194)" }}>
            Experience the same personalised care, whether online or in the comfort of your home.
          </p>
        </div>
        <div style={{ flex: "3 1 520px", minWidth: "0px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))", gap: "28px" }}>
          <article style={{ border: "1px solid rgb(74, 63, 55)", borderRadius: "200px 200px 12px 12px", overflow: "hidden", background: "rgb(30, 24, 20)", display: "flex", flexDirection: "column" }}>
            <div className="ph t4" style={{ aspectRatio: "16 / 9", backgroundColor: "rgb(201, 164, 127)" }}>
              <img className="im" src="/v2/images/book-15.jpg" alt="Laptop on a marble table in warm light" />
            </div>
            <div style={{ padding: "22px 26px 26px", display: "flex", flexDirection: "column", gap: "12px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px" }}>
                <div>
                  <h3 className="dsp" style={{ fontSize: "20px", color: "rgb(244, 240, 234)" }}>
                    Online consultation
                  </h3>
                  <p className="bd" style={{ fontSize: "15px", color: "rgb(207, 196, 182)" }}>
                    From the comfort of your home
                  </p>
                </div>
                <Link className="circ" href="/v2/book-consultation" aria-label="Choose online consultation" style={{ borderColor: "rgb(244, 240, 234)", color: "rgb(244, 240, 234)" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </Link>
              </div>
              <ul className="bd" style={{ listStyle: "none", margin: "0px", padding: "0px", fontSize: "15px", color: "rgb(228, 219, 207)", display: "flex", flexDirection: "column", gap: "6px" }}>
                <li>
                  ✓ Video consultation with your specialist
                </li>
                <li>
                  ✓ Detailed discussion of your concerns
                </li>
                <li>
                  ✓ Personalised treatment recommendations
                </li>
              </ul>
            </div>
          </article>
          <article style={{ border: "1px solid rgb(74, 63, 55)", borderRadius: "200px 200px 12px 12px", overflow: "hidden", background: "rgb(30, 24, 20)", display: "flex", flexDirection: "column" }}>
            <div className="ph t2" style={{ aspectRatio: "16 / 9", backgroundColor: "rgb(205, 187, 166)" }}>
              <img className="im" src="/v2/images/book-18.jpg" alt="Sofa and curtains in a private living room" />
            </div>
            <div style={{ padding: "22px 26px 26px", display: "flex", flexDirection: "column", gap: "12px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px" }}>
                <div>
                  <h3 className="dsp" style={{ fontSize: "20px", color: "rgb(244, 240, 234)" }}>
                    At-home consultation
                  </h3>
                  <p className="bd" style={{ fontSize: "15px", color: "rgb(207, 196, 182)" }}>
                    For a more private experience
                  </p>
                </div>
                <Link className="circ" href="/v2/book-consultation" aria-label="Choose at-home consultation" style={{ borderColor: "rgb(244, 240, 234)", color: "rgb(244, 240, 234)" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </Link>
              </div>
              <ul className="bd" style={{ listStyle: "none", margin: "0px", padding: "0px", fontSize: "15px", color: "rgb(228, 219, 207)", display: "flex", flexDirection: "column", gap: "6px" }}>
                <li>
                  ✓ Specialist visits your home
                </li>
                <li>
                  ✓ Personalised assessment in your space
                </li>
                <li>
                  ✓ Discreet and luxurious experience
                </li>
              </ul>
            </div>
          </article>
        </div>
      </section>
      <section style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", background: "rgb(242, 238, 232)" }}>
        <div className="ph t4" style={{ flex: "1.4 1 480px", minHeight: "440px" }}>
          <img className="im" src="/v2/images/book-16.jpg" alt="Stone arch with an olive tree, lake and mountains" />
          <span aria-hidden="true" style={{ position: "absolute", left: "5vw", bottom: "70px", fontFamily: "var(--v2-script), cursive", fontSize: "48px", lineHeight: "0.95", color: "rgb(20, 17, 15)", width: "170px", transform: "rotate(-8deg)" }}>
            Your Transformation Awaits
          </span>
        </div>
        <div style={{ flex: "1 1 380px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "24px", padding: "64px 5vw" }}>
          <p className="eb">
            Ready to begin?
          </p>
          <h2 className="dsp" style={{ fontSize: "clamp(28px, 3.2vw, 44px)" }}>
            Let’s design your personalised journey to radiant, healthier skin.
          </h2>
          <div>
            <a className="btn ol" href="#top">
              {"Book your consultation "}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
