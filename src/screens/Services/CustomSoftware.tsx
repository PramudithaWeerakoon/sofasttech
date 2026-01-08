import { Hero } from "../../components/shared/Hero";
import { PageSection } from "../../components/shared/PageSection";
import { Button } from "../../components/ui/button";
import { ArrowRightIcon, Code, Cog, Users, Target, CheckCircle } from "lucide-react";
import { motion } from "motion/react";

const industries = [
    { name: "Healthcare", desc: "HIPAA-compliant healthcare management systems", icon: "🏥", color: "from-red-500 to-pink-500" },
    { name: "Finance", desc: "Secure banking and fintech solutions", icon: "💰", color: "from-green-500 to-emerald-600" },
    { name: "E-Commerce", desc: "Scalable online retail platforms", icon: "🛒", color: "from-blue-500 to-indigo-600" },
    { name: "Education", desc: "Learning management and e-learning systems", icon: "📚", color: "from-purple-500 to-violet-600" },
    { name: "Logistics", desc: "Fleet management and tracking systems", icon: "🚚", color: "from-orange-500 to-amber-600" },
    { name: "Manufacturing", desc: "ERP and inventory management solutions", icon: "🏭", color: "from-cyan-500 to-teal-600" }
];

const approach = [
    { icon: Target, title: "Requirements Analysis", desc: "Deep dive into your business needs and objectives", color: "from-blue-500 to-indigo-600" },
    { icon: Code, title: "Custom Development", desc: "Build tailored solutions from the ground up", color: "from-purple-500 to-pink-600" },
    { icon: Cog, title: "System Integration", desc: "Seamlessly connect with existing systems", color: "from-green-500 to-emerald-600" },
    { icon: Users, title: "User Training", desc: "Comprehensive training for your team", color: "from-orange-500 to-red-600" }
];

const benefits = [
    "Fully customized to your workflows",
    "Scalable architecture for growth",
    "Integration with existing systems",
    "Ownership of source code",
    "Ongoing maintenance and updates",
    "Dedicated project manager",
    "Agile development process",
    "Transparent communication"
];

export const CustomSoftware = () => {
    return (
        <main className="pt-[92px] relative overflow-hidden">
            {/* Animated Geometric Shapes */}
            <div className="fixed inset-0 pointer-events-none">
                <motion.div
                    animate={{
                        rotate: [0, 360],
                        scale: [1, 1.2, 1],
                    }}
                    transition={{ duration: 30, repeat: Infinity }}
                    className="absolute top-20 right-20 w-80 h-80 border-8 border-[#ff9900]/10 rotate-45"
                />
                <motion.div
                    animate={{
                        rotate: [360, 0],
                        x: [0, 50, 0],
                    }}
                    transition={{ duration: 25, repeat: Infinity }}
                    className="absolute bottom-40 left-10 w-96 h-96 bg-gradient-to-br from-[#16205e]/10 to-[#001c83]/10 rounded-full blur-3xl"
                />
                <motion.div
                    animate={{
                        y: [0, -30, 0],
                        rotate: [0, 180, 360],
                    }}
                    transition={{ duration: 20, repeat: Infinity }}
                    className="absolute top-1/2 left-1/4 w-40 h-40 border-4 border-[#f2cb00]/20 transform rotate-12"
                />
            </div>

            <Hero subtitle="Services" title="Custom Software Development" description="Tailored software solutions designed specifically for your unique business requirements and processes." />

            <PageSection backgroundColor="bg-white">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="[font-family:'Poppins',Helvetica] font-bold text-[#16205e] text-3xl lg:text-5xl mb-6"
                    >
                        Industries We Serve
                    </motion.h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {industries.map((ind, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
                            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, type: "spring", stiffness: 100 }}
                            whileHover={{ scale: 1.05, y: -10 }}
                            className="relative group"
                        >
                            <div className={`absolute -inset-1 bg-gradient-to-r ${ind.color} rounded-2xl opacity-0 group-hover:opacity-100 blur transition-all duration-500`} />
                            <div className="relative bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg border border-gray-100 h-full">
                                <motion.div
                                    animate={{
                                        rotateY: [0, 360],
                                    }}
                                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                                    className="text-5xl mb-4"
                                >
                                    {ind.icon}
                                </motion.div>
                                <h3 className="[font-family:'Poppins',Helvetica] font-bold text-[#16205e] text-xl mb-3">{ind.name}</h3>
                                <p className="[font-family:'Poppins',Helvetica] text-[#16205e]/70">{ind.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </PageSection>

            <PageSection backgroundColor="bg-gradient-to-br from-gray-50 to-white">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="[font-family:'Poppins',Helvetica] font-bold text-[#16205e] text-3xl lg:text-5xl mb-6"
                    >
                        Our Approach
                    </motion.h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
                    {approach.map((a, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 100 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.15, type: "spring" }}
                            className="text-center relative"
                        >
                            <motion.div
                                whileHover={{ scale: 1.2, rotate: 360 }}
                                transition={{ duration: 0.6 }}
                                className={`w-24 h-24 mx-auto rounded-full bg-gradient-to-br ${a.color} flex items-center justify-center mb-6 shadow-2xl relative z-10`}
                            >
                                <a.icon className="w-12 h-12 text-white" />
                            </motion.div>
                            <motion.div
                                className={`absolute top-0 left-1/2 -translate-x-1/2 w-24 h-24 bg-gradient-to-br ${a.color} rounded-full blur-2xl opacity-50`}
                                animate={{
                                    scale: [1, 1.5, 1],
                                    opacity: [0.3, 0.6, 0.3]
                                }}
                                transition={{ duration: 2, repeat: Infinity }}
                            />
                            <h3 className="[font-family:'Poppins',Helvetica] font-bold text-[#16205e] text-lg mb-2 relative z-10">{a.title}</h3>
                            <p className="[font-family:'Poppins',Helvetica] text-[#16205e]/70 text-sm relative z-10">{a.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </PageSection>

            <PageSection backgroundColor="bg-gradient-to-br from-[#16205e] to-[#001c83]">
                <div className="max-w-5xl mx-auto relative">
                    {/* Animated Grid Background */}
                    <motion.div
                        animate={{
                            backgroundPosition: ["0% 0%", "100% 100%"],
                        }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-0 opacity-10"
                        style={{
                            backgroundImage: "linear-gradient(#ff9900 1px, transparent 1px), linear-gradient(90deg, #ff9900 1px, transparent 1px)",
                            backgroundSize: "50px 50px"
                        }}
                    />
                    <motion.h2
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="[font-family:'Poppins',Helvetica] font-bold text-white text-3xl text-center mb-12 relative z-10"
                    >
                        Why Custom Software?
                    </motion.h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
                        {benefits.map((b, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.05 }}
                                whileHover={{ scale: 1.05, x: 10 }}
                                className="flex items-center gap-3 bg-white/5 backdrop-blur-sm p-5 rounded-xl border border-white/10"
                            >
                                <motion.div
                                    whileHover={{ scale: 1.3, rotate: 360 }}
                                    transition={{ duration: 0.5 }}
                                >
                                    <CheckCircle className="w-6 h-6 text-[#f2cb00] flex-shrink-0" />
                                </motion.div>
                                <p className="text-white/90 text-lg">{b}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </PageSection>

            <PageSection backgroundColor="bg-gradient-to-r from-[#ff9900] to-[#f2cb00]">
                <div className="max-w-4xl mx-auto text-center relative">
                    <motion.div
                        animate={{
                            rotate: [0, 360],
                            scale: [1, 1.3, 1],
                        }}
                        transition={{ duration: 15, repeat: Infinity }}
                        className="absolute top-0 right-0 w-64 h-64 bg-white/20 rounded-full blur-3xl"
                    />
                    <motion.div
                        animate={{
                            rotate: [360, 0],
                            scale: [1.2, 1, 1.2],
                        }}
                        transition={{ duration: 12, repeat: Infinity }}
                        className="absolute bottom-0 left-0 w-80 h-80 bg-white/20 rounded-full blur-3xl"
                    />
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="font-bold text-white text-3xl lg:text-5xl mb-6 relative z-10"
                    >
                        Ready to Build Your Custom Solution?
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-white/90 text-lg mb-10 relative z-10"
                    >
                        Let's create software that perfectly fits your business needs
                    </motion.p>
                    <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                        <Button className="rounded-xl bg-white text-[#16205e] font-bold text-lg px-12 py-6 hover:scale-105 transition-all relative z-10 shadow-2xl">
                            Get Started <ArrowRightIcon className="ml-2" />
                        </Button>
                    </motion.div>
                </div>
            </PageSection>
        </main>
    );
};
