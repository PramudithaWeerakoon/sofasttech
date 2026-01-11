import { PlayIcon } from "lucide-react";

export const EnhancedHero = () => {
    return (
        <section className="relative pt-[92px] lg:pt-0 min-h-[85vh] flex items-center bg-[#1a1f3a] overflow-visible pb-32 md:pb-40">
            {/* Background Image */}
            <div className="absolute inset-0 opacity-100">
                <img 
                    src="/download.png" 
                    alt="Background" 
                    className="w-full h-full object-cover"
                />
            </div>
            
            {/* Wave pattern at bottom */}
            <div className="absolute bottom-0 left-0 right-0 h-32 opacity-40">
                <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                    <path d="M0 0C240 40 480 80 720 80C960 80 1200 40 1440 0V120H0V0Z" fill="url(#wave-gradient)"/>
                    <defs>
                        <linearGradient id="wave-gradient" x1="0" y1="0" x2="1440" y2="0">
                            <stop offset="0%" stopColor="#4a5568" />
                            <stop offset="50%" stopColor="#5a67d8" />
                            <stop offset="100%" stopColor="#4a5568" />
                        </linearGradient>
                    </defs>
                </svg>
            </div>

            {/* Dotted pattern overlay */}
            <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '30px 30px' }} />

            <div className="relative z-[5] px-8 lg:px-16 xl:px-24 2xl:px-32 w-full py-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
                    {/* Left content */}
                    <div className="text-left">
                        <p className="text-white/60 text-sm lg:text-base mb-4 tracking-wider">
                            // FOR OVER 15 YEARS. FOR MILLIONS OF USERS
                        </p>

                        <h1 className="[font-family:'Poppins',Helvetica] font-bold text-white text-4xl lg:text-5xl xl:text-6xl tracking-tight leading-tight mb-6">
                            Enterprise Apps
                            <br />
                            <span className="text-white">
                                Development
                            </span>
                        </h1>

                        <p className="[font-family:'Poppins',Helvetica] font-normal text-white/80 text-base lg:text-lg leading-relaxed mb-8 max-w-xl">
                            We are 100+ professional software engineers with more than 10 years of experience in delivering superior products.
                        </p>

                        {/* Video Showcase Button */}
                        <button className="group flex items-center gap-4 transition-all duration-300 hover:gap-6">
                            <div className="relative">
                                <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-lg group-hover:shadow-2xl transition-all duration-300">
                                    <PlayIcon className="w-6 h-6 text-[#1a1f3a] ml-1" fill="currentColor" />
                                </div>
                                <div className="absolute inset-0 rounded-full bg-white animate-ping opacity-20"></div>
                            </div>
                            <span className="[font-family:'Poppins',Helvetica] font-semibold text-white text-base uppercase tracking-wider">
                                Video Showcase
                            </span>
                        </button>
                    </div>

                    {/* Right content - Laptop mockup */}
                    <div className="relative">
                        <div className="relative">
                            {/* Laptop frame */}
                            <div className="relative bg-gradient-to-br from-gray-200 to-white rounded-t-2xl p-3 shadow-2xl">
                                {/* Screen */}
                                <div className="bg-gradient-to-br from-[#1a1f3a] to-[#2d3561] rounded-lg aspect-video overflow-hidden flex items-center justify-center">
                                    <img 
                                        src="/logo-2.png" 
                                        alt="SoFast Tech Logo" 
                                        className="w-2/3 h-auto object-contain filter brightness-0 invert"
                                    />
                                </div>
                            </div>
                            {/* Laptop base */}
                            <div className="h-3 bg-gradient-to-b from-gray-300 to-gray-400 rounded-b-xl"></div>
                            <div className="h-2 bg-gray-500 mx-auto w-2/3 rounded-b-lg"></div>
                        </div>
                    </div>
                </div>

                {/* Service Cards at bottom */}
                <div className="absolute bottom-0 left-0 right-0 px-8 lg:px-16 xl:px-24 2xl:px-32 transform translate-y-1/2 z-20">
                    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="group bg-gradient-to-br from-[#6a5acd] to-[#7b68ee] rounded-lg p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                                    </svg>
                                </div>
                                <h3 className="[font-family:'Poppins',Helvetica] font-bold text-white text-lg">
                                    Custom Software<br/>Development
                                </h3>
                            </div>
                        </div>

                        <div className="group bg-gradient-to-br from-[#00b4d8] to-[#0096c7] rounded-lg p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                    </svg>
                                </div>
                                <h3 className="[font-family:'Poppins',Helvetica] font-bold text-white text-lg">
                                    Outsourcing<br/>Development
                                </h3>
                            </div>
                        </div>

                        <div className="group bg-gradient-to-br from-[#00d4ff] to-[#00b8e6] rounded-lg p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                                    </svg>
                                </div>
                                <h3 className="[font-family:'Poppins',Helvetica] font-bold text-white text-lg">
                                    Software Product<br/>Development
                                </h3>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
