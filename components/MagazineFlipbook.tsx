"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Download } from "lucide-react";

interface MagazineFlipbookProps {
  title: string;
  issue: string;
  pages: string[];
  pdfUrl: string;
  onClose: () => void;
}

export default function MagazineFlipbook({ title, issue, pages, pdfUrl, onClose }: MagazineFlipbookProps) {
  const [index, setIndex] = useState(0);
  const [flipping, setFlipping] = useState<"next" | "prev" | null>(null);
  const touchStartX = useRef<number | null>(null);

  const total = pages.length;

  const goNext = useCallback(() => {
    setFlipping((f) => (f || index >= total - 1 ? f : "next"));
  }, [index, total]);

  const goPrev = useCallback(() => {
    setFlipping((f) => (f || index <= 0 ? f : "prev"));
  }, [index]);

  const handleFlipDone = () => {
    if (flipping === "next") setIndex((i) => i + 1);
    if (flipping === "prev") setIndex((i) => i - 1);
    setFlipping(null);
  };

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goNext, goPrev, onClose]);

  // Prevent the page behind the modal from scrolling on mobile
  useEffect(() => {
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = original; };
  }, []);

  // Prefetch neighboring pages so flips feel instant
  useEffect(() => {
    [index - 1, index + 1, index + 2].forEach((i) => {
      if (i >= 0 && i < total) {
        const img = new window.Image();
        img.src = pages[i];
      }
    });
  }, [index, pages, total]);

  // Swipe gestures (mobile)
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) < 40) return;
    if (dx < 0) goNext();
    else goPrev();
  };

  // The static page underneath (revealed during a "next" flip, otherwise just the current page)
  const underIndex = flipping === "next" ? index + 1 : index;
  // The page actively rotating: the leaving page for "next", the returning page for "prev"
  const flippingIndex = flipping === "next" ? index : flipping === "prev" ? index - 1 : null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9999] bg-black/95 backdrop-blur-md flex flex-col overscroll-none"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 md:px-10 md:py-6 shrink-0">
        <div className="min-w-0">
          <p className="text-white font-serif text-base md:text-2xl leading-tight truncate">{title}</p>
          <p className="text-white/50 text-[9px] md:text-xs uppercase tracking-[0.2em] font-bold">{issue}</p>
        </div>
        <div className="flex items-center gap-2 md:gap-3 shrink-0">
          <a
            href={pdfUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden sm:flex items-center gap-2 text-white/70 hover:text-white text-xs font-bold uppercase tracking-widest transition-colors"
          >
            <Download size={14} /> Download
          </a>
          <button
            onClick={onClose}
            className="w-9 h-9 md:w-10 md:h-10 rounded-full border border-white/20 text-white flex items-center justify-center hover:bg-white/10 active:bg-white/20 transition-colors shrink-0"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      {/* Flip stage */}
      <div className="flex-1 flex items-center justify-center px-2 md:px-4 pb-2 min-h-0">
        <div
          className="relative w-full sm:w-auto h-auto sm:h-full max-w-[92vw] sm:max-w-none max-h-[70vh] sm:max-h-[78vh] aspect-[595/842] touch-pan-y select-none"
          style={{ perspective: "2500px" }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Static under-layer: the page that ends up visible */}
          <div className="absolute inset-0 rounded-md overflow-hidden shadow-2xl bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={pages[underIndex]} alt={`Page ${underIndex + 1}`} className="w-full h-full object-contain" draggable={false} />
          </div>

          {/* Flipping layer */}
          <AnimatePresence>
            {flippingIndex !== null && (
              <motion.div
                key={`${flipping}-${flippingIndex}`}
                className="absolute inset-0 rounded-md overflow-hidden shadow-2xl bg-white"
                style={{ backfaceVisibility: "hidden", transformOrigin: "left center" }}
                initial={{ rotateY: flipping === "next" ? 0 : -180 }}
                animate={{ rotateY: flipping === "next" ? -180 : 0 }}
                transition={{ duration: 0.6, ease: [0.45, 0, 0.55, 1] }}
                onAnimationComplete={handleFlipDone}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={pages[flippingIndex]} alt={`Page ${flippingIndex + 1}`} className="w-full h-full object-contain" draggable={false} />
                {/* Subtle shading to suggest depth as the page turns */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/0 via-black/0 to-black/20 pointer-events-none" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Nav buttons — overlaid so they never shrink the page on narrow screens */}
          <button
            onClick={goPrev}
            disabled={index <= 0 || !!flipping}
            aria-label="Previous page"
            className="absolute left-1 sm:-left-5 md:-left-16 top-1/2 -translate-y-1/2 z-20 w-11 h-11 md:w-12 md:h-12 rounded-full bg-black/40 sm:bg-white/10 backdrop-blur-sm hover:bg-white/20 active:bg-white/30 disabled:opacity-0 disabled:pointer-events-none text-white flex items-center justify-center transition-all"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            onClick={goNext}
            disabled={index >= total - 1 || !!flipping}
            aria-label="Next page"
            className="absolute right-1 sm:-right-5 md:-right-16 top-1/2 -translate-y-1/2 z-20 w-11 h-11 md:w-12 md:h-12 rounded-full bg-black/40 sm:bg-white/10 backdrop-blur-sm hover:bg-white/20 active:bg-white/30 disabled:opacity-0 disabled:pointer-events-none text-white flex items-center justify-center transition-all"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      </div>

      {/* Footer: page indicator */}
      <div className="flex items-center justify-center py-4 md:pb-8 shrink-0">
        <p className="text-white/60 text-xs font-bold uppercase tracking-widest">
          Page {index + 1} of {total}
        </p>
      </div>
    </motion.div>
  );
}
