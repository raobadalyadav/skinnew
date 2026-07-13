"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, Users, Repeat, Tag } from "lucide-react";

interface Service {
  _id: string;
  name: string;
  slug: string;
  tagline: string;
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
  "face": "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300",
  "skin": "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
  "hair": "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
  "body": "bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300",
  "iv-therapy": "bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300",
};

const FILTERS = [
  { key: "all", label: "All Therapies" },
  { key: "face", label: "Face" },
  { key: "skin", label: "Skin" },
  { key: "hair", label: "Hair" },
  { key: "body", label: "Body" },
  { key: "iv-therapy", label: "IV Therapy" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("all");

  useEffect(() => {
    async function fetchServices() {
      try {
        const res = await fetch("/api/services");
        const data = await res.json();
        setServices(data);
      } catch (err) {
        console.error("Failed to fetch services:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchServices();
  }, []);

  const filtered = activeFilter === "all"
    ? services
    : services.filter((s) => s.category === activeFilter);

  return (
    <main className="min-h-screen bg-background">
      {/* Page Hero */}
      <section className="relative pt-28 pb-16 md:pt-36 md:pb-20 bg-[#f7f4ef] dark:bg-[#0a0f0e] border-b border-border/40 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/signature/SKIN.png')] bg-cover bg-center opacity-5 pointer-events-none" />
        <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-[10px] tracking-[0.3em] uppercase font-bold text-primary/80 mb-4 block"
          >
            Skins By Srishti
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-foreground leading-[1.05] tracking-tight mb-6"
          >
            Our Signature<br />
            <span className="italic font-light text-primary">Therapies</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-muted-foreground text-base md:text-lg max-w-xl leading-relaxed"
          >
            Advanced regenerative aesthetics and wellness — rooted in science, delivered with precision.
          </motion.p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="sticky top-0 z-30 bg-background/95 backdrop-blur-md border-b border-border/40">
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <div className="flex items-center gap-1 md:gap-2 overflow-x-auto py-3 hide-scrollbar">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                onClick={() => setActiveFilter(f.key)}
                className={`shrink-0 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-200 ${
                  activeFilter === f.key
                    ? "bg-foreground text-background shadow-sm"
                    : "bg-transparent text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Service Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-[380px] rounded-xl bg-muted animate-pulse" />
              ))}
            </div>
          ) : (
            <motion.div
              key={activeFilter}
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filtered.map((service) => (
                <motion.div key={service._id} variants={cardVariants}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="group block bg-card border border-border rounded-xl overflow-hidden hover:shadow-xl transition-shadow duration-300"
                  >
                    {/* Image */}
                    <div className="relative h-52 overflow-hidden bg-muted">
                      {service.image ? (
                        <Image
                          src={service.image}
                          alt={service.name}
                          fill
                          className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-muted text-muted-foreground text-sm">
                          No Image
                        </div>
                      )}
                      {service.isSignature && (
                        <div className="absolute top-3 right-3 bg-primary text-primary-foreground text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full shadow-md">
                          Signature
                        </div>
                      )}
                      <div className={`absolute top-3 left-3 text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full ${CATEGORY_COLORS[service.category] || ""}`}>
                        {CATEGORY_LABELS[service.category] || service.category}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      <h2 className="font-serif text-lg font-semibold text-foreground mb-1 leading-tight">
                        {service.name}
                      </h2>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-2">
                        {service.tagline}
                      </p>

                      <div className="flex flex-wrap gap-3 text-[11px] text-muted-foreground mb-4">
                        <span className="flex items-center gap-1">
                          <Clock size={12} className="text-primary/70" /> {service.duration || "—"}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users size={12} className="text-primary/70" />
                          {service.gender === "all" ? "Men & Women" : service.gender === "men" ? "Men" : "Women"}
                        </span>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="font-serif text-base font-bold text-foreground">
                          {service.priceLabel || "—"}
                        </span>
                        <span className="text-[11px] font-bold uppercase tracking-widest text-primary group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                          Details <ArrowRight size={11} />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          )}

          {!loading && filtered.length === 0 && (
            <div className="text-center py-24 text-muted-foreground font-serif italic text-xl">
              No services in this category yet.
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#f7f4ef] dark:bg-[#0a0f0e] border-t border-border/40">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h3 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-4">
            Not sure which therapy is right for you?
          </h3>
          <p className="text-muted-foreground text-sm leading-relaxed mb-8">
            Our clinical team will design a personalised protocol based on your unique needs and goals.
          </p>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-foreground text-background font-bold text-xs uppercase tracking-[0.2em] rounded-sm hover:bg-foreground/90 transition-colors"
          >
            Reserve a Consultation <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </main>
  );
}
