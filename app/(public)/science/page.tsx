"use client";

import { motion } from "framer-motion";
import { Microscope, Play, FileText, ArrowRight, Download } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const RESEARCH_PAPERS = [
  {
    id: 1,
    title: "Efficacy of Non-Invasive Bio-Remodeling in Facial Rejuvenation",
    category: "Clinical Study",
    year: "2025",
    description: "A comprehensive analysis of hyaluronic acid complexes and their long-term effects on skin elasticity.",
  },
  {
    id: 2,
    title: "Advancements in Laser Therapy for Melasma Management",
    category: "Research Paper",
    year: "2024",
    description: "Evaluating the safety and clinical outcomes of Q-switched Nd:YAG lasers in South Asian skin types.",
  },
  {
    id: 3,
    title: "The Role of Exosomes in Cellular Regeneration",
    category: "Medical Journal",
    year: "2026",
    description: "Understanding how plant-derived exosomes accelerate wound healing and collagen synthesis post-treatment.",
  },
];

const VIDEOS = [
  {
    id: 1,
    title: "The Science of Glass Skin",
    duration: "12:45",
    thumbnail: "https://images.unsplash.com/photo-1614859324967-bdf4735dbd28?w=800&q=80",
  },
  {
    id: 2,
    title: "Understanding Bio-Remodeling",
    duration: "08:20",
    thumbnail: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=80",
  },
  {
    id: 3,
    title: "Laser Physics in Dermatology",
    duration: "15:30",
    thumbnail: "https://images.unsplash.com/photo-1581594549595-35f16b706def?w=800&q=80",
  },
];

export default function SciencePage() {
  return (
    <main className="min-h-screen pt-28 pb-20 md:pt-40 md:pb-32 bg-background relative overflow-hidden">
      {/* Background Accents */}
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] -translate-x-1/3 pointer-events-none" />
      
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20 relative z-10">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl mb-20 md:mb-32"
        >
          <div className="flex items-center gap-3 mb-4">
            <Microscope className="w-5 h-5 text-primary" />
            <span className="text-sm font-bold tracking-[0.2em] uppercase text-primary">Clinical Evidence</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-serif text-foreground leading-[1.1] mb-6">
            The Science Behind It
          </h1>
          <p className="text-muted-foreground text-lg md:text-xl leading-relaxed">
            Every protocol we design is rooted in rigorous scientific research. Explore our published clinical papers, journals, and educational videos explaining the mechanics of aesthetic regeneration.
          </p>
        </motion.div>

        {/* Videos Section */}
        <div className="mb-24 md:mb-32">
          <div className="flex items-center justify-between mb-10 border-b border-border/50 pb-6">
            <h2 className="text-3xl font-serif text-foreground">Educational Videos</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {VIDEOS.map((video, index) => (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-video w-full rounded-2xl overflow-hidden mb-4 border border-border/50 bg-muted/20">
                  <Image
                    src={video.thumbnail}
                    alt={video.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 group-hover:scale-110 transition-transform duration-300">
                      <Play className="w-6 h-6 text-white ml-1" fill="currentColor" />
                    </div>
                  </div>
                  <div className="absolute bottom-3 right-3 bg-black/70 backdrop-blur-md text-white text-xs font-medium px-2 py-1 rounded">
                    {video.duration}
                  </div>
                </div>
                <h3 className="text-xl font-serif text-foreground group-hover:text-primary transition-colors">
                  {video.title}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Research Papers Section */}
        <div>
          <div className="flex items-center justify-between mb-10 border-b border-border/50 pb-6">
            <h2 className="text-3xl font-serif text-foreground">Research Papers & Clinical Studies</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {RESEARCH_PAPERS.map((paper, index) => (
              <motion.div
                key={paper.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-colors flex flex-col h-full"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3 rounded-full bg-primary/10 text-primary">
                    <FileText className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold tracking-widest text-muted-foreground uppercase">
                    {paper.year}
                  </span>
                </div>
                
                <div className="mb-4">
                  <span className="text-[10px] font-bold tracking-widest uppercase text-primary mb-2 block">
                    {paper.category}
                  </span>
                  <h3 className="text-xl font-serif text-foreground leading-tight group-hover:text-primary transition-colors">
                    {paper.title}
                  </h3>
                </div>
                
                <p className="text-muted-foreground text-sm leading-relaxed mb-8 flex-grow">
                  {paper.description}
                </p>

                <Link 
                  href="#" 
                  className="flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors mt-auto"
                >
                  <Download className="w-4 h-4" />
                  Download PDF
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </main>
  );
}
