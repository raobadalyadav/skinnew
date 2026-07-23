"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Award, CalendarCheck2, CheckCircle2, Clock, Droplets, FlaskConical, HelpCircle, Info, ListChecks, ListOrdered, MapPin, Scan, ShieldCheck, Sparkles, Target, Users, Wallet, XCircle } from "lucide-react";
import { useGender } from "@/context/GenderContext";

interface ServiceVariant {
  name: string;
  price: number;
  label?: string;
  area?: string;
  sessions?: number;
  duration?: string;
  bestFor?: string[];
}

interface ServiceBenefitCategory {
  category: string;
  items: string[];
}

interface ServiceFAQ {
  question: string;
  answer: string;
}

interface ServiceProtocol {
  recommendedProgram?: string;
  frequency?: string;
  duration?: string;
  downtime?: string;
  completeCourse?: string;
  combinationTreatments?: string;
}

interface Service {
  _id: string;
  name: string;
  slug: string;
  description: string;
  tagline: string;
  category: string;
  signatureCategory?: string;
  suitableFor: string;
  duration: string;
  image: string;
  gifsWomen: string[];
  gifsMen: string[];
  isSignature: boolean;
  isCustomPricing: boolean;
  variants: ServiceVariant[];
  benefits: ServiceBenefitCategory[];
  bestFor: string[];
  idealCandidates: string[];
  notRecommendedFor: string[];
  treatmentProtocol: ServiceProtocol;
  beforeTreatment: string[];
  afterTreatment: string[];
  keyIngredients?: string[];
  faqs: ServiceFAQ[];
  seoIntro?: string;
  seoWhatIsIt?: string;
  seoHowItWorks?: string[];
  seoWhoItsFor?: string[];
  seoWhatToExpect?: string;
  seoCostNote?: string;
  seoWhyBookWithUs?: string;
}

// ─── Constants ─────────────────────────────────────────────────────────────────
const CATEGORY_LABELS: Record<string, string> = {
  "face": "Face",
  "skin": "Skin",
  "hair": "Hair",
  "body": "Body",
  "iv-therapy": "IV Therapy",
};

const CATEGORY_COLORS: Record<string, string> = {
  "face": "bg-rose-500/10 text-rose-600 border-rose-500/20",
  "skin": "bg-amber-500/10 text-amber-700 border-amber-500/20",
  "hair": "bg-emerald-500/10 text-emerald-700 border-emerald-500/20",
  "body": "bg-violet-500/10 text-violet-700 border-violet-500/20",
  "iv-therapy": "bg-sky-500/10 text-sky-700 border-sky-500/20",
};

const CATEGORY_GRADIENTS: Record<string, string> = {
  "face": "from-rose-500/5 via-background to-background",
  "skin": "from-amber-500/5 via-background to-background",
  "hair": "from-emerald-500/5 via-background to-background",
  "body": "from-violet-500/5 via-background to-background",
  "iv-therapy": "from-sky-500/5 via-background to-background",
};

// ─── Renders "text [label](/path) more text" as inline internal Links ─────────
function renderWithLinks(text: string) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, i) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!match) return <React.Fragment key={i}>{part}</React.Fragment>;
    const [, label, href] = match;
    return (
      <Link key={i} href={href} className="text-primary font-medium underline underline-offset-2 hover:no-underline">
        {label}
      </Link>
    );
  });
}

// ─── GIF Banner ─────────────────────────────────────────────────────────────────
function GifBanner({ gifs }: { gifs: string[] }) {
  const [idx, setIdx] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (gifs.length <= 1) return;
    const t = setInterval(() => {
      setFading(true);
      setTimeout(() => { setIdx((p) => (p + 1) % gifs.length); setFading(false); }, 400);
    }, 3000);
    return () => clearInterval(t);
  }, [gifs.length]);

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

// ─── Main Page ─────────────────────────────────────────────────────────────────
export default function ServiceDetailView() {
  const params = useParams();
  const slug = params?.slug as string;
  const categoryPath = params?.category as string;
  const { gender } = useGender();

  const [service, setService] = useState<Service | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState<number>(0);
  const [selectedArea, setSelectedArea] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;
    async function fetchService() {
      try {
        const res = await fetch(`/api/services/${slug}`);
        if (!res.ok) {
          setNotFound(true);
          return;
        }
        const data = await res.json();
        setService(data);
      } catch {
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    }
    fetchService();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full border-[3px] border-primary/30 border-t-primary animate-spin" />
          <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold animate-pulse">Loading Experience</p>
        </div>
      </div>
    );
  }

  if (notFound || !service) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background gap-8 text-center px-6">
        <Sparkles className="text-muted-foreground/30 w-16 h-16" strokeWidth={1} />
        <div>
          <h1 className="font-serif text-5xl font-bold text-foreground mb-3">Not Found</h1>
          <p className="text-muted-foreground max-w-sm mx-auto">The therapy you're looking for doesn't exist.</p>
        </div>
        <Link href="/services" className="inline-flex items-center gap-3 px-8 py-4 bg-muted hover:bg-muted/80 text-foreground text-xs font-bold uppercase tracking-widest rounded-full transition-all">
          <ArrowLeft size={14} /> Discover Therapies
        </Link>
      </div>
    );
  }

  const bgGradient = CATEGORY_GRADIENTS[service.category] || "from-primary/5 via-background to-background";
  const badgeColor = CATEGORY_COLORS[service.category] || "bg-muted text-foreground border-border";

  const allVariants = service.variants || [];
  const hasAreas = allVariants.some((v) => !!v.area);
  const areas = Array.from(new Set(allVariants.map((v) => v.area).filter(Boolean))) as string[];
  const activeArea = hasAreas ? (selectedArea || areas[0]) : null;
  const displayedVariants = hasAreas
    ? allVariants.filter((v) => v.area === activeArea).sort((a, b) => (a.sessions || 0) - (b.sessions || 0))
    : allVariants;
  const activeVariant = displayedVariants[selectedVariantIdx] || displayedVariants[0];
  const variantBestFor = activeVariant?.bestFor?.length ? activeVariant.bestFor : service.bestFor;

  const gifsToUse = gender === "him" && service.gifsMen?.length > 0 ? service.gifsMen : service.gifsWomen;
  const hasSeoOverview = !!(service.seoIntro || service.seoWhatIsIt);

  // Carry the exact treatment + selected package/area through to the booking form
  const bookingParams = new URLSearchParams();
  bookingParams.set("serviceId", service._id);
  bookingParams.set("serviceName", service.name);
  bookingParams.set("serviceSlug", service.slug);
  bookingParams.set("serviceCategory", service.signatureCategory || service.category);
  if (service.isCustomPricing) {
    bookingParams.set("customPricing", "true");
  } else if (activeVariant) {
    bookingParams.set("variantName", activeVariant.name);
    if (activeVariant.area) bookingParams.set("variantArea", activeVariant.area);
    if (activeVariant.sessions) bookingParams.set("variantSessions", String(activeVariant.sessions));
    bookingParams.set("variantPrice", String(activeVariant.price));
  }
  const bookingHref = `/contact?${bookingParams.toString()}`;

  return (
    <main className="min-h-screen bg-background selection:bg-primary/20 relative">
      {/* Ambient Glow */}
      <div className={`absolute top-0 left-0 w-full h-[80vh] bg-gradient-to-b ${bgGradient} pointer-events-none z-0`} />

      {/* Spacing for Fixed Navbar */}
      <div className="h-24 md:h-32 w-full relative z-10" />

      {/* ── 1. Hero Section ── */}
      <section className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 pb-20 pt-4">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="mb-8">
          <Link href={`/services/${categoryPath}`} className="group inline-flex items-center gap-2 text-muted-foreground hover:text-foreground text-[10px] font-bold uppercase tracking-[0.2em] transition-colors w-fit">
            <span className="flex items-center justify-center w-6 h-6 rounded-full border border-border group-hover:border-foreground transition-colors">
              <ArrowLeft size={10} />
            </span>
            Back to Category
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-12 lg:gap-20 items-center">

          {/* Content */}
          <div className="flex flex-col justify-center xl:col-span-7 order-2 xl:order-1">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }}>

              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span className={`text-[9px] font-bold uppercase tracking-[0.2em] px-4 py-2 rounded-full border backdrop-blur-md ${badgeColor}`}>
                  {CATEGORY_LABELS[service.category] || service.category}
                </span>
                {service.isSignature && (
                  <span className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.2em] px-4 py-2 rounded-full bg-primary text-primary-foreground shadow-[0_4px_14px_rgba(202,163,86,0.3)]">
                    <Sparkles size={10} className="fill-current" /> Signature
                  </span>
                )}
              </div>

              <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground leading-[1.05] mb-4 tracking-tight">
                {service.name}
              </h1>

              {service.tagline && (
                <p className="text-xl text-muted-foreground font-light mb-8 max-w-2xl">
                  {service.tagline}
                </p>
              )}

              {/* Variant Selector (E-commerce Style: Area then Sessions) */}
              {allVariants.length > 0 && (
                <div className="mt-8 mb-10 p-6 bg-muted/30 border border-border/60 rounded-3xl backdrop-blur-xl space-y-6">
                  {hasAreas && (
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4 flex items-center gap-2">
                        <MapPin size={14} /> Select Area
                      </h3>
                      <div className="flex flex-wrap gap-3">
                        {areas.map((area) => (
                          <button
                            key={area}
                            onClick={() => { setSelectedArea(area); setSelectedVariantIdx(0); }}
                            className={`px-5 py-3 rounded-full text-sm font-medium transition-all duration-300 border ${
                              activeArea === area
                                ? "bg-primary text-primary-foreground border-primary shadow-lg scale-[1.02]"
                                : "bg-background text-foreground border-border/80 hover:border-primary/50 hover:bg-muted"
                            }`}
                          >
                            {area}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4 flex items-center gap-2">
                      <Scan size={14} /> Select {hasAreas ? "Sessions" : "Package"}
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      {displayedVariants.map((v, i) => (
                        <button
                          key={i}
                          onClick={() => setSelectedVariantIdx(i)}
                          className={`px-5 py-3 rounded-full text-sm font-medium transition-all duration-300 border ${
                            selectedVariantIdx === i
                              ? "bg-black dark:bg-white text-white dark:text-black border-black dark:border-white shadow-lg scale-[1.02]"
                              : "bg-background text-foreground border-border/80 hover:border-foreground/50 hover:bg-muted"
                          }`}
                        >
                          {hasAreas ? (v.sessions ? `${v.sessions} Sessions` : v.name) : v.name}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Premium Glass Stats */}
              <div className="flex flex-wrap gap-4">
                {[
                  { icon: Droplets, label: "Price", value: service.isCustomPricing ? "Custom Pricing" : (activeVariant ? `₹${activeVariant.price.toLocaleString()}` : "Consult") },
                  { icon: Clock, label: "Duration", value: activeVariant?.duration || service.duration || "—" },
                  { icon: Users, label: "Suitable For", value: service.suitableFor },
                ].map((stat, i) => (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 + (i * 0.1) }}
                    key={stat.label}
                    className="flex items-center gap-4 bg-background/50 dark:bg-card/40 backdrop-blur-xl border border-border/60 rounded-2xl p-4 pr-8 shadow-sm flex-1 min-w-[200px]"
                  >
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-muted/50 text-foreground">
                      <stat.icon size={16} strokeWidth={1.5} />
                    </div>
                    <div>
                      <p className="text-muted-foreground text-[9px] font-bold uppercase tracking-[0.15em] mb-0.5">{stat.label}</p>
                      <p className="font-serif text-base font-medium text-foreground leading-none">{stat.value}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <Link
                href={bookingHref}
                className="group mt-6 inline-flex items-center justify-center gap-2 px-8 py-4 bg-black dark:bg-white rounded-full hover:bg-black/90 dark:hover:bg-white/90 transition-all duration-300 hover:scale-[1.02] shadow-xl w-fit"
              >
                <span className="flex items-center gap-2 text-white dark:text-black font-bold text-[11px] uppercase tracking-[0.2em]">
                  Book {activeVariant ? activeVariant.name : "This Treatment"} <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </motion.div>
          </div>

          {/* Image/GIF */}
          <div className="xl:col-span-5 order-1 xl:order-2 w-full h-[50vh] sm:h-[60vh] xl:h-[70vh] relative group perspective-1000">
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, ease: "easeOut" }} className="w-full h-full relative rounded-[2rem] overflow-hidden shadow-2xl border border-border/30">
              <GifBanner gifs={gifsToUse} />
              {service.isCustomPricing && (
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-full z-10">
                  Custom Pricing
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 2. Content Tabs ── */}
      <section className="bg-muted/30 py-24 border-t border-border/40 relative">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 grid grid-cols-1 xl:grid-cols-12 gap-16 lg:gap-24">

          {/* Main Clinical Data (Left) */}
          <div className="xl:col-span-8 space-y-24">

            {/* Overview (uses richer SEO copy when available, otherwise the short clinical description) */}
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="font-serif text-3xl font-bold text-foreground mb-6 flex items-center gap-3">
                <Info className="text-primary" size={24} /> Overview
              </h2>
              <div className="text-muted-foreground leading-[2] text-base space-y-6 font-light max-w-4xl">
                {hasSeoOverview ? (
                  <>
                    {service.seoIntro && <p className="text-lg text-foreground/90">{service.seoIntro}</p>}
                    {service.seoWhatIsIt && <p>{service.seoWhatIsIt}</p>}
                  </>
                ) : (
                  service.description.split("\n").filter(Boolean).map((para, i) => (
                    <p key={i} className="first:text-lg first:text-foreground/90">{para}</p>
                  ))
                )}
              </div>
            </motion.div>

            {/* How the Treatment Works */}
            {service.seoHowItWorks && service.seoHowItWorks.length > 0 && (
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <h2 className="font-serif text-3xl font-bold text-foreground mb-8 flex items-center gap-3">
                  <ListOrdered className="text-primary" size={24} /> How The Treatment Works
                </h2>
                <ol className="space-y-5">
                  {service.seoHowItWorks.map((step, i) => (
                    <li key={i} className="flex items-start gap-4">
                      <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary text-sm font-bold shrink-0">{i + 1}</span>
                      <span className="text-muted-foreground leading-relaxed pt-1">{step}</span>
                    </li>
                  ))}
                </ol>
              </motion.div>
            )}

            {/* Benefits */}
            {service.benefits && service.benefits.length > 0 && (
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <h2 className="font-serif text-3xl font-bold text-foreground mb-8 flex items-center gap-3">
                  <ShieldCheck className="text-primary" size={24} /> Clinical Benefits
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {service.benefits.map((benefit, i) => (
                    <div key={i} className="bg-background/50 border border-border/50 rounded-3xl p-8 hover:shadow-lg transition-all duration-300">
                      <h3 className="text-sm font-bold uppercase tracking-widest text-foreground mb-6 flex items-center gap-2">
                        <span className="w-8 h-[1px] bg-primary" /> {benefit.category}
                      </h3>
                      <ul className="space-y-4">
                        {benefit.items.map((item, j) => (
                          <li key={j} className="flex items-start gap-3">
                            <Sparkles size={16} className="text-primary shrink-0 mt-1" />
                            <span className="text-muted-foreground leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Best For (variant-specific when an area is selected, otherwise treatment-wide) */}
            {variantBestFor && variantBestFor.length > 0 && (
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <h2 className="font-serif text-3xl font-bold text-foreground mb-8 flex items-center gap-3">
                  <Target className="text-primary" size={24} /> Best For{activeArea ? ` — ${activeArea}` : ""}
                </h2>
                <div className="flex flex-wrap gap-3">
                  {variantBestFor.map((item, i) => (
                    <span key={i} className="px-5 py-2.5 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20">
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Who This Is Suited For (SEO copy) */}
            {service.seoWhoItsFor && service.seoWhoItsFor.length > 0 && (
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <h2 className="font-serif text-3xl font-bold text-foreground mb-8 flex items-center gap-3">
                  <Users className="text-primary" size={24} /> Who This Is Suited For
                </h2>
                <ul className="space-y-4">
                  {service.seoWhoItsFor.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 size={18} className="text-primary shrink-0 mt-0.5" />
                      <span className="text-muted-foreground leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}

            {/* What to Expect */}
            {service.seoWhatToExpect && (
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <h2 className="font-serif text-3xl font-bold text-foreground mb-6 flex items-center gap-3">
                  <Sparkles className="text-primary" size={24} /> What To Expect
                </h2>
                <p className="text-muted-foreground leading-[2] text-base font-light max-w-4xl">{service.seoWhatToExpect}</p>
              </motion.div>
            )}

            {/* Before / After Treatment Care */}
            {((service.beforeTreatment && service.beforeTreatment.length > 0) || (service.afterTreatment && service.afterTreatment.length > 0)) && (
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <h2 className="font-serif text-3xl font-bold text-foreground mb-8 flex items-center gap-3">
                  <CalendarCheck2 className="text-primary" size={24} /> Treatment Care
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {service.beforeTreatment && service.beforeTreatment.length > 0 && (
                    <div className="bg-background/50 border border-border/50 rounded-3xl p-8">
                      <h3 className="text-sm font-bold uppercase tracking-widest text-foreground mb-6 flex items-center gap-2">
                        <ListChecks size={16} className="text-primary" /> Before Treatment
                      </h3>
                      <ul className="space-y-4">
                        {service.beforeTreatment.map((item, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary/50 shrink-0 mt-2" />
                            <span className="text-muted-foreground leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {service.afterTreatment && service.afterTreatment.length > 0 && (
                    <div className="bg-background/50 border border-border/50 rounded-3xl p-8">
                      <h3 className="text-sm font-bold uppercase tracking-widest text-foreground mb-6 flex items-center gap-2">
                        <CheckCircle2 size={16} className="text-primary" /> After Treatment
                      </h3>
                      <ul className="space-y-4">
                        {service.afterTreatment.map((item, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary/50 shrink-0 mt-2" />
                            <span className="text-muted-foreground leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* Cost Note (SEO copy) */}
            {service.seoCostNote && (
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <h2 className="font-serif text-3xl font-bold text-foreground mb-6 flex items-center gap-3">
                  <Wallet className="text-primary" size={24} /> {service.name} Cost
                </h2>
                <p className="text-muted-foreground leading-[2] text-base font-light max-w-4xl">{service.seoCostNote}</p>
              </motion.div>
            )}

            {/* Why Book With Us (SEO copy, supports internal [text](/path) links) */}
            {service.seoWhyBookWithUs && (
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <h2 className="font-serif text-3xl font-bold text-foreground mb-6 flex items-center gap-3">
                  <Award className="text-primary" size={24} /> Why Book This With Skins by Srishti
                </h2>
                <p className="text-muted-foreground leading-[2] text-base font-light max-w-4xl">{renderWithLinks(service.seoWhyBookWithUs)}</p>
              </motion.div>
            )}

            {/* FAQs */}
            {service.faqs && service.faqs.length > 0 && (
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <h2 className="font-serif text-3xl font-bold text-foreground mb-8 flex items-center gap-3">
                  <HelpCircle className="text-primary" size={24} /> Frequently Asked Questions
                </h2>
                <div className="space-y-4">
                  {service.faqs.map((faq, i) => (
                    <div key={i} className={`border border-border/50 rounded-2xl overflow-hidden transition-all duration-300 ${activeFaq === i ? "bg-background shadow-md" : "bg-transparent hover:bg-background/50"}`}>
                      <button onClick={() => setActiveFaq(activeFaq === i ? null : i)} className="w-full flex items-center justify-between p-6 text-left">
                        <span className="font-serif text-lg font-medium text-foreground pr-8">{faq.question}</span>
                        <div className={`shrink-0 w-8 h-8 rounded-full border flex items-center justify-center transition-colors ${activeFaq === i ? "bg-black dark:bg-white text-white dark:text-black border-black dark:border-white" : "bg-transparent text-muted-foreground border-border"}`}>
                          <ArrowRight size={14} className={`transition-transform duration-300 ${activeFaq === i ? "rotate-90" : ""}`} />
                        </div>
                      </button>
                      <AnimatePresence>
                        {activeFaq === i && (
                          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>
                            <div className="p-6 pt-0 text-muted-foreground leading-relaxed border-t border-border/30 mt-2">
                              {faq.answer}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          {/* Sticky Sidebar (Right) */}
          <div className="xl:col-span-4">
            <div className="sticky top-32 space-y-8">

              {/* Protocol Card */}
              <div className="bg-background rounded-3xl p-8 border border-border/60 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full pointer-events-none" />
                <h3 className="font-serif text-2xl font-bold text-foreground mb-8 flex items-center gap-3">
                  Protocol Summary
                </h3>
                <div className="space-y-6">
                  {service.treatmentProtocol?.recommendedProgram && (
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1">Recommended Program</p>
                      <p className="text-foreground font-medium">{service.treatmentProtocol.recommendedProgram}</p>
                    </div>
                  )}
                  {service.treatmentProtocol?.frequency && (
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1">Frequency</p>
                      <p className="text-foreground font-medium">{service.treatmentProtocol.frequency}</p>
                    </div>
                  )}
                  {service.treatmentProtocol?.downtime && (
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1">Downtime</p>
                      <p className="text-foreground font-medium">{service.treatmentProtocol.downtime}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Key Ingredients (IV Drip / Stem Cell therapies) */}
              {service.keyIngredients && service.keyIngredients.length > 0 && (
                <div className="bg-background rounded-3xl p-8 border border-border/60 shadow-md">
                  <h3 className="font-serif text-xl font-bold text-foreground mb-6 flex items-center gap-3">
                    <FlaskConical className="text-primary" size={20} /> Key Ingredients
                  </h3>
                  <ul className="space-y-3">
                    {service.keyIngredients.map((item, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary/50 shrink-0 mt-1.5" /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Suitability */}
              <div className="bg-background rounded-3xl p-8 border border-border/60 shadow-md">
                <h3 className="font-serif text-2xl font-bold text-foreground mb-6">Patient Profile</h3>

                <div className="space-y-6">
                  {/* Ideal Candidates */}
                  {service.idealCandidates?.length > 0 && (
                    <div>
                      <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-600 mb-4">
                        <CheckCircle2 size={16} /> Recommended For
                      </h4>
                      <ul className="space-y-3">
                        {service.idealCandidates.map((c, i) => (
                          <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/50 shrink-0 mt-1.5" /> {c}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Not Recommended */}
                  {service.notRecommendedFor?.length > 0 && (
                    <div className="pt-6 border-t border-border/50">
                      <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-rose-600 mb-4">
                        <XCircle size={16} /> Contraindications
                      </h4>
                      <ul className="space-y-3">
                        {service.notRecommendedFor.map((c, i) => (
                          <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-rose-500/50 shrink-0 mt-1.5" /> {c}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. Footer CTA ── */}
      <section className="py-24 bg-background border-t border-border/20 text-center px-6 relative overflow-hidden">
        <div className="max-w-2xl mx-auto relative z-10">
          <h3 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
            Begin your protocol.
          </h3>
          <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-10 max-w-lg mx-auto font-light">
            Consult with our specialists to confirm if {service.name} is right for your unique concerns.
          </p>
          <div className="flex justify-center">
            <Link
              href={bookingHref}
              className="group flex items-center justify-center gap-2 px-10 py-5 bg-black dark:bg-white rounded-full hover:bg-black/90 dark:hover:bg-white/90 transition-all duration-300 hover:scale-[1.03] shadow-xl"
            >
              <span className="flex items-center gap-2 text-white dark:text-black font-bold text-[11px] uppercase tracking-[0.2em]">
                Book Consultation <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
