"use client";

import React, { useState, useRef, useEffect, MouseEvent, TouchEvent } from "react";
import { motion, Variants } from "framer-motion";
import { ArrowRight, ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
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
                <div className="flex flex-col items-start gap-6 mb-10 md:mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                        className="w-full"
                    >
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground leading-[1.1] tracking-tight sm:whitespace-nowrap">
                            Real People.<br className="sm:hidden" /> Real Transformations.
                        </h2>
                    </motion.div>
                </div>

                {loading ? (
                    <div className="h-[350px] flex items-center justify-center text-muted-foreground animate-pulse font-serif italic text-xl">
                        Loading journeys...
                    </div>
                ) : (
                    <div className="relative group">
                        {/* Horizontal Scroll Container (Mobile) / Side-by-Side (Desktop) */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, margin: "-100px" }}
                        className="flex flex-col md:flex-row items-center md:overflow-x-auto gap-12 md:gap-6 lg:gap-8 pb-12 lg:pb-0 md:snap-x md:snap-mandatory hide-scrollbar md:scroll-smooth w-full"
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

                                    <motion.div variants={itemVariants} className="md:snap-center shrink-0 w-full sm:w-[500px] lg:w-[calc(50%-2rem)] xl:w-[700px] bg-card rounded-md overflow-hidden flex flex-row h-[250px] md:h-[350px] xl:h-[380px] shadow-md border border-border">

                                        {/* Text Content */}
                                        <div className="p-3 md:p-6 xl:p-8 w-[25%] md:w-[20%] flex flex-col justify-center text-left">
                                            <h4 className="text-[9px] md:text-[11px] tracking-widest font-bold uppercase text-foreground mb-1 md:mb-3">
                                                {formattedName}
                                            </h4>
                                            <p className="text-muted-foreground text-[10px] md:text-[13px] xl:text-[14px] leading-relaxed line-clamp-6 md:line-clamp-none">
                                                {story.title}
                                            </p>
                                        </div>

                                        {/* Draggable Interaction Slider */}
                                        <div className="h-full w-[75%] md:w-[80%] relative shrink-0 border-l border-border/50">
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

                    {/* Centered Scroll Arrows (Overlay) */}
                    <button 
                        onClick={scrollLeft} 
                        className="hidden md:flex absolute left-2 md:-left-6 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full bg-background/90 backdrop-blur-sm border border-border shadow-xl hover:scale-105 hover:bg-background items-center justify-center transition-all text-foreground z-30"
                    >
                        <ArrowLeft size={18} />
                    </button>
                    <button 
                        onClick={scrollRight} 
                        className="hidden md:flex absolute right-2 md:-right-6 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full bg-background/90 backdrop-blur-sm border border-border shadow-xl hover:scale-105 hover:bg-background items-center justify-center transition-all text-foreground z-30"
                    >
                        <ArrowRight size={18} />
                    </button>
                </div>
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
                AFTER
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
                    BEFORE
                </div>
            </div>

            {/* Slider Bar & Handle */}
            <div
                className="absolute top-0 bottom-0 w-0 flex items-center justify-center pointer-events-none"
                style={{ left: `${sliderPosition}%` }}
            >
                {/* Thin dividing line */}
                <div className="absolute top-0 bottom-0 w-[1px] bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)]"></div>

                {/* Slider Handle */}
                <div className="w-12 h-12 rounded-full bg-white/95 backdrop-blur-sm shadow-[0_4px_20px_rgba(0,0,0,0.3)] flex items-center justify-center translate-x-[0%] text-stone-700 pointer-events-auto cursor-ew-resize transition-transform hover:scale-110 active:scale-95 border border-stone-200/50"
                    onMouseDown={() => setIsDragging(true)}
                    onTouchStart={() => setIsDragging(true)}
                >
                    <ChevronLeft size={16} strokeWidth={3} className="opacity-70 -mr-1" />
                    <div className="flex space-x-[2px] mx-1">
                        <span className="block w-[2px] h-[14px] bg-stone-400 rounded-sm"></span>
                        <span className="block w-[2px] h-[14px] bg-stone-400 rounded-sm"></span>
                    </div>
                    <ChevronRight size={16} strokeWidth={3} className="opacity-70 -ml-1" />
                </div>
            </div>
        </div>
    );
}