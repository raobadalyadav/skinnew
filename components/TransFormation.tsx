"use client";

import { useState, useRef, useEffect, MouseEvent, TouchEvent } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export interface TransformationStory {
    _id: string;
    name: string;
    title: string;
    beforeImage: string;
    afterImage: string;
}

export default function TransFormation() {
    const [stories, setStories] = useState<TransformationStory[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchStories() {
            try {
                const res = await fetch("/api/transformations");
                const data = await res.json();
                setStories(data);
            } catch (error) {
                console.error("Failed to fetch transformations:", error);
            } finally {
                setLoading(false);
            }
        }
        fetchStories();
    }, []);

    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 40 },
        show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
    };

    return (
        <section id="transformations" className="py-20 md:py-32 bg-background border-b border-border/40 overflow-hidden">
            <div className="max-w-[1400px] mx-auto px-6 md:px-16">

                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16 md:mb-24">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                        className="max-w-2xl"
                    >
                        <h2 className="text-4xl md:text-5xl lg:text-7xl font-serif font-bold text-foreground leading-[1.1] tracking-tight">
                            Real People.<br />
                            <span className="italic font-light text-primary">Real Transformations.</span>
                        </h2>
                    </motion.div>
                    
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <Link href="#" className="inline-flex items-center gap-2 group text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-foreground hover:text-primary transition-colors border-b border-border hover:border-primary pb-1">
                            View All Journeys <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                        </Link>
                    </motion.div>
                </div>

                {loading ? (
                    <div className="h-[400px] flex items-center justify-center text-muted-foreground animate-pulse font-serif italic text-xl">
                        Loading journeys...
                    </div>
                ) : (
                    /* Roster of Stories */
                    <motion.div 
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, margin: "-100px" }}
                        className="flex flex-col gap-24 md:gap-32"
                    >
                        {stories.map((story, idx) => {
                            const storyName = story?.name || "Patient";
                            const firstName = storyName.replace("'s Journey", "").replace(" Journey", "");
                            return (
                                <motion.div key={story._id || idx} variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-16 items-center">
                                    
                                    {/* Text Content */}
                                    <div className={`lg:col-span-5 flex flex-col gap-6 ${idx % 2 === 1 ? "lg:order-last" : ""}`}>
                                        <h3 className="text-3xl md:text-5xl font-serif font-bold text-foreground leading-tight">
                                            {storyName}
                                        </h3>
                                        <p className="text-lg md:text-xl text-muted-foreground font-sans leading-relaxed">
                                            {story.title}
                                        </p>
                                    </div>

                                    {/* Slider */}
                                    <div className="lg:col-span-7 w-full">
                                        <BeforeAfterSlider
                                            beforeImage={story.beforeImage}
                                            afterImage={story.afterImage}
                                            beforeLabel={`${firstName} — before`}
                                            afterLabel={`${firstName} — after`}
                                            heightClass="h-[400px] md:h-[600px]"
                                        />
                                    </div>
                                </motion.div>
                            );
                        })}
                    </motion.div>
                )}
            </div>
        </section>
    );
}

interface BeforeAfterSliderProps {
    beforeImage: string;
    afterImage: string;
    beforeLabel?: string;
    afterLabel?: string;
    heightClass?: string;
}

export function BeforeAfterSlider({
    beforeImage,
    afterImage,
    beforeLabel = "BEFORE",
    afterLabel = "AFTER",
    heightClass = "h-[450px]"
}: BeforeAfterSliderProps) {
    const [sliderPosition, setSliderPosition] = useState<number>(50); // percentage (0 to 100)
    const [containerWidth, setContainerWidth] = useState<number>(500); // fallback default
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        const updateWidth = () => {
            if (containerRef.current) {
                setContainerWidth(containerRef.current.offsetWidth);
            }
        };

        updateWidth();

        const observer = new ResizeObserver(() => {
            updateWidth();
        });

        observer.observe(containerRef.current);

        return () => {
            observer.disconnect();
        };
    }, []);

    const handleMove = (clientX: number) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const x = clientX - rect.left;
        const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
        setSliderPosition(percentage);
    };

    const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
        handleMove(e.clientX);
    };

    const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
        if (e.touches[0]) {
            handleMove(e.touches[0].clientX);
        }
    };

    return (
        <div
            ref={containerRef}
            className={`relative w-full ${heightClass} overflow-hidden rounded-sm shadow-xl border border-border select-none cursor-ew-resize`}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
        >
            {/* After Image (Full Base) */}
            <img
                src={afterImage}
                alt="After Treatment"
                className="absolute top-0 left-0 w-full h-full object-cover pointer-events-none"
                referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-4 right-4 bg-background/80 backdrop-blur-sm text-foreground text-[10px] tracking-widest font-mono font-medium px-3 py-1 rounded-sm border border-border/50 uppercase shadow-md">
                {afterLabel}
            </div>

            {/* Before Image (Clipped Overlay) */}
            <div
                className="absolute top-0 left-0 h-full overflow-hidden border-r-2 border-white/80 shadow-[2px_0_10px_rgba(0,0,0,0.2)]"
                style={{ width: `${sliderPosition}%` }}
            >
                <img
                    src={beforeImage}
                    alt="Before Treatment"
                    className="absolute top-0 left-0 h-full object-cover pointer-events-none max-w-none"
                    style={{ width: containerWidth }}
                    referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-4 left-4 bg-background/80 backdrop-blur-sm text-foreground text-[10px] tracking-widest font-mono font-medium px-3 py-1 rounded-sm border border-border/50 uppercase shadow-md">
                    {beforeLabel}
                </div>
            </div>

            {/* Slider Bar & Handle */}
            <div
                className="absolute top-0 bottom-0 w-0 flex items-center justify-center pointer-events-none"
                style={{ left: `${sliderPosition}%` }}
            >
                <div className="w-8 h-8 rounded-full bg-white border border-border shadow-2xl flex items-center justify-center translate-x-[-50%] text-black">
                    <div className="flex space-x-0.5">
                        <span className="block w-[2px] h-3 bg-stone-300 rounded-xs"></span>
                        <span className="block w-[2px] h-3 bg-stone-300 rounded-xs"></span>
                    </div>
                </div>
            </div>
        </div>
    );
}