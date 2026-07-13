"use client";

import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import Image from "next/image";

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

const CATEGORY_COLORS: Record<string, string> = {
  "face": "bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300",
  "skin": "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
  "hair": "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
  "body": "bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300",
  "iv-therapy": "bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300",
};

// ─── GSAP photo layout data (desktop + mobile positions/rotations) ───────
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

// ─── Framer Motion zigzag grid variants ──────────────────────────────────
const gridVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.16 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 48, scale: 0.95 },
  show: {
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
  },
};

// ─────────────────────────────────────────────────────────────────────────
export default function SignatureSection() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  // GSAP refs
  const containerRef = useRef<HTMLElement>(null);
  const sigTextRef = useRef<HTMLSpanElement>(null);
  const natTextRef = useRef<HTMLSpanElement>(null);
  const proofTextRef = useRef<HTMLHeadingElement>(null);
  const photoRefs = useRef<(HTMLDivElement | null)[]>([]);

  // ── Fetch signature services ──────────────────────────────────────────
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

  // ── GSAP pinned scroll animation (runs after images are available) ───
  useEffect(() => {
    if (typeof window === "undefined") return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // ── MOBILE ────────────────────────────────────────────────────────
      mm.add("(max-width: 767px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "+=200%",
            scrub: 1,
            pin: true,
          },
        });

        gsap.set(natTextRef.current, { opacity: 0, scale: 0.9, y: 30 });
        gsap.set(proofTextRef.current, { opacity: 0, y: 50 });

        PHOTO_LAYOUTS.forEach((p, i) => {
          gsap.set(photoRefs.current[i], {
            top: p.mInitTop,
            left: p.mInitLeft,
            width: p.mInitWidth,
          });
        });

        tl.to(sigTextRef.current, { opacity: 0, scale: 1.1, duration: 1 }, 0);
        tl.to(natTextRef.current, { opacity: 1, scale: 1, y: 0, duration: 1 }, 0);

        PHOTO_LAYOUTS.forEach((p, i) => {
          tl.to(photoRefs.current[i], {
            top: p.mMidTop, left: p.mMidLeft, width: p.mMidWidth,
            rotation: p.midRot, duration: 1, ease: "power1.inOut",
          }, 0);
        });

        tl.to({}, { duration: 0.5 }, 1);
        tl.to(natTextRef.current, { opacity: 0, scale: 1.1, duration: 1 }, 1.5);
        tl.to(proofTextRef.current, { opacity: 1, y: 0, duration: 1 }, 1.5);

        PHOTO_LAYOUTS.forEach((p, i) => {
          tl.to(photoRefs.current[i], {
            top: p.mFinalTop, left: p.mFinalLeft, width: p.mFinalWidth,
            rotation: p.finalRot, duration: 1, ease: "power1.inOut",
          }, 1.5);
        });
      });

      // ── DESKTOP ───────────────────────────────────────────────────────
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
          gsap.set(photoRefs.current[i], {
            top: p.initTop, left: p.initLeft, width: p.initWidth,
          });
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
  }, [services]); // re-run once services load so images are in DOM

  // ── Utility: fallback images if service has no image yet ──────────────
  const getImage = (idx: number) => {
    if (services[idx]?.image) return services[idx].image;
    return null;
  };

  return (
    <>
      {/* ──────────────────────────────────────────────────────────────
          PART 1 — GSAP Cinematic Pin Section (original animation)
         ────────────────────────────────────────────────────────────── */}
      <section
        ref={containerRef}
        className="relative w-full bg-background h-[100svh] min-h-[600px] md:h-[100vh] md:min-h-[700px] overflow-hidden"
      >
        {/* Background ghost text */}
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

        {/* Proof Text */}
        <div className="absolute inset-0 flex items-start justify-center pt-[12vh] md:pt-[15vh] z-10 pointer-events-none px-4">
          <h2
            ref={proofTextRef}
            className="font-serif text-[clamp(32px,8vw,60px)] md:text-[clamp(32px,4.5vw,60px)] italic text-foreground text-center max-w-[480px] leading-[1.2]"
            style={{ textShadow: "0 4px 40px var(--shadow-color)" }}
          >
            The proof is<br />in the results.
          </h2>
        </div>

        {/* Scattered service photos (GSAP-controlled) */}
        {PHOTO_LAYOUTS.map((layout, i) => {
          const imgSrc = getImage(i);
          return (
            <div
              key={i}
              ref={(el) => { photoRefs.current[i] = el; }}
              className="absolute aspect-[3/4] rounded-lg overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.5)] origin-center"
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
                  alt={services[i]?.name || `Treatment ${i + 1}`}
                  fill
                  className="object-cover block"
                  sizes="(max-width: 640px) 50vw, 35vw"
                />
              ) : (
                <div className="w-full h-full bg-muted animate-pulse" />
              )}
              {/* Service name label on photo */}
              {services[i] && (
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-3">
                  <span className="text-white text-[10px] font-bold uppercase tracking-widest leading-tight block">
                    {services[i].name}
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </section>
    </>
  );
}
