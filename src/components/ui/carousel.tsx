"use client";
import React, { useRef } from "react";
import { motion } from "motion/react";
import { ArrowRight, ArrowLeft } from "lucide-react";

interface Slide {
    title: string;
    button: string;
    src: string;
    description?: string;
}

interface CarouselProps {
    slides: Slide[];
}

export default function Carousel({ slides }: CarouselProps) {
    const scrollRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: "left" | "right") => {
        if (scrollRef.current) {
            const { current } = scrollRef;
            const scrollAmount = current.clientWidth * 0.8; // Scroll 80% of view width
            if (direction === "left") {
                current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
            } else {
                current.scrollBy({ left: scrollAmount, behavior: "smooth" });
            }
        }
    };

    return (
        <div className="w-full relative group">
            {/* Left Arrow */}
            <button
                onClick={() => scroll("left")}
                className="absolute left-2 lg:-left-12 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-white hover:bg-[#f2cb00] hover:text-black transition-all opacity-0 group-hover:opacity-100 disabled:cursor-not-allowed"
                aria-label="Scroll left"
            >
                <ArrowLeft className="w-6 h-6" />
            </button>

            {/* Right Arrow */}
            <button
                onClick={() => scroll("right")}
                className="absolute right-2 lg:-right-12 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-white hover:bg-[#f2cb00] hover:text-black transition-all opacity-0 group-hover:opacity-100"
                aria-label="Scroll right"
            >
                <ArrowRight className="w-6 h-6" />
            </button>

            <div
                ref={scrollRef}
                className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory scrollbar-hide px-4 lg:px-0 scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
            >
                {slides.map((slide, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1, duration: 0.5 }}
                        className="min-w-[280px] sm:min-w-[320px] md:min-w-[350px] lg:min-w-[380px] h-[450px] relative rounded-3xl overflow-hidden snap-center group/card shadow-lg cursor-pointer flex-shrink-0"
                    >
                        <img
                            src={slide.src}
                            alt={slide.title}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/90" />

                        <div className="absolute bottom-0 left-0 p-8 w-full">
                            <span className="inline-block px-3 py-1 bg-[#16205e] text-white text-xs font-bold rounded-full mb-3 shadow-lg border border-white/10">
                                {slide.title}
                            </span>

                            {slide.description && (
                                <h3 className="text-white font-bold text-xl md:text-2xl mb-4 font-['Poppins'] leading-snug group-hover/card:text-[#f2cb00] transition-colors">
                                    {slide.description}
                                </h3>
                            )}

                            <div className="flex items-center text-white/80 text-sm font-semibold group-hover/card:text-white transition-colors">
                                {slide.button}
                                <ArrowRight className="ml-2 w-4 h-4 group-hover/card:translate-x-1 transition-transform" />
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
