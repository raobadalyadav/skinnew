"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { BookOpen, BookOpenCheck, Sparkles } from "lucide-react";
import MagazineFlipbook from "@/components/MagazineFlipbook";

interface Magazine {
  _id: string;
  title: string;
  issue: string;
  description: string;
  pdfUrl: string;
  pageCount: number;
  coverImage: string;
  pages: string[];
}

export default function MagazinesPage() {
  const [magazines, setMagazines] = useState<Magazine[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeMagazine, setActiveMagazine] = useState<Magazine | null>(null);

  useEffect(() => {
    async function fetchMagazines() {
      try {
        const res = await fetch("/api/magazines");
        const data = await res.json();
        setMagazines(Array.isArray(data.data) ? data.data : []);
      } catch (err) {
        console.error("Failed to load magazines:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchMagazines();
  }, []);

  return (
    <main className="min-h-screen pt-28 pb-20 md:pt-40 md:pb-32 bg-background relative overflow-hidden">
      {/* Background Accents */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] translate-y-1/3 -translate-x-1/3 pointer-events-none" />

      <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20 relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl mb-16 md:mb-24"
        >
          <div className="flex items-center gap-3 mb-4">
            <BookOpen className="w-5 h-5 text-primary" />
            <span className="text-sm font-bold tracking-[0.2em] uppercase text-primary">Publications</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-serif text-foreground leading-[1.1] mb-6">
            Explore our Magazines
          </h1>
          <p className="text-muted-foreground text-lg md:text-xl leading-relaxed">
            Flip through our exclusive print features — clinical breakthroughs, signature protocols, and the science behind Skins By Srishti.
          </p>
        </motion.div>

        {/* Grid */}
        {loading ? (
          <div className="flex justify-center items-center h-40">
            <div className="w-10 h-10 border-[3px] border-primary/30 border-t-primary rounded-full animate-spin" />
          </div>
        ) : magazines.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground">
            <Sparkles size={48} className="mx-auto mb-4 opacity-30" />
            <p>No magazines available yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-14">
            {magazines.map((magazine, index) => (
              <motion.div
                key={magazine._id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2, ease: "easeOut" }}
                className="group cursor-pointer flex flex-col"
                onClick={() => setActiveMagazine(magazine)}
              >
                {/* Cover Image */}
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-muted/30 mb-6 border border-border/50 rounded-md">
                  <Image
                    src={magazine.coverImage}
                    alt={magazine.title}
                    fill
                    unoptimized
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center backdrop-blur-[2px]">
                    <span className="flex items-center gap-2 bg-background text-foreground px-6 py-3 rounded-full font-medium tracking-wide group-hover:bg-primary group-hover:text-primary-foreground transition-colors transform translate-y-4 group-hover:translate-y-0 duration-500">
                      <BookOpenCheck className="w-4 h-4" /> Read Issue
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold tracking-widest uppercase text-primary">{magazine.issue}</span>
                    <span className="text-xs text-muted-foreground">{magazine.pageCount} Pages</span>
                  </div>
                  <h2 className="text-2xl font-serif text-foreground mb-3 group-hover:text-primary transition-colors">
                    {magazine.title}
                  </h2>
                  {magazine.description && (
                    <p className="text-muted-foreground leading-relaxed text-sm">
                      {magazine.description}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}

      </div>

      {/* Flipbook Reader */}
      <AnimatePresence>
        {activeMagazine && (
          <MagazineFlipbook
            title={activeMagazine.title}
            issue={activeMagazine.issue}
            pages={activeMagazine.pages}
            pdfUrl={activeMagazine.pdfUrl}
            onClose={() => setActiveMagazine(null)}
          />
        )}
      </AnimatePresence>
    </main>
  );
}
