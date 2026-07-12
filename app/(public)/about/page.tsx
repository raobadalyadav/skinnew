"use client";

import React from "react";
import { motion, Variants } from "framer-motion";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut", staggerChildren: 0.2 } }
};

export default function AboutPage() {
  return (
    <main className="bg-black min-h-screen overflow-x-hidden flex flex-col pt-[100px] text-white">


      {/* Hero / Meet Srishti Section */}
      <section className="w-full max-w-[1400px] mx-auto px-6 md:px-16 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
        >
          <div className="w-full aspect-[4/5] md:aspect-square lg:aspect-[4/5] overflow-hidden rounded-xl bg-[#111] relative">
            {/* Placeholder Image - To be replaced by the client */}
            <img 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1200&auto=format&fit=crop" 
              alt="Srishti - Founder"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="flex flex-col justify-center"
        >
          <motion.p variants={fadeUp} className="text-[#2dd4bf] text-xs uppercase tracking-[0.3em] font-bold mb-4">
            About Skins By Srishti
          </motion.p>
          <motion.h1 variants={fadeUp} className="font-serif text-[clamp(40px,6vw,80px)] leading-[1.1] mb-8">
            Meet Srishti
          </motion.h1>
          <motion.div variants={fadeUp} className="text-gray-300 space-y-6 text-sm md:text-base leading-relaxed max-w-xl">
            <p>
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
          
          <motion.div variants={fadeUp} className="mt-12 flex flex-wrap gap-4">
            <button className="bg-white text-black px-8 py-4 rounded-full text-xs font-bold tracking-[0.2em] hover:scale-105 transition-transform">
              BOOK A CONSULTATION
            </button>
            <button className="border border-white/20 text-white px-8 py-4 rounded-full text-xs font-bold tracking-[0.2em] hover:bg-white/10 transition-colors">
              CALL US
            </button>
          </motion.div>
          <motion.div variants={fadeUp} className="mt-6">
            <a href="#" className="text-sm text-gray-400 hover:text-white underline underline-offset-4 transition-colors">
              Read Her Full Professional Journey
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* Quote Section */}
      <section className="w-full bg-[#0a0a0a] py-24 md:py-32 px-6">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="max-w-[1000px] mx-auto text-center"
        >
          <p className="font-serif text-[clamp(28px,5vw,56px)] leading-[1.3] italic text-gray-200">
            &ldquo;Because timeless beauty is not created by chance — it is cultivated through expertise, precision, and care.&rdquo;
          </p>
          <p className="mt-8 text-[#2dd4bf] text-xs uppercase tracking-[0.3em] font-bold">
            Srishti — Founder, Skins By Srishti
          </p>
        </motion.div>
      </section>

      {/* Mission Section */}
      <section className="w-full max-w-[1400px] mx-auto px-6 md:px-16 py-20 md:py-32 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="order-2 lg:order-1"
        >
          <motion.p variants={fadeUp} className="text-[#2dd4bf] text-xs uppercase tracking-[0.3em] font-bold mb-4">
            Mission
          </motion.p>
          <motion.h2 variants={fadeUp} className="font-serif text-[clamp(36px,5vw,64px)] leading-[1.1] mb-8">
            Our Mission
          </motion.h2>
          <motion.div variants={fadeUp} className="text-gray-300 space-y-6 text-sm md:text-base leading-relaxed max-w-xl">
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
        
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="order-1 lg:order-2"
        >
          <div className="w-full aspect-[4/3] overflow-hidden rounded-xl bg-[#111]">
            <img 
              src="https://images.unsplash.com/photo-1614859324967-bdf3dcba108d?q=80&w=1200&auto=format&fit=crop" 
              alt="Mission and Wellness"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>
      </section>

      {/* Vision Section */}
      <section className="w-full bg-[#050505]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-16 py-20 md:py-32 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
          >
            <div className="w-full aspect-[4/3] overflow-hidden rounded-xl bg-[#111]">
              <img 
                src="https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?q=80&w=1200&auto=format&fit=crop" 
                alt="Vegan Stem Cell Innovation"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.p variants={fadeUp} className="text-[#2dd4bf] text-xs uppercase tracking-[0.3em] font-bold mb-4">
              Vision
            </motion.p>
            <motion.h2 variants={fadeUp} className="font-serif text-[clamp(36px,5vw,64px)] leading-[1.1] mb-8">
              Our Vision
            </motion.h2>
            <motion.div variants={fadeUp} className="text-gray-300 space-y-6 text-sm md:text-base leading-relaxed max-w-xl">
              <p>
                To become India's most trusted destination for transformative aesthetic, regenerative, and wellness solutions, empowering individuals to achieve lifelong confidence, optimal health, and graceful aging.
              </p>
              <div className="p-6 border border-white/10 rounded-lg bg-white/5 my-8">
                <p className="font-serif text-lg md:text-xl text-white mb-2">Pioneering Vegan Stem Cells</p>
                <p className="text-sm">
                  We are India's first aesthetics brand to introduce Vegan Stem Cell (Placenta)— it's the first time Indians are getting 100% Vegan, 100% Cruelty free, 100% Safe and a 1000% Effective Stem Cells (brilliantly derived from Orchid flowers & Apple) which have the power to regenerate cells: the building blocks of life!
                </p>
              </div>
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
      <section className="w-full py-24 md:py-40 px-6 text-center border-t border-white/10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="max-w-[800px] mx-auto flex flex-col items-center"
        >
          <motion.p variants={fadeUp} className="text-[#2dd4bf] text-xs uppercase tracking-[0.3em] font-bold mb-4">
            Begin Your Journey
          </motion.p>
          <motion.h2 variants={fadeUp} className="font-serif text-[clamp(40px,6vw,72px)] leading-[1.1] mb-8">
            Ready to Transform?
          </motion.h2>
          <motion.p variants={fadeUp} className="text-gray-400 text-base md:text-lg mb-12 max-w-2xl">
            Book a private consultation with Srishti — she'll assess your skin and design a bespoke, science-backed protocol built around you.
          </motion.p>
          <motion.div variants={fadeUp} className="flex flex-wrap justify-center gap-6">
            <button className="bg-white text-black px-10 py-5 rounded-full text-xs font-bold tracking-[0.2em] hover:scale-105 transition-transform">
              RESERVE CONSULTATION
            </button>
            <button className="border border-white/20 text-white px-10 py-5 rounded-full text-xs font-bold tracking-[0.2em] hover:bg-white/10 transition-colors">
              CALL TO BOOK
            </button>
          </motion.div>
        </motion.div>
      </section>

    </main>
  );
}
