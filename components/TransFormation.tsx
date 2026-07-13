"use client";

import React, { useState, useRef, useEffect, MouseEvent, TouchEvent } from "react";
import { motion, Variants } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { IconBlossom } from "./Icons";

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
    const scrollRef = useRef<HTMLDivElement>(null);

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

    const scrollLeft = () => {
        if (scrollRef.current) {
            scrollRef.current.scrollBy({ left: -350, behavior: 'smooth' });
        }
    };

    const scrollRight = () => {
        if (scrollRef.current) {
            scrollRef.current.scrollBy({ left: 350, behavior: 'smooth' });
        }
    };

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const itemVariants: Variants = {
        hidden: { opacity: 0, y: 40 },
        show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
    };

    return (
        <section id="transformations" className="py-20 md:py-32 bg-background border-b border-border/40 overflow-hidden relative">
            <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-16">

                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12 md:mb-16">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                        className="w-full md:w-auto"
                    >
                        <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground leading-[1.1] tracking-tight">
                            Real People. Real Transformations.
                        </h2>
                    </motion.div>
                    
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="w-full md:w-auto flex justify-between md:justify-end items-center gap-6"
                    >
                        {/* Mobile Scroll Arrows */}
                        <div className="flex items-center gap-2 md:hidden">
                            <button onClick={scrollLeft} className="w-10 h-10 rounded-full border border-border hover:bg-muted flex items-center justify-center transition-colors text-foreground">
                                <ArrowLeft size={16} />
                            </button>
                            <button onClick={scrollRight} className="w-10 h-10 rounded-full border border-border hover:bg-muted flex items-center justify-center transition-colors text-foreground">
                                <ArrowRight size={16} />
                            </button>
                        </div>

                        <Link href="#" className="inline-flex items-center justify-center px-6 py-3.5 bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-[10px] md:text-xs uppercase tracking-[0.2em] rounded-sm transition-colors shrink-0 shadow-sm">
                            View All Journeys
                        </Link>
                    </motion.div>
                </div>

                {loading ? (
                    <div className="h-[350px] flex items-center justify-center text-muted-foreground animate-pulse font-serif italic text-xl">
                        Loading journeys...
                    </div>
                ) : (
                    /* Horizontal Scroll Container (Mobile) / Side-by-Side (Desktop) */
                    <motion.div 
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, margin: "-100px" }}
                        className="flex items-center overflow-x-auto lg:overflow-visible lg:justify-between gap-6 lg:gap-8 pb-12 lg:pb-0 snap-x snap-mandatory hide-scrollbar -mx-6 px-6 md:mx-0 md:px-0"
                        ref={scrollRef}
                        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                    >
                        {stories.map((story, idx) => {
                            const storyName = story?.name || "Patient";
                            const formattedName = storyName.replace("'s Journey", "").replace(" Journey", "") + "'S JOURNEY";
                            
                            return (
                                <React.Fragment key={story._id || idx}>
                                    {idx > 0 && (
                                        <motion.div variants={itemVariants} className="hidden lg:flex items-center justify-center shrink-0">
                                            <div className="w-14 h-14 rounded-full bg-[#D3AD72] flex items-center justify-center text-[#1a1a1a] shadow-lg">
                                                <IconBlossom className="w-6 h-6" />
                                            </div>
                                        </motion.div>
                                    )}

                                    <motion.div variants={itemVariants} className="snap-center shrink-0 w-[85vw] sm:w-[500px] lg:w-full lg:flex-1 bg-card rounded-md overflow-hidden flex flex-col md:flex-row h-auto md:h-[350px] xl:h-[380px] shadow-md border border-border">
                                        
                                        {/* Text Content */}
                                        <div className="p-6 md:p-8 xl:p-10 md:w-[35%] flex flex-col justify-center text-left">
                                            <h4 className="text-[11px] tracking-widest font-bold uppercase text-foreground mb-3">
                                                {formattedName}
                                            </h4>
                                            <p className="text-muted-foreground text-[13px] xl:text-[14px] leading-relaxed">
                                                {story.title}
                                            </p>
                                        </div>

                                        {/* Draggable Interaction Slider */}
                                        <div className="h-[300px] md:h-full md:w-[65%] relative shrink-0 border-t md:border-t-0 md:border-l border-border/50">
                                            <DraggableBeforeAfter
                                                beforeImage={story.beforeImage}
                                                afterImage={story.afterImage}
                                            />
                                        </div>
                                    </motion.div>
                                </React.Fragment>
                            );
                        })}
                    </motion.div>
                )}
            </div>
        </section>
    );
}

interface DraggableBeforeAfterProps {
    beforeImage: string;
    afterImage: string;
}

export function DraggableBeforeAfter({
    beforeImage,
    afterImage,
}: DraggableBeforeAfterProps) {
    const [sliderPosition, setSliderPosition] = useState<number>(50); // percentage (0 to 100)
    const [containerWidth, setContainerWidth] = useState<number>(500); 
    const [isDragging, setIsDragging] = useState(false);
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
        if (!isDragging || !containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const x = clientX - rect.left;
        const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
        setSliderPosition(percentage);
    };

    const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => handleMove(e.clientX);
    const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
        if (e.touches[0]) handleMove(e.touches[0].clientX);
    };

    useEffect(() => {
        const stopDrag = () => setIsDragging(false);
        window.addEventListener("mouseup", stopDrag);
        window.addEventListener("touchend", stopDrag);
        return () => {
            window.removeEventListener("mouseup", stopDrag);
            window.removeEventListener("touchend", stopDrag);
        };
    }, []);

    return (
        <div
            ref={containerRef}
            className={`relative w-full h-full overflow-hidden select-none cursor-ew-resize bg-black`}
            onMouseDown={() => setIsDragging(true)}
            onTouchStart={() => setIsDragging(true)}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
        >
            {/* After Image (Full Base) */}
            <img
                src={afterImage}
                alt="After Treatment"
                className="absolute top-0 left-0 w-full h-full object-cover pointer-events-none"
                referrerPolicy="no-referrer"
                style={{ objectPosition: 'center' }}
            />
            <div className="absolute bottom-4 right-4 bg-[#1b4332] text-emerald-400 text-[10px] tracking-widest font-mono font-medium px-4 py-1.5 rounded-full uppercase shadow-md pointer-events-none">
                RESTORATIVE OUTCOME
            </div>

            {/* Before Image (Clipped Overlay) */}
            <div
                className="absolute top-0 left-0 h-full overflow-hidden"
                style={{ width: `${sliderPosition}%` }}
            >
                <img
                    src={beforeImage}
                    alt="Before Treatment"
                    className="absolute top-0 left-0 h-full object-cover pointer-events-none max-w-none"
                    style={{ width: containerWidth, objectPosition: 'center' }}
                    referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-4 left-4 bg-[#4a3623] text-amber-400 text-[10px] tracking-widest font-mono font-medium px-4 py-1.5 rounded-full uppercase shadow-md pointer-events-none">
                    BEFORE TRANSFORMATION
                </div>
            </div>

            {/* Slider Bar & Handle */}
            <div
                className="absolute top-0 bottom-0 w-0 flex items-center justify-center pointer-events-none"
                style={{ left: `${sliderPosition}%` }}
            >
                {/* Thin dividing line */}
                <div className="absolute top-0 bottom-0 w-[1px] bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)]"></div>
                
                {/* Pause icon handle */}
                <div className="w-10 h-10 rounded-full bg-white shadow-[0_0_15px_rgba(0,0,0,0.3)] flex items-center justify-center translate-x-[0%] text-black pointer-events-auto cursor-ew-resize transition-transform hover:scale-105 active:scale-95"
                     onMouseDown={() => setIsDragging(true)}
                     onTouchStart={() => setIsDragging(true)}
                >
                    <div className="flex space-x-1">
                        <span className="block w-[3px] h-[14px] bg-stone-500 rounded-sm"></span>
                        <span className="block w-[3px] h-[14px] bg-stone-500 rounded-sm"></span>
                    </div>
                </div>
            </div>
        </div>
    );
}