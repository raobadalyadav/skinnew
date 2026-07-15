"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Sparkles, Clock, Droplets, ArrowUpRight, Users, CheckCircle2, XCircle, Info, Activity, ShieldCheck, HelpCircle } from "lucide-react";
import { useParams } from "next/navigation";
import BookConsultation from "@/components/BookConsultation";

interface ServiceVariant {
  name: string;
  price: number;
  label?: string;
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
  completeCourse?: string;
  combinationTreatments?: string;
}

interface Service {
  _id: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  suitableFor: string;
  duration: string;
  image: string;
  isSignature: boolean;

  variants: ServiceVariant[];
  benefits: ServiceBenefitCategory[];
  idealCandidates: string[];
  notRecommendedFor: string[];
  treatmentProtocol: ServiceProtocol;
  beforeTreatment: string[];
  afterTreatment: string[];
  faqs: ServiceFAQ[];
}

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

export default function ServiceDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const [service, setService] = useState<Service | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  // Expanded FAQ state
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // Selected Variant state
  const [selectedVariantIdx, setSelectedVariantIdx] = useState<number>(0);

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
          <p className="text-muted-foreground max-w-sm mx-auto">The therapy you're looking for doesn't exist or has been curated into a different protocol.</p>
        </div>
        <Link href="/services" className="inline-flex items-center gap-3 px-8 py-4 bg-muted hover:bg-muted/80 text-foreground text-xs font-bold uppercase tracking-widest rounded-full transition-all">
          <ArrowLeft size={14} /> Discover Therapies
        </Link>
      </div>
    );
  }

  const bgGradient = CATEGORY_GRADIENTS[service.category] || "from-primary/5 via-background to-background";
  const badgeColor = CATEGORY_COLORS[service.category] || "bg-muted text-foreground border-border";

  return (
    <main className="min-h-screen bg-background selection:bg-primary/20 relative">

      {/* ── Ambient Glow ── */}
      <div className={`absolute top-0 left-0 w-full h-[80vh] bg-gradient-to-b ${bgGradient} pointer-events-none z-0`} />

      {/* ── Spacing for Fixed Navbar ── */}
      <div className="h-24 md:h-32 w-full relative z-10" />

      {/* ── 1. Hero Section ── */}
      <section className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 pb-20 pt-4">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-8"
        >
          <Link href="/services" className="group inline-flex items-center gap-2 text-muted-foreground hover:text-foreground text-[10px] font-bold uppercase tracking-[0.2em] transition-colors w-fit">
            <span className="flex items-center justify-center w-6 h-6 rounded-full border border-border group-hover:border-foreground transition-colors">
              <ArrowLeft size={10} />
            </span>
            All Therapies
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div className="flex flex-col justify-center xl:col-span-7 order-2 xl:order-1">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}>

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

              <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground leading-[1.05] mb-6 tracking-tight">
                {service.name}
              </h1>

              {/* Premium Glass Stats */}
              <div className="flex flex-wrap gap-4 mt-8">
                {[
                  { icon: Droplets, label: service.variants?.[selectedVariantIdx]?.name || "Price", value: service.variants && service.variants.length > 0 ? (service.variants[selectedVariantIdx].label ? `${service.variants[selectedVariantIdx].label} ₹${service.variants[selectedVariantIdx].price.toLocaleString()}` : `₹${service.variants[selectedVariantIdx].price.toLocaleString()}`) : "Consult" },
                  { icon: Clock, label: "Duration", value: service.duration || "—" },
                  { icon: Users, label: "Suitable For", value: service.suitableFor },
                ].map((stat, i) => (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 + (i * 0.1) }}
                    key={stat.label}
                    className="flex items-center gap-4 bg-background/50 dark:bg-card/40 backdrop-blur-xl border border-border/60 rounded-2xl p-4 pr-8 shadow-sm"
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
            </motion.div>
          </div>

          {/* Image */}
          <div className="xl:col-span-5 order-1 xl:order-2 w-full h-[50vh] sm:h-[60vh] xl:h-[70vh] relative group perspective-1000">
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, ease: "easeOut" }} className="w-full h-full relative rounded-[2rem] overflow-hidden shadow-2xl border border-border/30">
              {service.image ? (
                <Image src={service.image} alt={service.name} fill priority className="object-cover hover:scale-105 transition-transform duration-1000" sizes="(max-width: 1280px) 100vw, 40vw" />
              ) : (
                <div className="w-full h-full bg-muted flex items-center justify-center">
                  <Sparkles size={32} className="text-muted-foreground/30" />
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 2. Content & Protocols ── */}
      <section className="bg-muted/30 py-24 border-t border-border/40 relative">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 grid grid-cols-1 xl:grid-cols-12 gap-16 lg:gap-24">

          {/* Main Clinical Data (Left) */}
          <div className="xl:col-span-8 space-y-24">

            {/* Overview */}
            {service.description && (
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <h2 className="font-serif text-3xl font-bold text-foreground mb-6 flex items-center gap-3">
                  <Info className="text-primary" size={24} /> Overview
                </h2>
                <div className="text-muted-foreground leading-[2] text-base space-y-6 font-light max-w-4xl">
                  {service.description.split("\n").filter(Boolean).map((para, i) => (
                    <p key={i} className="first:text-lg first:text-foreground/90">{para}</p>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Benefits */}
            {service.benefits && service.benefits.length > 0 && (
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <h2 className="font-serif text-3xl font-bold text-foreground mb-8 flex items-center gap-3">
                  <Sparkles className="text-primary" size={24} /> Transformational Benefits
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {service.benefits.map((benefitBlock, idx) => (
                    <div key={idx} className="bg-background border border-border/50 rounded-2xl p-6 shadow-sm">
                      <h4 className="text-foreground font-bold uppercase text-[11px] tracking-widest mb-4 pb-4 border-b border-border/50">
                        {benefitBlock.category}
                      </h4>
                      <ul className="space-y-3">
                        {benefitBlock.items.map((item, i) => (
                          <li key={i} className="flex items-start gap-3 text-muted-foreground text-sm font-light">
                            <CheckCircle2 size={16} className="text-primary shrink-0 mt-0.5" />
                            <span className="leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Candidacy (Ideal vs Not Recommended) */}
            {(service.idealCandidates?.length > 0 || service.notRecommendedFor?.length > 0) && (
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <h2 className="font-serif text-3xl font-bold text-foreground mb-8 flex items-center gap-3">
                  <ShieldCheck className="text-primary" size={24} /> Clinical Eligibility
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {service.idealCandidates?.length > 0 && (
                    <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6">
                      <h4 className="text-foreground font-bold uppercase text-[11px] tracking-widest mb-4 flex items-center gap-2">
                        <CheckCircle2 size={14} className="text-primary" /> Ideal Candidates
                      </h4>
                      <ul className="space-y-3">
                        {service.idealCandidates.map((item, i) => (
                          <li key={i} className="text-muted-foreground text-sm font-light leading-relaxed flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary/50 shrink-0 mt-1.5" /> {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {service.notRecommendedFor?.length > 0 && (
                    <div className="bg-destructive/5 border border-destructive/20 rounded-2xl p-6">
                      <h4 className="text-foreground font-bold uppercase text-[11px] tracking-widest mb-4 flex items-center gap-2">
                        <XCircle size={14} className="text-destructive" /> Not Recommended For
                      </h4>
                      <ul className="space-y-3">
                        {service.notRecommendedFor.map((item, i) => (
                          <li key={i} className="text-muted-foreground text-sm font-light leading-relaxed flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-destructive/50 shrink-0 mt-1.5" /> {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* Pre & Post Care */}
            {(service.beforeTreatment?.length > 0 || service.afterTreatment?.length > 0) && (
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <h2 className="font-serif text-3xl font-bold text-foreground mb-8 flex items-center gap-3">
                  <Activity className="text-primary" size={24} /> Care Protocol
                </h2>
                <div className="space-y-8">
                  {service.beforeTreatment?.length > 0 && (
                    <div>
                      <h4 className="text-foreground font-bold text-sm tracking-wide mb-4">Before Treatment</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {service.beforeTreatment.map((item, i) => (
                          <div key={i} className="flex items-center gap-3 bg-background border border-border/40 p-3 rounded-lg text-sm text-muted-foreground font-light">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary/50 shrink-0" /> {item}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  {service.afterTreatment?.length > 0 && (
                    <div>
                      <h4 className="text-foreground font-bold text-sm tracking-wide mb-4">After Treatment</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {service.afterTreatment.map((item, i) => (
                          <div key={i} className="flex items-center gap-3 bg-background border border-border/40 p-3 rounded-lg text-sm text-muted-foreground font-light">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary/50 shrink-0" /> {item}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* FAQs */}
            {service.faqs && service.faqs.length > 0 && (
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <h2 className="font-serif text-3xl font-bold text-foreground mb-8 flex items-center gap-3">
                  <HelpCircle className="text-primary" size={24} /> Frequently Asked Questions
                </h2>
                <div className="space-y-4">
                  {service.faqs.map((faq, idx) => (
                    <div key={idx} className="border border-border/50 bg-background rounded-xl overflow-hidden transition-all duration-300">
                      <button
                        onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                        className="w-full text-left px-6 py-4 flex items-center justify-between font-serif text-lg font-medium text-foreground hover:bg-muted/30"
                      >
                        {faq.question}
                        <span className={`text-primary transition-transform duration-300 ${activeFaq === idx ? 'rotate-180' : ''}`}>
                          ▼
                        </span>
                      </button>
                      <AnimatePresence>
                        {activeFaq === idx && (
                          <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                            <div className="px-6 pb-5 pt-1 text-muted-foreground font-light leading-relaxed text-sm">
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
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="xl:col-span-4 relative">
            <div className="sticky top-32 space-y-6">

              {/* Protocol Card */}
              {service.treatmentProtocol && (service.treatmentProtocol.recommendedProgram || service.treatmentProtocol.frequency) && (
                <div className="bg-background dark:bg-card/60 backdrop-blur-2xl border border-border/60 rounded-[2rem] p-8 shadow-xl">
                  <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary mb-6 flex items-center gap-3">
                    <span className="w-8 h-[1px] bg-primary"></span>
                    Treatment Protocol
                  </h3>

                  <ul className="space-y-6">
                    {service.treatmentProtocol.recommendedProgram && (
                      <li>
                        <span className="block text-[9px] uppercase tracking-widest text-muted-foreground mb-1">Recommended Program</span>
                        <span className="text-base text-foreground font-serif">{service.treatmentProtocol.recommendedProgram}</span>
                      </li>
                    )}
                    {service.treatmentProtocol.frequency && (
                      <li>
                        <span className="block text-[9px] uppercase tracking-widest text-muted-foreground mb-1">Frequency</span>
                        <span className="text-base text-foreground font-serif">{service.treatmentProtocol.frequency}</span>
                      </li>
                    )}
                    {service.treatmentProtocol.completeCourse && (
                      <li>
                        <span className="block text-[9px] uppercase tracking-widest text-muted-foreground mb-1">Complete Course</span>
                        <span className="text-base text-foreground font-serif">{service.treatmentProtocol.completeCourse}</span>
                      </li>
                    )}
                    {service.treatmentProtocol.combinationTreatments && (
                      <li>
                        <span className="block text-[9px] uppercase tracking-widest text-muted-foreground mb-1">Combination Treatments</span>
                        <span className="text-base text-foreground font-serif">{service.treatmentProtocol.combinationTreatments}</span>
                      </li>
                    )}
                  </ul>
                </div>
              )}

              {/* Variants Pricing Card */}
              {service.variants && service.variants.length > 0 && (
                <div className="bg-background dark:bg-card/60 backdrop-blur-2xl border border-border/60 rounded-[2rem] p-8 shadow-xl">
                  <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary mb-6 flex items-center gap-3">
                    <span className="w-8 h-[1px] bg-primary"></span>
                    Select Variant
                  </h3>
                  <div className="space-y-4">
                    {service.variants.map((variant, idx) => {
                      const isSelected = selectedVariantIdx === idx;
                      return (
                        <button
                          key={idx}
                          onClick={() => setSelectedVariantIdx(idx)}
                          className={`w-full text-left flex flex-col gap-1 p-4 rounded-xl border transition-all duration-300 ${
                            isSelected
                              ? "bg-primary/5 border-primary shadow-[0_4px_20px_rgba(202,163,86,0.15)] scale-[1.02]"
                              : "bg-muted/30 border-border/50 hover:border-primary/40 hover:bg-muted/50"
                          }`}
                        >
                          <div className="flex justify-between items-center w-full">
                            <span className={`font-bold text-sm ${isSelected ? 'text-primary' : 'text-foreground'}`}>
                              {variant.name}
                            </span>
                            <span className={`font-serif text-lg font-bold ${isSelected ? 'text-primary' : 'text-muted-foreground'}`}>
                              ₹{variant.price.toLocaleString()}
                            </span>
                          </div>
                          {variant.label && (
                            <span className={`text-[10px] uppercase tracking-widest ${isSelected ? 'text-primary/70' : 'text-muted-foreground'}`}>
                              {variant.label}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Book Button */}
              <div className="bg-primary text-primary-foreground rounded-[2rem] p-8 text-center shadow-2xl">
                <h3 className="font-serif text-2xl font-bold mb-2">Ready to transform?</h3>
                <p className="text-primary-foreground/80 text-sm font-light mb-6">Schedule a complimentary assessment with our clinical experts.</p>
                <Link href="#contact" className="inline-flex w-full items-center justify-center gap-2 py-4 bg-background text-foreground rounded-full hover:scale-[1.02] transition-transform shadow-lg">
                  <span className="font-bold text-[10px] text-black uppercase tracking-[0.2em]">Book Consultation</span>
                </Link>
              </div>

            </div>
          </motion.div>
        </div>
      </section>

      <BookConsultation defaultService={service.variants && service.variants.length > 0 ? `${service.name} - ${service.variants[selectedVariantIdx].name}` : service.name} />
    </main>
  );
}
