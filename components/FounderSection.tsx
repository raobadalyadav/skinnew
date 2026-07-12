"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function FounderSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(imgRef.current, { opacity: 0, x: -60 }, {
        opacity: 1, x: 0, duration: 1.1, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 70%", toggleActions: "play none none none" },
      });
      gsap.fromTo(cardRef.current, { opacity: 0, x: 60 }, {
        opacity: 1, x: 0, duration: 1.1, delay: 0.2, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 65%", toggleActions: "play none none none" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{ position: "relative", width: "100%", backgroundColor: "#f9f6f4", padding: "96px 64px", overflow: "hidden" }}
    >
      <div style={{ maxWidth: "1400px", margin: "0 auto", display: "flex", alignItems: "center", gap: "0" }}>
        {/* Photo */}
        <div
          ref={imgRef}
          style={{ width: "42%", height: "660px", borderRadius: "4px", overflow: "hidden", boxShadow: "0 30px 80px rgba(0,0,0,0.2)", flexShrink: 0 }}
        >
          <img
            src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1400&auto=format&fit=crop"
            alt="Georgina Sexton Founder"
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" }}
          />
        </div>

        {/* Content card overlapping */}
        <div
          ref={cardRef}
          style={{ width: "56%", marginLeft: "-80px", position: "relative", zIndex: 10 }}
        >
          <div style={{ backgroundColor: "rgba(255,255,255,0.97)", backdropFilter: "blur(12px)", padding: "64px", boxShadow: "0 30px 80px rgba(0,0,0,0.12)", borderRadius: "4px", border: "1px solid rgba(0,0,0,0.06)" }}>
            <span style={{ fontSize: "10px", letterSpacing: "0.25em", color: "#9ca3af", textTransform: "uppercase", fontWeight: 700, display: "block", marginBottom: "20px" }}>
              THE FOUNDER
            </span>
            <h2 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(36px, 4vw, 58px)", color: "#1a1a1a", letterSpacing: "-0.02em", lineHeight: 1.05, marginBottom: "28px" }}>
              Led by<br />Georgina Sexton.
            </h2>
            <p style={{ color: "#6b7280", fontSize: "15px", lineHeight: 1.7, marginBottom: "40px", maxWidth: "420px" }}>
              NHS medical background. Trained internationally — Russia, the US, Europe. Founded 2019. Known for natural, full-face rejuvenation and clinical precision.
            </p>
            <div style={{ width: "100%", height: "1px", backgroundColor: "#e5e7eb", marginBottom: "40px" }} />
            <h3 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(24px, 2.5vw, 36px)", fontStyle: "italic", color: "#1a1a1a", lineHeight: 1.3, marginBottom: "48px" }}>
              &ldquo;We genuinely care about your results.&rdquo;
            </h3>
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <a
                href="#"
                style={{ display: "inline-flex", alignItems: "center", gap: "8px", backgroundColor: "#2dd4bf", color: "#fff", padding: "16px 36px", borderRadius: "999px", fontSize: "11px", fontWeight: 700, letterSpacing: "0.2em", textDecoration: "none", textTransform: "uppercase", boxShadow: "0 8px 30px rgba(45,212,191,0.35)", transition: "all 0.3s" }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="white"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                READ HER STORY
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
