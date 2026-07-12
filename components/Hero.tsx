"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import gsap from "gsap";

export default function Hero() {
  const bgRef = useRef<HTMLDivElement>(null);
  const chevronRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (bgRef.current) {
      gsap.fromTo(bgRef.current, { scale: 1.08 }, { scale: 1, duration: 3, ease: "power3.out" });
    }
    if (chevronRef.current) {
      gsap.to(chevronRef.current, { y: 8, duration: 1.2, ease: "sine.inOut", repeat: -1, yoyo: true });
    }
  }, []);

  return (
    <div className="relative min-h-[100vh] w-full bg-black overflow-hidden flex flex-col pt-[100px]">
      {/* Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div
          ref={bgRef}
          className="absolute inset-0"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?q=80&w=2600&auto=format&fit=crop')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      </div>

      {/* Hero Copy */}
      <div className="relative z-10 flex-1 flex flex-col justify-end px-6 md:px-16 pb-20 md:pb-24">
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7, ease: "easeOut" }}
          className="text-[9px] md:text-[10px] tracking-[0.3em] text-white/55 font-semibold uppercase mb-4"
        >
          Nurse-Led Aesthetic Clinic · Milton Keynes
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9, ease: "easeOut" }}
          className="font-serif text-[clamp(48px,10vw,110px)] text-white leading-[0.95] tracking-tight mb-8 md:mb-10"
        >
          Beauty,<br />Refined.
        </motion.h1>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.3 }}
        >
          <a
            href="#"
            className="inline-block border border-white/40 text-white text-[10px] md:text-[11px] font-bold tracking-[0.2em] px-6 md:px-8 py-3.5 rounded-full no-underline transition-all hover:bg-white hover:text-black"
          >
            EXPLORE SERVICES
          </a>
        </motion.div>
      </div>

      {/* Scroll Chevron */}
      <div
        ref={chevronRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-white/35 flex flex-col items-center"
      >
        <ChevronDown size={22} />
      </div>
    </div>
  );
}
