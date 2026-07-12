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
      style={{ position: "relative", width: "100%", backgroundColor: "#080808", color: "#fff", padding: "112px 64px", display: "flex", flexDirection: "column", alignItems: "center", overflow: "hidden" }}
    >
      {/* Warm glow */}
      <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: "700px", height: "300px", background: "radial-gradient(ellipse, rgba(120,60,20,0.12) 0%, transparent 70%)", pointerEvents: "none" }} />

      <div style={{ maxWidth: "1400px", margin: "0 auto", width: "100%", position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>

        {/* Massive title with image mask */}
        <div ref={textRef} style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", marginBottom: "64px" }}>
          <h1
            style={{
              fontFamily: "Georgia, serif",
              fontSize: "clamp(72px, 14vw, 210px)",
              lineHeight: 0.82,
              letterSpacing: "-0.02em",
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
            style={{
              width: "clamp(18px, 2.2vw, 46px)",
              height: "clamp(18px, 2.2vw, 46px)",
              backgroundColor: "#2dd4bf",
              borderRadius: "50%",
              flexShrink: 0,
              marginLeft: "clamp(6px, 1vw, 14px)",
              marginBottom: "clamp(4px, 1vw, 12px)",
              display: "inline-block",
            }}
          />
        </div>

        {/* Nav links */}
        <div
          ref={linksRef}
          style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "32px 40px", marginBottom: "56px", maxWidth: "900px" }}
        >
          {footerLinks.map((link) => (
            <a
              key={link}
              href="#"
              style={{ fontSize: "10px", letterSpacing: "0.22em", fontWeight: 700, textTransform: "uppercase", color: "#fff", textDecoration: "none", transition: "color 0.3s" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#2dd4bf"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#fff"; }}
            >
              {link}
            </a>
          ))}
        </div>

        {/* Contact info */}
        <div
          ref={infoRef}
          style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", marginBottom: "56px", fontSize: "10px", letterSpacing: "0.18em", color: "#4b5563", textTransform: "uppercase", fontWeight: 600, lineHeight: 1.8 }}
        >
          <p>INFO@SHRISHTISAESTHETICS.COM &nbsp;—&nbsp; 01308 040 331 &nbsp;—&nbsp; @SHRISHTIS_AESTHETICS_</p>
          <p>851 SOUTH FIFTH STREET, FORTUNA HOUSE, MILTON KEYNES MK9 2PQ</p>
          <p>MON–FRI 10AM–6PM &nbsp;—&nbsp; SAT 11AM–3PM &nbsp;—&nbsp; SUN CLOSED</p>
        </div>

        <div style={{ width: "100%", maxWidth: "900px", height: "1px", backgroundColor: "rgba(255,255,255,0.08)", marginBottom: "32px" }} />

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", fontSize: "9px", letterSpacing: "0.1em", color: "#374151", textTransform: "uppercase" }}>
          <p>Nurse-Led Clinic in Central Milton Keynes · Est. 2019</p>
          <p style={{ textTransform: "none" }}>&copy; 2024 Shrishti&apos;s Aesthetics. Designed with care.</p>
        </div>
      </div>

      {/* Fixed floating chat button */}
      <div style={{ position: "fixed", bottom: "32px", right: "32px", zIndex: 9999 }}>
        <button
          style={{ width: "60px", height: "60px", borderRadius: "50%", backgroundColor: "#151515", border: "1px solid rgba(255,255,255,0.1)", boxShadow: "0 10px 40px rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", transition: "all 0.3s" }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#2dd4bf"; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#151515"; }}
        >
          <span style={{ fontSize: "9px", fontWeight: 700, letterSpacing: "0.15em", color: "#fff", textAlign: "center", lineHeight: 1.3, textTransform: "uppercase" }}>
            ASK<br />US.
          </span>
        </button>
      </div>
    </footer>
  );
}
