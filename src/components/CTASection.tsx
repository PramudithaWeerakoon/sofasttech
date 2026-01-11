import { motion } from "motion/react";
import { ArrowRight, Mail, Phone, MessageSquare } from "lucide-react";

export const CTASection = () => {
    return (
        <section className="relative py-20 lg:py-28 bg-gradient-to-br from-gray-50 via-purple-50/30 to-cyan-50/30 overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-10 left-10 w-72 h-72 bg-[#6a5acd] rounded-full blur-3xl"></div>
                <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#00d4ff] rounded-full blur-3xl"></div>
            </div>

            <div className="relative px-8 lg:px-16 xl:px-24 2xl:px-32">
                <div className="max-w-6xl mx-auto">
                    {/* Main CTA Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="relative bg-gradient-to-br from-[#1a1f3a] via-[#252b4a] to-[#1a1f3a] rounded-3xl p-12 lg:p-16 overflow-hidden shadow-2xl"
                    >
                        {/* Animated background effects */}
                        <div className="absolute inset-0 opacity-20">
                            <div className="absolute top-0 right-0 w-96 h-96 bg-[#00d4ff] rounded-full blur-3xl animate-pulse"></div>
                            <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#6a5acd] rounded-full blur-3xl animate-pulse delay-1000"></div>
                        </div>

                        {/* Grid pattern overlay */}
                        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

                        {/* Content */}
                        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            {/* Left - Text Content */}
                            <div>
                                <motion.p
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: 0.2 }}
                                    className="text-[#00d4ff] font-semibold text-sm tracking-wider uppercase mb-4"
                                >
                                    // LET'S WORK TOGETHER
                                </motion.p>
                                <motion.h2
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: 0.3 }}
                                    className="[font-family:'Poppins',Helvetica] font-bold text-white text-3xl lg:text-4xl xl:text-5xl tracking-tight leading-tight mb-6"
                                >
                                    Ready to Start
                                    <br />
                                    Your Next Project?
                                </motion.h2>
                                <motion.p
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: 0.4 }}
                                    className="[font-family:'Poppins',Helvetica] font-normal text-gray-400 text-base lg:text-lg mb-8 leading-relaxed"
                                >
                                    Let's discuss how we can help transform your ideas into successful digital solutions. 
                                    Our team is ready to bring your vision to life.
                                </motion.p>

                                {/* CTA Buttons */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: 0.5 }}
                                    className="flex flex-col sm:flex-row gap-4"
                                >
                                    <button className="group bg-gradient-to-r from-[#00d4ff] to-[#0096c7] hover:from-[#00b4d8] hover:to-[#0077a8] text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 flex items-center justify-center gap-2">
                                        Get Free Consultation
                                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                                    </button>
                                    <button className="group bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300 border-2 border-white/20 hover:border-white/40 flex items-center justify-center gap-2">
                                        <MessageSquare className="w-5 h-5" />
                                        Schedule a Call
                                    </button>
                                </motion.div>
                            </div>

                            {/* Right - Contact Options */}
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.6 }}
                                className="space-y-6"
                            >
                                {/* Email */}
                                <div className="group bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-white/30 hover:bg-white/10 transition-all duration-300 cursor-pointer">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#00d4ff] to-[#0096c7] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                            <Mail className="w-6 h-6 text-white" />
                                        </div>
                                        <div>
                                            <p className="text-gray-400 text-sm mb-1">Email Us</p>
                                            <p className="text-white font-semibold">info@sofasttech.com</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Phone */}
                                <div className="group bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-white/30 hover:bg-white/10 transition-all duration-300 cursor-pointer">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#6a5acd] to-[#7b68ee] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                            <Phone className="w-6 h-6 text-white" />
                                        </div>
                                        <div>
                                            <p className="text-gray-400 text-sm mb-1">Call Us</p>
                                            <p className="text-white font-semibold">+1 (555) 123-4567</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Quick Stats */}
                                <div className="grid grid-cols-2 gap-4 pt-4">
                                    <div className="text-center p-4 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10">
                                        <div className="text-2xl font-bold text-[#00d4ff] mb-1">24h</div>
                                        <div className="text-gray-400 text-xs">Response Time</div>
                                    </div>
                                    <div className="text-center p-4 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10">
                                        <div className="text-2xl font-bold text-[#00d4ff] mb-1">Free</div>
                                        <div className="text-gray-400 text-xs">Initial Consultation</div>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
