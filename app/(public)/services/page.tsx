"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Droplets, Scan, Scissors, Sparkles, Zap } from "lucide-react";
import { useGender } from "@/context/GenderContext";
import { CONCERNS } from "@/lib/concerns";

interface ServiceVariant {
  price: number;
  sessions?: number;
  name: string;
}

interface Service {
  _id: string;
  name: string;
  signatureCategory?: string;
  gifsWomen?: string[];
  gifsMen?: string[];
  isCustomPricing: boolean;
  offerLabel?: string;
  variants?: ServiceVariant[];
  order: number;
}

// ─── Static marketing copy for the 5 Signature Therapy pillars ────────────────
// (Pricing, sessions, and imagery below are all pulled live from the database.)
const SIGNATURE_META: Record<
  string,
  {
    label: string;
    tagline: string;
    description: string;
    icon: React.ElementType;
    badgeColor: string;
    href: string;
  }
> = {
  "stem-cell-iv-drips": {
    label: "Stem Cell IV Drips",
    tagline: "Plant-based cellular renewal. 100% Vegan. 100% Effective.",
    description:
      "An advanced regenerative IV therapy delivering botanical stem cell extracts directly into the bloodstream for anti-ageing, skin rejuvenation, and systemic wellness.",
    icon: Droplets,
    badgeColor: "bg-sky-500/10 text-sky-700 border-sky-500/20",
    href: "/services/stem-cell-iv-drips",
  },
  face: {
    label: "Face",
    tagline: "Acne, pigmentation and acne scars — a customised plan for your skin.",
    description:
      "Choose your face concern and we design a customised plan around it.",
    icon: Scan,
    badgeColor: "bg-rose-500/10 text-rose-700 border-rose-500/20",
    href: "/services/face",
  },
  skin: {
    label: "Body",
    tagline: "Fat loss, pigmented areas and stretch marks — customised for every body part.",
    description:
      "Choose your body concern and we design a customised plan around it.",
    icon: Zap,
    badgeColor: "bg-amber-500/10 text-amber-700 border-amber-500/20",
    href: "/services/skin",
  },
  hair: {
    label: "Hair",
    tagline: "Hair loss, hair growth, or both — a customised plan for your roots.",
    description:
      "Choose your hair concern and we design a customised plan around it.",
    icon: Scissors,
    badgeColor: "bg-emerald-500/10 text-emerald-700 border-emerald-500/20",
    href: "/services/hair",
  },
  "fat-loss": {
    label: "Non-Invasive Fat Loss",
    tagline: "Inch loss, weight loss and whole-body reversal programmes.",
    description:
      "Advanced non-surgical fat loss protocols combining IV Drip therapies, Cocktail Stem Cell treatments, and targeted injectables for body contouring.",
    icon: Sparkles,
    badgeColor: "bg-violet-500/10 text-violet-700 border-violet-500/20",
    href: "/services/fat-loss",
  },
};

const CATEGORY_ORDER = ["stem-cell-iv-drips", "face", "skin", "hair", "fat-loss"];

// ─── GIF Cycler Component ──────────────────────────────────────────────────────
function GifCycler({ gifs, className = "" }: { gifs: string[]; className?: string }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    setCurrentIdx(0);
  }, [gifs]);

  useEffect(() => {
    if (gifs.length <= 1) return;
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentIdx((prev) => (prev + 1) % gifs.length);
        setIsTransitioning(false);
      }, 400);
    }, 3000);
    return () => clearInterval(interval);
  }, [gifs.length]);

  if (gifs.length === 0) {
    return (
      <div className={`w-full h-full bg-muted flex items-center justify-center ${className}`}>
        <Sparkles className="text-muted-foreground/30" size={40} />
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full overflow-hidden ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        key={currentIdx}
        src={gifs[currentIdx]}
        alt="Treatment preview"
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${isTransitioning ? "opacity-0" : "opacity-100"}`}
      />
      {gifs.length > 1 && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
          {gifs.map((_, i) => (
            <div
              key={i}
              className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${i === currentIdx ? "bg-white w-4" : "bg-white/50"}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Pricing / session helpers (derived purely from live DB data) ─────────────
function formatPriceFrom(items: Service[]): string {
  if (items.length === 0) return "Consult";
  const allCustom = items.every((s) => s.isCustomPricing);
  const prices = items.flatMap((s) => (s.variants || []).map((v) => v.price)).filter((p) => p > 0);
  if (prices.length === 0) return allCustom ? "Custom Pricing" : "Consult";
  return `From ₹${Math.min(...prices).toLocaleString("en-IN")}`;
}

function formatSessionsLabel(items: Service[]): string {
  const sessionSet = new Set<number>();
  items.forEach((s) => (s.variants || []).forEach((v) => { if (v.sessions) sessionSet.add(v.sessions); }));
  if (sessionSet.size > 0) {
    return `${[...sessionSet].sort((a, b) => a - b).join(" | ")} Sessions`;
  }
  const firstVariant = items.find((s) => s.variants && s.variants.length > 0)?.variants?.[0];
  return firstVariant?.name || "Consult for Protocol";
}

// ─── Main Page ──────────────────────────────────────────────────────────────────
export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const { gender } = useGender();

  useEffect(() => {
    async function fetchAll() {
      try {
        const res = await fetch("/api/services?limit=100");
        const data = await res.json();
        setServices(Array.isArray(data.data) ? data.data : []);
      } catch (err) {
        console.error("Failed to load signature therapy categories:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchAll();
  }, []);

  const groups = CATEGORY_ORDER.map((key) => {
    const items = services
      .filter((s) => s.signatureCategory === key)
      .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
    const gifs = (gender === "him" ? items.flatMap((s) => s.gifsMen || []) : items.flatMap((s) => s.gifsWomen || [])).slice(0, 6);
    return {
      key,
      meta: SIGNATURE_META[key],
      gifs,
      price: formatPriceFrom(items),
      sessions: CONCERNS[key] ? `${CONCERNS[key].length} Concerns` : formatSessionsLabel(items),
      offerLabel: items.find((s) => s.offerLabel)?.offerLabel,
    };
  }).filter((g) => g.meta);

  const [hero, ...rest] = groups;

  return (
    <main className="min-h-screen bg-background selection:bg-primary/20 relative">
      {/* Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80vw] max-w-4xl h-[60vh] bg-primary/5 rounded-[100%] blur-[120px] pointer-events-none z-0" />

      {/* ── Hero Section ── */}
      <section className="relative z-10 pt-32 pb-16 md:pt-48 md:pb-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <p className="text-primary text-xs uppercase tracking-[0.3em] font-bold mb-4">
              Premium Aesthetics & Wellness
            </p>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-[6rem] text-foreground leading-[1] tracking-tight mb-6">
              Our Signature<br className="hidden md:block" /> Therapies.
            </h1>
            <p className="text-muted-foreground text-sm md:text-base max-w-2xl leading-relaxed">
              Choose your concern — face, hair, body or fat loss — and we design a customised plan around it.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Signature Category Cards ── */}
      <section className="relative z-10 pb-32">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {loading ? (
            <div className="flex justify-center items-center h-[40vh]">
              <div className="w-10 h-10 border-[3px] border-primary/30 border-t-primary rounded-full animate-spin" />
            </div>
          ) : (
            <>
              {/* Wide hero card (first category) */}
              {hero && (
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="mb-6"
                >
                  <Link href={hero.meta.href} className="group block">
                    <div className="relative w-full h-[60vh] md:h-[70vh] rounded-[2rem] overflow-hidden bg-card border border-border/50 shadow-xl">
                      <GifCycler gifs={hero.gifs} className="absolute inset-0" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />

                      <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12">
                        <span className={`self-start text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1.5 rounded-full border mb-4 ${hero.meta.badgeColor}`}>
                          {hero.sessions}
                        </span>
                        <h2 className="font-serif text-4xl md:text-6xl text-white leading-[1.1] mb-3">
                          {hero.meta.label}
                        </h2>
                        <p className="text-white/70 text-sm md:text-base max-w-2xl leading-relaxed mb-6">
                          {hero.meta.tagline}
                        </p>
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="text-white text-xl md:text-2xl font-semibold">{hero.price}</span>
                          {hero.offerLabel && (
                            <span className="bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1.5 rounded-full">
                              {hero.offerLabel}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center justify-end mt-4">
                          <div className="flex items-center gap-2 bg-white text-black text-xs font-bold uppercase tracking-widest px-6 py-3 rounded-full group-hover:bg-primary group-hover:text-white transition-all duration-300">
                            Explore <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              )}

              {/* 2-col grid for remaining 4 categories */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {rest.map((cat, idx) => (
                  <motion.div
                    key={cat.key}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: idx * 0.1 }}
                  >
                    <Link href={cat.meta.href} className="group block">
                      <div className="relative w-full h-[55vh] md:h-[65vh] rounded-[2rem] overflow-hidden bg-card border border-border/50 shadow-xl">
                        <GifCycler gifs={cat.gifs} className="absolute inset-0" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/5" />

                        <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8">
                          <span className={`self-start text-[9px] font-bold uppercase tracking-[0.2em] px-3 py-1 rounded-full border mb-3 ${cat.meta.badgeColor}`}>
                            {cat.sessions}
                          </span>
                          <h2 className="font-serif text-3xl md:text-4xl text-white leading-[1.1] mb-2">
                            {cat.meta.label}
                          </h2>
                          <p className="text-white/70 text-sm leading-relaxed mb-5 line-clamp-2">
                            {cat.meta.tagline}
                          </p>
                          <div className="flex items-center justify-end mt-4">
                            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white text-[10px] font-bold uppercase tracking-widest px-5 py-2.5 rounded-full group-hover:bg-white group-hover:text-black transition-all duration-300">
                              Explore <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* ── Footer CTA ── */}
      <section className="py-24 bg-background border-t border-border/20 text-center px-6 relative overflow-hidden">
        <div className="max-w-2xl mx-auto relative z-10">
          <h3 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
            Not sure where to start?
          </h3>
          <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-10 max-w-lg mx-auto font-light">
            Our clinical team will design a personalised protocol based on your unique needs and goals.
          </p>
          <div className="flex justify-center">
            <Link
              href="/contact"
              className="group flex items-center justify-center gap-2 px-10 py-5 bg-black dark:bg-white rounded-full hover:bg-black/90 dark:hover:bg-white/90 transition-all duration-300 hover:scale-[1.03] shadow-xl"
            >
              <span className="flex items-center gap-2 text-white dark:text-black font-bold text-[11px] uppercase tracking-[0.2em]">
                Reserve Consultation <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
