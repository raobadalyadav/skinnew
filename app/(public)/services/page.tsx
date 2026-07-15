"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

interface ServiceVariant {
  name: string;
  price: number;
  label?: string;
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
}

const FILTERS = [
  { key: "all", label: "All Therapies" },
  { key: "face", label: "Face" },
  { key: "skin", label: "Skin" },
  { key: "hair", label: "Hair" },
  { key: "body", label: "Body" },
  { key: "iv-therapy", label: "IV" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const ITEMS_PER_PAGE = 9;

  useEffect(() => {
    setCurrentPage(1);
  }, [activeFilter]);

  useEffect(() => {
    async function fetchServices() {
      setLoading(true);
      try {
        const res = await fetch(`/api/services?page=${currentPage}&limit=${ITEMS_PER_PAGE}&category=${activeFilter}`);
        const data = await res.json();
        setServices(data.data || []);
        if (data.pagination) {
          setTotalPages(data.pagination.totalPages);
        }
      } catch (err) {
        console.error("Failed to fetch services:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchServices();
  }, [currentPage, activeFilter]);

  const filtered = services;

  return (
    <main className="min-h-screen bg-background selection:bg-primary/20 relative">

      {/* ── Abstract Ambient Glow ── */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80vw] max-w-4xl h-[60vh] bg-primary/5 rounded-[100%] blur-[120px] pointer-events-none z-0" />

      {/* ── 1. Page Hero ── */}
      <section className="relative z-10 pt-32 pb-16 md:pt-48 md:pb-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-left">

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="font-serif text-5xl md:text-7xl lg:text-[6rem] text-foreground leading-[1] tracking-tight mb-6"
          >
            Signature Therapies.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="text-muted-foreground text-[10px] md:text-[11px] font-bold uppercase tracking-[0.25em] max-w-2xl leading-[1.8]"
          >
            Advanced regenerative aesthetics and wellness, rooted in science, delivered with absolute precision.
          </motion.p>

        </div>
      </section>

      {/* ── 2. Minimalist Filters ── */}
      <section className="sticky top-[72px] md:top-[88px] z-40 bg-background/80 backdrop-blur-xl border-y border-border/30 py-4 shadow-[0_4px_30px_rgba(0,0,0,0.02)]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex items-center justify-start md:justify-center gap-4 md:gap-8 overflow-x-auto hide-scrollbar">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                onClick={() => setActiveFilter(f.key)}
                className={`shrink-0 text-[10px] md:text-[11px] font-bold uppercase tracking-[0.2em] transition-all duration-300 pb-1 border-b-2 ${activeFilter === f.key
                  ? "text-foreground border-foreground"
                  : "text-muted-foreground border-transparent hover:text-foreground"
                  }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. High-Fashion Editorial Grid ── */}
      <section className="py-20 md:py-32 relative z-10">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="flex flex-col gap-6">
                  <div className="h-[450px] md:h-[550px] rounded-2xl bg-muted animate-pulse" />
                  <div className="h-6 w-3/4 bg-muted animate-pulse rounded" />
                  <div className="h-4 w-full bg-muted animate-pulse rounded" />
                </div>
              ))}
            </div>
          ) : (
            <motion.div
              key={activeFilter}
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20"
            >
              <AnimatePresence mode="popLayout">
                {filtered.map((service) => (
                  <motion.div key={service._id} variants={cardVariants} layout>
                    <Link
                      href={`/services/${service.slug}`}
                      className="group flex flex-col gap-6"
                    >
                      {/* Editorial Image Container */}
                      <div className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden bg-muted">
                        {service.image ? (
                          <Image
                            src={service.image}
                            alt={service.name}
                            fill
                            className="object-cover object-center group-hover:scale-105 transition-transform duration-1000 ease-out"
                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center bg-card text-muted-foreground gap-3">
                            <Sparkles size={24} className="opacity-40" />
                            <span className="text-[10px] uppercase tracking-widest font-bold">Image Pending</span>
                          </div>
                        )}

                        {/* Subtle inner shadow for depth */}
                        <div className="absolute inset-0 border border-black/5 dark:border-white/5 rounded-3xl pointer-events-none" />
                      </div>

                      {/* Ultra-Clean Typography Block */}
                      <div className="flex flex-col px-2">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-primary mb-2 block">
                          {service.suitableFor}
                        </span>
                        <div className="flex items-start justify-between gap-4 mb-3">
                          <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground leading-[1.1] tracking-tight group-hover:text-primary transition-colors duration-300">
                            {service.name}
                          </h2>
                          <span className="shrink-0 font-sans text-sm font-medium text-foreground bg-muted/50 px-3 py-1 rounded-full">
                            {service.variants && service.variants.length > 0 ? (service.variants[0].label ? `${service.variants[0].label} ₹${service.variants[0].price.toLocaleString()}` : `From ₹${service.variants[0].price.toLocaleString()}`) : "Consult"}
                          </span>
                        </div>
                        <p className="text-muted-foreground text-sm md:text-[15px] leading-relaxed line-clamp-2 font-light">
                          {service.description}
                        </p>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}

          {/* ── Pagination UI ── */}
          {!loading && totalPages > 1 && (
            <div className="flex justify-center items-center gap-4 mt-20">
              <button
                onClick={() => {
                  setCurrentPage((p) => Math.max(1, p - 1));
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                disabled={currentPage === 1}
                className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground hover:text-foreground disabled:opacity-30 transition-colors"
              >
                Prev
              </button>
              
              <div className="flex items-center gap-1 md:gap-2">
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setCurrentPage(i + 1);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className={`w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-full text-xs md:text-sm transition-all duration-300 ${
                      currentPage === i + 1
                        ? "bg-foreground text-background font-medium"
                        : "hover:bg-muted text-muted-foreground"
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>

              <button
                onClick={() => {
                  setCurrentPage((p) => Math.min(totalPages, p + 1));
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                disabled={currentPage === totalPages}
                className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground hover:text-foreground disabled:opacity-30 transition-colors"
              >
                Next
              </button>
            </div>
          )}

          {!loading && filtered.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="text-center py-32 flex flex-col items-center justify-center border border-dashed border-border/60 rounded-3xl"
            >
              <Sparkles className="text-muted-foreground/30 w-12 h-12 mb-4" />
              <p className="text-muted-foreground font-serif italic text-2xl">
                No treatments found.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* ── 4. Footer CTA ── */}
      <section className="py-24 bg-background border-t border-border/20 text-center px-6 relative overflow-hidden">
        <div className="max-w-2xl mx-auto relative z-10">
          <h3 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
            Awaits your discovery.
          </h3>
          <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-10 max-w-lg mx-auto font-light">
            Our clinical team will design a personalised protocol based on your unique needs and goals.
          </p>
          <div className="flex justify-center">
            <Link
              href="/#contact"
              className="group flex items-center justify-center gap-2 px-10 py-5 bg-black dark:bg-white rounded-full hover:bg-black/90 dark:hover:bg-white/90 transition-all duration-300 hover:scale-[1.03] shadow-xl"
            >
              <span className="flex items-center gap-2 text-white !text-white dark:text-black dark:!text-black font-bold text-[11px] uppercase tracking-[0.2em]">
                Reserve Consultation <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
