"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Quote, ArrowRight, Activity, ArrowDown } from "lucide-react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

export default function FounderPage() {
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

      {/* Content Body */}
      <section className="w-full max-w-[900px] mx-auto px-6 md:px-16 pb-24 md:pb-40">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="space-y-12"
        >
          <motion.div variants={fadeUp} className="prose prose-lg dark:prose-invert max-w-none">
            <p className="text-xl md:text-2xl font-serif leading-relaxed text-foreground mb-8">
              Srishti's journey into the world of aesthetics, cosmetology, and wellness began not in a classroom or clinic, but through her own personal health transformation.
            </p>

            <p className="text-muted-foreground leading-loose">
              Like millions of women worldwide, she faced the challenges of Polycystic Ovarian Disease (PCOD) — a condition that significantly impacted her physical health, confidence, and overall well-being. The effects extended beyond hormonal imbalance, leading to weight gain, persistent acne, skin concerns, insulin resistance resulting in high blood sugar (Diabetes), thyroid issues, and the development of fatty liver (Non-Alcoholic).
            </p>

            <p className="text-muted-foreground leading-loose">
              These challenges affected not only her appearance but also her quality of life — on top of a host of metabolic issues, she was going through a very serious hair fall problem too. Passing a comb meant losing a handful of hair.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="flex flex-col items-center justify-center my-12 w-full">
            <div className="w-full relative rounded-3xl overflow-hidden shadow-2xl bg-card/50">
              <Image
                src="/founder1.png"
                alt="Srishti Founder"
                width={1200}
                height={800}
                className="w-full h-auto object-contain"
                sizes="(max-width: 1024px) 100vw, 1000px"
              />
            </div>
            <p className="text-muted-foreground text-sm md:text-base italic mt-6 font-serif">
              The toll of PCOD, metabolic imbalance & severe hair fall
            </p>
          </motion.div>

          {/* Transformation Highlight Block */}
          <motion.div variants={fadeUp} className="my-20 relative">
            <div className="absolute inset-0 bg-primary/5 rounded-[2.5rem] -z-10 blur-xl" />
            <div className="bg-card border border-border/50 rounded-3xl p-10 md:p-16 shadow-2xl overflow-hidden relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />

              <div className="text-center mb-12 relative z-10">
                <h3 className="font-serif text-3xl md:text-4xl text-foreground">Srishti's Transformation</h3>
              </div>

              <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 relative z-10">
                <div className="text-center">
                  <div className="text-5xl md:text-7xl font-bold font-serif text-foreground mb-2">86</div>
                  <div className="text-sm uppercase tracking-widest text-muted-foreground">Kgs — Before</div>
                </div>

                <div className="hidden md:flex flex-col items-center justify-center text-primary/50">
                  <div className="w-16 h-[1px] bg-primary/50" />
                  <ArrowRight className="absolute" size={24} />
                </div>

                <div className="md:hidden flex items-center justify-center text-primary/50 py-4">
                  <ArrowDown size={32} />
                </div>

                <div className="text-center">
                  <div className="text-5xl md:text-7xl font-bold font-serif text-primary mb-2">49</div>
                  <div className="text-sm uppercase tracking-widest text-primary">Kgs — Today</div>
                </div>
              </div>

              <p className="text-center text-muted-foreground mt-12 max-w-xl mx-auto italic relative z-10">
                From 86 Kgs to a sharp 49 Kgs of weight — not just numbers, but a testament to her journey of resilience and proven non-invasive procedures.
              </p>
            </div>
          </motion.div>

          <motion.div variants={fadeUp} className="prose prose-lg dark:prose-invert max-w-none space-y-8">
            <p className="text-muted-foreground leading-loose">
              Determined to reclaim her health, Srishti embarked on a journey of self-discovery, learning, and transformation. What began as a personal quest to understand the root causes of her health concerns soon evolved into a deep passion for skin science, aesthetic medicine, nutrition, regenerative wellness, and preventive healthcare.
            </p>

            <p className="text-muted-foreground leading-loose">
              Through extensive research, professional education, advanced training, and practical application, she developed a profound understanding of the intricate relationship between hormones, metabolism, nutrition, skin health, aging, bio-hacking procedures, and overall wellness. Her own transformation became living proof that sustainable results are achieved not through temporary solutions, but through a comprehensive and science-backed approach to health and beauty.
            </p>

            <p className="text-muted-foreground leading-loose">
              Inspired by her journey and driven by a desire to help others facing similar challenges, Srishti dedicated her career to empowering individuals to achieve healthier skin, improved confidence, and enhanced well-being. Over the years, she refined her expertise in advanced cosmetology, regenerative aesthetics, anti-aging therapies, wellness optimization, and personalized treatment protocols.
            </p>

            <p className="text-foreground font-medium text-xl border-l-2 border-primary pl-6 my-12 italic leading-relaxed">
              This vision ultimately led to the creation of Skins By Srishti — a premium destination where aesthetics and wellness converge. Today, the practice serves a discerning clientele seeking sophisticated, evidence-based solutions that address not only external concerns but also the internal factors influencing skin health and aging.
            </p>

            <p className="text-muted-foreground leading-loose">
              What sets Srishti apart is her ability to empathize with her clients on a deeply personal level. Having experienced her own struggles with PCOD-related skin and metabolic challenges, she understands that every transformation journey is unique. This perspective enables her to create highly personalized treatment plans that prioritize long-term wellness, natural-looking results, and sustainable outcomes.
            </p>

            <p className="text-muted-foreground leading-loose">
              Today, through Skins By Srishti, she continues her mission of helping individuals look better, feel stronger, and live healthier — proving that true beauty begins with wellness, confidence, and self-care.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* Quote Section */}
      <section className="w-full relative py-32 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-muted -z-20" />
        <Quote className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-primary/5 w-64 h-64 -z-10" />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="max-w-[900px] mx-auto text-center"
        >
          <p className="font-serif text-[clamp(28px,4vw,48px)] leading-[1.4] text-foreground relative z-10 italic">
            &ldquo;My journey started with healing myself. My purpose is to help others discover the confidence that comes with becoming the healthiest version of themselves.&rdquo;
          </p>
          <div className="mt-12 flex items-center justify-center gap-4">
            <div className="w-12 h-[1px] bg-primary/50" />
            <p className="text-primary text-xs uppercase tracking-[0.3em] font-bold">
              Srishti — Founder
            </p>
            <div className="w-12 h-[1px] bg-primary/50" />
          </div>
        </motion.div>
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
