"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const photos = [
  {
    src: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?q=80&w=1200&auto=format&fit=crop",
    alt: "Face profile skin",
    // Desktop
    initTop: "25%", initLeft: "15%", initWidth: "22%", initRot: -4, zIndex: 11,
    midTop: "12%", midLeft: "18%", midWidth: "26%", midRot: -6,
    finalTop: "5%", finalLeft: "5%", finalWidth: "22%", finalRot: -2,
    // Mobile
    mInitTop: "15%", mInitLeft: "5%", mInitWidth: "65%",
    mMidTop: "5%", mMidLeft: "0%", mMidWidth: "70%",
    mFinalTop: "5%", mFinalLeft: "-5%", mFinalWidth: "60%",
  },
  {
    src: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=1200&auto=format&fit=crop",
    alt: "Lips treatment",
    // Desktop
    initTop: "30%", initLeft: "33%", initWidth: "22%", initRot: 2, zIndex: 12,
    midTop: "55%", midLeft: "20%", midWidth: "22%", midRot: 5,
    finalTop: "40%", finalLeft: "22%", finalWidth: "28%", finalRot: 4,
    // Mobile
    mInitTop: "25%", mInitLeft: "30%", mInitWidth: "60%",
    mMidTop: "35%", mMidLeft: "25%", mMidWidth: "75%",
    mFinalTop: "45%", mFinalLeft: "30%", mFinalWidth: "80%",
  },
  {
    src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1200&auto=format&fit=crop",
    alt: "Woman glowing skin",
    // Desktop
    initTop: "20%", initLeft: "51%", initWidth: "22%", initRot: -2, zIndex: 11,
    midTop: "10%", midLeft: "55%", midWidth: "26%", midRot: 3,
    finalTop: "80%", finalLeft: "15%", finalWidth: "20%", finalRot: -6,
    // Mobile
    mInitTop: "45%", mInitLeft: "15%", mInitWidth: "55%",
    mMidTop: "60%", mMidLeft: "10%", mMidWidth: "60%",
    mFinalTop: "75%", mFinalLeft: "-2%", mFinalWidth: "55%",
  },
  {
    src: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1200&auto=format&fit=crop",
    alt: "Clinic room",
    // Desktop
    initTop: "28%", initLeft: "69%", initWidth: "22%", initRot: 4, zIndex: 10,
    midTop: "45%", midLeft: "58%", midWidth: "28%", midRot: -3,
    finalTop: "35%", finalLeft: "65%", finalWidth: "30%", finalRot: 2,
    // Mobile
    mInitTop: "10%", mInitLeft: "45%", mInitWidth: "50%",
    mMidTop: "5%", mMidLeft: "50%", mMidWidth: "55%",
    mFinalTop: "15%", mFinalLeft: "55%", mFinalWidth: "50%",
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
      let mm = gsap.matchMedia();

      // Mobile setup
      mm.add("(max-width: 767px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "+=200%", // shorter scroll for mobile
            scrub: 1,
            pin: true,
          }
        });

        gsap.set(natTextRef.current, { opacity: 0, scale: 0.9, y: 30 });
        gsap.set(proofTextRef.current, { opacity: 0, y: 50 });

        // Set initial huge positions for mobile
        photos.forEach((p, i) => {
          gsap.set(photoRefs.current[i], {
            top: p.mInitTop,
            left: p.mInitLeft,
            width: p.mInitWidth,
          });
        });

        tl.to(sigTextRef.current, { opacity: 0, scale: 1.1, duration: 1 }, 0);
        tl.to(natTextRef.current, { opacity: 1, scale: 1, y: 0, duration: 1 }, 0);
        
        photos.forEach((p, i) => {
          tl.to(photoRefs.current[i], {
            top: p.mMidTop,
            left: p.mMidLeft,
            width: p.mMidWidth,
            rotation: p.midRot,
            duration: 1,
            ease: "power1.inOut"
          }, 0);
        });

        tl.to({}, { duration: 0.5 }, 1);

        tl.to(natTextRef.current, { opacity: 0, scale: 1.1, duration: 1 }, 1.5);
        tl.to(proofTextRef.current, { opacity: 1, y: 0, duration: 1 }, 1.5);

        photos.forEach((p, i) => {
          tl.to(photoRefs.current[i], {
            top: p.mFinalTop,
            left: p.mFinalLeft,
            width: p.mFinalWidth,
            rotation: p.finalRot,
            duration: 1,
            ease: "power1.inOut"
          }, 1.5);
        });
      });

      // Desktop setup
      mm.add("(min-width: 768px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "+=300%",
            scrub: 1,
            pin: true,
          }
        });

        gsap.set(natTextRef.current, { opacity: 0, scale: 0.9, y: 30 });
        gsap.set(proofTextRef.current, { opacity: 0, y: 50 });

        // Restore initial normal positions for desktop
        photos.forEach((p, i) => {
          gsap.set(photoRefs.current[i], {
            top: p.initTop,
            left: p.initLeft,
            width: p.initWidth,
          });
        });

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

        tl.to({}, { duration: 0.5 }, 1);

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
      });

    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative w-full bg-background h-[100svh] min-h-[600px] md:h-[100vh] md:min-h-[700px] overflow-hidden">
      
      {/* Background texts */}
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
          NATURAL<br/>PRECISION
        </span>
      </div>

      {/* Proof Text at Top */}
      <div className="absolute inset-0 flex items-start justify-center pt-[12vh] md:pt-[15vh] z-10 pointer-events-none px-4">
        <h2
          ref={proofTextRef}
          className="font-serif text-[clamp(32px,8vw,60px)] md:text-[clamp(32px,4.5vw,60px)] italic text-foreground text-center max-w-[480px] leading-[1.2]"
          style={{ textShadow: "0 4px 40px var(--shadow-color)" }}
        >
          The proof is<br />in the results.
        </h2>
      </div>

      {/* Scattered photos */}
      {photos.map((p, i) => (
        <div
          key={i}
          ref={(el) => { photoRefs.current[i] = el; }}
          className="absolute aspect-[3/4] rounded-lg overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.5)] origin-center"
          style={{
            zIndex: p.zIndex,
            transform: `rotate(${p.initRot}deg)`,
            // Initial render values (will be instantly overwritten by GSAP matchMedia)
            top: p.initTop,
            left: p.initLeft,
            width: p.initWidth,
          }}
        >
          <Image src={p.src} alt={p.alt} fill className="object-cover block" sizes="(max-width: 640px) 50vw, 35vw" />
        </div>
      ))}

    </section>
  );
}
