import { Button } from "../../components/ui/button";
import { Check } from "lucide-react";
import { motion } from "motion/react";
import { ProcessSection, CTASection, WhyChooseModern } from "../../components";
import { TechStackCards } from "../../components/TechStackCards";

export const CustomSoftware = () => {
    return (
        <main className="pt-[96px] lg:pt-0 overflow-x-hidden">
            {/* Hero Section - Preserved */}
            <section className="relative min-h-[800px] flex items-center bg-[#1a1f3a] overflow-hidden">
                {/* Background Image */}
                <div className="absolute inset-0">
                    <img src="/custom-software-hero-bg.png" alt="Background" className="w-full h-full object-cover opacity-80" />
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            className="space-y-8"
                        >
                            <span className="block text-[#00d4ff] font-bold tracking-wider uppercase">
                                // Tech Management
                            </span>
                            <h1 className="[font-family:'Poppins',Helvetica] font-bold text-white text-5xl lg:text-7xl leading-tight">
                                An Instant App <br />
                                & API for Your <br />
                                <span className="text-[#00d4ff]">SQL Database</span>
                            </h1>
                            <p className="text-white/70 text-lg lg:text-xl max-w-lg leading-relaxed">
                                We work with forward-thinking companies to bring the power of coaching to everyone.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <Button className="bg-[#00d4ff] hover:bg-[#00b4d8] text-white px-8 py-6 rounded-sm font-semibold text-lg uppercase tracking-wide transition-all shadow-lg hover:shadow-[#00d4ff]/50">
                                    Try It Now
                                </Button>
                                <Button className="bg-transparent border-2 border-white hover:bg-white hover:text-[#1a1f3a] text-white px-8 py-6 rounded-sm font-semibold text-lg uppercase tracking-wide transition-all">
                                    Request Demo
                                </Button>
                            </div>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="relative hidden lg:block h-[600px] mt-12"
                        >
                            <img src="/custom-software-dashboard.png" alt="Dashboard Interface" className="w-full h-full object-contain relative z-10 drop-shadow-2xl" />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Features Section - Refactored */}

            {/* Features Section - Refactored with Modern Component */}
            <WhyChooseModern />

            {/* Strategic Feature Section - Refactored */}
            <section className="py-24 bg-[#f8f9fc]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <img src="/hero_images/work.png" alt="Strategy" className="rounded-lg shadow-xl" />
                        </div>
                        <div>
                            <span className="text-[#00d4ff] font-bold uppercase tracking-wider text-sm mb-2 block">// STRATEGY</span>
                            <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#1a1f3a] text-4xl lg:text-5xl mb-6">
                                Digital Transformation <br /> Strategy
                            </h2>
                            <p className="text-gray-500 text-lg mb-8 leading-relaxed">
                                We help you identify opportunities for innovation and efficiency, creating a comprehensive roadmap to digitize your operations and drive business growth.
                            </p>
                            <ul className="space-y-4">
                                {["Workflow Automation", "Legacy Modernization", "Cloud Migration", "Data-Driven Insights"].map((item, i) => (
                                    <li key={i} className="flex items-center gap-4">
                                        <div className="w-6 h-6 rounded-full bg-[#00d4ff]/10 flex items-center justify-center text-[#00d4ff]">
                                            <Check className="w-4 h-4" />
                                        </div>
                                        <span className="text-[#1a1f3a] font-medium text-lg">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Tech Stack Section - New */}
            <section className="py-24 bg-white border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 text-center">
                    <span className="text-[#00d4ff] font-bold uppercase tracking-wider text-sm mb-2 block">// TECHNOLOGIES</span>
                    <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#1a1f3a] text-4xl lg:text-5xl">
                        Our Tech Stack
                    </h2>
                </div>
                <TechStackCards />
            </section>


            {/* Process Section - Reused */}
            <ProcessSection />

            {/* Stats Section - Updated */}
            <section className="py-24 bg-[#00d4ff] relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center text-white">
                        {[
                            { value: "$50M+", label: "Value Delivered" },
                            { value: "100+", label: "Enterprise Projects" },
                            { value: "98%", label: "Client Retention" },
                            { value: "24/7", label: "Support" }
                        ].map((stat, i) => (
                            <div key={i} className="p-4">
                                <div className="text-5xl font-bold mb-2">{stat.value}</div>
                                <div className="text-lg font-medium opacity-90">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section - New */}
            <CTASection />
        </main>
    );
};
