"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

const footerLinks = ["CONTACT", "Q&A", "BLOG", "MEET THE TEAM", "PRIVACY", "COOKIES", "TERMS"];

export default function Footer() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(textRef.current, { opacity: 0, y: 80 }, {
        opacity: 1, y: 0, duration: 1.4, ease: "power4.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%", toggleActions: "play none none none" },
      });
      gsap.fromTo(linksRef.current, { opacity: 0, y: 20 }, {
        opacity: 1, y: 0, duration: 0.9, delay: 0.4, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 70%", toggleActions: "play none none none" },
      });
      gsap.fromTo(infoRef.current, { opacity: 0 }, {
        opacity: 1, duration: 0.9, delay: 0.7, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 60%", toggleActions: "play none none none" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={sectionRef}
      className="relative w-full bg-background text-foreground py-16 md:py-28 px-6 md:px-16 flex flex-col items-center overflow-hidden"
    >
      {/* Warm glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] md:w-[700px] h-[200px] md:h-[300px] bg-[radial-gradient(ellipse,rgba(120,60,20,0.12)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto w-full relative z-10 flex flex-col items-center text-center">

        {/* Massive title with image mask */}
        <div ref={textRef} className="flex items-end justify-center mb-12 md:mb-16">
          <h1
            className="font-serif text-[clamp(72px,14vw,210px)] leading-[0.82] tracking-tight"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?q=80&w=2600&auto=format&fit=crop')",
              backgroundSize: "cover",
              backgroundPosition: "center 30%",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            YOUR<br />MOVE
          </h1>
          <span
            className="w-[clamp(18px,2.2vw,46px)] h-[clamp(18px,2.2vw,46px)] bg-primary rounded-full shrink-0 ml-[clamp(6px,1vw,14px)] mb-[clamp(4px,1vw,12px)] inline-block"
          />
        </div>

        {/* Nav links */}
        <div
          ref={linksRef}
          className="flex flex-wrap justify-center gap-x-6 md:gap-x-10 gap-y-6 mb-12 md:mb-14 max-w-[900px]"
        >
          {footerLinks.map((link) => (
            <Link
              key={link}
              href="#"
              className="text-[9px] md:text-[10px] tracking-[0.22em] font-bold uppercase text-foreground no-underline transition-colors hover:text-primary"
            >
              {link}
            </Link>
          ))}
        </div>

        {/* Contact info */}
        <div
          ref={infoRef}
          className="flex flex-col items-center gap-2 mb-12 md:mb-14 text-[8px] md:text-[10px] tracking-[0.18em] text-muted-foreground uppercase font-semibold leading-[1.8]"
        >
          <p className="flex flex-wrap justify-center gap-x-3">
            <span>INFO@SHRISHTISAESTHETICS.COM</span>
            <span className="hidden sm:inline">—</span>
            <span>01308 040 331</span>
            <span className="hidden sm:inline">—</span>
            <span>@SHRISHTIS_AESTHETICS_</span>
          </p>
          <p>851 SOUTH FIFTH STREET, FORTUNA HOUSE, MILTON KEYNES MK9 2PQ</p>
          <p className="flex flex-wrap justify-center gap-x-3">
            <span>MON–FRI 10AM–6PM</span>
            <span className="hidden sm:inline">—</span>
            <span>SAT 11AM–3PM</span>
            <span className="hidden sm:inline">—</span>
            <span>SUN CLOSED</span>
          </p>
        </div>

        <div className="w-full max-w-[900px] h-[1px] bg-border mb-8" />

        <div className="flex flex-col items-center gap-2 text-[8px] md:text-[9px] tracking-[0.1em] text-muted-foreground uppercase">
          <p>Nurse-Led Clinic in Central Milton Keynes · Est. 2019</p>
          <p className="normal-case">&copy; 2024 Shrishti&apos;s Aesthetics. Designed with care.</p>
        </div>
      </div>

      {/* Fixed floating chat button */}
      <div className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-[9999]">
        <button
          className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-card border border-border shadow-[0_10px_40px_rgba(0,0,0,0.1)] flex items-center justify-center cursor-pointer transition-all duration-300 hover:bg-primary group"
        >
          <span className="text-[8px] md:text-[9px] font-bold tracking-[0.15em] text-foreground group-hover:text-primary-foreground text-center leading-[1.3] uppercase">
            ASK<br />US.
          </span>
        </button>
      </div>
    </footer>
  );
}
