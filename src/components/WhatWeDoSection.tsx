import { useState } from "react";

const tabs = [
    { id: "php", icon: "💻", label: "PHP" },
    { id: "frontend", icon: "🎨", label: "Frontend" },
    { id: "backend", icon: "⚙️", label: "Backend" },
    { id: "mobile", icon: "📱", label: "Mobile" }
];

export const WhatWeDoSection = () => {
    const [activeTab, setActiveTab] = useState("php");

    return (
        <section className="relative py-20 lg:py-28 bg-gradient-to-br from-[#1a1f3a] via-[#2d3561] to-[#1a1f3a] overflow-hidden">
            {/* Background effects */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute top-0 left-0 w-96 h-96 bg-[#6a5acd] rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#00b4d8] rounded-full blur-3xl" />
            </div>

            {/* Dotted pattern on sides */}
            <div className="absolute top-0 left-0 w-64 h-full opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
            <div className="absolute top-0 right-0 w-64 h-full opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '20px 20px' }} />

            <div className="relative z-10 px-8 lg:px-16 xl:px-24 2xl:px-32">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <p className="text-[#00d4ff] font-semibold text-sm tracking-wider uppercase mb-4">
                        // EXPERIENCE. EXECUTION. EXCELLENCE.
                    </p>
                    <h2 className="[font-family:'Poppins',Helvetica] font-bold text-white text-3xl lg:text-4xl xl:text-5xl tracking-tight leading-tight">
                        What We Actually Do
                    </h2>
                </div>

                {/* Tab Icons */}
                <div className="flex items-center justify-center gap-4 mb-12">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`w-16 h-16 rounded-xl flex items-center justify-center text-2xl transition-all duration-300 ${
                                activeTab === tab.id
                                    ? 'bg-[#00b4d8] shadow-lg shadow-[#00b4d8]/50 scale-110'
                                    : 'bg-white/10 hover:bg-white/20 border border-white/20'
                            }`}
                        >
                            {tab.icon}
                        </button>
                    ))}
                </div>

                {/* Content */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
                    {/* Left - Text Content */}
                    <div>
                        <h3 className="[font-family:'Poppins',Helvetica] font-bold text-white text-2xl lg:text-3xl mb-6">
                            PHP Website Development Services
                        </h3>
                        <p className="[font-family:'Poppins',Helvetica] font-normal text-white/80 text-base lg:text-lg leading-relaxed mb-8">
                            SoFast Tech is the partner of choice for many of the world's leading enterprises, SMEs and technology challengers. We help businesses elevate their value through custom software development, product design, QA and consultancy services.
                        </p>
                        <button className="flex items-center gap-2 text-[#00b4d8] font-semibold hover:gap-3 transition-all duration-300">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                            LEARN MORE
                        </button>
                    </div>

                    {/* Right - Image */}
                    <div className="relative">
                        <div className="relative bg-gradient-to-br from-[#00b4d8]/20 to-[#6a5acd]/20 rounded-2xl p-8 border border-white/10 backdrop-blur-sm">
                            {/* Diagonal accent */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#00d4ff] to-transparent rounded-bl-full"></div>

                            {/* Image placeholder */}
                            <div className="aspect-video bg-white/5 rounded-lg flex items-center justify-center">
                                <svg className="w-24 h-24 text-white/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
