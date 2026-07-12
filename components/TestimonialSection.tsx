"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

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
      style={{ position: "relative", width: "100%", backgroundColor: "#f9f6f4", padding: "112px 64px", overflow: "hidden" }}
    >
      {/* Soft glows */}
      <div style={{ position: "absolute", top: "50%", left: "25%", width: "500px", height: "500px", background: "radial-gradient(circle, rgba(251,207,232,0.25) 0%, transparent 70%)", transform: "translateY(-50%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", top: "50%", right: "25%", width: "400px", height: "400px", background: "radial-gradient(circle, rgba(254,243,199,0.35) 0%, transparent 70%)", transform: "translateY(-50%)", pointerEvents: "none" }} />

      <div style={{ maxWidth: "1400px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        {/* Header */}
        <div style={{ display: "flex", flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between", marginBottom: "64px", flexWrap: "wrap", gap: "16px" }}>
          <h2
            ref={headingRef}
            style={{ fontFamily: "Georgia, serif", fontSize: "clamp(40px, 6vw, 72px)", color: "#1a1a1a", letterSpacing: "-0.02em", lineHeight: 1 }}
          >
            In their words.
          </h2>
          <p style={{ fontSize: "10px", letterSpacing: "0.22em", color: "#9ca3af", fontWeight: 700, textTransform: "uppercase", paddingBottom: "4px" }}>
            OVER 500+ REVIEWS ON GOOGLE
          </p>
        </div>

        {/* Cards grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "24px", marginBottom: "64px" }}>
          {testimonials.map((t, i) => (
            <div
              key={i}
              ref={(el) => { cardRefs.current[i] = el; }}
              style={{ position: "relative", borderRadius: "16px", overflow: "hidden", aspectRatio: "3/4", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "32px", boxShadow: "0 4px 24px rgba(0,0,0,0.1)", transition: "transform 0.5s, box-shadow 0.5s", cursor: "pointer" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.transform = "translateY(-8px)"; (e.currentTarget as HTMLDivElement).style.boxShadow = "0 20px 60px rgba(0,0,0,0.2)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)"; (e.currentTarget as HTMLDivElement).style.boxShadow = "0 4px 24px rgba(0,0,0,0.1)"; }}
            >
              {/* Photo background */}
              <img src={t.img} alt={t.label} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", zIndex: 0 }} />
              {/* Gradient overlay */}
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, transparent 40%, rgba(0,0,0,0.75) 100%)", zIndex: 1 }} />
              {/* Stars */}
              <div style={{ position: "relative", zIndex: 2, display: "flex", gap: "3px" }}>
                {[1,2,3,4,5].map((s) => (
                  <svg key={s} width="13" height="13" viewBox="0 0 24 24" fill="white"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                ))}
              </div>
              {/* Quote */}
              <div style={{ position: "relative", zIndex: 2, marginTop: "auto" }}>
                <p style={{ fontFamily: "Georgia, serif", fontSize: "20px", fontStyle: "italic", color: "#fff", lineHeight: 1.35, marginBottom: "20px" }}>
                  &ldquo;{t.quote}&rdquo;
                </p>
                <p style={{ fontSize: "10px", letterSpacing: "0.18em", fontWeight: 700, color: "rgba(255,255,255,0.65)", textTransform: "uppercase" }}>
                  {t.label}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{ display: "flex", justifyContent: "center" }}>
          <a
            href="#"
            style={{ display: "inline-flex", alignItems: "center", gap: "8px", backgroundColor: "#2dd4bf", color: "#fff", padding: "16px 36px", borderRadius: "999px", fontSize: "11px", fontWeight: 700, letterSpacing: "0.2em", textDecoration: "none", textTransform: "uppercase", boxShadow: "0 8px 30px rgba(45,212,191,0.35)", transition: "all 0.3s" }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="white"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            READ GOOGLE REVIEWS
          </a>
        </div>
      </div>
    </section>
  );
}
