import { motion } from "motion/react";
import { WhatWeDoSection } from "../../components/WhatWeDoSection";

export const AboutUs = () => {
    return (
        <main className="w-full overflow-x-hidden font-['Poppins']">
            {/* Header Section */}
            <section className="relative h-[250px] flex items-center bg-[#361A79] overflow-hidden">
                {/* Background Pattern */}
                 <div className="absolute inset-0">
                    <img src="/download.png" alt="Background Pattern" className="w-full h-full object-cover opacity-30" />
                 </div>
                
                <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-8 lg:px-16 flex flex-col md:flex-row justify-between items-center h-full">
                    <motion.h1 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="text-white text-4xl md:text-5xl font-bold tracking-wide"
                    >
                        About Us
                    </motion.h1>
                    <motion.div 
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex items-center gap-2 text-sm font-semibold tracking-wider mt-4 md:mt-0"
                    >
                        <span className="text-white hover:text-cyan-400 cursor-pointer uppercase transition-colors">Home</span>
                        <span className="text-cyan-400">▶</span>
                        <span className="text-white uppercase">About Us</span>
                    </motion.div>
                </div>
            </section>

            {/* Partner for Software Innovation Section */}
            <section className="py-20 px-4 md:px-8 lg:px-16 bg-white">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
                    {/* Left Content */}
                    <div className="flex flex-col justify-center">
                        <span className="text-blue-600 font-bold uppercase tracking-wider text-sm mb-2">// What We Offer</span>
                        <h2 className="text-4xl lg:text-5xl font-bold text-[#100C2A] mb-6 leading-tight">
                            Your Partner for <br />
                            Software Innovation
                        </h2>
                        <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                            Engitech is the partner of choice for many of the world's leading enterprises, SMEs and technology challengers. We help businesses elevate their value through custom software development, product design, QA and consultancy services.
                        </p>
                        <blockquote className="text-gray-800 font-medium italic mb-8 border-l-4 border-blue-600 pl-4 py-1">
                            We can help to maintain and modernize your IT infrastructure and solve various infrastructure-specific issues a business may face.
                        </blockquote>
                    </div>

                    {/* Right Content - Grid Images */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-4 pt-8">
                             <div className="relative group overflow-hidden rounded-lg aspect-[4/5] bg-gray-200">
                                <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=600" alt="Our Mission" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/80 to-transparent">
                                    <h3 className="text-white font-bold text-xl">Our Mission</h3>
                                </div>
                             </div>
                             <div className="relative group overflow-hidden rounded-lg aspect-[4/5] bg-gray-200">
                                <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=600" alt="Our Philosophy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/80 to-transparent">
                                    <h3 className="text-white font-bold text-xl">Our Philosophy</h3>
                                </div>
                             </div>
                        </div>
                        <div className="space-y-4">
                             <div className="relative group overflow-hidden rounded-lg aspect-[4/5] bg-gray-200">
                                <img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=600" alt="Our Vision" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/80 to-transparent">
                                    <h3 className="text-white font-bold text-xl">Our Vision</h3>
                                </div>
                             </div>
                             <div className="relative group overflow-hidden rounded-lg aspect-[4/5] bg-gray-200">
                                <img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=600" alt="Our Strategy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/80 to-transparent">
                                    <h3 className="text-white font-bold text-xl">Our Strategy</h3>
                                </div>
                             </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section - Gradient Bar */}
            <section className="bg-gradient-to-r from-cyan-400 to-blue-600 py-16">
                <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-white text-center">
                        <div className="space-y-2">
                             <div className="font-bold text-5xl md:text-6xl">330+</div>
                             <div className="flex items-center justify-center gap-2 uppercase tracking-wide text-sm font-semibold">
                                <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                                Active Clients
                             </div>
                        </div>
                        <div className="space-y-2">
                             <div className="font-bold text-5xl md:text-6xl">850+</div>
                             <div className="flex items-center justify-center gap-2 uppercase tracking-wide text-sm font-semibold">
                                <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                                Projects Done
                             </div>
                        </div>
                        <div className="space-y-2">
                             <div className="font-bold text-5xl md:text-6xl">25+</div>
                             <div className="flex items-center justify-center gap-2 uppercase tracking-wide text-sm font-semibold">
                                <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                                Team Advisors
                             </div>
                        </div>
                        <div className="space-y-2">
                             <div className="font-bold text-5xl md:text-6xl">10+</div>
                             <div className="flex items-center justify-center gap-2 uppercase tracking-wide text-sm font-semibold">
                                <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                                Glorious Years
                             </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Technology Index Section */}
            <section className="py-20 px-4 md:px-8 lg:px-16 bg-white overflow-hidden">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Left Content - Progress Bars */}
                    <div>
                        <span className="text-blue-600 font-bold uppercase tracking-wider text-sm mb-2 block">// Technology Index</span>
                        <h2 className="text-4xl lg:text-5xl font-bold text-[#100C2A] mb-6 leading-tight">
                            Improve and Innovate <br />
                            with the Tech Trends
                        </h2>
                        <p className="text-gray-600 text-lg mb-10 leading-relaxed">
                            We hire and build your own remote dedicated development teams tailored to your specific needs.
                        </p>
                        
                        <div className="space-y-8">
                            {[
                                { label: "MOBILE DEVELOPMENT", percent: 70 },
                                { label: "WEB DEVELOPMENT", percent: 90 },
                                { label: "UI/UX DESIGN", percent: 60 },
                            ].map((item, index) => (
                                <div key={index}>
                                    <div className="flex justify-between mb-2">
                                        <span className="font-bold text-[#100C2A] text-sm tracking-wider">{item.label}</span>
                                        <span className="font-bold text-[#100C2A] text-sm">{item.percent}%</span>
                                    </div>
                                    <div className="h-1.5 bg-gray-100 w-full relative">
                                        <div 
                                            className="absolute top-0 left-0 h-full bg-blue-500" 
                                            style={{ width: `${item.percent}%` }}
                                        ></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Content - Hex Visual */}
                    <div className="relative h-[400px] flex items-center justify-center">
                        {/* Placeholder for the complex 3D Hexagon graphic */}
                        <div className="relative w-80 h-80">
                             {/* Abstract Decorative Elements mimicking the screenshot */}
                             <motion.div 
                                animate={{ rotate: 360 }}
                                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                className="absolute inset-0 border-2 border-dashed border-gray-200 rounded-full"
                             />
                             {/* Center Hexagon */}
                             <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-64 h-64 bg-gradient-to-br from-blue-500 to-cyan-400 [clip-path:polygon(50%_0%,_100%_25%,_100%_75%,_50%_100%,_0%_75%,_0%_25%)] opacity-10 blur-xl absolute"></div>
                                <div className="w-48 h-56 bg-white shadow-2xl [clip-path:polygon(50%_0%,_100%_25%,_100%_75%,_50%_100%,_0%_75%,_0%_25%)] flex items-center justify-center relative z-10">
                                    <div className="w-32 h-40 bg-[#100C2A] [clip-path:polygon(50%_0%,_100%_25%,_100%_75%,_50%_100%,_0%_75%,_0%_25%)] flex items-center justify-center">
                                       <span className="text-4xl text-white font-bold">E</span>
                                    </div>
                                </div>
                                {/* Floating particles/dots around */}
                                <div className="absolute top-10 right-0 w-12 h-12 bg-black text-white rounded-full flex items-center justify-center text-xs text-center p-1 font-mono text-[10px] leading-tight opacity-80">code</div>
                                <div className="absolute bottom-10 left-0 w-12 h-12 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs opacity-80">api</div>
                             </div>
                        </div>
                    </div>
                </div>
            </section>

            <WhatWeDoSection />
        </main>
    );
};

