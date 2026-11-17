"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const chevronRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  const frameCount = 170; // 170 frames extracted via FFmpeg

  useEffect(() => {
    if (typeof window === "undefined" || !canvasRef.current || !containerRef.current) return;

    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    if (!context) return;

    // Native resolution of the extracted frames
    canvas.width = 1280;
    canvas.height = 720;

    const images: HTMLImageElement[] = [];
    const state = { frame: 0 };

    // Helper to format frame numbers like frame_0001.jpg
    const currentFrame = (index: number) =>
      `/hero-frames/frame_${(index + 1).toString().padStart(4, "0")}.jpg`;

    // Preload images
    for (let i = 0; i < frameCount; i++) {
      const img = new Image();
      img.src = currentFrame(i);
      images.push(img);
    }

    const render = () => {
      if (images[state.frame] && images[state.frame].complete) {
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(images[state.frame], 0, 0, canvas.width, canvas.height);
      }
    };

    // Render first frame as soon as it loads
    images[0].onload = render;

    // Create GSAP Timeline for the scroll-bound scrub
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current, // Outer container triggers the scroll
        start: "top top",
        end: "+=500%",
        scrub: 0.5,
        pin: true, // Pin the outer container
        pinSpacing: true,
      },
    });

    // 1. Scrub the canvas frames
    tl.to(state, {
      frame: frameCount - 1,
      snap: "frame",
      ease: "none",
      onUpdate: render,
      duration: 1, // Timeline relative duration
    }, 0);

    // 2. Fade out the text & chevron slightly as you scroll down
    if (textRef.current && chevronRef.current) {
      tl.to(
        [textRef.current, chevronRef.current],
        {
          opacity: 0,
          y: -40,
          ease: "power2.inOut",
          duration: 0.3, // Fade out during the first 30% of the scroll
        },
        0
      );
    }

    // 3. Fade out the dark overlay in lockstep with the text, so once the copy
    // is gone the video is at full, unobstructed brightness for the rest of the scrub
    if (overlayRef.current) {
      tl.to(
        overlayRef.current,
        {
          opacity: 0,
          ease: "power2.inOut",
          duration: 0.3,
        },
        0
      );
    }

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, []);

  return (
    <div className="relative w-full overflow-hidden bg-background z-0">
      <div
        ref={containerRef}
        className="relative h-[100vh] w-full flex flex-col pt-[100px] overflow-hidden bg-background"
      >
        {/* Canvas Video Background (Starts below Navbar) */}
        {/*       <div className="absolute inset-0 z-0 overflow-hidden"> */}
        <div className="absolute top-[80px] md:top-[110px] inset-x-0 bottom-0 z-0 overflow-hidden">
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Dark overlay to make text pop — fades out once the copy is gone so the video reads at full brightness */}
          <div ref={overlayRef} className="absolute inset-0 bg-black/40" />
        </div>

        {/* Hero Copy */}
        <div
          ref={textRef}
          className="relative z-10 flex-1 flex flex-col justify-end px-6 md:px-16 pb-20 md:pb-24 pointer-events-none"
        >
          <div className="pointer-events-auto">
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.7, ease: "easeOut" }}
              className="text-[9px] md:text-[10px] tracking-[0.3em] text-white/80 font-semibold uppercase mb-4"
            >
              India’s Leading Non-Invasive Cosmetology brand
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.9, ease: "easeOut" }}
              className="font-serif text-[clamp(48px,10vw,110px)] text-white leading-[0.95] tracking-tight mb-6 md:mb-8"
            >
              At-Home Clinical<br />Aesthetics.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.1, ease: "easeOut" }}
              className="text-sm md:text-base text-white/80 leading-relaxed max-w-lg mb-10 hidden sm:block drop-shadow-md"
            >
              Experience the pinnacle of at-home clinical aesthetics. Skins by Srishti delivers premium, non-invasive treatments—from Vegan Stem Cell IV therapy to HIFU and advanced fat-loss protocols—directly to your doorstep across Delhi NCR.
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.3 }}
            >
              <Link
                href="/services"
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "border-white/40 text-white bg-transparent text-[10px] md:text-[11px] font-bold tracking-[0.2em] px-6 md:px-8 py-3.5 h-auto rounded-full no-underline transition-all text-black bg-white hover:bg-[#D3AD72] hover:text-white"
                )}
              >
                EXPLORE SERVICES
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Scroll Chevron */}
        <motion.div
          ref={chevronRef}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
          className="absolute bottom-12 md:bottom-16 left-1/2 -translate-x-1/2 z-10 text-white/50 flex flex-col items-center pointer-events-none"
        >
          <ChevronDown size={22} className="animate-bounce" />
        </motion.div>
      </div>
    </div>
  );
}
