"use client";

import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useGender } from "@/context/GenderContext";

gsap.registerPlugin(ScrollTrigger);

// Static list of signature categories as requested by the user
const SIGNATURE_CATEGORIES = [
  { id: "stem-cell-iv-drips", name: "VEGAN STEM CELL (IV DRIP)", href: "/services/stem-cell-iv-drips", imageKey: "stem-cell-iv-drips" },
  { id: "face", name: "FACE", href: "/services/face", imageKey: "face" },
  { id: "skin", name: "SKIN", href: "/services/skin", imageKey: "skin" },
  { id: "hair", name: "Hair", href: "/services/hair", imageKey: "hair" },
  { id: "fat-loss", name: "NON INVASIVE FAT LOSS", href: "/services/fat-loss", imageKey: "fat-loss" },
];

// Static editorial cover per Signature pillar — used here instead of the
// gender-toggled treatment GIFs shown elsewhere on the site. The IV Drip photo
// is shared across both genders (no separate men's shoot exists for it);
// the other four pillars have distinct man/woman photography.
const SIGNATURE_CATEGORY_IMAGES_HER: Record<string, string> = {
  "stem-cell-iv-drips": "https://res.cloudinary.com/dajj6sld5/image/upload/v1784830573/skinsbysrishti/signature-categories/stem-cell-iv-drips.png",
  "face": "https://res.cloudinary.com/dajj6sld5/image/upload/v1784832097/skinsbysrishti/signature-categories/women/face.png",
  "skin": "https://res.cloudinary.com/dajj6sld5/image/upload/v1784832100/skinsbysrishti/signature-categories/women/skin.png",
  "hair": "https://res.cloudinary.com/dajj6sld5/image/upload/v1784832103/skinsbysrishti/signature-categories/women/hair.png",
  "fat-loss": "https://res.cloudinary.com/dajj6sld5/image/upload/v1784832105/skinsbysrishti/signature-categories/women/fat-loss.png",
};

const SIGNATURE_CATEGORY_IMAGES_HIM: Record<string, string> = {
  "stem-cell-iv-drips": "https://res.cloudinary.com/dajj6sld5/image/upload/v1784830573/skinsbysrishti/signature-categories/stem-cell-iv-drips.png",
  "face": "https://res.cloudinary.com/dajj6sld5/image/upload/v1784832108/skinsbysrishti/signature-categories/men/face.png",
  "skin": "https://res.cloudinary.com/dajj6sld5/image/upload/v1784832110/skinsbysrishti/signature-categories/men/skin.png",
  "hair": "https://res.cloudinary.com/dajj6sld5/image/upload/v1784832112/skinsbysrishti/signature-categories/men/hair.png",
  "fat-loss": "https://res.cloudinary.com/dajj6sld5/image/upload/v1784832113/skinsbysrishti/signature-categories/men/fat-loss.png",
};

// ─── GSAP scattered photo layout positions (Desktop only) ──────────────────────
const PHOTO_LAYOUTS = [
  {
    initTop: "15%", initLeft: "15%", initWidth: "22%", initRot: -4, zIndex: 11,
    midTop: "12%", midLeft: "18%", midWidth: "26%", midRot: -6,
    finalTop: "5%", finalLeft: "5%", finalWidth: "22%", finalRot: -2,
  },
  {
    initTop: "20%", initLeft: "33%", initWidth: "22%", initRot: 2, zIndex: 12,
    midTop: "55%", midLeft: "20%", midWidth: "22%", midRot: 5,
    finalTop: "40%", finalLeft: "22%", finalWidth: "28%", finalRot: 4,
  },
  {
    initTop: "10%", initLeft: "51%", initWidth: "22%", initRot: -2, zIndex: 11,
    midTop: "10%", midLeft: "55%", midWidth: "26%", midRot: 3,
    finalTop: "80%", finalLeft: "15%", finalWidth: "20%", finalRot: -6,
  },
  {
    initTop: "18%", initLeft: "69%", initWidth: "22%", initRot: 4, zIndex: 10,
    midTop: "45%", midLeft: "58%", midWidth: "28%", midRot: -3,
    finalTop: "35%", finalLeft: "65%", finalWidth: "30%", finalRot: 2,
  },
  {
    initTop: "38%", initLeft: "50%", initWidth: "18%", initRot: -1, zIndex: 9,
    midTop: "20%", midLeft: "72%", midWidth: "22%", midRot: 6,
    finalTop: "60%", finalLeft: "55%", finalWidth: "26%", finalRot: -4,
  },
];

// ─────────────────────────────────────────────────────────────────────────────
export default function SignatureSection() {
  const { gender } = useGender();
  const containerRef = useRef<HTMLDivElement>(null);
  const photoRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  // ── GSAP pinned scroll animation (Desktop ONLY) ─────────────────────────
  useEffect(() => {
    if (typeof window === "undefined" || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // DESKTOP ONLY
      mm.add("(min-width: 768px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "+=200%", // Slightly shorter since text animation is removed
            scrub: 1,
            pin: true,
          },
        });

        // Set initial positions
        PHOTO_LAYOUTS.forEach((p, i) => {
          gsap.set(photoRefs.current[i], { top: p.initTop, left: p.initLeft, width: p.initWidth });
        });

        // Animate to mid positions
        PHOTO_LAYOUTS.forEach((p, i) => {
          tl.to(photoRefs.current[i], {
            top: p.midTop, left: p.midLeft, width: p.midWidth,
            rotation: p.midRot, duration: 1, ease: "power1.inOut",
          }, 0);
        });

        tl.to({}, { duration: 0.5 }, 1); // Pause

        // Animate to final positions
        PHOTO_LAYOUTS.forEach((p, i) => {
          tl.to(photoRefs.current[i], {
            top: p.finalTop, left: p.finalLeft, width: p.finalWidth,
            rotation: p.finalRot, duration: 1, ease: "power1.inOut",
          }, 1.5);
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const getImage = (imageKey: string) => {
    const map = gender === "him" ? SIGNATURE_CATEGORY_IMAGES_HIM : SIGNATURE_CATEGORY_IMAGES_HER;
    return map[imageKey] || null;
  };

  return (
    <section className="w-full bg-background relative">

      {/* ── 1. Static Heading at the Top ── */}
      <div className="pt-8 md:pt-10 pb-2 text-center px-6 max-w-4xl mx-auto">
        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-foreground">
          OUR SIGNATURE THERAPIES
        </h2>
      </div>

      {/* ── 2. Mobile View: Sticky Stacking Cards ── */}
      <div className="block md:hidden relative w-full pb-16 px-4 space-y-4">
        {SIGNATURE_CATEGORIES.map((category, i) => {
          return (
            <Link
              href={category.href}
              key={category.id}
              className="group sticky top-[90px] h-[calc(100svh-110px)] w-full block rounded-3xl overflow-hidden shadow-[0_-10px_30px_rgba(0,0,0,0.2)] bg-card border border-border/20 transition-transform duration-300"
              style={{ zIndex: i + 1 }}
            >
              <div className="absolute inset-0">
                {getImage(category.imageKey) ? (
                  <Image
                    src={getImage(category.imageKey)!}
                    alt={category.name}
                    fill
                    unoptimized
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                ) : (
                  <div className="w-full h-full bg-muted flex items-center justify-center">
                    <Sparkles className="text-muted-foreground/30" size={40} />
                  </div>
                )}
              </div>
              <div className="absolute inset-0 bg-black/10" />

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent pt-20 pb-6 px-6 z-20">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary mb-2 drop-shadow-md">
                  Signature Therapy
                </p>
                <div className="flex items-end justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[18px] sm:text-xl font-bold uppercase tracking-[0.04em] text-white leading-snug line-clamp-2 drop-shadow-md">
                      {category.name}
                    </p>
                  </div>

                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/40 text-white transition-all duration-200 group-hover:bg-primary group-hover:text-black group-hover:border-primary">
                    <ArrowUpRight size={16} />
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* ── 3. Desktop View: GSAP Scattered Cards ── */}
      <div
        ref={containerRef}
        className="hidden md:block relative w-full h-[100vh] min-h-[700px] overflow-hidden"
      >
        {PHOTO_LAYOUTS.map((layout, i) => {
          const category = SIGNATURE_CATEGORIES[i];
          const imgSrc = getImage(category.imageKey);

          return (
            <Link
              href={category.href}
              key={i}
              ref={(el) => { photoRefs.current[i] = el as HTMLAnchorElement; }}
              className="absolute aspect-[3/4] rounded-xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.5)] origin-center group block"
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
                  alt={category.name}
                  fill
                  unoptimized
                  className="object-cover block transition-transform duration-500 group-hover:scale-110"
                  sizes="35vw"
                />
              ) : (
                <div className="w-full h-full bg-muted flex items-center justify-center">
                  <Sparkles className="text-muted-foreground/30" size={40} />
                </div>
              )}

              {/* Dark hover overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 z-10" />

              {/* Service name label on each photo */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-4 pt-12 z-20 transition-opacity duration-300">
                <p className="text-primary text-[9px] uppercase tracking-[0.2em] font-bold mb-1 drop-shadow-md">
                  Signature Therapy
                </p>
                <span className="text-white text-xs font-bold uppercase tracking-widest leading-tight block drop-shadow-lg">
                  {category.name}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
