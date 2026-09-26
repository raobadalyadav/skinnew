"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock, Users, Sparkles } from "lucide-react";
import { useGender } from "@/context/GenderContext";
import { CONCERNS, type ConcernCard } from "@/lib/concerns";

// ─── Category metadata ────────────────────────────────────────────────────────
const CATEGORY_META: Record<string, {
  label: string;
  description: string;
}> = {
  "stem-cell-iv-drips": {
    label: "Stem Cell IV Drips",
    description: "Plant-based regenerative IV therapies for cellular renewal, anti-ageing, and whole-body wellness.",
  },
  "face": {
    label: "Face",
    description: "Choose your concern — we build a customised plan around your skin.",
  },
  "skin": {
    label: "Body",
    description: "Fat loss, pigmented areas and stretch marks — a customised plan for every body concern.",
  },
  "hair": {
    label: "Hair",
    description: "Hair loss, hair growth, or both — tell us your concern and we will design your plan.",
  },
  "fat-loss": {
    label: "Non-Invasive Fat Loss",
    description: "Non-surgical programmes for inch loss, weight loss and whole-body reversal.",
  },
};

const CATEGORY_SEO_CONTENT: Record<string, React.ReactNode> = {
  "face": (
    <>
      <h2>Non-Surgical Face Lifting, Performed at Home</h2>
      <p>What HIFU does: HIFU stands for High-Intensity Focused Ultrasound. It delivers focused ultrasound energy below the skin surface to the layer that surgeons tighten during a facelift, without breaking the skin. The energy creates controlled thermal points that prompt the body&apos;s own collagen response over the following weeks. There are no incisions, no needles and no general downtime.</p>
      
      <h3>What HIFU realistically achieves</h3>
      <p>Being straight about this matters, because the gap between expectation and outcome is where dissatisfaction comes from.</p>
      <p>HIFU is good for: mild to moderate laxity along the jawline, under the chin, on the neck and around the brow. Gradual tightening. Definition that has softened rather than collapsed.</p>
      <p>HIFU is not a substitute for surgery. If there is significant excess skin, a surgical lift will do something HIFU cannot. An honest consultation will tell you which category you are in before you spend anything.</p>

      <h3>Timeline</h3>
      <ul>
        <li>During treatment: 45 to 90 minutes depending on area. Most people feel brief warmth or prickling at each energy point</li>
        <li>Immediately after: Possible mild redness. You can return to normal activity the same day</li>
        <li>Weeks 2 to 4: Early tightening becomes noticeable</li>
        <li>Weeks 8 to 12: Peak collagen response. This is when results are assessed</li>
        <li>Ongoing: Results typically maintained for months, with maintenance depending on age and skin condition</li>
      </ul>
      <p>The delayed timeline is the most misunderstood part of HIFU. It is not an instant result, and anyone promising one is overselling.</p>

      <h3>How many sessions</h3>
      <p>Many people see meaningful change from a single session, with the full effect appearing at around three months. Others benefit from a second session. Your assessment will tell you which, and we will say so before you book a package rather than after.</p>

      <h3>What affects the cost</h3>
      <p>HIFU pricing in Delhi varies widely, and the variables are worth understanding before comparing quotes:</p>
      <ul>
        <li>Number of shots or lines delivered. This is the real unit of treatment. A quote without a shot count is not comparable to one with it.</li>
        <li>Area treated. Full face, face and neck, or a single zone such as the jawline.</li>
        <li>Device used. Different platforms have different depth cartridges and energy delivery.</li>
        <li>Operator experience. Placement and depth selection determine the result more than the device brand does.</li>
      </ul>
      <p>Ask any provider for the shot count and the treatment areas in writing. That single question makes quotes comparable. Request a consultation and we will give you both.</p>

      <h3>Combining treatments</h3>
      <p>HIFU works on structure and laxity. It does not address surface texture, tone or pigmentation. Those respond to carbon laser and Nd:YAG toning, which are often sequenced alongside HIFU in an anti-ageing protocol. We will explain the order and the intervals at consultation.</p>

      <h3>FAQs</h3>
      <h4>Is HIFU painful?</h4>
      <p>Most people describe brief heat or a prickling sensation at each energy point rather than pain, with deeper cartridges felt more than superficial ones. It is generally well tolerated without anaesthetic, and the sensation stops the moment the treatment does.</p>
      
      <h4>How soon will I see HIFU results?</h4>
      <p>Early tightening is often visible from two to four weeks. The full effect appears at around eight to twelve weeks, once the collagen response has completed. Anyone promising a same-day facelift result from HIFU is misrepresenting the treatment.</p>
      
      <h4>How long do HIFU results last?</h4>
      <p>Results are typically maintained for several months to a year, depending on your age, skin condition and lifestyle. HIFU slows and partially reverses laxity, it does not stop ageing, so maintenance sessions are usually planned annually.</p>
      
      <h4>Is there downtime after HIFU?</h4>
      <p>Generally none. Mild redness or slight tenderness may occur and usually settles within hours. Most people return to normal activity the same day, which is one reason it suits an at-home appointment.</p>
      
      <h4>Who should not have HIFU?</h4>
      <p>HIFU is not suitable for everyone. Active skin infection in the treatment area, certain implants or metal in the treatment zone, pregnancy and some medical conditions are contraindications. Disclose your full medical history at consultation so this can be assessed properly.</p>
      
      <h4>Can HIFU be done at home?</h4>
      <p>Yes. HIFU is a non-invasive, device-based treatment requiring no incisions or needles, so it can be delivered at your residence with the same equipment and protocol used in a clinic setting.</p>
    </>
  ),
  "skin": (
    <>
      <h2>Laser Skin Treatments Brought to Your Home</h2>
      <p>In short: We deliver two core laser skin treatments at home across Delhi NCR. A carbon laser facial, which uses a carbon lotion and Q-switched laser to exfoliate, reduce oil and refine pores. And Nd:YAG laser toning, which targets pigmentation and uneven tone over a course of sessions. Both are non-invasive, require no needles and have minimal downtime.</p>
      
      <h3>Carbon laser facial</h3>
      <p>A layer of liquid carbon is applied and allowed to settle into the pores. A Q-switched laser then passes over the skin. The carbon absorbs the laser energy and is vaporised, taking surface debris, oil and dead skin with it.</p>
      <p>Best for: oily and congested skin, enlarged pores, dullness, uneven texture, mild superficial pigmentation, and skin that needs to look its best within a day or two.</p>
      <p>Not a solution for: deep pigmentation, active cystic acne, or significant scarring. Those need a different approach and a longer course.</p>
      <p>Sessions: a single session gives a visible refresh. A course of four to six at two to three week intervals gives a sustained change in texture and oil control.</p>

      <h3>Nd:YAG laser toning for pigmentation</h3>
      <p>Nd:YAG toning uses a 1064 nm wavelength delivered in low-fluence passes to break down excess pigment gradually. It is the more considered approach to melasma and stubborn pigmentation, because aggressive treatment of pigmentation frequently makes it worse.</p>
      <p>Realistic expectations matter here more than anywhere else in aesthetics. Melasma in particular is a chronic, relapsing condition. It is managed, not cured. Any provider promising to clear melasma permanently in a fixed number of sessions is not being straight with you.</p>
      <p>Sessions: typically six to ten at two to four week intervals, with results appearing progressively rather than dramatically. Sun protection between sessions affects the outcome as much as the sessions do.</p>

      <h3>Acne and congested skin</h3>
      <p>Acne has multiple drivers, and treatment depends on which is dominant in your case. Carbon laser helps with oil and congestion. Persistent inflammatory or cystic acne generally needs medical management, and if that is what your assessment shows, we will tell you and recommend you see a dermatologist rather than sell you a course that will not work.</p>

      <h3>What affects cost</h3>
      <ul>
        <li>Treatment area: Full face, face and neck, or targeted zone</li>
        <li>Number of sessions: Single session versus a course, usually priced better as a package</li>
        <li>Condition treated: A refresh facial and a melasma protocol are different commitments</li>
        <li>Device and settings: Wavelength and fluence appropriate to your skin type</li>
      </ul>
      <p>Indian skin types require more conservative laser settings than the parameters used on lighter skin, because the risk of post-inflammatory hyperpigmentation is higher. That is a competence question, not a price question. Ask any provider how they adjust settings for your skin type.</p>

      <h3>Aftercare</h3>
      <p>Sun protection is not optional after laser work. SPF every day, reapplied, for the duration of your course and beyond. Most disappointing laser outcomes in Indian conditions trace back to sun exposure between sessions rather than to the treatment itself.</p>

      <h3>FAQs</h3>
      <h4>What is a carbon laser facial?</h4>
      <p>A carbon laser facial applies a liquid carbon layer to the skin, which settles into pores and absorbs debris and oil. A Q-switched laser then passes over the surface, vaporising the carbon along with what it has absorbed. It exfoliates, reduces oil and refines pore appearance with no downtime.</p>
      
      <h4>How many sessions of laser toning do I need for pigmentation?</h4>
      <p>Typically six to ten sessions at two to four week intervals, though this depends on the type and depth of pigmentation. Melasma requires ongoing management rather than a fixed course. Your consultation will give you a realistic session estimate before you commit.</p>
      
      <h4>Is laser treatment safe for Indian skin?</h4>
      <p>Yes, when the wavelength and settings are matched to your skin type. Indian skin carries a higher risk of post-inflammatory hyperpigmentation, so conservative parameters and adequate intervals between sessions matter more than treatment intensity.</p>
      
      <h4>Is there downtime after a carbon laser facial?</h4>
      <p>Generally none. Mild redness may last a few hours. Most people have this treatment before an event precisely because it gives an immediate refresh without recovery time.</p>
      
      <h4>Can pigmentation come back after treatment?</h4>
      <p>Yes, particularly melasma, which is chronic and relapsing. Sun exposure, hormonal changes and certain medications can all trigger recurrence. Maintenance sessions and daily sun protection are what keep results stable.</p>
      
      <h4>Can laser treatments be done at home?</h4>
      <p>Yes. Carbon laser and Nd:YAG toning are non-invasive device treatments. The equipment is portable and the protocol is identical to a clinic setting, so both can be delivered at your residence in Delhi NCR.</p>
    </>
  )
};

interface ServiceVariant {
  name: string;
  price: number;
  label?: string;
  area?: string;
  sessions?: number;
  duration?: string;
  bestFor?: string[];
}

interface Service {
  _id: string;
  name: string;
  slug: string;
  description: string;
  tagline: string;
  category: string;
  suitableFor: string;
  duration: string;
  image: string;
  gifsWomen: string[];
  gifsMen: string[];
  isSignature: boolean;
  isCustomPricing: boolean;
  offerLabel?: string;
  variants: ServiceVariant[];
}

// ─── Concern Card ───────────────────────────────────────────────────────────────
function ConcernCardView({ card, category, price, gifs }: { card: ConcernCard; category: string; price?: number; gifs: string[] }) {
  const [area, setArea] = useState(card.areas?.[0] || "");
  const href = card.serviceSlug
    ? `/services/${category}/${card.serviceSlug}`
    : `/contact?${new URLSearchParams({ concern: card.id, ...(area ? { area } : {}) })}#contact`;
  const priceLabel = card.priceText || (price ? `Treatment starts from ₹${price.toLocaleString("en-IN")}` : "");

  return (
    <div className="flex flex-col bg-card border border-border rounded-3xl overflow-hidden h-full hover:border-primary/50 hover:shadow-xl transition-all duration-500">
      <div className="relative h-52 md:h-60 overflow-hidden bg-muted shrink-0" role="img" aria-label={card.title}>
        <GifCycler gifs={gifs} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
        {card.bestSeller && (
          <span className="absolute top-3 left-3 z-10 bg-red-600 text-white text-[9px] font-bold uppercase tracking-[0.2em] px-3 py-1.5 rounded-full">
            Best Seller
          </span>
        )}
      </div>
      <div className="flex flex-col flex-grow p-6 md:p-8">
      <h3 className="font-serif text-2xl text-foreground leading-snug mb-2">{card.title}</h3>
      {card.treatment && (
        <p className="text-primary text-[10px] font-bold uppercase tracking-[0.2em] mb-3">{card.treatment}</p>
      )}
      <p className="text-muted-foreground text-sm leading-relaxed mb-5">{card.blurb}</p>

      {card.areas && (
        <div className="mb-5">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground mb-2">Area of Concern</p>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Area of Concern">
            {card.areas.map((a) => (
              <button
                key={a}
                type="button"
                aria-pressed={area === a}
                onClick={() => setArea(a)}
                className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                  area === a ? "bg-foreground text-background border-foreground" : "border-border text-muted-foreground hover:border-foreground"
                }`}
              >
                {a}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mt-auto pt-4 border-t border-border/50 flex flex-col gap-4">
        {priceLabel && <p className="text-sm font-semibold text-foreground">{priceLabel}</p>}
        <Link
          href={href}
          className="group flex items-center justify-center bg-black dark:bg-white px-6 py-3.5 rounded-full hover:scale-[1.02] transition-transform"
        >
          <span className="flex items-center gap-2 text-white dark:text-black text-[11px] font-bold uppercase tracking-[0.2em]">
            {card.serviceSlug ? "View Treatment" : "Customised Plan"} <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
          </span>
        </Link>
      </div>
      </div>
    </div>
  );
}

// ─── GIF Cycler ─────────────────────────────────────────────────────────────────
function GifCycler({ gifs }: { gifs: string[] }) {
  const [idx, setIdx] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (!gifs || gifs.length <= 1) return;
    const t = setInterval(() => {
      setFading(true);
      setTimeout(() => { setIdx((p) => (p + 1) % gifs.length); setFading(false); }, 400);
    }, 2800);
    return () => clearInterval(t);
  }, [gifs]);

  if (!gifs || gifs.length === 0) {
    return (
      <div className="w-full h-full bg-muted flex items-center justify-center">
        <Sparkles size={32} className="text-muted-foreground/30" />
      </div>
    );
  }

  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        key={idx}
        src={gifs[idx]}
        alt="Treatment"
        className={`w-full h-full object-cover transition-opacity duration-500 ${fading ? "opacity-0" : "opacity-100"}`}
      />
    </div>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────
export default function CategoryClientView({ category, initialTreatments, concernPrices = {}, concernGifs = {} }: { category: string; initialTreatments: Service[]; concernPrices?: Record<string, number>; concernGifs?: Record<string, { women: string[]; men: string[] }> }) {
  const { gender } = useGender();
  const treatments = initialTreatments;



  const meta = CATEGORY_META[category];
  const concerns = CONCERNS[category];

  if (!meta) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-6 px-6 bg-background">
        <h1 className="font-serif text-4xl text-foreground">Category Not Found</h1>
        <Link href="/services" className="flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-xs">
          <ArrowLeft size={14} /> Back to Services
        </Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-background selection:bg-primary/20 relative">
      {/* Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[70vw] h-[50vh] bg-primary/5 rounded-[100%] blur-[100px] pointer-events-none z-0" />

      {/* ── Header ── */}
      <section className="relative z-10 pt-32 pb-12 md:pt-44 md:pb-16">
        <div className="max-w-7xl mx-auto px-6 md:px-12">

          {/* Back link */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 text-muted-foreground hover:text-foreground text-[10px] font-bold uppercase tracking-[0.2em] transition-colors mb-10 w-fit"
            >
              <span className="flex items-center justify-center w-6 h-6 rounded-full border border-border group-hover:border-foreground transition-colors">
                <ArrowLeft size={10} />
              </span>
              Our Signature Therapies
            </Link>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <p className="text-primary text-xs uppercase tracking-[0.3em] font-bold mb-3">
              {concerns ? "Select Your Concern" : "Signature Therapy"}
            </p>
            <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl text-foreground leading-[1.1] tracking-tight mb-4">
              {meta.label}
            </h1>
            <p className="text-muted-foreground text-base md:text-lg max-w-2xl leading-relaxed">
              {meta.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Treatment Cards Grid ── */}
      <section className="relative z-10 pb-32 min-h-[40vh]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          {concerns ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {concerns.map((c, idx) => (
                <motion.div
                  key={c.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: idx * 0.08 }}
                >
                  <ConcernCardView
                    card={c}
                    category={category}
                    price={concernPrices[c.id]}
                    gifs={gender === "him" && concernGifs[c.id]?.men.length ? concernGifs[c.id].men : concernGifs[c.id]?.women || []}
                  />
                </motion.div>
              ))}
            </div>
          ) : treatments.length === 0 ? (
            <div className="text-center py-20 text-muted-foreground">
              <Sparkles size={48} className="mx-auto mb-4 opacity-30" />
              <p>No treatments available in this category yet.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {treatments.map((t, idx) => {
                const isCustom = t.isCustomPricing;
                // Format price: e.g. "From ₹12,00,000"
                const firstVariantPrice = t.variants?.[0]?.price;
                const priceString = isCustom ? "Custom Pricing" : (firstVariantPrice ? `From ₹${firstVariantPrice.toLocaleString('en-IN')}` : "Consult");
                
                // Format Sessions: e.g. "6 | 8 | 10 Sessions"
                let sessionsStr = "Consult for Protocol";
                if (t.variants && t.variants.length > 0) {
                  const s = Array.from(new Set(t.variants.map(v => v.sessions).filter(Boolean)));
                  if (s.length > 0) {
                    sessionsStr = `${s.join(" | ")} Sessions`;
                  } else {
                    sessionsStr = t.variants[0].name;
                  }
                }

                // Area count (for area-based treatments like Carbon Laser / HIFU)
                const areaCount = new Set((t.variants || []).map(v => v.area).filter(Boolean)).size;
                if (areaCount > 1) sessionsStr = `${areaCount} Areas • ${sessionsStr}`;

                // Which GIFs to show?
                const gifsToUse = gender === "him" && t.gifsMen?.length > 0 ? t.gifsMen : t.gifsWomen;

                return (
                  <motion.div
                    key={t.slug}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: idx * 0.08 }}
                  >
                    <Link
                      href={`/services/${category}/${t.slug}`}
                      className="group flex flex-col bg-card border border-border rounded-3xl overflow-hidden hover:border-primary/50 hover:shadow-xl transition-all duration-500 h-full"
                    >
                      {/* GIF Preview */}
                      <div className="relative h-52 md:h-60 overflow-hidden bg-muted shrink-0">
                        <GifCycler gifs={gifsToUse} />
                        {/* overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
                        {t.offerLabel && (
                          <div className="absolute top-3 left-3 bg-primary text-primary-foreground text-[9px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full z-10">
                            {t.offerLabel}
                          </div>
                        )}
                        {isCustom && (
                          <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm text-white text-[9px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full z-10">
                            Custom Pricing
                          </div>
                        )}
                      </div>

                      {/* Card Content */}
                      <div className="flex flex-col flex-grow p-6">
                        <h3 className="font-serif text-xl text-foreground mb-2 group-hover:text-primary transition-colors duration-300 leading-snug">
                          {t.name}
                        </h3>
                        <p className="text-muted-foreground text-sm leading-relaxed mb-5 flex-grow line-clamp-3">
                          {t.description || t.tagline}
                        </p>

                        {/* Meta */}
                        <div className="grid grid-cols-2 gap-3 mb-5">
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Clock size={12} className="text-primary shrink-0" />
                            <span>{t.duration || "Consult"}</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Users size={12} className="text-primary shrink-0" />
                            <span>{t.suitableFor}</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground col-span-2">
                            <Sparkles size={12} className="text-primary shrink-0" />
                            <span>{sessionsStr}</span>
                          </div>
                          <div className="col-span-2 text-sm font-semibold text-foreground">{priceString}</div>
                        </div>

                        {/* CTA */}
                        <div className="flex items-center justify-end pt-4 border-t border-border/50">
                          <div className="flex items-center gap-1.5 bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-full group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                            {isCustom ? "Get Quote" : "Explore"} <ArrowRight size={11} className="group-hover:translate-x-0.5 transition-transform" />
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-muted/30 border-t border-border/20 text-center px-6">
        <div className="max-w-xl mx-auto">
          <h3 className="font-serif text-3xl text-foreground mb-3">Need guidance?</h3>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            Our clinical team will recommend the best protocol based on your unique concerns.
          </p>
          <Link
            href="/contact"
            className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-black dark:bg-white rounded-full hover:bg-black/90 dark:hover:bg-white/90 transition-all duration-300 hover:scale-[1.03] shadow-xl"
          >
            <span className="flex items-center gap-2 text-white dark:text-black font-bold text-xs uppercase tracking-widest">
              Book a Free Consultation <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>
        </div>
      </section>

      {/* SEO Content Block (Hidden from UI, visible to crawlers) */}
      {CATEGORY_SEO_CONTENT[category] && (
        <section className="sr-only">
          {CATEGORY_SEO_CONTENT[category]}
        </section>
      )}
    </main>
  );
}
