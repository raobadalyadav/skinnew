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
      style={{ position: "relative", width: "100%", minHeight: "100vh", display: "flex", alignItems: "center", overflow: "hidden", padding: "120px 0 80px" }}
    >
      {/* Background */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        <img
          src="https://images.unsplash.com/photo-1600948836101-f9ffda59d250?q=80&w=2400&auto=format&fit=crop"
          alt="Clinic interior"
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
        <div style={{ position: "absolute", inset: 0, backgroundColor: "rgba(0,0,0,0.45)" }} />
      </div>

      <div style={{ maxWidth: "1400px", margin: "0 auto", width: "100%", padding: "0 64px", position: "relative", zIndex: 10, display: "flex", flexDirection: "column", alignItems: "center" }}>
        {/* Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px", width: "100%", marginBottom: "0" }}>
          {processSteps.map((step, index) => (
            <div
              key={index}
              ref={(el) => { cardRefs.current[index] = el; }}
              style={{ backgroundColor: "#111", color: "#fff", padding: "40px", display: "flex", flexDirection: "column", height: "460px", justifyContent: "space-between", boxShadow: "0 20px 60px rgba(0,0,0,0.5)", transition: "transform 0.5s" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.transform = "translateY(-8px)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)"; }}
            >
              <div style={{ fontFamily: "Georgia, serif", fontSize: "24px", color: "#2dd4bf" }}>{step.number}</div>
              <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "flex-end", textAlign: "right", padding: "40px 0" }}>
                <p style={{ fontFamily: "Georgia, serif", fontSize: "clamp(16px, 1.8vw, 22px)", lineHeight: 1.35, textTransform: "uppercase", letterSpacing: "0.03em", maxWidth: "280px" }}>
                  {step.description}
                </p>
              </div>
              <div>
                <div style={{ width: "100%", height: "1px", backgroundColor: "rgba(255,255,255,0.12)", marginBottom: "16px" }} />
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 700, color: "#9ca3af" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ width: "6px", height: "6px", border: "1px solid #2dd4bf", display: "inline-block" }} />
                    <span>{step.title}</span>
                  </div>
                  <span>{step.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Floating circle button */}
        <a
          ref={btnRef}
          href="#"
          style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "120px", height: "120px", borderRadius: "50%", backgroundColor: "#2dd4bf", color: "#fff", textDecoration: "none", marginTop: "-60px", zIndex: 20, boxShadow: "0 20px 50px rgba(45,212,191,0.3)", transition: "all 0.3s", flexShrink: 0 }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.transform = "scale(1.1)"; (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "#5eead4"; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.transform = "scale(1)"; (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "#2dd4bf"; }}
        >
          <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", textAlign: "center", lineHeight: 1.3 }}>
            SERVICES
          </span>
        </a>
      </div>
    </section>
  );
}
