"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { BookOpen, Download, ArrowRight } from "lucide-react";
import Link from "next/link";

const MAGAZINES = [
  {
    id: 1,
    title: "Vogue Aesthetics",
    issue: "Spring 2026",
    cover: "https://images.unsplash.com/photo-1571506538622-d3cf4eec01ae?w=800&q=80",
    description: "Discover the latest trends in non-invasive clinical treatments and regenerative aesthetics featured globally.",
  },
  {
    id: 2,
    title: "Elle Clinical",
    issue: "Winter 2025",
    cover: "https://images.unsplash.com/photo-1616394584738-fc6e612e71c9?w=800&q=80",
    description: "An exclusive deep dive into Srishti's signature glass skin protocols and celebrity transformations.",
  },
  {
    id: 3,
    title: "Harper's Bazaar Health",
    issue: "Autumn 2025",
    cover: "https://images.unsplash.com/photo-1555529771-835f59fc5efe?w=800&q=80",
    description: "The science of ageless beauty: how modern cosmetology is replacing traditional surgical methods.",
  },
];

export default function MagazinesPage() {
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
            Dive into our exclusive features, clinical breakthroughs, and aesthetic journals published in leading lifestyle and health magazines worldwide.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-14">
          {MAGAZINES.map((magazine, index) => (
            <motion.div
              key={magazine.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2, ease: "easeOut" }}
              className="group cursor-pointer flex flex-col"
            >
              {/* Cover Image */}
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-muted/30 mb-6 border border-border/50">
                <Image
                  src={magazine.cover}
                  alt={magazine.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center backdrop-blur-[2px]">
                  <Link 
                    href="#"
                    className="flex items-center gap-2 bg-background text-foreground px-6 py-3 rounded-full font-medium tracking-wide hover:bg-primary hover:text-primary-foreground transition-colors transform translate-y-4 group-hover:translate-y-0 duration-500"
                  >
                    <Download className="w-4 h-4" /> Read Issue
                  </Link>
                </div>
              </div>

              {/* Content */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold tracking-widest uppercase text-primary">{magazine.issue}</span>
                </div>
                <h2 className="text-2xl font-serif text-foreground mb-3 group-hover:text-primary transition-colors">
                  {magazine.title}
                </h2>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  {magazine.description}
                </p>
                <div className="mt-4 flex items-center gap-2 text-sm font-medium tracking-wide group-hover:text-primary transition-colors">
                  Explore <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </main>
  );
}
