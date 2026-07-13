"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Clock, Users, Repeat, CheckCircle2 } from "lucide-react";
import { useParams } from "next/navigation";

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
  "face": "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300",
  "skin": "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
  "hair": "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
  "body": "bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300",
  "iv-therapy": "bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300",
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
        <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
      </div>
    );
  }

  if (notFound || !service) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background gap-6 text-center px-6">
        <h1 className="font-serif text-4xl font-bold text-foreground">Service Not Found</h1>
        <p className="text-muted-foreground">The therapy you're looking for doesn't exist or may have been removed.</p>
        <Link href="/services" className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-primary hover:opacity-80 transition-opacity">
          <ArrowLeft size={14} /> Back to All Therapies
        </Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative pt-24 md:pt-0 h-auto md:h-[60vh] min-h-[400px] overflow-hidden bg-[#0a0f0e]">
        {service.image && (
          <Image
            src={service.image}
            alt={service.name}
            fill
            priority
            className="object-cover object-top opacity-50"
            sizes="100vw"
          />
        )}
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent" />

        {/* Back button */}
        <div className="relative z-10 pt-8 px-6 md:px-12">
          <Link href="/services" className="inline-flex items-center gap-2 text-white/70 hover:text-white text-xs font-bold uppercase tracking-widest transition-colors">
            <ArrowLeft size={14} /> All Therapies
          </Link>
        </div>

        {/* Hero content */}
        <div className="absolute bottom-0 left-0 right-0 z-10 px-6 md:px-16 pb-12 md:pb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className={`text-[9px] font-bold uppercase tracking-widest px-3 py-1 rounded-full ${CATEGORY_COLORS[service.category] || "bg-white/10 text-white"}`}>
                {CATEGORY_LABELS[service.category] || service.category}
              </span>
              {service.isSignature && (
                <span className="text-[9px] font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-primary text-primary-foreground">
                  Signature Therapy
                </span>
              )}
            </div>
            <h1 className="font-serif text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-3">
              {service.name}
            </h1>
            <p className="text-white/70 text-base md:text-lg max-w-xl">
              {service.tagline}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-foreground text-background">
        <div className="max-w-5xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-background/20">
            {[
              { icon: null, label: "Price", value: service.priceLabel || "On Consultation" },
              { icon: Clock, label: "Duration", value: service.duration || "—" },
              { icon: Repeat, label: "Sessions", value: service.sessions || "Personalized" },
              { icon: Users, label: "Suitable For", value: service.gender === "all" ? "Men & Women" : service.gender === "men" ? "Men" : "Women" },
            ].map((stat) => (
              <div key={stat.label} className="px-6 py-6 text-center">
                <p className="text-background/50 text-[9px] font-bold uppercase tracking-widest mb-1">{stat.label}</p>
                <p className="font-serif text-base md:text-lg font-semibold text-background leading-tight">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16">
          
          {/* Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-6">
              About This Therapy
            </h2>
            <div className="text-muted-foreground leading-[1.9] text-[15px] space-y-4">
              {service.description.split("\n").filter(Boolean).map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </motion.div>

          {/* Best For */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-5"
          >
            <div className="bg-[#f7f4ef] dark:bg-card border border-border/40 rounded-xl p-7 md:p-8 sticky top-24">
              <h3 className="text-[11px] font-bold uppercase tracking-widest text-primary mb-5">
                Best For
              </h3>
              <ul className="space-y-3">
                {service.bestFor.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 size={15} className="text-primary mt-0.5 shrink-0" />
                    <span className="text-sm text-foreground leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-6 border-t border-border/40">
                <Link
                  href="/#contact"
                  className="w-full flex items-center justify-center gap-2 py-4 bg-foreground text-background font-bold text-xs uppercase tracking-[0.2em] rounded-sm hover:bg-foreground/90 transition-colors"
                >
                  Book a Consultation <ArrowRight size={13} />
                </Link>
                <p className="text-center text-muted-foreground text-[11px] mt-3">
                  Free personalised consultation with our clinical team
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-[#f7f4ef] dark:bg-[#0a0f0e] border-t border-border/40">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h3 className="font-serif text-2xl font-bold text-foreground mb-4">
            Ready to begin your transformation?
          </h3>
          <p className="text-muted-foreground text-sm leading-relaxed mb-8">
            Our experts will curate a personalised protocol for your unique skin and wellness goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-foreground text-background font-bold text-xs uppercase tracking-[0.2em] rounded-sm hover:bg-foreground/90 transition-colors"
            >
              Reserve Consultation <ArrowRight size={14} />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-border text-foreground font-bold text-xs uppercase tracking-[0.2em] rounded-sm hover:bg-muted transition-colors"
            >
              View All Therapies
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
