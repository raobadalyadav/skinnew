"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const processSteps = [
  {
    number: "01",
    description: "FULL-FACE ANALYSIS. DISCUSS GOALS, EXPECTATIONS, AND OPTIONS.",
    title: "CONSULTATION",
    price: "£50",
  },
  {
    number: "02",
    description: "TAILORED PROCEDURE WITH PREMIUM PRODUCTS AND EXPERT TECHNIQUE.",
    title: "TREATMENT",
    price: "From £150",
  },
  {
    number: "03",
    description: "PERSONALISED RECOVERY PLAN AND COMPLIMENTARY FOLLOW-UP.",
    title: "AFTERCARE",
    price: "Included",
  },
];

export default function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const btnRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(el, { opacity: 0, y: 60 }, {
          opacity: 1, y: 0, duration: 0.9, ease: "power3.out", delay: i * 0.15,
          scrollTrigger: { trigger: sectionRef.current, start: "top 70%", toggleActions: "play none none none" },
        });
      });
      if (btnRef.current) {
        gsap.fromTo(btnRef.current, { opacity: 0, scale: 0.7 }, {
          opacity: 1, scale: 1, duration: 0.7, ease: "back.out(1.5)", delay: 0.6,
          scrollTrigger: { trigger: sectionRef.current, start: "top 60%", toggleActions: "play none none none" },
        });
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen flex items-center overflow-hidden py-24 md:py-32"
    >
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1600948836101-f9ffda59d250?q=80&w=2400&auto=format&fit=crop"
          alt="Clinic interior"
          fill
          className="object-cover block"
        />
        <div className="absolute inset-0 bg-background/70" />
      </div>

      <div className="max-w-[1400px] mx-auto w-full px-6 md:px-16 relative z-10 flex flex-col items-center">
        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full">
          {processSteps.map((step, index) => (
            <div
              key={index}
              ref={(el) => { cardRefs.current[index] = el; }}
              className="bg-card text-foreground p-8 md:p-10 flex flex-col h-[320px] sm:h-[360px] md:h-[460px] justify-between shadow-[0_20px_60px_rgba(0,0,0,0.1)] dark:shadow-[0_20px_60px_rgba(0,0,0,0.5)] transition-transform duration-500 hover:-translate-y-2"
            >
              <div className="font-serif text-2xl text-primary">{step.number}</div>
              <div className="flex-1 flex items-center justify-end text-right py-6 md:py-10">
                <p className="font-serif text-[clamp(15px,1.8vw,22px)] leading-[1.35] uppercase tracking-[0.03em] max-w-[280px]">
                  {step.description}
                </p>
              </div>
              <div>
                <div className="w-full h-[1px] bg-border mb-4" />
                <div className="flex items-center justify-between text-[9px] md:text-[11px] tracking-[0.18em] uppercase font-bold text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 border border-primary inline-block" />
                    <span>{step.title}</span>
                  </div>
                  <span>{step.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Floating circle button */}
        <Link
          ref={btnRef}
          href="#"
          className={cn(buttonVariants({ variant: "default" }), "flex items-center justify-center w-[100px] h-[100px] md:w-[120px] md:h-[120px] rounded-full bg-primary text-primary-foreground no-underline -mt-8 md:-mt-[60px] z-20 shadow-[0_20px_50px_rgba(45,212,191,0.3)] transition-all duration-300 hover:scale-110 hover:bg-primary/90 shrink-0")}
        >
          <span className="text-[10px] md:text-[11px] font-bold tracking-[0.2em] uppercase text-center leading-[1.3]">
            SERVICES
          </span>
        </Link>
      </div>
    </section>
  );
}
