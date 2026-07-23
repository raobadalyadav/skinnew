"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function YourMoveBanner() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(textRef.current, { opacity: 0, y: 80 }, {
        opacity: 1, y: 0, duration: 1.4, ease: "power4.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%", toggleActions: "play none none none" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-background text-foreground pt-16 md:pt-28 pb-10 flex flex-col items-center overflow-hidden"
    >
      {/* Warm glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] md:w-[700px] h-[200px] md:h-[300px] bg-[radial-gradient(ellipse,rgba(120,60,20,0.12)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto w-full relative z-10 flex flex-col items-center text-center">
        {/* Massive title with image mask */}
        <div ref={textRef} className="flex items-end justify-center">
          <h2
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
          Beyond skincare into regeneration          </h2>
          <span
            className="w-[clamp(18px,2.2vw,46px)] h-[clamp(18px,2.2vw,46px)] bg-primary rounded-full shrink-0 ml-[clamp(6px,1vw,14px)] mb-[clamp(4px,1vw,12px)] inline-block"
          />
        </div>
      </div>
    </section>
  );
}
