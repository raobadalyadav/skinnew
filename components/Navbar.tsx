"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useGender } from "@/context/GenderContext";
import { SITE_FLAGS } from "@/lib/site-flags";
const navLinks = [
  { name: "HOME", href: "/" },
  { name: "ABOUT", href: "/about" },
  { name: "BLOG", href: "/blog" },
  { name: "SERVICES", href: "/services" },
  { name: "MAGAZINES", href: "/magazines" },
  { name: "SCIENCE", href: "/science" },
];

// Link names hidden while SITE_FLAGS.showFullNav is false (logo, Home, HIM–HER, Book Now stay)
const HIDDEN_NAV = ["ABOUT", "BLOG", "SERVICES", "MAGAZINES", "SCIENCE"];
const visibleNavLinks = navLinks.filter((l) => SITE_FLAGS.showFullNav || !HIDDEN_NAV.includes(l.name));

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const { gender, setGender } = useGender();
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <>
      <nav className="fixed top-0 left-0 w-full h-[80px] md:h-[110px] z-50 bg-background/95 backdrop-blur-md border-b border-border/40 flex items-center justify-between px-6 md:px-16 py-4 md:py-6 text-foreground">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="flex flex-col items-center cursor-pointer"
        >
          <Link href={"/"} className="block">
            <img
              src="/logo.png"
              alt="Shrishti's Aesthetics Logo"
              className="h-[40px] md:h-[50px] lg:h-[60px] w-auto object-contain transition-transform duration-300 hover:scale-105"
            />
          </Link>
        </motion.div>

        {/* Centre Nav (Desktop) */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
          className="hidden lg:flex items-center gap-10"
        >
          {visibleNavLinks.map((link, i) => (
            <Link
              key={link.name}
              href={link.href}
              className={`text-[10px] lg:text-[11px] font-bold tracking-[0.2em] no-underline whitespace-nowrap transition-all duration-300 hover:text-primary hover:opacity-100 ${i === 0 ? "text-primary opacity-100" : "text-foreground opacity-80"}`}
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
          className="flex items-center gap-2 md:gap-5"
        >
          {/* HIM / HER Toggle — visible on ALL devices */}
          <div className="flex items-center gap-3 md:gap-4 ml-1 md:ml-2">

            <div
              onClick={() => setGender(gender === 'her' ? 'him' : 'her')}
              className="relative flex items-center w-[76px] h-[28px] md:w-[92px] md:h-[34px] bg-muted/30 rounded-full cursor-pointer border border-border/50 p-[2px]"
            >
              <motion.div
                className="absolute left-[2px] top-[2px] w-[calc(50%-2px)] h-[calc(100%-4px)] bg-background border border-border/50 rounded-full shadow-sm"
                animate={{
                  x: gender === 'him' ? 0 : "100%"
                }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
              <span className={`flex-1 text-center text-[9px] md:text-[10px] font-bold z-10 transition-colors ${gender === 'him' ? 'text-primary' : 'text-muted-foreground'}`}>
                HIM
              </span>
              <span className={`flex-1 text-center text-[9px] md:text-[10px] font-bold z-10 transition-colors ${gender === 'her' ? 'text-primary' : 'text-muted-foreground'}`}>
                HER
              </span>
            </div>
            {/* Mobile-only: SERVICES text link (desktop already has it in the centre nav) */}
            {SITE_FLAGS.showFullNav && (
            <Link href="/services" className="lg:hidden text-[9px] md:text-[10px] font-bold tracking-[0.1em] text-foreground hover:text-primary transition-colors">
              SERVICES
            </Link>
            )}
          </div>

          {/* BOOK NOW visible on ALL devices */}
          <Button
            onClick={() => router.push('/contact')}
            className="rounded-full text-[9px] md:text-[10px] font-bold tracking-[0.2em] px-4 md:px-7 py-2 md:py-2.5 h-auto transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(var(--primary),0.3)]"
          >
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

          <button onClick={() => setIsOpen(true)} className="lg:hidden text-foreground ml-2 bg-transparent border-none">
            <Menu size={24} strokeWidth={1.5} className="cursor-pointer opacity-80 hover:opacity-100" />
          </button>
        </motion.div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="fixed inset-0 z-[9999] bg-background/95 backdrop-blur-xl flex flex-col items-center justify-center text-foreground"
          >
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 md:top-8 md:right-16 text-foreground/70 hover:text-primary hover:rotate-90 transition-all duration-300 bg-transparent border-none"
            >
              <X size={32} strokeWidth={1.5} />
            </button>

            <div className="flex flex-col items-center gap-10">
              {visibleNavLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * i + 0.1, duration: 0.5, ease: "easeOut" }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="font-serif text-4xl md:text-5xl tracking-widest text-center hover:text-primary transition-colors block"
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
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
