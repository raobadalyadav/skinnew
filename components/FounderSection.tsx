"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

export default function FounderSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const ctx = gsap.context(() => {
      // Elegant fade-up and slight scale for the image
      gsap.fromTo(
        imgRef.current,
        { opacity: 0, y: 40, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none none",
          },
        }
      );

      // Smooth fade-up for the content card
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          delay: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none none",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-background py-20 md:py-32 px-5 md:px-12 lg:px-20 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row items-center justify-center">

        {/* Photo */}
        <div
          ref={imgRef}
          className="w-full lg:w-[45%] h-[500px] lg:h-[700px] rounded-3xl overflow-hidden relative shadow-2xl z-0"
        >
          <Image
            src="/founder.png"
            alt="Srishti Founder"
            fill
            className="object-cover object-top"
            sizes="(max-width: 1024px) 100vw, 45vw"
          />
        </div>

        {/* Content Card */}
        <div
          ref={cardRef}
          className="w-full lg:w-[55%] -mt-20 lg:mt-0 lg:-ml-24 relative z-10 px-4 sm:px-10 lg:px-0"
        >
          <div className="bg-card/90 dark:bg-card/80 backdrop-blur-xl p-8 sm:p-12 lg:p-16 shadow-[0_20px_60px_rgba(0,0,0,0.08)] dark:shadow-[0_20px_60px_rgba(0,0,0,0.4)] rounded-3xl border border-border/40">
            <span className="text-[10px] md:text-[11px] tracking-[0.2em] text-primary uppercase font-bold block mb-4">
              Meet The Founder
            </span>

            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-foreground tracking-tight leading-[1.1] mb-6">
              Led by Srishti.
            </h2>

            <p className="text-muted-foreground text-sm sm:text-base md:text-lg leading-[1.8] mb-8 max-w-xl">
              Srishti is a USA–IAO Accredited & Certified Non-Invasive Celebrity Cosmetologist, specializing in advanced regenerative aesthetics, skin rejuvenation, and wellness therapies.

            </p>

            {/* Elegant Divider */}
            <div className="w-16 h-[2px] bg-primary/60 mb-8 rounded-full" />

            <h3 className="font-serif text-2xl sm:text-3xl italic text-foreground leading-[1.4] mb-10">
              &ldquo;Where Luxury Meets Regenerative Science.&rdquo;
            </h3>

            <div className="flex justify-start">
              <Link
                href="/founder"
                className="inline-flex items-center justify-center w-full sm:w-auto bg-black dark:bg-white hover:bg-black/90 dark:hover:bg-white/90 px-8 py-5 h-auto rounded-full transition-all duration-300 hover:scale-105 shadow-xl"
              >
                <span className="text-white !text-white dark:text-black dark:!text-black text-[11px] font-bold tracking-[0.2em] uppercase">
                  Read Her Story
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
