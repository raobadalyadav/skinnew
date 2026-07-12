"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const paragraphs = [
  {
    text: "YOU'RE HERE FOR A REASON. YOU WANT TO LOOK AND FEEL YOUR BEST. YOU'RE READY TO TAKE THE NEXT STEP IN YOUR AESTHETIC JOURNEY.",
    align: "left",
  },
  {
    text: "YOU DESERVE TO FEEL CONFIDENT IN YOUR OWN SKIN. AT SHRISHTI'S AESTHETICS, WE OFFER A WIDE RANGE OF SERVICES DESIGNED TO HELP YOU LOOK AND FEEL YOUR BEST.",
    align: "right",
  },
  {
    text: "OUR TEAM IS DEDICATED TO PROVIDING YOU WITH THE HIGHEST LEVEL OF CARE, CLINICAL PRECISION, AND RESULTS THAT LOOK LIKE YOU — ONLY REFRESHED.",
    align: "left",
  },
];

export default function IntroSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".intro-para").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 60 },
          {
            opacity: 1,
            y: 0,
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section style={{ backgroundColor: "#000", width: "100%", padding: "140px 64px" }}>
      <div ref={containerRef} style={{ maxWidth: "1400px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "100px" }}>
        {paragraphs.map((p, i) => (
          <div
            key={i}
            className="intro-para"
            style={{
              width: "55%",
              alignSelf: p.align === "right" ? "flex-end" : "flex-start",
              textAlign: p.align as "left" | "right",
            }}
          >
            <p style={{ color: "#fff", fontSize: "clamp(18px, 2vw, 26px)", fontWeight: 500, lineHeight: 1.5, letterSpacing: "0.02em" }}>
              {p.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
