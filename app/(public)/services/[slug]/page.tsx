"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles, Clock, CalendarDays, Droplets, ArrowUpRight, Users } from "lucide-react";
import { useParams } from "next/navigation";
import BookConsultation from "@/components/BookConsultation";

interface Service {
  _id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  category: string;
  gender: string;
  priceLabel: string;
  duration: string;
  sessions: string;
  image: string;
  isSignature: boolean;
  bestFor: string[];
}

const CATEGORY_LABELS: Record<string, string> = {
  "face": "Face",
  "skin": "Skin",
  "hair": "Hair",
  "body": "Body",
  "iv-therapy": "IV Therapy",
};

const CATEGORY_COLORS: Record<string, string> = {
  "face": "bg-rose-500/10 text-rose-600 dark:bg-rose-500/20 dark:text-rose-400 border-rose-500/20",
  "skin": "bg-amber-500/10 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400 border-amber-500/20",
  "hair": "bg-emerald-500/10 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400 border-emerald-500/20",
  "body": "bg-violet-500/10 text-violet-700 dark:bg-violet-500/20 dark:text-violet-400 border-violet-500/20",
  "iv-therapy": "bg-sky-500/10 text-sky-700 dark:bg-sky-500/20 dark:text-sky-400 border-sky-500/20",
};

// Abstract gradients for categories to make the background feel premium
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
      
      {/* ── Abstract Ambient Glow ── */}
      <div className={`absolute top-0 left-0 w-full h-[80vh] bg-gradient-to-b ${bgGradient} pointer-events-none z-0`} />
      
      {/* ── 1. Spacing for Fixed Navbar ── */}
      <div className="h-24 md:h-32 w-full relative z-10" />

      {/* ── 2. Premium Split Hero ── */}
      <section className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 pb-20 pt-4">
        
        {/* Back Button Always at Top */}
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
        
          {/* Left: Content */}
          <div className="flex flex-col justify-center xl:col-span-7 order-2 xl:order-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
            >
            
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className={`text-[9px] font-bold uppercase tracking-[0.2em] px-4 py-2 rounded-full border backdrop-blur-md ${badgeColor}`}>
                {CATEGORY_LABELS[service.category] || service.category}
              </span>
              {service.isSignature && (
                <span className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.2em] px-4 py-2 rounded-full bg-primary text-primary-foreground shadow-[0_4px_14px_rgba(202,163,86,0.3)] dark:shadow-[0_4px_14px_rgba(202,163,86,0.15)]">
                  <Sparkles size={10} className="fill-current" /> Signature
                </span>
              )}
            </div>

            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground leading-[1.05] mb-6 tracking-tight">
              {service.name}
            </h1>
            
            <p className="text-muted-foreground text-lg md:text-xl leading-[1.8] mb-12 max-w-2xl font-light">
              {service.tagline}
            </p>

            {/* Premium Glass Stats */}
            <div className="flex flex-wrap gap-4">
              {[
                { icon: Droplets, label: "Price", value: service.priceLabel || "Consult" },
                { icon: Clock, label: "Duration", value: service.duration || "—" },
                { icon: CalendarDays, label: "Sessions", value: service.sessions || "Custom" },
                { icon: Users, label: "Suitable For", value: service.gender === "all" ? "Men & Women" : service.gender === "men" ? "Men" : "Women" },
              ].map((stat, i) => (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 + (i * 0.1) }}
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

          {/* Right: Premium Uncropped Image with floating elements */}
          <div className="xl:col-span-5 order-1 xl:order-2 w-full h-[50vh] sm:h-[60vh] xl:h-[75vh] relative group perspective-1000">
            <motion.div
            initial={{ opacity: 0, scale: 0.9, rotateY: 10 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="w-full h-full relative rounded-[2rem] overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.15)] dark:shadow-[0_30px_80px_rgba(0,0,0,0.5)] border border-border/30 transform-gpu"
          >
            {service.image ? (
              <Image
                src={service.image}
                alt={service.name}
                fill
                priority
                className="object-cover hover:scale-105 transition-transform duration-1000 ease-out"
                sizes="(max-width: 1280px) 100vw, 40vw"
              />
            ) : (
              <div className="w-full h-full bg-muted flex items-center justify-center">
                <Sparkles size={32} className="text-muted-foreground/30" />
              </div>
            )}
            
            {/* Cinematic Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none opacity-60" />
            
            {/* Floating Glass Element on Image */}
            <div className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl bg-black/20 backdrop-blur-2xl border border-white/20 text-white shadow-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-4 group-hover:translate-y-0">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/70 mb-1">Suitable For</p>
              <p className="text-lg font-serif">
                {service.gender === "all" ? "Men & Women" : service.gender === "men" ? "Men" : "Women"}
              </p>
            </div>
          </motion.div>
          </div>
        </div>
      </section>

      {/* ── 3. Main Content Area ── */}
      <section className="bg-muted/30 py-24 lg:py-32 border-t border-border/40 relative">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          
          {/* Description */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 xl:col-span-8"
          >
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-10 leading-tight">
              The <span className="italic text-muted-foreground">Science</span> behind<br/>
              the results.
            </h2>
            <div className="text-muted-foreground leading-[2] text-base md:text-lg space-y-6 font-light max-w-3xl">
              {service.description.split("\n").filter(Boolean).map((para, i) => (
                <p key={i} className="first:text-xl first:font-normal first:text-foreground/90 first:leading-relaxed">{para}</p>
              ))}
            </div>
          </motion.div>

          {/* Sticky Sidebar: Best For & Booking */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 xl:col-span-4 relative"
          >
            <div className="bg-background/80 dark:bg-card/60 backdrop-blur-2xl border border-border/60 rounded-[2rem] p-8 md:p-10 sticky top-32 shadow-[0_20px_60px_rgba(0,0,0,0.06)] dark:shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
              <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary mb-8 flex items-center gap-3">
                <span className="w-8 h-[1px] bg-primary"></span>
                Best For Treating
              </h3>
              
              <ul className="space-y-5">
                {service.bestFor.map((item) => (
                  <li key={item} className="flex items-start gap-4">
                    <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 size={12} className="text-primary" />
                    </div>
                    <span className="text-[15px] text-foreground leading-relaxed font-medium">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-10 pt-8 border-t border-border/40">
                <Link
                  href="#contact"
                  className="group w-full flex items-center justify-center gap-2 py-5 bg-black dark:bg-white rounded-full hover:bg-black/90 dark:hover:bg-white/90 transition-all duration-300 hover:scale-[1.03] shadow-[0_10px_30px_rgba(0,0,0,0.15)] dark:shadow-[0_10px_30px_rgba(255,255,255,0.15)]"
                >
                  <span className="flex items-center gap-2 text-white !text-white dark:text-black dark:!text-black font-bold text-[11px] uppercase tracking-[0.2em]">
                    Book Consultation <ArrowUpRight size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </span>
                </Link>
                <p className="text-center text-muted-foreground text-[10px] mt-5 uppercase tracking-[0.15em] font-medium">
                  Complimentary Assessment
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── 4. Premium Footer CTA ── */}
      <section className="py-32 bg-background relative overflow-hidden">
        {/* Decorative background circle */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <h3 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 tracking-tight">
            Ready to <span className="italic text-primary">elevate</span><br />your wellness?
          </h3>
          <p className="text-muted-foreground text-lg md:text-xl leading-relaxed mb-12 max-w-2xl mx-auto font-light">
            Our experts will curate a personalized protocol for your unique skin and wellness goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
            <Link
              href="#contact"
              className="group flex items-center justify-center gap-2 px-10 py-5 bg-black dark:bg-white rounded-full hover:bg-black/90 dark:hover:bg-white/90 transition-all duration-300 hover:scale-[1.03] shadow-2xl w-full sm:w-auto"
            >
              <span className="flex items-center gap-2 text-white !text-white dark:text-black dark:!text-black font-bold text-[11px] uppercase tracking-[0.2em]">
                Reserve Consultation <ArrowUpRight size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </span>
            </Link>
            <Link
              href="/services"
              className="group flex items-center justify-center gap-2 px-10 py-5 border border-border hover:border-foreground text-foreground font-bold text-[11px] uppercase tracking-[0.2em] rounded-full transition-all duration-300 w-full sm:w-auto hover:bg-foreground/5"
            >
              View All Therapies
            </Link>
          </div>
        </div>
      </section>
      <BookConsultation defaultService={service.name} />
    </main>
  );
}
