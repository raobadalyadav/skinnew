"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const photos = [
  {
    src: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?q=80&w=1200&auto=format&fit=crop",
    alt: "Skincare treatment",
    style: { position: "absolute" as const, top: "8%", left: "5%", width: "28%", aspectRatio: "3/4", transform: "rotate(-5deg)" },
    delay: 0,
  },
  {
    src: "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?q=80&w=1200&auto=format&fit=crop",
    alt: "Beautiful skin",
    style: { position: "absolute" as const, top: "2%", left: "30%", width: "20%", aspectRatio: "3/4", transform: "rotate(2deg)" },
    delay: 0.1,
  },
  {
    src: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=1200&auto=format&fit=crop",
    alt: "Lips treatment",
    style: { position: "absolute" as const, bottom: "4%", left: "22%", width: "22%", aspectRatio: "1/1", transform: "rotate(3deg)" },
    delay: 0.2,
  },
  {
    src: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1200&auto=format&fit=crop",
    alt: "Clinic room",
    style: { position: "absolute" as const, top: "10%", right: "4%", width: "26%", aspectRatio: "3/4", transform: "rotate(-2deg)" },
    delay: 0.3,
  },
];

export default function SignatureSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const photoRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (textRef.current) {
        gsap.fromTo(
          textRef.current,
          { opacity: 0 },
          {
            opacity: 1, duration: 1.4, ease: "power3.out",
            scrollTrigger: { trigger: sectionRef.current, start: "top 70%", toggleActions: "play none none none" },
          }
        );
      }
      photoRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { opacity: 0, scale: 0.8 },
          {
            opacity: 1, scale: 1, duration: 1.1, ease: "back.out(1.4)", delay: photos[i].delay + 0.3,
            scrollTrigger: { trigger: sectionRef.current, start: "top 65%", toggleActions: "play none none none" },
          }
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{ position: "relative", width: "100%", backgroundColor: "#000", height: "100vh", minHeight: "640px", overflow: "hidden" }}
    >
      {/* Ghost background text */}
      <div
        ref={textRef}
        style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none", zIndex: 0 }}
      >
        <span
          style={{
            fontFamily: "Georgia, serif",
            fontSize: "clamp(80px, 16vw, 200px)",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            color: "rgba(255,255,255,0.06)",
            WebkitTextStroke: "1px rgba(255,255,255,0.12)",
            userSelect: "none",
            whiteSpace: "nowrap",
          }}
        >
          SIGNATURE
        </span>
      </div>

      {/* Scattered photos */}
      {photos.map((photo, i) => (
        <div
          key={i}
          ref={(el) => { photoRefs.current[i] = el; }}
          style={{ ...photo.style, borderRadius: "12px", overflow: "hidden", boxShadow: "0 20px 60px rgba(0,0,0,0.5)", zIndex: 10 }}
        >
          <img src={photo.src} alt={photo.alt} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        </div>
      ))}
    </section>
  );
}
