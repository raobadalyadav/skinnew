"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const photos = [
  {
    src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1200&auto=format&fit=crop",
    alt: "Woman glowing skin",
    style: { position: "absolute" as const, top: "5%", left: "4%", width: "28%", aspectRatio: "3/4", transform: "rotate(-4deg)" },
    delay: 0,
  },
  {
    src: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?q=80&w=1200&auto=format&fit=crop",
    alt: "Face profile skin",
    style: { position: "absolute" as const, top: "0%", right: "12%", width: "22%", aspectRatio: "3/4", transform: "rotate(3deg)" },
    delay: 0.15,
  },
  {
    src: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=1200&auto=format&fit=crop",
    alt: "Woman lips beauty",
    style: { position: "absolute" as const, bottom: "2%", left: "18%", width: "24%", aspectRatio: "1/1", transform: "rotate(2deg)" },
    delay: 0.25,
  },
  {
    src: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1200&auto=format&fit=crop",
    alt: "Aesthetic clinic interior",
    style: { position: "absolute" as const, bottom: "5%", right: "3%", width: "24%", aspectRatio: "4/5", transform: "rotate(-2deg)" },
    delay: 0.35,
  },
];

export default function ProofSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const photoRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      photoRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { opacity: 0, scale: 0.85, y: 40 },
          {
            opacity: 1, scale: 1, y: 0, duration: 1.1, ease: "power3.out", delay: photos[i].delay,
            scrollTrigger: { trigger: sectionRef.current, start: "top 70%", toggleActions: "play none none none" },
          }
        );
      });
      if (textRef.current) {
        gsap.fromTo(
          textRef.current,
          { opacity: 0, y: 30 },
          {
            opacity: 1, y: 0, duration: 1.2, ease: "power3.out",
            scrollTrigger: { trigger: sectionRef.current, start: "top 65%", toggleActions: "play none none none" },
          }
        );
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{ position: "relative", width: "100%", backgroundColor: "#000", height: "100vh", minHeight: "600px", overflow: "hidden" }}
    >
      {photos.map((photo, i) => (
        <div
          key={i}
          ref={(el) => { photoRefs.current[i] = el; }}
          style={{ ...photo.style, borderRadius: "12px", overflow: "hidden", boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}
        >
          <img src={photo.src} alt={photo.alt} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        </div>
      ))}

      {/* Centred overlay text */}
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", zIndex: 10, pointerEvents: "none" }}>
        <h2
          ref={textRef}
          style={{ fontFamily: "Georgia, serif", fontSize: "clamp(32px, 4.5vw, 60px)", fontStyle: "italic", color: "#fff", textAlign: "center", maxWidth: "480px", lineHeight: 1.2, textShadow: "0 4px 40px rgba(0,0,0,0.8)" }}
        >
          The proof is<br />in the results.
        </h2>
      </div>
    </section>
  );
}
