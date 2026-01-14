import { Button } from "../../components/ui/button";
import { Check, Users, Cloud, Server } from "lucide-react";
import { motion } from "motion/react";

export const CustomSoftware = () => {
    return (
        <main className="pt-[96px] lg:pt-0 overflow-x-hidden">
            {/* Hero Section */}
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

            {/* Experience / Features Section */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <span className="text-[#00d4ff] font-bold uppercase tracking-wider text-sm mb-2 block">// Experience</span>
                        <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#1a1f3a] text-4xl lg:text-5xl">
                            Manage Pure SQL <br /> Database Content
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Feature 1 */}
                        <div className="group p-10 bg-white rounded-lg border border-gray-100 shadow-[0_10px_40px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_60px_rgba(0,0,0,0.08)] transition-all duration-300">
                            <div className="w-16 h-16 bg-[#00d4ff]/10 rounded-full flex items-center justify-center text-[#00d4ff] mb-6 group-hover:bg-[#00d4ff] group-hover:text-white transition-colors">
                                <Users className="w-8 h-8" />
                            </div>
                            <h3 className="text-2xl font-bold text-[#1a1f3a] mb-4 group-hover:text-[#00d4ff] transition-colors">Open-Source Platform</h3>
                            <p className="text-gray-500 leading-relaxed mb-6">
                                The most popular open-source platform for communities.
                            </p>
                            <ul className="space-y-2 text-gray-500 font-medium">
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#00d4ff]" /> 3M+ Installs</li>
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#00d4ff]" /> 3k+ Community Members</li>
                            </ul>
                        </div>

                        {/* Feature 2 */}
                        <div className="group p-10 bg-white rounded-lg border border-gray-100 shadow-[0_10px_40px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_60px_rgba(0,0,0,0.08)] transition-all duration-300">
                            <div className="w-16 h-16 bg-[#00d4ff]/10 rounded-full flex items-center justify-center text-[#00d4ff] mb-6 group-hover:bg-[#00d4ff] group-hover:text-white transition-colors">
                                <Cloud className="w-8 h-8" />
                            </div>
                            <h3 className="text-2xl font-bold text-[#1a1f3a] mb-4 group-hover:text-[#00d4ff] transition-colors">On-Demand Cloud</h3>
                            <p className="text-gray-500 leading-relaxed mb-6">
                                Fully managed infrastructure for your project.
                            </p>
                            <ul className="space-y-2 text-gray-500 font-medium">
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#00d4ff]" /> 8k+ Active Users</li>
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#00d4ff]" /> Self-Service Dashboard</li>
                            </ul>
                        </div>

                        {/* Feature 3 */}
                        <div className="group p-10 bg-white rounded-lg border border-gray-100 shadow-[0_10px_40px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_60px_rgba(0,0,0,0.08)] transition-all duration-300">
                            <div className="w-16 h-16 bg-[#00d4ff]/10 rounded-full flex items-center justify-center text-[#00d4ff] mb-6 group-hover:bg-[#00d4ff] group-hover:text-white transition-colors">
                                <Server className="w-8 h-8" />
                            </div>
                            <h3 className="text-2xl font-bold text-[#1a1f3a] mb-4 group-hover:text-[#00d4ff] transition-colors">Enterprise Cloud</h3>
                            <p className="text-gray-500 leading-relaxed mb-6">
                                Advanced security and performance for large scale.
                            </p>
                            <ul className="space-y-2 text-gray-500 font-medium">
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#00d4ff]" /> Serverless API Pipeline</li>
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#00d4ff]" /> Code-Free Exploration</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Strategic Feature Section */}
            <section className="py-24 bg-[#f8f9fc]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <img src="/hero_images/work.png" alt="Strategy" className="rounded-lg shadow-xl" />
                        </div>
                        <div>
                            <span className="text-[#00d4ff] font-bold uppercase tracking-wider text-sm mb-2 block">// STRATEGY</span>
                            <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#1a1f3a] text-4xl lg:text-5xl mb-6">
                                Single View of the <br /> Customer
                            </h2>
                            <p className="text-gray-500 text-lg mb-8 leading-relaxed">
                                Break down departmental data silos and provide every team with the data they need to better serve your customers.
                            </p>
                            <ul className="space-y-4">
                                {["Data Unity", "Real-time Insights", "Customer 360", "Omnichannel Support"].map((item, i) => (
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

            {/* Proven Process Section */}
            <section className="py-24 bg-[#1a1f3a] text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <span className="text-[#00d4ff] font-bold uppercase tracking-wider text-sm mb-2 block">// HOW WE WORK</span>
                        <h2 className="[font-family:'Poppins',Helvetica] font-bold text-white text-4xl lg:text-5xl">
                            Our Proven Process
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {[
                            { step: "01", title: "Get a Number", desc: "Start with an initial integration and setup phase." },
                            { step: "02", title: "Build Your IVR", desc: "Develop the core logic and architecture." },
                            { step: "03", title: "Track ROI", desc: "Monitor performance and optimize." },
                            { step: "04", title: "Scale Growth", desc: "Achieve significant growth and results." }
                        ].map((item, i) => (
                            <div key={i} className="text-center relative">
                                <div className="text-6xl font-bold text-white/5 mb-4 select-none absolute -top-8 left-1/2 -translate-x-1/2 w-full">{item.step}</div>
                                <div className="w-16 h-16 mx-auto bg-[#00d4ff] rounded-full flex items-center justify-center font-bold text-2xl mb-6 relative z-10">
                                    {item.step}
                                </div>
                                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                                <p className="text-white/60">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-24 bg-[#00d4ff] relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center text-white">
                        {[
                            { value: "$2M+", label: "Managed Ad Spend" },
                            { value: "3k+", label: "Ecommerce Designs" },
                            { value: "+81%", label: "Traffic Increase" },
                            { value: "3M+", label: "Installs" }
                        ].map((stat, i) => (
                            <div key={i} className="p-4">
                                <div className="text-5xl font-bold mb-2">{stat.value}</div>
                                <div className="text-lg font-medium opacity-90">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
};
