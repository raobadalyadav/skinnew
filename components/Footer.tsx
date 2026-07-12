"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const footerLinks = ["CONTACT", "Q&A", "BLOG", "MEET THE TEAM", "PRIVACY", "COOKIES", "TERMS"];

export default function Footer() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        textRef.current,
        { opacity: 0, y: 80, scale: 0.92 },
        {
          opacity: 1, y: 0, scale: 1, duration: 1.4, ease: "power4.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 80%", toggleActions: "play none none none" },
        }
      );
      gsap.fromTo(
        linksRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1, y: 0, duration: 0.9, delay: 0.4, ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 70%", toggleActions: "play none none none" },
        }
      );
      gsap.fromTo(
        infoRef.current,
        { opacity: 0 },
        {
          opacity: 1, duration: 0.9, delay: 0.7, ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 60%", toggleActions: "play none none none" },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <footer ref={sectionRef} className="relative w-full bg-[#080808] text-white py-28 px-8 lg:px-16 flex flex-col items-center overflow-hidden">
      {/* Subtle warm glow at top */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-orange-900/15 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto w-full relative z-10 flex flex-col items-center text-center">

        {/* Massive title with image mask */}
        <div ref={textRef} className="relative mb-16 flex items-end justify-center">
          <h2
            className="font-serif leading-[0.8] tracking-tight"
            style={{
              fontSize: "clamp(72px, 14vw, 210px)",
              backgroundImage:
                "url('https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?q=80&w=2600&auto=format&fit=crop')",
              backgroundSize: "cover",
              backgroundPosition: "center 30%",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            YOUR<br />MOVE
          </h2>
          {/* Teal dot */}
          <span
            className="bg-teal-400 rounded-full flex-shrink-0 mb-[1vw]"
            style={{ width: "clamp(20px, 2.5vw, 50px)", height: "clamp(20px, 2.5vw, 50px)", marginLeft: "clamp(6px, 1vw, 16px)" }}
          />
        </div>

        {/* Nav links */}
        <div ref={linksRef} className="flex flex-wrap justify-center gap-x-8 gap-y-4 mb-14 max-w-4xl">
          {footerLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="text-[10px] tracking-[0.22em] font-bold uppercase hover:text-teal-400 transition-colors duration-300"
            >
              {link}
            </a>
          ))}
        </div>

        {/* Contact info */}
        <div ref={infoRef} className="flex flex-col items-center space-y-2 mb-14 text-[9px] md:text-[10px] tracking-[0.18em] text-gray-500 uppercase font-semibold leading-loose">
          <p>
            INFO@SHRAISHTISAESTHETICS.COM
            <span className="mx-3 text-gray-700">—</span>
            01308 040 331
            <span className="mx-3 text-gray-700">—</span>
            @SHRISHTIS_AESTHETICS_
          </p>
          <p>851 SOUTH FIFTH STREET, FORTUNA HOUSE, MILTON KEYNES MK9 2PQ</p>
          <p>
            MON–FRI 10AM–6PM
            <span className="mx-3 text-gray-700">—</span>
            SAT 11AM–3PM
            <span className="mx-3 text-gray-700">—</span>
            SUN CLOSED
          </p>
        </div>

        <div className="w-full max-w-5xl h-px bg-white/10 mb-8" />

        <div className="flex flex-col items-center space-y-2 text-[9px] tracking-[0.1em] text-gray-600 uppercase">
          <p>Nurse-Led Clinic in Central Milton Keynes · Est. 2019</p>
          <p className="normal-case">&copy; 2024 Shrishti&apos;s Aesthetics. Designed with care.</p>
        </div>
      </div>

      {/* Fixed floating chat button */}
      <div className="fixed bottom-8 right-8 z-50">
        <button className="w-16 h-16 rounded-full bg-[#151515] border border-white/10 shadow-2xl flex items-center justify-center hover:bg-teal-400 transition-all duration-300 group">
          <span className="text-[9px] font-bold tracking-widest text-white group-hover:text-white transition-colors text-center leading-tight">
            ASK<br />US.
          </span>
        </button>
      </div>
    </footer>
  );
}
