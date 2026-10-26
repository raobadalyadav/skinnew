import type { Metadata } from "next";
import Link from "next/link";
import "./styles.css";

// Ported from design contact.html
export const metadata: Metadata = {
  title: { absolute: "Contact | Skins by Srishti" },
  description: "WhatsApp, call or email Skins by Srishti. At-home visits across Delhi NCR.",
};

export default function ContactPage() {
  return (
    <main className="pg-contact">
      <section className="sk-mflush" style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", gap: "40px", padding: "0px 0px 0px 5vw", minHeight: "560px" }}>
        <div className="sk-mpad" style={{ flex: "1 1 440px", minWidth: "0px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "26px", padding: "40px 0px" }}>
          <p className="eb">
            Get in touch
          </p>
          <h1 className="dsp" style={{ fontSize: "clamp(48px, 6vw, 92px)" }}>
            Let’s talk about you
          </h1>
          <p className="bd" style={{ maxWidth: "440px" }}>
            A question about a treatment, a home visit or your first consultation — we’re here, and we reply personally.
          </p>
        </div>
        <div className="ph t4 m-round" style={{ flex: "1 1 520px", minWidth: "0px", minHeight: "520px", borderRadius: "260px 0px 0px" }}>
          <img className="im" src="/v2/images/founder-22.jpg" alt="A woman seated in white beneath stone arches by a lake" />
        </div>
      </section>
      <section style={{ padding: "72px 5vw 0px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: "16px" }}>
          <a className="ccard" href="https://wa.me/919773579126">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#14110F" strokeWidth="1.3" aria-hidden="true">
              <path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z" />
              <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8c-.9-.4-1.6-1.1-2-2l.8-1-1-2z" />
            </svg>
            <p className="lbl" style={{ color: "rgb(107, 93, 81)" }}>
              Fastest
            </p>
            <h2 className="dsp" style={{ fontSize: "24px" }}>
              WhatsApp
            </h2>
            <p className="bd" style={{ fontSize: "17px", marginTop: "auto" }}>
              +91 97735 79126
            </p>
          </a>
          <a className="ccard" href="tel:+919773579126">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#14110F" strokeWidth="1.3" aria-hidden="true">
              <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z" />
            </svg>
            <p className="lbl" style={{ color: "rgb(107, 93, 81)" }}>
              Speak to the team
            </p>
            <h2 className="dsp" style={{ fontSize: "24px" }}>
              Call us
            </h2>
            <p className="bd" style={{ fontSize: "17px", marginTop: "auto" }}>
              +91 97735 79126
            </p>
          </a>
          <a className="ccard" href="mailto:info@skinsbysrishti.com">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#14110F" strokeWidth="1.3" aria-hidden="true">
              <rect x="3" y="5" width="18" height="14" rx="1.5" />
              <path d="M3.5 6l8.5 7 8.5-7" />
            </svg>
            <p className="lbl" style={{ color: "rgb(107, 93, 81)" }}>
              For detailed queries
            </p>
            <h2 className="dsp" style={{ fontSize: "24px" }}>
              Email
            </h2>
            <p className="bd" style={{ fontSize: "17px", marginTop: "auto" }}>
              info@skinsbysrishti.com
            </p>
          </a>
          <a className="ccard" href="https://www.instagram.com/skinsbysrishti/">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#14110F" strokeWidth="1.3" aria-hidden="true">
              <rect x="4" y="4" width="16" height="16" rx="4.5" />
              <circle cx="12" cy="12" r="3.6" />
              <circle cx="16.8" cy="7.2" r=".6" fill="#14110F" />
            </svg>
            <p className="lbl" style={{ color: "rgb(107, 93, 81)" }}>
              Daily skin notes
            </p>
            <h2 className="dsp" style={{ fontSize: "24px" }}>
              Instagram
            </h2>
            <p className="bd" style={{ fontSize: "17px", marginTop: "auto" }}>
              @skinsbysrishti
            </p>
          </a>
        </div>
      </section>
      <section style={{ display: "flex", flexWrap: "wrap", gap: "56px", padding: "96px 5vw 110px" }}>
        <div style={{ flex: "1.2 1 520px", minWidth: "0px", display: "flex", flexDirection: "column", gap: "28px" }}>
          <p className="eb">
            Send a message
          </p>
          <h2 className="dsp" style={{ fontSize: "clamp(32px, 3.6vw, 50px)" }}>
            Quick enquiry
          </h2>
          <div data-form-wrap="" style={{ display: "block" }}>
            <form data-wa-form="contact" style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
              <fieldset style={{ border: "0px", margin: "0px", padding: "0px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <legend className="lbl" style={{ marginBottom: "12px" }}>
                  I’m asking about
                </legend>
                <div data-chips="topic" data-on="background:#14110F;color:#F4F0EA;border-color:#14110F" data-off="" style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  <button type="button" className="chip" data-chip="A treatment" aria-pressed="true" style={{ background: "rgb(20, 17, 15)", color: "rgb(244, 240, 234)", borderColor: "rgb(20, 17, 15)" }}>
                    <span className="sc-interp">
                      A treatment
                    </span>
                  </button>
                  <button type="button" className="chip" data-chip="Home visit" aria-pressed="false">
                    <span className="sc-interp">
                      Home visit
                    </span>
                  </button>
                  <button type="button" className="chip" data-chip="Consultation" aria-pressed="false">
                    <span className="sc-interp">
                      Consultation
                    </span>
                  </button>
                  <button type="button" className="chip" data-chip="Pricing" aria-pressed="false">
                    <span className="sc-interp">
                      Pricing
                    </span>
                  </button>
                  <button type="button" className="chip" data-chip="Something else" aria-pressed="false">
                    <span className="sc-interp">
                      Something else
                    </span>
                  </button>
                </div>
              </fieldset>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: "28px 32px" }}>
                <div className="fld">
                  <label className="lbl" htmlFor="c-name">
                    Full name *
                  </label>
                  <input id="c-name" name="name" type="text" placeholder="Your full name" required />
                </div>
                <div className="fld">
                  <label className="lbl" htmlFor="c-phone">
                    Phone / WhatsApp *
                  </label>
                  <input id="c-phone" name="phone" type="tel" placeholder="+91" required />
                </div>
                <div className="fld">
                  <label className="lbl" htmlFor="c-email">
                    Email
                  </label>
                  <input id="c-email" name="email" type="email" placeholder="you@email.com" />
                </div>
                <div className="fld">
                  <label className="lbl" htmlFor="c-city">
                    City
                  </label>
                  <input id="c-city" name="city" type="text" placeholder="Your city" />
                </div>
              </div>
              <div className="fld">
                <label className="lbl" htmlFor="c-msg">
                  Your message
                </label>
                <textarea id="c-msg" name="message" rows={3} placeholder="Tell us a little about your concern" />
              </div>
              <p data-form-error role="alert" className="bd" style={{ fontSize: "15px", color: "#C62828", margin: 0 }} />
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "16px" }}>
                <p className="bd" style={{ fontSize: "15px", color: "rgb(107, 93, 81)", maxWidth: "340px" }}>
                  Your details stay private and are used only to reply to you.
                </p>
                <button type="submit" className="btn dk">
                  {"Send message "}
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </button>
              </div>
            </form>
          </div>
          <div data-sent-wrap="" style={{ display: "none" }}>
            <div role="status" style={{ background: "rgb(232, 225, 216)", padding: "48px", display: "flex", flexDirection: "column", gap: "20px", alignItems: "flex-start" }}>
              <span className="circ" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M5 12l5 5L20 7" />
                </svg>
              </span>
              <h3 className="dsp" style={{ fontSize: "30px" }}>
                Thank you — message received
              </h3>
              <p className="bd">
                We’ve received your message and will reply shortly. Ready to go further?
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                <Link className="btn dk" href="/v2/book-consultation">
                  Book a consultation
                </Link>
                <button type="button" className="btn ol" data-reset="">
                  Send another
                </button>
              </div>
            </div>
          </div>
        </div>
        <aside style={{ flex: "1 1 380px", minWidth: "0px", display: "flex", flexDirection: "column", gap: "28px" }}>
          <div className="ph t4" style={{ aspectRatio: "4 / 3" }}>
            <img className="im" src="/v2/images/home-09.jpg" alt="Linen curtain beside a window with a mountain view" />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div style={{ paddingBottom: "20px", borderBottom: "1px solid rgb(207, 196, 182)" }}>
              <p className="lbl" style={{ color: "rgb(107, 93, 81)" }}>
                Consultations
              </p>
              <p className="bd" style={{ marginTop: "6px" }}>
                Start online or by phone — before you commit to any treatment.
              </p>
            </div>
            <div>
              <p className="lbl" style={{ color: "rgb(107, 93, 81)" }}>
                At-home visits
              </p>
              <p className="bd" style={{ marginTop: "6px" }}>
                Delhi, Noida, Gurgaon, Ghaziabad and Faridabad.
              </p>
            </div>
          </div>
        </aside>
      </section>
      <section style={{ display: "flex", flexWrap: "wrap", gap: "56px", padding: "100px 5vw", background: "rgb(232, 225, 216)" }}>
        <div style={{ flex: "1 1 300px", maxWidth: "420px", display: "flex", flexDirection: "column", gap: "22px" }}>
          <p className="eb">
            Before you write
          </p>
          <h2 className="dsp" style={{ fontSize: "clamp(32px, 3.6vw, 50px)" }}>
            Booking & visits
          </h2>
        </div>
        <div style={{ flex: "2 1 520px", minWidth: "0px", borderBottom: "1px solid rgb(191, 178, 163)" }}>
          <details className="faq" open style={{ borderTop: "1px solid rgb(191, 178, 163)" }}>
            <summary className="faq-q">
              <span className="dsp" style={{ fontSize: "19px", lineHeight: "1.25" }}>
                <span className="sc-interp">
                  How do I book my first consultation?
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
            <p className="bd" style={{ padding: "0px 64px 26px 0px", maxWidth: "720px" }}>
              <span className="sc-interp">
                Use the Book a consultation form, or message us on WhatsApp. We’ll confirm a slot — online or at home.
              </span>
            </p>
          </details>
          <details className="faq" style={{ borderTop: "1px solid rgb(191, 178, 163)" }}>
            <summary className="faq-q">
              <span className="dsp" style={{ fontSize: "19px", lineHeight: "1.25" }}>
                <span className="sc-interp">
                  Which cities do you cover for home visits?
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
            <p className="bd" style={{ padding: "0px 64px 26px 0px", maxWidth: "720px" }}>
              <span className="sc-interp">
                We currently visit homes across Delhi, Noida, Gurgaon, Ghaziabad and Faridabad. Online consultations are available everywhere.
              </span>
            </p>
          </details>
        </div>
      </section>
    </main>
  );
}
