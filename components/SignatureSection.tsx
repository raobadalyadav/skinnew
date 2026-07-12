"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const photos = [
  {
    src: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?q=80&w=1200&auto=format&fit=crop",
    alt: "Face profile skin",
    initTop: "25%", initLeft: "15%", initRot: -4, zIndex: 11,
    midTop: "12%", midLeft: "18%", midWidth: "22%", midRot: -6,
    finalTop: "5%", finalLeft: "5%", finalWidth: "20%", finalRot: -2,
  },
  {
    src: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=1200&auto=format&fit=crop",
    alt: "Lips treatment",
    initTop: "30%", initLeft: "33%", initRot: 2, zIndex: 12,
    midTop: "55%", midLeft: "20%", midWidth: "20%", midRot: 5,
    finalTop: "40%", finalLeft: "22%", finalWidth: "24%", finalRot: 4,
  },
  {
    src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1200&auto=format&fit=crop",
    alt: "Woman glowing skin",
    initTop: "20%", initLeft: "51%", initRot: -2, zIndex: 11,
    midTop: "10%", midLeft: "55%", midWidth: "22%", midRot: 3,
    finalTop: "80%", finalLeft: "15%", finalWidth: "18%", finalRot: -6,
  },
  {
    src: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1200&auto=format&fit=crop",
    alt: "Clinic room",
    initTop: "28%", initLeft: "69%", initRot: 4, zIndex: 10,
    midTop: "45%", midLeft: "58%", midWidth: "24%", midRot: -3,
    finalTop: "35%", finalLeft: "65%", finalWidth: "25%", finalRot: 2,
  },
];

export default function SignatureSection() {
  const containerRef = useRef<HTMLElement>(null);
  
  const sigTextRef = useRef<HTMLDivElement>(null);
  const natTextRef = useRef<HTMLDivElement>(null);
  const proofTextRef = useRef<HTMLHeadingElement>(null);

  const photoRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=300%",
          scrub: 1,
          pin: true,
        }
      });

      // Initial settings for hidden elements
      gsap.set(natTextRef.current, { opacity: 0, scale: 0.9, y: 30 });
      gsap.set(proofTextRef.current, { opacity: 0, y: 50 });

      // Phase 1 (0 to 1): SIGNATURE fades out, NATURAL PRECISION fades in, Photos scatter
      tl.to(sigTextRef.current, { opacity: 0, scale: 1.1, duration: 1 }, 0);
      tl.to(natTextRef.current, { opacity: 1, scale: 1, y: 0, duration: 1 }, 0);
      
      photos.forEach((p, i) => {
        tl.to(photoRefs.current[i], {
          top: p.midTop,
          left: p.midLeft,
          width: p.midWidth,
          rotation: p.midRot,
          duration: 1,
          ease: "power1.inOut"
        }, 0);
      });

      // Phase 2 (1 to 2): Hold state for scrolling
      tl.to({}, { duration: 0.5 }, 1);

      // Phase 3 (1.5 to 2.5): NATURAL PRECISION fades out, Proof text fades in, Photos scatter to final
      tl.to(natTextRef.current, { opacity: 0, scale: 1.1, duration: 1 }, 1.5);
      tl.to(proofTextRef.current, { opacity: 1, y: 0, duration: 1 }, 1.5);

      photos.forEach((p, i) => {
        tl.to(photoRefs.current[i], {
          top: p.finalTop,
          left: p.finalLeft,
          width: p.finalWidth,
          rotation: p.finalRot,
          duration: 1,
          ease: "power1.inOut"
        }, 1.5);
      });

    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} style={{ position: "relative", width: "100%", backgroundColor: "#000", height: "100vh", overflow: "hidden" }}>
      
      {/* Background texts */}
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none", zIndex: 0 }}>
        
        {/* SIGNATURE Text */}
        <span
          ref={sigTextRef}
          style={{
            fontFamily: "Georgia, serif",
            fontSize: "clamp(60px, 14vw, 180px)",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            color: "rgba(255,255,255,0.06)",
            WebkitTextStroke: "1px rgba(255,255,255,0.12)",
            userSelect: "none",
            whiteSpace: "nowrap",
            position: "absolute",
          }}
        >
          SIGNATURE
        </span>
        
        {/* NATURAL PRECISION Text */}
        <span
          ref={natTextRef}
          style={{
            fontFamily: "Georgia, serif",
            fontSize: "clamp(50px, 12vw, 150px)",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            color: "rgba(255,255,255,0.06)",
            WebkitTextStroke: "1px rgba(255,255,255,0.12)",
            userSelect: "none",
            whiteSpace: "nowrap",
            position: "absolute",
            textAlign: "center",
            lineHeight: 0.9,
          }}
        >
          NATURAL<br/>PRECISION
        </span>

      </div>

      {/* Proof Text at Top */}
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "flex-start", justifyContent: "center", paddingTop: "15vh", zIndex: 10, pointerEvents: "none" }}>
        <h2
          ref={proofTextRef}
          style={{ fontFamily: "Georgia, serif", fontSize: "clamp(32px, 4.5vw, 60px)", fontStyle: "italic", color: "#fff", textAlign: "center", maxWidth: "480px", lineHeight: 1.2, textShadow: "0 4px 40px rgba(0,0,0,0.8)" }}
        >
          The proof is<br />in the results.
        </h2>
      </div>

      {/* Scattered photos */}
      {photos.map((p, i) => (
        <div
          key={i}
          ref={(el) => { photoRefs.current[i] = el; }}
          style={{
            position: "absolute",
            top: p.initTop,
            left: p.initLeft,
            width: "16%",
            aspectRatio: "3/4",
            borderRadius: "12px",
            overflow: "hidden",
            boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
            zIndex: p.zIndex,
            transform: `rotate(${p.initRot}deg)`,
            transformOrigin: "center center",
          }}
        >
          <img src={p.src} alt={p.alt} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        </div>
      ))}

    </section>
  );
}
