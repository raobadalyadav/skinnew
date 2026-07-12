"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, ShoppingBag, Menu, X } from "lucide-react";
import Link from "next/link";

const navLinks = [
  { name: "HOME", href: "/" },
  { name: "ABOUT", href: "/about" },
  { name: "JOURNAL", href: "/blog" },
  { name: "SERVICES", href: "#" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="absolute top-0 left-0 w-full z-50 flex items-center justify-between px-6 md:px-16 py-6 md:py-8 text-white">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="flex flex-col items-center cursor-pointer"
        >
          <span className="text-base md:text-lg tracking-[0.25em] font-semibold border-b border-white pb-1">
            SHRISHTI&apos;S
          </span>
          <span className="text-[8px] md:text-[10px] tracking-[0.4em] mt-1.5 font-light opacity-80">
            AESTHETICS
          </span>
        </motion.div>

        {/* Centre Nav (Desktop) */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
          className="hidden lg:flex items-center gap-10"
        >
          {navLinks.map((link, i) => (
            <Link
              key={link.name}
              href={link.href}
              className={`text-[11px] font-bold tracking-[0.18em] text-white no-underline whitespace-nowrap transition-opacity hover:opacity-100 ${i === 0 ? "border-b border-white pb-0.5 opacity-100" : "opacity-85"}`}
            >
              {link.name}
            </Link>
          ))}
        </motion.div>

        {/* Right Nav */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: "easeOut" }}
          className="flex items-center gap-3 md:gap-5"
        >
          {/* BOOK NOW visible on ALL devices */}
          <button className="bg-white text-black px-4 md:px-6 py-2 md:py-2.5 rounded-full text-[9px] md:text-[11px] font-bold tracking-[0.18em] whitespace-nowrap transition-transform hover:scale-105">
            BOOK NOW
          </button>
          <Heart size={20} strokeWidth={1.5} className="cursor-pointer opacity-80 hover:opacity-100 hidden sm:block" />
          <ShoppingBag size={20} strokeWidth={1.5} className="cursor-pointer opacity-80 hover:opacity-100" />
          <button onClick={() => setIsOpen(true)} className="lg:hidden text-white ml-2">
            <Menu size={24} strokeWidth={1.5} className="cursor-pointer opacity-80 hover:opacity-100" />
          </button>
        </motion.div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="fixed inset-0 z-[9999] bg-[#0a0a0a] flex flex-col items-center justify-center text-white"
          >
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 md:top-8 md:right-16 text-white/70 hover:text-white"
            >
              <X size={32} strokeWidth={1.5} />
            </button>

            <div className="flex flex-col items-center gap-10">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * i + 0.2, duration: 0.4 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="font-serif text-2xl tracking-widest text-center"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="absolute bottom-12 flex items-center gap-8 text-white/60"
            >
              <Heart size={24} strokeWidth={1.5} className="hover:text-white transition-colors" />
              <ShoppingBag size={24} strokeWidth={1.5} className="hover:text-white transition-colors" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
