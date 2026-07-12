"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Heart, ShoppingBag, ChevronDown } from "lucide-react";
import gsap from "gsap";
import { cn } from "@/lib/utils";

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

  const navLinks = ["HOME", "ABOUT", "NEW TO INJECTIONS?", "SERVICES"];

  return (
    <div style={{ position: "relative", minHeight: "100vh", width: "100%", backgroundColor: "#000", overflow: "hidden", display: "flex", flexDirection: "column" }}>
      {/* Background */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0, overflow: "hidden" }}>
        <div
          ref={bgRef}
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: "url('https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?q=80&w=2600&auto=format&fit=crop')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.5) 50%, rgba(0,0,0,0.2) 100%)" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 60%)" }} />
      </div>

      {/* Navigation */}
      <nav style={{ position: "relative", zIndex: 10, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "32px 64px", color: "#fff", width: "100%" }}>
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          style={{ display: "flex", flexDirection: "column", alignItems: "center", cursor: "pointer" }}
        >
          <span style={{ fontSize: "18px", letterSpacing: "0.25em", fontWeight: 600, borderBottom: "1px solid white", paddingBottom: "4px" }}>
            SHRISHTI&apos;S
          </span>
          <span style={{ fontSize: "10px", letterSpacing: "0.4em", marginTop: "6px", fontWeight: 300, opacity: 0.8 }}>
            AESTHETICS
          </span>
        </motion.div>

        {/* Centre Nav */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
          style={{ display: "flex", alignItems: "center", gap: "40px" }}
        >
          {navLinks.map((link, i) => (
            <a
              key={link}
              href="#"
              style={{
                fontSize: "11px",
                fontWeight: 700,
                letterSpacing: "0.18em",
                color: "#fff",
                textDecoration: "none",
                borderBottom: i === 0 ? "1px solid white" : "none",
                paddingBottom: i === 0 ? "2px" : "0",
                opacity: i === 0 ? 1 : 0.85,
                whiteSpace: "nowrap",
                transition: "opacity 0.3s",
              }}
            >
              {link}
            </a>
          ))}
        </motion.div>

        {/* Right */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: "easeOut" }}
          style={{ display: "flex", alignItems: "center", gap: "20px" }}
        >
          <button
            style={{
              backgroundColor: "#fff",
              color: "#000",
              padding: "10px 28px",
              borderRadius: "999px",
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "0.18em",
              border: "none",
              cursor: "pointer",
              whiteSpace: "nowrap",
              transition: "all 0.3s",
            }}
          >
            BOOK NOW
          </button>
          <Heart size={20} strokeWidth={1.5} style={{ cursor: "pointer", opacity: 0.8 }} />
          <ShoppingBag size={20} strokeWidth={1.5} style={{ cursor: "pointer", opacity: 0.8 }} />
        </motion.div>
      </nav>

      {/* Hero Copy — bottom left */}
      <div style={{ position: "relative", zIndex: 10, flex: 1, display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "0 64px 96px" }}>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7, ease: "easeOut" }}
          style={{ fontSize: "10px", letterSpacing: "0.3em", color: "rgba(255,255,255,0.55)", fontWeight: 600, textTransform: "uppercase", marginBottom: "16px" }}
        >
          Nurse-Led Aesthetic Clinic · Milton Keynes
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9, ease: "easeOut" }}
          style={{ fontFamily: "Georgia, serif", fontSize: "clamp(52px, 8vw, 110px)", color: "#fff", lineHeight: 0.9, letterSpacing: "-0.02em", marginBottom: "40px" }}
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
            style={{
              display: "inline-block",
              border: "1px solid rgba(255,255,255,0.4)",
              color: "#fff",
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "0.2em",
              padding: "14px 32px",
              borderRadius: "999px",
              textDecoration: "none",
              transition: "all 0.4s",
            }}
          >
            EXPLORE SERVICES
          </a>
        </motion.div>
      </div>

      {/* Scroll Chevron */}
      <div
        ref={chevronRef}
        style={{ position: "absolute", bottom: "32px", left: "50%", transform: "translateX(-50%)", zIndex: 10, color: "rgba(255,255,255,0.35)", display: "flex", flexDirection: "column", alignItems: "center" }}
      >
        <ChevronDown size={22} />
      </div>
    </div>
  );
}
