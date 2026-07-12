"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Heart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export default function FounderSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(imgRef.current, { opacity: 0, x: -60 }, {
        opacity: 1, x: 0, duration: 1.1, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 70%", toggleActions: "play none none none" },
      });
      gsap.fromTo(cardRef.current, { opacity: 0, x: 60 }, {
        opacity: 1, x: 0, duration: 1.1, delay: 0.2, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 65%", toggleActions: "play none none none" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-muted py-16 md:py-24 px-6 md:px-16 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row items-center gap-0">
        {/* Photo */}
        <div
          ref={imgRef}
          className="w-full lg:w-[42%] h-[400px] sm:h-[500px] lg:h-[660px] rounded overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.2)] shrink-0 relative"
        >
          <Image
            src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1400&auto=format&fit=crop"
            alt="Georgina Sexton Founder"
            fill
            className="object-cover object-top block"
          />
        </div>

        {/* Content card overlapping */}
        <div
          ref={cardRef}
          className="w-full lg:w-[56%] -mt-10 lg:mt-0 lg:-ml-20 relative z-10"
        >
          <div className="bg-card/95 backdrop-blur-md p-8 sm:p-12 md:p-16 shadow-[0_30px_80px_rgba(0,0,0,0.12)] dark:shadow-[0_30px_80px_rgba(0,0,0,0.5)] rounded border border-border/50">
            <span className="text-[9px] md:text-[10px] tracking-[0.25em] text-muted-foreground uppercase font-bold block mb-4 md:mb-5">
              THE FOUNDER
            </span>
            <h2 className="font-serif text-[clamp(36px,4vw,58px)] text-foreground tracking-tight leading-[1.05] mb-5 md:mb-7">
              Led by<br />Georgina Sexton.
            </h2>
            <p className="text-muted-foreground text-sm md:text-[15px] leading-[1.7] mb-8 md:mb-10 max-w-[420px]">
              NHS medical background. Trained internationally — Russia, the US, Europe. Founded 2019. Known for natural, full-face rejuvenation and clinical precision.
            </p>
            <div className="w-full h-[1px] bg-border mb-8 md:mb-10" />
            <h3 className="font-serif text-[clamp(24px,2.5vw,36px)] italic text-foreground leading-[1.3] mb-10 md:mb-12">
              &ldquo;We genuinely care about your results.&rdquo;
            </h3>
            <div className="flex justify-start sm:justify-end">
              <Link href="#" className={cn(buttonVariants({ variant: "default" }), "gap-2 bg-primary text-primary-foreground px-7 md:px-9 py-3.5 md:py-4 h-auto rounded-full text-[10px] md:text-[11px] font-bold tracking-[0.2em] uppercase no-underline transition-all duration-300 shadow-[0_8px_30px_rgba(45,212,191,0.35)] hover:bg-primary/90 hover:scale-105")}>
                <Heart size={15} className="fill-current" />
                READ HER STORY
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
