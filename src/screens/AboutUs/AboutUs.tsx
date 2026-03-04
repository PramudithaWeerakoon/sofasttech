import { motion } from "motion/react";
import { Award, Zap } from "lucide-react";
import { WhatWeDoReverseSection } from "../../components/WhatWeDoReverseSection";

export const AboutUs = () => {
    return (
        <main className="w-full overflow-x-hidden font-['Poppins']">
            {/* Header Section */}
            <section className="relative h-[300px] flex items-center overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0">
                    <img src="/bg-pheader.jpg" alt="Background Pattern" className="w-full h-full object-cover" />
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

            {/* Why Choose Us Section */}
            <section className="py-20 px-4 md:px-8 lg:px-16 bg-white overflow-hidden">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    {/* Left - Image */}
                    <div className="relative">
                        <div className="rounded-lg overflow-hidden">
                            <img
                                src="/man1.png"
                                alt="Why Choose Us"
                                className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
                            />
                        </div>
                    </div>

                    {/* Right - Content */}
                    <div>
                        <span className="text-purple-600 font-bold uppercase tracking-wider text-sm mb-2 block">// WHY CHOOSE US</span>
                        <h2 className="text-4xl lg:text-5xl font-bold text-[#100C2A] mb-6 leading-tight">
                            Your Partner for <br />
                            Software Innovation
                        </h2>
                        <p className="text-gray-600 text-lg mb-10 leading-relaxed">
                            Sofast Tech is the partner of choice for many of the world's leading enterprises, SMEs and technology challengers. We help businesses elevate their value through custom software development, product design, QA and consultancy services.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-3">
                                <div className="w-12 h-12 flex items-center justify-start text-purple-600">
                                    <Award className="w-10 h-10" />
                                </div>
                                <h3 className="text-xl font-bold text-[#100C2A]">Experience</h3>
                                <p className="text-gray-600">Our great team of more than 1400 software experts.</p>
                            </div>

                            <div className="space-y-3">
                                <div className="w-12 h-12 flex items-center justify-start text-purple-600">
                                    <Zap className="w-10 h-10" />
                                </div>
                                <h3 className="text-xl font-bold text-[#100C2A]">Quick Support</h3>
                                <p className="text-gray-600">We'll help you test bold new ideas while sharing your.</p>
                            </div>
                        </div>
                    </div>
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
                            Sofast Tech is the partner of choice for many of the world's leading enterprises, SMEs and technology challengers. We help businesses elevate their value through custom software development, product design, QA and consultancy services.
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
                                <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black via-black/90 to-transparent">
                                    <h3 className="text-white font-bold text-xl">Our Mission</h3>
                                </div>
                            </div>
                            <div className="relative group overflow-hidden rounded-lg aspect-[4/5] bg-gray-200">
                                <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=600" alt="Our Philosophy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black via-black/90 to-transparent">
                                    <h3 className="text-white font-bold text-xl">Our Philosophy</h3>
                                </div>
                            </div>
                        </div>
                        <div className="space-y-4">
                            <div className="relative group overflow-hidden rounded-lg aspect-[4/5] bg-gray-200">
                                <img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=600" alt="Our Vision" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black via-black/90 to-transparent">
                                    <h3 className="text-white font-bold text-xl">Our Vision</h3>
                                </div>
                            </div>
                            <div className="relative group overflow-hidden rounded-lg aspect-[4/5] bg-gray-200">
                                <img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=600" alt="Our Strategy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black via-black/90 to-transparent">
                                    <h3 className="text-white font-bold text-xl">Our Strategy</h3>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <WhatWeDoReverseSection />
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
                    {/* Right Content - Image */}
                    <div className="relative flex justify-center lg:justify-end">
                        <img
                            src="/girl-idea-home11.png"
                            alt="Innovation"
                            className="w-full max-w-2xl h-auto object-contain"
                        />
                    </div>
                </div>
            </section>

        </main>
    );
};

