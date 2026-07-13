"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, ShoppingBag, Menu, X, Sun, Moon } from "lucide-react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

const navLinks = [
  { name: "HOME", href: "/" },
  { name: "ABOUT", href: "/about" },
  { name: "JOURNAL", href: "/blog" },
  { name: "SERVICES", href: "/services" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <>
      <nav className="absolute top-0 left-0 w-full z-50 flex items-center justify-between px-6 md:px-16 py-6 md:py-8 text-foreground">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="flex flex-col items-center cursor-pointer"
        >
          <span className="text-base md:text-lg tracking-[0.25em] font-semibold border-b border-foreground pb-1">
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
              className={`text-[11px] font-bold tracking-[0.18em] text-foreground no-underline whitespace-nowrap transition-opacity hover:opacity-100 ${i === 0 ? "border-b border-foreground pb-0.5 opacity-100" : "opacity-85"}`}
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
          <Button className="rounded-full text-[9px] md:text-[11px] font-bold tracking-[0.18em] px-4 md:px-6 py-2 md:py-2.5 h-auto transition-transform hover:scale-105">
            BOOK NOW
          </Button>

          {mounted && (
            <button
              onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
              className="opacity-80 hover:opacity-100 hidden sm:block p-1 bg-transparent border-none"
            >
              {resolvedTheme === 'dark' ? <Sun size={18} strokeWidth={1.5} /> : <Moon size={18} strokeWidth={1.5} />}
            </button>
          )}

          <Heart size={20} strokeWidth={1.5} className="cursor-pointer opacity-80 hover:opacity-100 hidden sm:block" />
          <ShoppingBag size={20} strokeWidth={1.5} className="cursor-pointer opacity-80 hover:opacity-100" />
          <button onClick={() => setIsOpen(true)} className="lg:hidden text-foreground ml-2 bg-transparent border-none">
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
            className="fixed inset-0 z-[9999] bg-background flex flex-col items-center justify-center text-foreground"
          >
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 md:top-8 md:right-16 text-foreground/70 hover:text-foreground bg-transparent border-none"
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
              className="absolute bottom-12 flex items-center gap-8 text-foreground/60"
            >
              {mounted && (
                <button onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')} className="hover:text-foreground transition-colors bg-transparent border-none">
                  {resolvedTheme === 'dark' ? <Sun size={24} strokeWidth={1.5} /> : <Moon size={24} strokeWidth={1.5} />}
                </button>
              )}
              <Heart size={24} strokeWidth={1.5} className="hover:text-foreground transition-colors" />
              <ShoppingBag size={24} strokeWidth={1.5} className="hover:text-foreground transition-colors" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
