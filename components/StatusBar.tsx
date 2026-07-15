"use client";

import { motion, Variants } from "framer-motion";
import { IconBlossom, IconSprout, IconTriCluster, IconShieldCheck, IconRosette } from "./Icons"

const STATS = [
    { icon: IconBlossom, value: "100%", label: "Non-Invasive" },
    { icon: IconSprout, value: "16+", label: "Advanced Therapies" },
    { icon: IconTriCluster, value: "1000+", label: "Transformations" },
    { icon: IconShieldCheck, value: "Global Protocols", label: "Backed by Science" },
    { icon: IconRosette, value: "Celebrity Trusted", label: "By HNIs & Celebrities" },
];

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.2
        }
    }
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

export default function StatsBar() {
    return (
        <section className="bg-background py-8 sm:py-12 border-y border-border/40 overflow-hidden">
            <div className="pl-5 pr-0 sm:px-8 md:px-16 lg:px-20 max-w-[1600px] mx-auto">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-50px" }}
                    className="flex items-center overflow-x-auto lg:overflow-x-visible lg:justify-between [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] snap-x snap-mandatory"
                >
                    {STATS.map(({ icon: Icon, value, label }) => (
                        <motion.div
                            key={label}
                            variants={itemVariants}
                            className="flex w-[40vw] sm:w-[35vw] md:w-auto shrink-0 items-center gap-3 sm:gap-5 px-4 sm:px-6 md:px-8 lg:px-6 first:pl-0 border-r border-foreground/30 last:border-r-0 snap-start"
                        >
                            <Icon className="h-10 w-10 sm:h-12 sm:w-12 text-[#D4AF37] shrink-0 transition-transform duration-500 hover:scale-110 hover:text-foreground" />
                            <div className="text-left">
                                <p className="font-serif text-lg sm:text-xl md:text-2xl font-medium text-foreground leading-tight md:whitespace-nowrap">
                                    {value}
                                </p>
                                <p className="text-[9px] sm:text-[10px] md:text-xs text-muted-foreground font-sans font-bold uppercase tracking-widest leading-tight md:whitespace-nowrap mt-1">
                                    {label}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
