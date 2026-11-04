"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { SITE_FLAGS } from "@/lib/site-flags";

export default function Hero() {
  return (
    <div className="relative w-full overflow-hidden bg-background z-0">
      <div
        className={`relative h-[100vh] w-full flex flex-col overflow-hidden bg-background ${
          SITE_FLAGS.showHeader ? "pt-[100px]" : "pt-0"
        }`}
      >
        {/* Static portrait background — replaces the scroll-bound frame scrub */}
        <div
          className={`absolute inset-x-0 bottom-0 z-0 overflow-hidden ${
            SITE_FLAGS.showHeader ? "top-[80px] md:top-[110px]" : "top-0"
          }`}
        >
          <Image
            src="/founder.png"
            alt="Srishti — Skins By Srishti"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_12%]"
          />
          {/* Dark overlay so the copy stays readable over the portrait */}
          <div className="absolute inset-0 bg-black/45" />
        </div>

        {/* Hero Copy */}
        <div className="relative z-10 flex-1 flex flex-col justify-end px-6 md:px-16 pb-20 md:pb-24 pointer-events-none">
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
              className="text-sm md:text-base text-white/80 leading-relaxed max-w-lg mb-0 hidden sm:block drop-shadow-md"
            >
              Experience the pinnacle of at-home clinical aesthetics. Skins by Srishti delivers premium, non-invasive therapies—from Vegan Stem Cell IV therapy to HIFU and advanced fat-loss protocols—directly to your doorstep across Delhi NCR.
            </motion.p>
          </div>
        </div>

        {/* Scroll Chevron */}
        <motion.div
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
