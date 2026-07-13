"use client";

import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

interface Service {
  _id: string;
  name: string;
  slug: string;
  tagline: string;
  category: string;
  priceLabel: string;
  duration: string;
  image: string;
}

const CATEGORY_LABELS: Record<string, string> = {
  "face": "Face",
  "skin": "Skin",
  "hair": "Hair",
  "body": "Body",
  "iv-therapy": "IV Therapy",
};

// ─── GSAP scattered photo layout positions ──────────────────────────────────
const PHOTO_LAYOUTS = [
  {
    initTop: "25%", initLeft: "15%", initWidth: "22%", initRot: -4, zIndex: 11,
    midTop: "12%", midLeft: "18%", midWidth: "26%", midRot: -6,
    finalTop: "5%", finalLeft: "5%", finalWidth: "22%", finalRot: -2,
    mInitTop: "15%", mInitLeft: "5%", mInitWidth: "65%",
    mMidTop: "5%", mMidLeft: "0%", mMidWidth: "70%",
    mFinalTop: "5%", mFinalLeft: "-5%", mFinalWidth: "60%",
  },
  {
    initTop: "30%", initLeft: "33%", initWidth: "22%", initRot: 2, zIndex: 12,
    midTop: "55%", midLeft: "20%", midWidth: "22%", midRot: 5,
    finalTop: "40%", finalLeft: "22%", finalWidth: "28%", finalRot: 4,
    mInitTop: "25%", mInitLeft: "30%", mInitWidth: "60%",
    mMidTop: "35%", mMidLeft: "25%", mMidWidth: "75%",
    mFinalTop: "45%", mFinalLeft: "30%", mFinalWidth: "80%",
  },
  {
    initTop: "20%", initLeft: "51%", initWidth: "22%", initRot: -2, zIndex: 11,
    midTop: "10%", midLeft: "55%", midWidth: "26%", midRot: 3,
    finalTop: "80%", finalLeft: "15%", finalWidth: "20%", finalRot: -6,
    mInitTop: "45%", mInitLeft: "15%", mInitWidth: "55%",
    mMidTop: "60%", mMidLeft: "10%", mMidWidth: "60%",
    mFinalTop: "75%", mFinalLeft: "-2%", mFinalWidth: "55%",
  },
  {
    initTop: "28%", initLeft: "69%", initWidth: "22%", initRot: 4, zIndex: 10,
    midTop: "45%", midLeft: "58%", midWidth: "28%", midRot: -3,
    finalTop: "35%", finalLeft: "65%", finalWidth: "30%", finalRot: 2,
    mInitTop: "10%", mInitLeft: "45%", mInitWidth: "50%",
    mMidTop: "5%", mMidLeft: "50%", mMidWidth: "55%",
    mFinalTop: "15%", mFinalLeft: "55%", mFinalWidth: "50%",
  },
  {
    initTop: "48%", initLeft: "50%", initWidth: "18%", initRot: -1, zIndex: 9,
    midTop: "20%", midLeft: "72%", midWidth: "22%", midRot: 6,
    finalTop: "60%", finalLeft: "55%", finalWidth: "26%", finalRot: -4,
    mInitTop: "65%", mInitLeft: "20%", mInitWidth: "50%",
    mMidTop: "72%", mMidLeft: "30%", mMidWidth: "55%",
    mFinalTop: "62%", mFinalLeft: "40%", mFinalWidth: "52%",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
export default function SignatureSection() {
  const [services, setServices] = useState<Service[]>([]);
  const [, setLoading] = useState(true);

  // GSAP refs
  const containerRef = useRef<HTMLElement>(null);
  const sigTextRef = useRef<HTMLSpanElement>(null);
  const natTextRef = useRef<HTMLSpanElement>(null);
  const proofTextRef = useRef<HTMLHeadingElement>(null);
  const photoRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  // ── Fetch signature services ─────────────────────────────────────────────
  useEffect(() => {
    async function fetchSignature() {
      try {
        const res = await fetch("/api/services?signature=true");
        const data = await res.json();
        setServices(Array.isArray(data) ? data.slice(0, 5) : []);
      } catch (err) {
        console.error("Failed to load signature therapies:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchSignature();
  }, []);

  // ── GSAP pinned scroll animation ────────────────────────────────────────
  useEffect(() => {
    if (typeof window === "undefined") return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // MOBILE
      mm.add("(max-width: 767px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "+=400%", // Longer scroll for sequence
            scrub: 1,
            pin: true,
          },
        });

        gsap.set(natTextRef.current, { opacity: 0, scale: 0.9, y: 30 });
        gsap.set(proofTextRef.current, { opacity: 0, y: 50 });

        // Hide all cards initially below the screen
        PHOTO_LAYOUTS.forEach((p, i) => {
          gsap.set(photoRefs.current[i], { 
            top: "150%", 
            left: p.mInitLeft, 
            width: p.mMidWidth,
            rotation: 0 
          });
        });

        tl.to(sigTextRef.current, { opacity: 0, scale: 1.1, duration: 1 }, 0);
        tl.to(natTextRef.current, { opacity: 1, scale: 1, y: 0, duration: 1 }, 0);

        // Sequentially slide in cards
        PHOTO_LAYOUTS.forEach((p, i) => {
          tl.to(photoRefs.current[i], {
            top: p.mMidTop,
            left: p.mMidLeft,
            rotation: p.midRot,
            duration: 1.5,
            ease: "back.out(1.2)",
          }, i * 1.5 + 0.5); // Stagger their entrance
        });

        tl.to({}, { duration: 1 }); // Padding at the end
      });

      // DESKTOP
      mm.add("(min-width: 768px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "+=300%",
            scrub: 1,
            pin: true,
          },
        });

        gsap.set(natTextRef.current, { opacity: 0, scale: 0.9, y: 30 });
        gsap.set(proofTextRef.current, { opacity: 0, y: 50 });

        PHOTO_LAYOUTS.forEach((p, i) => {
          gsap.set(photoRefs.current[i], { top: p.initTop, left: p.initLeft, width: p.initWidth });
        });

        tl.to(sigTextRef.current, { opacity: 0, scale: 1.1, duration: 1 }, 0);
        tl.to(natTextRef.current, { opacity: 1, scale: 1, y: 0, duration: 1 }, 0);

        PHOTO_LAYOUTS.forEach((p, i) => {
          tl.to(photoRefs.current[i], {
            top: p.midTop, left: p.midLeft, width: p.midWidth,
            rotation: p.midRot, duration: 1, ease: "power1.inOut",
          }, 0);
        });

        tl.to({}, { duration: 0.5 }, 1);
        tl.to(natTextRef.current, { opacity: 0, scale: 1.1, duration: 1 }, 1.5);
        tl.to(proofTextRef.current, { opacity: 1, y: 0, duration: 1 }, 1.5);

        PHOTO_LAYOUTS.forEach((p, i) => {
          tl.to(photoRefs.current[i], {
            top: p.finalTop, left: p.finalLeft, width: p.finalWidth,
            rotation: p.finalRot, duration: 1, ease: "power1.inOut",
          }, 1.5);
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, [services]);

  const getImage = (idx: number) => services[idx]?.image || null;

  return (
    <>
      {/* ══════════════════════════════════════════════════════════════════
          PART 1 — GSAP Cinematic Pinned Section (original animation)
         ══════════════════════════════════════════════════════════════════ */}
      <section
        ref={containerRef}
        className="relative w-full bg-background h-[100svh] min-h-[600px] md:h-[100vh] md:min-h-[700px] overflow-hidden"
      >
        {/* Ghost background text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
          <span
            ref={sigTextRef}
            className="font-serif text-[clamp(48px,14vw,180px)] font-bold tracking-tight absolute select-none whitespace-nowrap text-foreground/5"
            style={{ WebkitTextStroke: "1px var(--stroke-color)" }}
          >
            SIGNATURE
          </span>
          <span
            ref={natTextRef}
            className="font-serif text-[clamp(40px,12vw,150px)] font-bold tracking-tight absolute select-none whitespace-nowrap text-center leading-[0.9] text-foreground/5"
            style={{ WebkitTextStroke: "1px var(--stroke-color)" }}
          >
            NATURAL<br />PRECISION
          </span>
        </div>

        {/* "The proof is in the results." text */}
        <div className="absolute inset-0 flex items-start justify-center pt-[12vh] md:pt-[15vh] z-10 pointer-events-none px-4">
          <h2
            ref={proofTextRef}
            className="font-serif text-[clamp(32px,8vw,60px)] md:text-[clamp(32px,4.5vw,60px)] italic text-foreground text-center max-w-[480px] leading-[1.2]"
            style={{ textShadow: "0 4px 40px var(--shadow-color)" }}
          >
            The proof is<br />in the results.
          </h2>
        </div>

        {/* Scattered service photos — GSAP controlled */}
        {PHOTO_LAYOUTS.map((layout, i) => {
          const imgSrc = getImage(i);
          const service = services[i];
          const href = service ? `/services/${service.slug}` : "#";

          return (
            <Link
              href={href}
              key={i}
              ref={(el) => { photoRefs.current[i] = el as HTMLAnchorElement; }}
              className="absolute aspect-[3/4] rounded-lg overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.5)] origin-center group block"
              style={{
                zIndex: layout.zIndex,
                transform: `rotate(${layout.initRot}deg)`,
                top: layout.initTop,
                left: layout.initLeft,
                width: layout.initWidth,
              }}
            >
              {imgSrc ? (
                <Image
                  src={imgSrc}
                  alt={service?.name || `Treatment ${i + 1}`}
                  fill
                  className="object-cover block transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 640px) 50vw, 35vw"
                />
              ) : (
                <div className="w-full h-full bg-muted animate-pulse" />
              )}
              
              {/* Dark hover overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 z-10" />

              {/* Service name label on each photo */}
              {service && (
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-3 z-20">
                  <p className="text-white/60 text-[8px] uppercase tracking-[0.2em] font-bold mb-0.5">
                    {CATEGORY_LABELS[service.category] || service.category}
                  </p>
                  <span className="text-white text-[10px] font-bold uppercase tracking-widest leading-tight block">
                    {service.name}
                  </span>
                </div>
              )}
            </Link>
          );
        })}
      </section>
    </>
  );
}
