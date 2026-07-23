"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Quote, Sparkles, Award, ArrowRight, ShieldCheck, Leaf } from "lucide-react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-x-hidden flex flex-col pt-[100px] relative">
      {/* Subtle Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80vw] h-[80vh] bg-primary/10 blur-[120px] rounded-full -z-10 pointer-events-none" />

      {/* Hero / Meet Srishti Section */}
      <section className="w-full max-w-[1400px] mx-auto px-6 md:px-16 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeLeft}
          className="relative"
        >
          <div className="relative w-full aspect-[4/5] max-w-md mx-auto lg:max-w-none rounded-[2rem] overflow-hidden shadow-2xl group border border-border/50">
            <Image
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1200&auto=format&fit=crop"
              alt="Srishti - Founder"
              fill
              priority
              className="object-cover transition-transform duration-1000 group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            {/* Glassmorphism Overlay on Image Hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </div>

          {/* Floating Badge 1 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="absolute -bottom-6 -right-2 md:-right-8 bg-background/80 backdrop-blur-xl p-4 md:p-5 rounded-2xl shadow-xl border border-border flex items-center gap-4 z-10"
          >
            <div className="bg-primary/20 p-3 rounded-full text-primary">
              <Award size={24} strokeWidth={1.5} />
            </div>
            <div>
              <p className="font-bold text-foreground text-sm md:text-base leading-tight">Master Aesthetics</p>
              <p className="text-xs text-muted-foreground">Certified Expert</p>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="flex flex-col justify-center"
        >
          <motion.div variants={fadeUp} className="flex items-center gap-3 mb-6">
            <Sparkles className="text-primary" size={20} strokeWidth={1.5} />
            <p className="text-primary text-xs uppercase tracking-[0.3em] font-bold">
              About Skins By Srishti
            </p>
          </motion.div>

          <motion.h1 variants={fadeUp} className="font-serif text-[clamp(48px,6vw,88px)] leading-[1.05] mb-8 text-foreground">
            Meet Srishti
          </motion.h1>

          <motion.div variants={fadeUp} className="text-muted-foreground space-y-6 text-sm md:text-base leading-relaxed max-w-xl">
            <p className="text-foreground font-medium text-lg border-l-2 border-primary pl-4">
              At Skins By Srishti, beauty is not viewed as a temporary enhancement — it is a reflection of holistic wellness, scientific innovation, and personalized care. Founded by Srishti, a distinguished cosmetology and aesthetic wellness professional, the practice is dedicated to helping individuals achieve healthier skin, graceful aging, and enhanced confidence through evidence-based treatments and bespoke wellness protocols.
            </p>
            <p>
              With a deep understanding of advanced cosmetology, regenerative aesthetics, skin rejuvenation, anti-aging therapies, and wellness optimization, Srishti has built a reputation for delivering highly personalized experiences tailored to the unique needs of every client. Her approach combines cutting-edge technology, medical-grade protocols, and a profound commitment to natural-looking results.
            </p>
            <p>
              Serving an exclusive clientele that includes entrepreneurs, corporate leaders, professionals, celebrities, and discerning individuals, Srishti believes that true transformation begins from within. Every consultation, treatment, and wellness program is thoughtfully curated to support long-term skin health, vitality, and overall well-being.
            </p>
            <p>
              From advanced skin rejuvenation and aesthetic treatments to premium wellness therapies and regenerative protocols, Skins By Srishti represents a new era of luxury self-care — where science meets sophistication and every client receives the highest standard of personalized attention.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-12 flex flex-col sm:flex-row gap-4">
            <Link href="/contact">
              <Button className="bg-foreground text-background px-8 py-6 h-auto rounded-full text-xs font-bold tracking-[0.2em] hover:scale-105 transition-all shadow-lg hover:shadow-primary/25 uppercase">
                Book a Consultation
              </Button>
            </Link>
            <Link href="/founder">
              <Button variant="outline" className="border-border text-foreground px-8 py-6 h-auto rounded-full text-xs font-bold tracking-[0.2em] hover:bg-muted transition-colors uppercase group">
                Read Her Journey
                <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Quote Section */}
      <section className="w-full relative py-32 px-6 overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute inset-0 bg-muted -z-20" />
        <Quote className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-primary/5 w-64 h-64 -z-10" />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="max-w-[900px] mx-auto text-center"
        >
          <p className="font-serif text-[clamp(32px,5vw,56px)] leading-[1.3] text-foreground relative z-10">
            &ldquo;Because timeless beauty is not created by chance — it is cultivated through expertise, precision, and care.&rdquo;
          </p>
          <div className="mt-10 flex items-center justify-center gap-4">
            <div className="w-12 h-[1px] bg-primary/50" />
            <p className="text-primary text-xs uppercase tracking-[0.3em] font-bold">
              Srishti — Founder
            </p>
            <div className="w-12 h-[1px] bg-primary/50" />
          </div>
        </motion.div>
      </section>

      {/* Mission Section */}
      <section className="w-full max-w-[1400px] mx-auto px-6 md:px-16 py-24 md:py-40 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="order-2 lg:order-1"
        >
          <motion.p variants={fadeUp} className="text-primary text-xs uppercase tracking-[0.3em] font-bold mb-4">
            Mission
          </motion.p>
          <motion.h2 variants={fadeUp} className="font-serif text-[clamp(40px,5vw,72px)] leading-[1.05] mb-8">
            Empowering True Transformation
          </motion.h2>
          <motion.div variants={fadeUp} className="text-muted-foreground space-y-6 text-sm md:text-base leading-relaxed max-w-xl">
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

          <motion.div variants={fadeUp} className="mt-10 grid grid-cols-2 gap-6">
            <div className="flex flex-col gap-3">
              <ShieldCheck className="text-primary w-8 h-8" />
              <h4 className="font-bold text-foreground">Science-Backed</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">Evidence-based treatments leveraging modern clinical advancements.</p>
            </div>
            <div className="flex flex-col gap-3">
              <Sparkles className="text-primary w-8 h-8" />
              <h4 className="font-bold text-foreground">Holistic Approach</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">Focusing on both aesthetic appeal and internal metabolic health.</p>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="order-1 lg:order-2 relative"
        >
          <div className="w-full aspect-[4/3] overflow-hidden rounded-[2rem] bg-card relative shadow-2xl group border border-border/50">
            <Image
              src="https://images.unsplash.com/photo-1614859324967-bdf3dcba108d?q=80&w=1200&auto=format&fit=crop"
              alt="Mission and Wellness"
              fill
              className="object-cover transition-transform duration-1000 group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className="absolute -inset-4 bg-primary/5 rounded-[2.5rem] -z-10 blur-xl" />
        </motion.div>
      </section>

      {/* Vision Section */}
      <section className="w-full relative py-24 md:py-40">
        <div className="absolute inset-0 bg-muted/30 -z-20" />
        <div className="max-w-[1400px] mx-auto px-6 md:px-16 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            className="relative"
          >
            <div className="w-full aspect-square overflow-hidden rounded-[2rem] bg-card relative shadow-2xl group border border-border/50">
              <Image
                src="https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?q=80&w=1200&auto=format&fit=crop"
                alt="Vegan Stem Cell Innovation"
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

            {/* Glassmorphic Feature Card */}
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-[90%] bg-background/90 backdrop-blur-xl border border-border shadow-2xl p-6 md:p-8 rounded-3xl z-10">
              <div className="flex items-center gap-4 mb-3">
                <div className="bg-primary/20 p-2.5 rounded-full text-primary">
                  <Leaf size={24} />
                </div>
                <h3 className="font-serif text-xl md:text-2xl text-foreground">Vegan Stem Cells</h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                India's first aesthetics brand to introduce 100% Vegan, Cruelty-free Stem Cells derived from Orchid flowers & Apples, possessing the ultimate power to regenerate your skin's building blocks.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="pt-16 lg:pt-0"
          >
            <motion.p variants={fadeUp} className="text-primary text-xs uppercase tracking-[0.3em] font-bold mb-4">
              Vision
            </motion.p>
            <motion.h2 variants={fadeUp} className="font-serif text-[clamp(40px,5vw,72px)] leading-[1.05] mb-8 text-foreground">
              Redefining Modern Aesthetics
            </motion.h2>
            <motion.div variants={fadeUp} className="text-muted-foreground space-y-6 text-sm md:text-base leading-relaxed max-w-xl">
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
      <section className="w-full py-32 md:py-48 px-6 text-center relative overflow-hidden">
        {/* Background Accents */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-primary/5 blur-[100px] rounded-full -z-10 pointer-events-none" />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="max-w-[800px] mx-auto flex flex-col items-center relative z-10"
        >
          <motion.p variants={fadeUp} className="text-primary text-xs uppercase tracking-[0.3em] font-bold mb-6">
            Begin Your Journey
          </motion.p>
          <motion.h2 variants={fadeUp} className="font-serif text-[clamp(48px,8vw,96px)] leading-[1.05] mb-8 text-foreground">
            Ready to Transform?
          </motion.h2>
          <motion.p variants={fadeUp} className="text-muted-foreground text-base md:text-xl mb-12 max-w-2xl leading-relaxed">
            Book a private consultation with Srishti. She will meticulously assess your skin and design a bespoke, science-backed protocol built entirely around you.
          </motion.p>
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row justify-center gap-4 w-full sm:w-auto">
            <Link href="/contact" className="w-full sm:w-auto">
              <Button className="w-full sm:w-auto bg-foreground text-background px-10 py-6 h-auto rounded-full text-xs font-bold tracking-[0.2em] hover:scale-105 transition-all shadow-xl hover:shadow-primary/25 uppercase">
                Reserve Consultation
              </Button>
            </Link>
            <Link href="/contact" className="w-full sm:w-auto">
              <Button variant="outline" className="w-full sm:w-auto border-border text-foreground bg-background/50 backdrop-blur-sm px-10 py-6 h-auto rounded-full text-xs font-bold tracking-[0.2em] hover:bg-muted transition-colors uppercase">
                Call to Book
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </section>

    </main>
  );
}
