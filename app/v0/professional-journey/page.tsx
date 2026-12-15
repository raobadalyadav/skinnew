"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ShieldCheck, Sparkles, Leaf } from "lucide-react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

export default function ProfessionalJourneyPage() {
  return (
    <main className="min-h-screen overflow-x-hidden flex flex-col pt-[100px] relative bg-background">
      {/* Subtle Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80vw] h-[80vh] bg-primary/10 blur-[120px] rounded-full -z-10 pointer-events-none" />

      {/* Hero Header */}
      <section className="w-full max-w-[1000px] mx-auto px-6 md:px-16 py-16 md:py-24 text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.p variants={fadeUp} className="text-primary text-xs uppercase tracking-[0.3em] font-bold mb-6">
            Professional Journey
          </motion.p>
          <motion.h1 variants={fadeUp} className="font-serif text-[clamp(40px,6vw,80px)] leading-[1.05] mb-8 text-foreground">
            The Professional Journey of Srishti
          </motion.h1>
          <motion.div variants={fadeUp} className="w-24 h-[1px] bg-primary/50 mx-auto mt-8 mb-16" />
        </motion.div>
      </section>


      {/* Mission & Vision Section */}
      <section className="w-full max-w-[1400px] mx-auto px-6 md:px-16 py-24 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

          {/* Left Column: Mission */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="flex flex-col items-start text-left"
          >
            <motion.p variants={fadeUp} className="text-primary text-xs uppercase tracking-[0.3em] font-bold mb-4">
              Our Mission
            </motion.p>
            <motion.h2 variants={fadeUp} className="font-serif text-[clamp(40px,4vw,64px)] leading-[1.05] mb-8">
              Empowering True Transformation
            </motion.h2>
            <motion.div variants={fadeUp} className="text-muted-foreground space-y-6 text-sm md:text-base leading-relaxed">
              <p>
                At Skins By Srishti, our mission is to empower individuals to achieve lasting confidence, optimal wellness, and timeless beauty through science-backed aesthetic, regenerative, and holistic health solutions.
              </p>
              <p>
                Inspired by founder Srishti's own journey of overcoming PCOD, metabolic challenges like — Thyroid issues, Diabetes, Fatty Liver, skin concerns (Dark, Active acne, Scars etc.), and lifestyle-related health issues, we believe that true transformation begins from within. Our purpose is to address not only the visible signs of aging and skin concerns but also the underlying factors that influence overall health, vitality, and well-being.
              </p>
              <p>
                Through personalized care, advanced technologies, evidence-based treatments, and a commitment to excellence, we strive to deliver transformative experiences that help our clients look better, feel stronger, and live healthier.
              </p>
              <p>
                We are dedicated to redefining modern aesthetics by creating a space where beauty meets wellness, luxury meets science, and every individual is empowered to become the most confident and healthiest version of themselves.
              </p>
            </motion.div>


          </motion.div>

          {/* Right Column: Vision */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="flex flex-col items-start text-left"
          >
            <motion.p variants={fadeUp} className="text-primary text-xs uppercase tracking-[0.3em] font-bold mb-4">
              Our Vision
            </motion.p>
            <motion.h2 variants={fadeUp} className="font-serif text-[clamp(40px,4vw,64px)] leading-[1.05] mb-8 text-foreground">
              Redefining Modern Aesthetics
            </motion.h2>
            <motion.div variants={fadeUp} className="text-muted-foreground space-y-6 text-sm md:text-base leading-relaxed mb-12">
              <p>
                To become India's most trusted destination for transformative aesthetic, regenerative, and wellness solutions, empowering individuals to achieve lifelong confidence, optimal health, and graceful aging.
              </p>
              <p>
                We are India's first aesthetics brand to introduce Vegan Stem Cell (Placenta)— it's the first time Indians are getting 100% Vegan, 100% Cruelty free, 100% Safe and a 1000% Effective Stem Cells (brilliantly derived from Orchid flowers & Apple) which have the power to regenerate cells: the building blocks of life!
              </p>
              <p>
                We envision a future where beauty is no longer defined by appearance alone but is recognized as a reflection of overall wellness, vitality, and self-care. Through continuous innovation, scientific excellence, and personalized treatment experiences, we aspire to redefine the standards of modern aesthetics and preventive wellness.
              </p>
              <p>
                Our vision is to create a world where every individual has access to holistic, evidence-based solutions that enhance not only how they look, but how they feel, perform, and live — enabling healthier, happier, and more confident lives.
              </p>
              <p>
                At Skins By Srishti, we strive to lead the evolution of beauty and wellness by integrating advanced aesthetics, regenerative medicine, longevity-focused therapies, and personalized healthcare into a seamless luxury experience that inspires transformation from within.
              </p>
            </motion.div>


          </motion.div>

        </div>
      </section>

      {/* Final CTA Section */}
      <section className="w-full py-32 px-6 text-center relative overflow-hidden">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="max-w-[800px] mx-auto flex flex-col items-center relative z-10"
        >
          <motion.h2 variants={fadeUp} className="font-serif text-4xl md:text-5xl leading-[1.1] mb-8 text-foreground">
            Begin Your Own Transformation
          </motion.h2>
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row justify-center gap-4 w-full sm:w-auto">
            <Link href="/contact" className="w-full sm:w-auto">
              <Button className="w-full sm:w-auto bg-foreground text-background px-10 py-6 h-auto rounded-full text-xs font-bold tracking-[0.2em] hover:scale-105 transition-all shadow-xl hover:shadow-primary/25 uppercase">
                Book a Consultation
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </main>
  );
}
