import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CONCERNS } from "@/lib/concerns";
import { V2_CONCERNS, V2_GROUPS } from "@/lib/v2/concern-meta";
import { getConcernDetail } from "@/lib/v2/concern-data";
import OfferBadge, { formatLakh } from "@/components/OfferBadge";
import "./styles.css";

// DB-backed: refresh at most every 5 minutes so admin edits show without a redeploy
export const revalidate = 300;

// Concern detail — ported from design treatments-acne.html, generalised to every concern.
// Sections render only when there is real data behind them (no design placeholders on screen).

type Params = { params: Promise<{ concern: string }> };

export function generateStaticParams() {
  return Object.keys(V2_CONCERNS).map((concern) => ({ concern }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { concern } = await params;
  const m = V2_CONCERNS[concern];
  if (!m) return {};
  return { title: { absolute: `${m.name.replace(/^./, (c) => c.toUpperCase())} | Skins by Srishti` }, description: m.blurb };
}

const ArrowR = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

// The client's own journey copy (SEO brief §1, "How Your Treatment Journey Works")
const JOURNEY = [
  { when: "Step 01", title: "Consultation", text: "Tell us what you want help with — your concern, history and goals." },
  { when: "Step 02", title: "Assessment", text: "Your concern, treatment history and relevant health information are reviewed." },
  { when: "Step 03", title: "Personalised plan", text: "A suitable treatment or combination is recommended for you." },
  { when: "Ongoing", title: "Treatment & review", text: "Sessions at home, with your response reviewed and the protocol adjusted." },
];

// Design copy for the acne page's "Is this for you?" section
const ACNE_TYPES = [
  ["Active breakouts", "Inflamed papules and pustules that come and go."],
  ["Hormonal acne", "Jawline and chin flare-ups linked to cycles or PCOD."],
  ["Blackheads & whiteheads", "Congested pores and uneven texture."],
  ["Body acne", "Breakouts on the back, chest and shoulders."],
  ["Post-acne marks", "Dark spots left behind once breakouts settle."],
];

export default async function ConcernPage({ params }: Params) {
  const { concern: id } = await params;
  const meta = V2_CONCERNS[id];
  const detail = meta ? await getConcernDetail(id) : null;
  if (!meta || !detail) notFound();
  const { concern, service, price } = detail;

  const ids = Object.keys(V2_CONCERNS);
  const number = String(ids.indexOf(id) + 1).padStart(2, "0");
  const groupLabel = V2_GROUPS.find((g) => g.id === meta.group)?.label ?? "";
  const bookHref = (area?: string) =>
    `/v2/book-consultation?${new URLSearchParams({ concern: id, ...(area ? { area } : {}) })}`;

  const sessions = [...new Set((service?.variants ?? []).map((v) => v.sessions).filter(Boolean))].sort((a, b) => a! - b!);
  const stats = [
    { label: "Sessions", value: sessions.length ? sessions.join(" · ") : service?.treatmentProtocol?.recommendedProgram },
    { label: "Per session", value: service?.treatmentProtocol?.duration || service?.duration },
    { label: "Downtime", value: service?.treatmentProtocol?.downtime },
    { label: "Where", value: "At home" },
  ].filter((s) => s.value);

  const investment = concern.priceText
    ?? (price ? (price >= 1000000 ? `From ${formatLakh(price)}` : `From ₹${price.toLocaleString("en-IN")}`) : "Shared after consultation");
  const aftercare = (service?.afterTreatment ?? []).slice(0, 4);
  const faqs = service?.faqs ?? [];
  const related = ids.filter((x) => x !== id && V2_CONCERNS[x].group === meta.group).concat(ids.filter((x) => x !== id && V2_CONCERNS[x].group !== meta.group)).slice(0, 3);
  const isBestSeller = Object.values(CONCERNS).flat().some((c) => c.id === id && c.bestSeller);

  return (
    <main className="pg-treatments-acne">
      <nav aria-label="Breadcrumb" style={{ padding: "0px 5vw 8px" }}>
        <ol style={{ listStyle: "none", margin: "0px", padding: "0px", display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center" }}>
          <li><Link className="lbl" href="/v2/treatments" style={{ color: "rgb(107, 93, 81)" }}>Treatments</Link></li>
          <li className="lbl" aria-hidden="true" style={{ color: "rgb(156, 142, 128)" }}>/</li>
          <li><Link className="lbl" href={`/v2/treatments?cat=${meta.group}`} style={{ color: "rgb(107, 93, 81)" }}>{groupLabel}</Link></li>
          <li className="lbl" aria-hidden="true" style={{ color: "rgb(156, 142, 128)" }}>/</li>
          <li className="lbl" aria-current="page">{meta.name}</li>
        </ol>
      </nav>

      {/* Hero */}
      <section className="sk-mflush" style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", gap: "40px", padding: "0px 0px 0px 5vw", minHeight: "680px" }}>
        <div className="sk-mpad" style={{ flex: "1 1 440px", minWidth: "0px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "28px", padding: "40px 0px" }}>
          <p className="eb">{groupLabel} · Program {number}</p>
          <h1 className="dsp" style={{ fontSize: meta.name.length > 16 ? "clamp(40px, 5vw, 76px)" : "clamp(56px, 7vw, 110px)" }}>{meta.name}</h1>
          {(meta.sub || concern.treatment) && (
            <p className="dsp" style={{ fontSize: "20px", letterSpacing: "0.04em", color: "rgb(74, 63, 55)" }}>
              {[meta.sub, concern.treatment].filter(Boolean).join(" · ")}
            </p>
          )}
          <p className="bd" style={{ maxWidth: "440px" }}>{meta.blurb}</p>
          {(isBestSeller || service?.offerLabel) && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              {isBestSeller && <span className="v2-best" style={{ position: "static" }}>Best seller</span>}
              {service?.offerLabel && <OfferBadge label={service.offerLabel} />}
            </div>
          )}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
            <Link className="btn dk" href={bookHref()}>Customised plan <ArrowR /></Link>
            {concern.serviceSlug && (
              <Link className="btn ol" href={`/services/${Object.keys(CONCERNS).find((k) => CONCERNS[k].some((c) => c.id === id))}/${concern.serviceSlug}`}>Treatment details</Link>
            )}
            <Link className="btn ol" href="/v2/contact">Ask a question</Link>
          </div>
          {stats.length > 0 && (
            <dl className="sk-m2" style={{ display: "grid", gridTemplateColumns: `repeat(${stats.length}, minmax(0px, 1fr))`, gap: "20px", margin: "16px 0px 0px", paddingTop: "22px", borderTop: "1px solid rgb(207, 196, 182)", maxWidth: "580px" }}>
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="lbl" style={{ color: "rgb(107, 93, 81)" }}>{s.label}</dt>
                  <dd className="dsp" style={{ margin: "6px 0px 0px", fontSize: "22px" }}>{s.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
        <div className={`ph ${meta.tone} m-round`} style={{ flex: "1 1 520px", minWidth: "0px", minHeight: "640px", borderRadius: "260px 0px 0px" }}>
          <img className="im" src={meta.image} alt="" style={{ objectPosition: "50% 40%" }} />
        </div>
      </section>

      {/* Area of concern (spec §3/§4) — each area books straight into the lead form */}
      {concern.areas && (
        <section style={{ display: "flex", flexWrap: "wrap", gap: "56px", padding: "96px 5vw 0px" }}>
          <div style={{ flex: "1 1 300px", maxWidth: "420px", display: "flex", flexDirection: "column", gap: "22px" }}>
            <p className="eb">Area of concern</p>
            <h2 className="dsp" style={{ fontSize: "clamp(32px, 3.6vw, 50px)" }}>Where would you like to start?</h2>
          </div>
          <div style={{ flex: "2 1 560px", minWidth: "0px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: "0px 40px" }}>
            {concern.areas.map((a) => (
              <Link key={a} href={bookHref(a)} style={{ padding: "22px 0px", borderTop: "1px solid rgb(20, 17, 15)", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px" }}>
                <span className="dsp" style={{ fontSize: "20px" }}>{a}</span>
                <span className="circ" aria-hidden="true" style={{ width: "40px", height: "40px" }}><ArrowR size={14} /></span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {id === "acne" && (
        <section style={{ display: "flex", flexWrap: "wrap", gap: "56px", padding: "110px 5vw 96px" }}>
          <div style={{ flex: "1 1 300px", maxWidth: "420px", display: "flex", flexDirection: "column", gap: "22px" }}>
            <p className="eb">Is this for you?</p>
            <h2 className="dsp" style={{ fontSize: "clamp(32px, 3.6vw, 50px)" }}>Every kind of acne, understood</h2>
            <p className="bd">Acne looks different on everyone. Your protocol depends on which type you have — and why.</p>
          </div>
          <div style={{ flex: "2 1 560px", minWidth: "0px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: "0px 40px" }}>
            {ACNE_TYPES.map(([t, d]) => (
              <div key={t} style={{ padding: "22px 0px", borderTop: "1px solid rgb(20, 17, 15)", display: "flex", flexDirection: "column", gap: "8px" }}>
                <h3 className="dsp" style={{ fontSize: "20px" }}>{t}</h3>
                <p className="bd" style={{ fontSize: "17px" }}>{d}</p>
              </div>
            ))}
            <div style={{ padding: "22px 0px", borderTop: "1px solid rgb(20, 17, 15)", display: "flex", flexDirection: "column", gap: "8px" }}>
              <h3 className="dsp" style={{ fontSize: "20px" }}>Pitted scars?</h3>
              <p className="bd" style={{ fontSize: "17px" }}>
                {"See our "}
                <Link href="/v2/treatments/acne-scars" style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}>acne scars program</Link>.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Journey */}
      <section style={{ background: "rgb(20, 17, 15)", padding: "100px 5vw", display: "flex", flexDirection: "column", gap: "56px", marginTop: concern.areas && id !== "acne" ? "96px" : undefined }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "24px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "640px" }}>
            <p className="eb" style={{ color: "rgb(205, 185, 162)" }}>Your program</p>
            <h2 className="dsp" style={{ fontSize: "clamp(34px, 4vw, 56px)", color: "rgb(244, 240, 234)" }}>How your plan unfolds</h2>
          </div>
          <p className="bd" style={{ maxWidth: "380px", color: "rgb(217, 207, 195)" }}>Each stage is adjusted to how you respond — progress is reviewed at every visit.</p>
        </div>
        <ol style={{ listStyle: "none", margin: "0px", padding: "0px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: "2px", background: "rgb(42, 35, 31)" }}>
          {JOURNEY.map((s, i) => (
            <li key={s.title} style={{ background: "rgb(20, 17, 15)", padding: i === 0 ? "32px 28px 32px 0px" : "32px 28px", display: "flex", flexDirection: "column", gap: "14px" }}>
              <span className="lbl" style={{ color: "rgb(168, 153, 139)" }}>{s.when}</span>
              <h3 className="dsp" style={{ fontSize: "24px", color: "rgb(244, 240, 234)" }}>{s.title}</h3>
              <p className="bd" style={{ fontSize: "17px", color: "rgb(217, 207, 195)" }}>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Setting + investment */}
      <section style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", gap: "56px", padding: "110px 5vw" }}>
        <div style={{ flex: "1.2 1 520px", minWidth: "0px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "20px" }}>
          <p className="eb">At-home aesthetics</p>
          <h2 className="dsp" style={{ fontSize: "clamp(32px, 3.6vw, 50px)" }}>Your plan, in your own space</h2>
          <p className="bd" style={{ maxWidth: "520px" }}>Selected treatments are delivered at home across Delhi, Gurgaon, Noida, Ghaziabad and Faridabad. Availability can depend on the treatment and location.</p>
        </div>
        <div style={{ flex: "1 1 380px", minWidth: "0px", background: "rgb(232, 225, 216)", padding: "40px", display: "flex", flexDirection: "column", gap: "24px" }}>
          <h3 className="dsp" style={{ fontSize: "28px" }}>At-home luxury</h3>
          <ul style={{ listStyle: "none", margin: "0px", padding: "0px", display: "flex", flexDirection: "column" }}>
            {["Specialist visits at a time that suits you", "All equipment brought to you", "One practitioner from assessment to review", "Progress reviewed at every visit"].map((t) => (
              <li key={t} style={{ display: "flex", gap: "14px", alignItems: "flex-start", padding: "14px 0px", borderTop: "1px solid rgb(207, 196, 182)" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#14110F" strokeWidth="1.5" aria-hidden="true" style={{ marginTop: "4px", flex: "0 0 auto" }}><path d="M5 12l5 5L20 7" /></svg>
                <span className="bd" style={{ fontSize: "17px" }}>{t}</span>
              </li>
            ))}
          </ul>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "16px", paddingTop: "20px", borderTop: "1px solid rgb(20, 17, 15)" }}>
            <div>
              <p className="lbl" style={{ color: "rgb(107, 93, 81)" }}>{price && !concern.priceText ? "Treatment starts from" : "Investment"}</p>
              <p className="dsp" style={{ fontSize: "24px", marginTop: "4px" }}>{investment}</p>
            </div>
            <Link className="btn dk" href={bookHref()}>Customised plan</Link>
          </div>
        </div>
      </section>

      {aftercare.length > 0 && (
        <section style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "56px", padding: "0px 5vw 110px 0px" }}>
          <div className="ph t2" style={{ flex: "1 1 420px", minWidth: "0px", minHeight: "480px", borderRadius: "0px 240px 240px 0px" }}>
            <img className="im" src="/v2/images/home-09.jpg" alt="Linen curtain beside a window with a mountain view" />
          </div>
          <div className="sk-mpad" style={{ flex: "1 1 440px", minWidth: "0px", display: "flex", flexDirection: "column", gap: "24px", paddingLeft: "5vw" }}>
            <p className="eb">Between sessions</p>
            <h2 className="dsp" style={{ fontSize: "clamp(32px, 3.6vw, 50px)" }}>Aftercare that protects your progress</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0px, 1fr))", gap: "28px 32px", marginTop: "8px" }}>
              {aftercare.map((t, i) => (
                <div key={t} style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <p className="lbl" style={{ color: "rgb(107, 93, 81)" }}>{String(i + 1).padStart(2, "0")}</p>
                  <p className="bd" style={{ fontSize: "17px" }}>{t}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {faqs.length > 0 && (
        <section style={{ display: "flex", flexWrap: "wrap", gap: "56px", padding: "100px 5vw", background: "rgb(232, 225, 216)" }}>
          <div style={{ flex: "1 1 300px", maxWidth: "420px", display: "flex", flexDirection: "column", gap: "22px" }}>
            <p className="eb">{meta.name} FAQs</p>
            <h2 className="dsp" style={{ fontSize: "clamp(32px, 3.6vw, 50px)" }}>Good questions, honest answers</h2>
            <div><Link className="btn ol" href="/v2/contact">Ask something else</Link></div>
          </div>
          <div style={{ flex: "2 1 520px", minWidth: "0px", borderBottom: "1px solid rgb(191, 178, 163)" }}>
            {faqs.map((f, i) => (
              <details key={f.question} className="faq" open={i === 0} style={{ borderTop: "1px solid rgb(191, 178, 163)" }}>
                <summary className="faq-q">
                  <span className="dsp" style={{ fontSize: "20px", lineHeight: "1.25" }}>{f.question}</span>
                  <span className="circ" aria-hidden="true" style={{ width: "40px", height: "40px" }}>
                    <svg className="faq-minus" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M5 12h14" /></svg>
                    <svg className="faq-plus" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M5 12h14M12 5v14" /></svg>
                  </span>
                </summary>
                <p className="bd" style={{ padding: "0px 64px 28px 0px", maxWidth: "720px" }}>{f.answer}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      {/* Related */}
      <section style={{ padding: "110px 5vw", display: "flex", flexDirection: "column", gap: "48px" }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "24px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <p className="eb">Often paired with</p>
            <h2 className="dsp" style={{ fontSize: "clamp(32px, 3.6vw, 50px)" }}>Related treatments</h2>
          </div>
          <Link className="btn ol" href="/v2/treatments">All treatments</Link>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))", gap: "32px" }}>
          {related.map((r) => {
            const rm = V2_CONCERNS[r];
            return (
              <article key={r} style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
                <div className={`ph ${rm.tone} arch`} style={{ aspectRatio: "3 / 3.6" }}><img className="im" src={rm.image} alt="" /></div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px", borderTop: "1px solid rgb(207, 196, 182)", paddingTop: "18px" }}>
                  <div>
                    <p className="lbl" style={{ color: "rgb(107, 93, 81)" }}>
                      {String(ids.indexOf(r) + 1).padStart(2, "0")} · {V2_GROUPS.find((g) => g.id === rm.group)?.label}
                    </p>
                    <h3 className="dsp" style={{ fontSize: "22px", margin: "6px 0px 8px" }}>{rm.name}</h3>
                    <p className="bd" style={{ fontSize: "16px" }}>{rm.blurb}</p>
                  </div>
                  <Link className="circ" href={`/v2/treatments/${r}`} aria-label={`View ${rm.name}`}><ArrowR /></Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", background: "rgb(205, 185, 162)" }}>
        <div style={{ flex: "1 1 420px", minWidth: "0px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "24px", padding: "80px 5vw" }}>
          <p className="eb" style={{ color: "rgb(42, 33, 27)" }}>It starts with a conversation</p>
          <h2 className="dsp" style={{ fontSize: "clamp(36px, 4.6vw, 66px)" }}>Let’s design your plan</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
            <Link className="btn dk" href={bookHref()}>Customised plan <ArrowR /></Link>
            <Link className="btn ol" href="/v2/contact">Talk to us first</Link>
          </div>
        </div>
        <div className="ph t4 m-round" style={{ flex: "1.3 1 520px", minWidth: "0px", minHeight: "480px", borderRadius: "260px 0px 0px" }}>
          <img className="im" src="/v2/images/home-12.jpg" alt="A woman in warm light beside white flowers" />
        </div>
      </section>
    </main>
  );
}
