"use client";

import { motion } from "framer-motion";
import { Microscope, Clock } from "lucide-react";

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

        {/* Coming Soon Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-4xl mx-auto bg-card border border-border/50 rounded-3xl p-12 md:p-20 flex flex-col items-center justify-center text-center relative overflow-hidden shadow-sm"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />

          <div className="bg-primary/10 p-4 rounded-full mb-6">
            <Clock className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-4">
            Content Coming Soon
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl leading-relaxed">
            We are currently updating our research repository with our latest clinical findings, published papers, and educational videos. Please check back shortly!
          </p>
        </motion.div>

      </div>
    </main>
  );
}
