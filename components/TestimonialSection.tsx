"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    quote: "I flew in from Dubai specifically for Georgina. Worth every mile.",
    label: "INTERNATIONAL VISITOR",
    img: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?q=80&w=800&auto=format&fit=crop",
  },
  {
    quote: "Three years and counting. She delivers exactly what she promises, every time.",
    label: "RETURNING PATIENT",
    img: "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?q=80&w=800&auto=format&fit=crop",
  },
  {
    quote: "First time getting anything done. She made me feel completely safe. Results are so natural.",
    label: "FIRST-TIME CLIENT",
    img: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=800&auto=format&fit=crop",
  },
  {
    quote: "My friends can't tell. That's the whole point — enhanced but still me.",
    label: "SUBTLE ENHANCEMENT",
    img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=800&auto=format&fit=crop",
  },
];

export default function TestimonialSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headingRef.current, { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%", toggleActions: "play none none none" },
      });
      cardRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(el, { opacity: 0, y: 50 }, {
          opacity: 1, y: 0, duration: 0.9, ease: "power3.out", delay: i * 0.13,
          scrollTrigger: { trigger: sectionRef.current, start: "top 65%", toggleActions: "play none none none" },
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-muted py-16 md:py-28 px-6 md:px-16 overflow-hidden"
    >
      {/* Soft glows */}
      <div className="absolute top-1/2 left-1/4 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-rose-200/25 rounded-full blur-[80px] md:blur-[130px] -translate-y-1/2 pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 w-[250px] md:w-[400px] h-[250px] md:h-[400px] bg-orange-100/35 rounded-full blur-[80px] md:blur-[120px] -translate-y-1/2 pointer-events-none" />

      <div className="max-w-[1400px] mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-4">
          <h2
            ref={headingRef}
            className="font-serif text-[clamp(40px,6vw,72px)] text-foreground tracking-tight leading-none"
          >
            In their words.
          </h2>
          <p className="text-[9px] md:text-[10px] tracking-[0.22em] text-muted-foreground font-bold uppercase pb-1 md:pb-2">
            OVER 500+ REVIEWS ON GOOGLE
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12 md:mb-16">
          {testimonials.map((t, i) => (
            <div
              key={i}
              ref={(el) => { cardRefs.current[i] = el; }}
              className="group relative rounded-2xl overflow-hidden aspect-[3/4] flex flex-col justify-between p-6 md:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.1)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(0,0,0,0.2)] cursor-pointer"
            >
              {/* Photo background */}
              <Image src={t.img} alt={t.label} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover z-0 transition-transform duration-700 group-hover:scale-105" />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/75 z-10" />
              {/* Stars */}
              <div className="relative z-20 flex gap-1">
                {[1,2,3,4,5].map((s) => (
                  <Star key={s} size={13} className="fill-white text-white" />
                ))}
              </div>
              {/* Quote */}
              <div className="relative z-20 mt-auto">
                <p className="font-serif text-lg md:text-[20px] italic text-white leading-[1.35] mb-4 md:mb-5">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <p className="text-[9px] md:text-[10px] tracking-[0.18em] font-bold text-white/65 uppercase">
                  {t.label}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="flex justify-center">
          <Link href="#" className={cn(buttonVariants({ variant: "default" }), "gap-2 bg-primary text-primary-foreground px-8 md:px-9 py-3.5 md:py-4 h-auto rounded-full text-[10px] md:text-[11px] font-bold tracking-[0.2em] uppercase transition-all duration-300 shadow-[0_8px_30px_rgba(45,212,191,0.35)] hover:scale-105 hover:bg-primary/90")}>
            <Star size={15} className="fill-current" />
            READ GOOGLE REVIEWS
          </Link>
        </div>
      </div>
    </section>
  );
}
