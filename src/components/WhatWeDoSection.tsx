import { Code2, Settings, Shield, Smartphone } from "lucide-react";
import { Terminal, TypingAnimation, AnimatedSpan } from "@/components/ui/terminal";

import { useState, useEffect } from "react";

export const WhatWeDoSection = () => {
    const [key, setKey] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setKey((prev) => prev + 1);
        }, 8000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="relative py-20 lg:py-28 bg-[rgb(33,31,59)] overflow-hidden rounded-[2.5rem] mx-4 lg:mx-8 my-8">
            {/* Background effects */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute top-0 left-0 w-96 h-96 bg-[#6a5acd] rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#00b4d8] rounded-full blur-3xl" />
            </div>

            {/* Background Art Images */}
            <div className="absolute top-0 -left-20 w-[32rem] h-[32rem] opacity-100">
                <img src="/bg-art-5.png" alt="" className="w-full h-full object-contain" />
            </div>
            <div className="absolute bottom-0 -right-14 w-[32rem] h-[32rem] opacity-100">
                <img src="/bg-art-6.png" alt="" className="w-full h-full object-contain" />
            </div>

            {/* Dotted pattern on left side */}
            <div className="absolute top-0 left-0 w-64 h-full opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '20px 20px' }} />

            <div className="relative z-10 px-8 lg:px-16 xl:px-24 2xl:px-32">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
                    {/* Left Side - Title, Icons, and Text */}
                    <div>
                        {/* Section Header - Left Aligned */}
                        <div className="mb-8">
                            <p className="text-[#00d4ff] font-semibold text-xs tracking-widest uppercase mb-3">
                                // EXPERIENCE. EXECUTION. EXCELLENCE.
                            </p>
                            <h2 className="[font-family:'Poppins',Helvetica] font-bold text-white text-3xl lg:text-4xl xl:text-5xl tracking-tight leading-tight mb-8">
                                What We Actually Do
                            </h2>
                        </div>

                        {/* Icon Boxes - Horizontally arranged, outlined, non-interactive */}
                        <div className="flex items-center gap-4 mb-10">
                            <div className="w-14 h-14 rounded-lg border-2 border-[#00d4ff] flex items-center justify-center">
                                <Code2 className="w-6 h-6 text-[#00d4ff]" />
                            </div>
                            <div className="w-14 h-14 rounded-lg border-2 border-[#00d4ff] flex items-center justify-center">
                                <Settings className="w-6 h-6 text-[#00d4ff]" />
                            </div>
                            <div className="w-14 h-14 rounded-lg border-2 border-[#00d4ff] flex items-center justify-center">
                                <Shield className="w-6 h-6 text-[#00d4ff]" />
                            </div>
                            <div className="w-14 h-14 rounded-lg border-2 border-[#00d4ff] flex items-center justify-center">
                                <Smartphone className="w-6 h-6 text-[#00d4ff]" />
                            </div>
                        </div>

                        {/* Text Content */}
                        <h3 className="[font-family:'Poppins',Helvetica] font-bold text-white text-2xl lg:text-3xl mb-6">
                            PHP Website Development Services
                        </h3>
                        <p className="[font-family:'Poppins',Helvetica] font-normal text-white/80 text-base lg:text-lg leading-relaxed mb-8">
                            Sofast Tech is the partner of choice for many of the world's leading enterprises, SMEs and technology challengers. We help businesses elevate their value through custom software development, product design, QA and consultancy services.
                        </p>
                        <a
                            href="/contact"
                            className="inline-flex items-center gap-2 bg-[#0e1b36] text-white font-bold text-sm tracking-widest uppercase px-8 py-4 rounded-full hover:bg-[#00d4ff] transition-all duration-300 shadow-lg hover:shadow-xl mt-4 w-fit group"
                        >
                            LEARN MORE
                            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                        </a>
                    </div>

                    {/* Right Side - Terminal Effect */}
                    <div className="relative flex items-center justify-center w-full">
                        <Terminal
                            key={key}
                            className="bg-zinc-950 text-zinc-100 border-zinc-800 shadow-2xl w-full max-w-2xl h-[500px] max-h-[600px]"
                        >
                            <TypingAnimation delay={0} className="text-lg">$ npm create next-app@latest</TypingAnimation>
                            <AnimatedSpan delay={1500} className="text-zinc-400 text-lg">
                                Creating a new Next.js app...
                            </AnimatedSpan>
                            <AnimatedSpan delay={2000} className="text-zinc-400 text-lg">
                                Installing dependencies:
                            </AnimatedSpan>
                            <AnimatedSpan delay={2500} className="text-lg">
                                <span className="text-green-400">✓</span> react
                            </AnimatedSpan>
                            <AnimatedSpan delay={2800} className="text-lg">
                                <span className="text-green-400">✓</span> react-dom
                            </AnimatedSpan>
                            <AnimatedSpan delay={3100} className="text-lg">
                                <span className="text-green-400">✓</span> next
                            </AnimatedSpan>
                            <AnimatedSpan delay={3400} className="text-lg">
                                <span className="text-green-400">✓</span> typescript
                            </AnimatedSpan>
                            <AnimatedSpan delay={4000} className="text-green-400 text-lg">
                                Success! Created my-app
                            </AnimatedSpan>
                            <TypingAnimation delay={4500} className="text-lg">$ cd my-app && npm run dev</TypingAnimation>
                            <AnimatedSpan delay={5500} className="text-blue-400 text-lg">
                                ▲ Next.js 14.0.0
                            </AnimatedSpan>
                        </Terminal>
                    </div>
                </div>
            </div>
        </section>
    );
};
