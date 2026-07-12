"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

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
        gsap.fromTo(
          el,
          { opacity: 0, y: 60 },
          {
            opacity: 1, y: 0, duration: 0.9, ease: "power3.out", delay: i * 0.15,
            scrollTrigger: { trigger: sectionRef.current, start: "top 70%", toggleActions: "play none none none" },
          }
        );
      });
      if (btnRef.current) {
        gsap.fromTo(
          btnRef.current,
          { opacity: 0, scale: 0.7 },
          {
            opacity: 1, scale: 1, duration: 0.7, ease: "back.out(1.5)", delay: 0.6,
            scrollTrigger: { trigger: sectionRef.current, start: "top 60%", toggleActions: "play none none none" },
          }
        );
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative w-full min-h-screen flex items-center overflow-hidden py-32">
      {/* Background — clean clinic spa */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600948836101-f9ffda59d250?q=80&w=2400&auto=format&fit=crop"
          alt="Clinic interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/45" />
      </div>

      <div className="max-w-[1400px] mx-auto w-full px-8 lg:px-16 relative z-10 flex flex-col items-center">
        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mb-0">
          {processSteps.map((step, index) => (
            <div
              key={index}
              ref={(el) => { cardRefs.current[index] = el; }}
              className="bg-[#111111] text-white p-8 lg:p-10 flex flex-col h-[400px] lg:h-[480px] justify-between shadow-2xl hover:-translate-y-2 transition-transform duration-500"
            >
              {/* Number */}
              <div className="text-teal-400 font-serif text-xl lg:text-2xl">{step.number}</div>
              {/* Description */}
              <div className="flex-1 flex items-center justify-end text-right mt-10 mb-10">
                <p className="text-lg lg:text-[22px] leading-[1.3] font-serif uppercase tracking-wide max-w-[280px]">
                  {step.description}
                </p>
              </div>
              {/* Footer meta */}
              <div>
                <div className="w-full h-px bg-white/15 mb-4" />
                <div className="flex items-center justify-between text-[11px] tracking-[0.18em] uppercase font-bold text-gray-400">
                  <div className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 border border-teal-400 inline-block" />
                    <span>{step.title}</span>
                  </div>
                  <span>{step.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Floating circle button — overlapping */}
        <a
          ref={btnRef}
          href="#"
          className="flex items-center justify-center w-28 h-28 lg:w-32 lg:h-32 rounded-full bg-teal-400 text-white hover:bg-teal-300 transition-all shadow-2xl shadow-teal-500/25 hover:scale-110 -mt-14 z-20"
        >
          <span className="text-xs font-bold tracking-[0.25em] uppercase text-center">
            SERVICES
          </span>
        </a>
      </div>
    </section>
  );
}
