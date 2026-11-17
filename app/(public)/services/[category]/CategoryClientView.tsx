"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock, Users, Sparkles } from "lucide-react";
import { useGender } from "@/context/GenderContext";
import { CONCERNS, type ConcernCard } from "@/lib/concerns";
import OfferBadge, { formatLakh } from "@/components/OfferBadge";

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
          
          {concerns && (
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
          )}

          {!concerns && treatments.length === 0 ? (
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
                const priceString = isCustom ? "Custom Pricing" : !firstVariantPrice ? "Consult"
                  : t.offerLabel ? formatLakh(firstVariantPrice) : `From ₹${firstVariantPrice.toLocaleString('en-IN')}`;
                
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
                        {t.offerLabel && <OfferBadge label={t.offerLabel} className="absolute top-3 left-3 z-10" />}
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
                          <div className={`col-span-2 font-semibold text-foreground ${t.offerLabel ? "text-2xl font-serif" : "text-sm"}`}>{priceString}</div>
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

    </main>
  );
}
