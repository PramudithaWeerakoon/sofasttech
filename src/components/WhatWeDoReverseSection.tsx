import { Code2, Settings, Shield, Smartphone } from "lucide-react";

export const WhatWeDoReverseSection = () => {
    return (
        <section className="relative py-20 lg:py-28 bg-[rgb(33,31,59)] overflow-hidden">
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
                    {/* Left Side - Image */}
                    <div className="relative order-2 lg:order-1">
                        {/* Decorative Gradient Square */}
                        <div className="absolute -top-12 -left-12 w-full h-full bg-gradient-to-br from-[#00d4ff]/70 via-[#00b4d8]/60 to-transparent rounded-none z-0"></div>

                        <div className="relative rounded-none overflow-hidden shadow-2xl z-10">
                            {/* Image */}
                            <img
                                src="/hero_images/team.png"
                                alt="Team collaboration"
                                className="w-full h-auto object-cover"
                            />
                        </div>
                    </div>

                    {/* Right Side - Title, Icons, and Text */}
                    <div className="order-1 lg:order-2">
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
                        <button className="flex items-center gap-2 text-[#00d4ff] font-semibold hover:gap-3 transition-all duration-300">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                            LEARN MORE
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};
