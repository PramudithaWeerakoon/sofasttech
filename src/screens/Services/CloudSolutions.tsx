import { Hero } from "../../components/shared/Hero";
import { PageSection } from "../../components/shared/PageSection";
import { Button } from "../../components/ui/button";
import { ArrowRightIcon, Cloud, Server, Database, Shield, Zap, TrendingUp, CheckCircle } from "lucide-react";
import { motion } from "motion/react";

const platforms = [
    { name: "Amazon Web Services", icon: Cloud, desc: "Complete AWS cloud solutions and migration", color: "from-orange-500 to-yellow-500" },
    { name: "Microsoft Azure", icon: Server, desc: "Azure cloud infrastructure and services", color: "from-blue-600 to-cyan-500" },
    { name: "Google Cloud Platform", icon: Database, desc: "GCP deployment and optimization", color: "from-red-500 to-pink-500" }
];

const services = [
    { icon: Cloud, title: "Cloud Migration", desc: "Seamless migration from on-premise to cloud", color: "from-blue-500 to-indigo-600" },
    { icon: Server, title: "Infrastructure Setup", desc: "Scalable and secure cloud architecture", color: "from-purple-500 to-pink-600" },
    { icon: Database, title: "Database Management", desc: "Managed databases with automatic backups", color: "from-green-500 to-emerald-600" },
    { icon: Shield, title: "Security & Compliance", desc: "Enterprise-grade security and compliance", color: "from-red-500 to-orange-600" },
    { icon: Zap, title: "Performance Optimization", desc: "Cost-effective high-performance solutions", color: "from-yellow-500 to-orange-500" },
    { icon: TrendingUp, title: "Monitoring & Support", desc: "24/7 monitoring and technical support", color: "from-cyan-500 to-blue-600" }
];

const benefits = [
    "99.9% uptime SLA",
    "Cost optimization strategies",
    "Automated scaling and load balancing",
    "Disaster recovery planning",
    "Multi-region deployment",
    "DevOps automation",
    "Certified cloud architects",
    "Comprehensive documentation"
];

export const CloudSolutions = () => {
    return (
        <main className="pt-[92px] relative overflow-hidden">
            {/* Animated Cloud Shapes */}
            <div className="fixed inset-0 pointer-events-none">
                {[...Array(5)].map((_, i) => (
                    <motion.div
                        key={i}
                        animate={{
                            x: [0, 100, 0],
                            y: [0, -50, 0],
                            scale: [1, 1.2, 1],
                            opacity: [0.1, 0.3, 0.1]
                        }}
                        transition={{
                            duration: 10 + i * 3,
                            repeat: Infinity,
                            delay: i * 2,
                            ease: "easeInOut"
                        }}
                        className="absolute bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-full blur-3xl"
                        style={{
                            width: `${200 + i * 50}px`,
                            height: `${200 + i * 50}px`,
                            top: `${i * 20}%`,
                            left: `${i * 15}%`
                        }}
                    />
                ))}
            </div>

            <Hero subtitle="Services" title="Cloud Solutions" description="Scale your business with secure, reliable, and cost-effective cloud infrastructure on AWS, Azure, and Google Cloud." />

            <PageSection backgroundColor="bg-white">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="[font-family:'Poppins',Helvetica] font-bold text-[#16205e] text-3xl lg:text-5xl mb-6"
                    >
                        Cloud Platforms
                    </motion.h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {platforms.map((p, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 50, rotateY: -90 }}
                            whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2, type: "spring", stiffness: 100 }}
                            whileHover={{ y: -15, rotateY: 10 }}
                            style={{ transformStyle: "preserve-3d" }}
                            className="group relative"
                        >
                            <div className={`absolute -inset-1 bg-gradient-to-r ${p.color} rounded-3xl blur opacity-25 group-hover:opacity-75 transition-all duration-500`} />
                            <div className="relative bg-white rounded-3xl p-10 shadow-xl border border-gray-100">
                                <motion.div
                                    whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.2 }}
                                    transition={{ duration: 0.5 }}
                                    className={`w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br ${p.color} flex items-center justify-center`}
                                >
                                    <p.icon className="w-10 h-10 text-white" />
                                </motion.div>
                                <h3 className="[font-family:'Poppins',Helvetica] font-bold text-[#16205e] text-xl mb-3 text-center">{p.name}</h3>
                                <p className="[font-family:'Poppins',Helvetica] text-[#16205e]/70 text-center">{p.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </PageSection>

            <PageSection backgroundColor="bg-gradient-to-br from-gray-50 via-white to-gray-50">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="[font-family:'Poppins',Helvetica] font-bold text-[#16205e] text-3xl lg:text-5xl mb-6"
                    >
                        Our Services
                    </motion.h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                    {services.map((s, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.08 }}
                            whileHover={{ scale: 1.05, rotateZ: 2 }}
                            className="relative group"
                        >
                            <motion.div
                                className={`absolute -inset-0.5 bg-gradient-to-r ${s.color} rounded-2xl opacity-0 group-hover:opacity-100 blur transition-all duration-500`}
                                animate={{
                                    rotate: [0, 360],
                                }}
                                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                            />
                            <div className="relative bg-white rounded-2xl p-8 shadow-lg h-full">
                                <motion.div
                                    whileHover={{ rotate: 360, scale: 1.1 }}
                                    transition={{ duration: 0.6 }}
                                    className={`w-16 h-16 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center mb-4`}
                                >
                                    <s.icon className="w-8 h-8 text-white" />
                                </motion.div>
                                <h3 className="[font-family:'Poppins',Helvetica] font-bold text-[#16205e] text-lg mb-2">{s.title}</h3>
                                <p className="[font-family:'Poppins',Helvetica] text-[#16205e]/70 text-sm">{s.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </PageSection>

            <PageSection backgroundColor="bg-gradient-to-br from-[#16205e] via-[#001c83] to-[#16205e]">
                <div className="max-w-5xl mx-auto relative">
                    <motion.div
                        animate={{ scale: [1, 1.5, 1], opacity: [0.1, 0.2, 0.1] }}
                        transition={{ duration: 8, repeat: Infinity }}
                        className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#ff9900]/10 to-[#f2cb00]/10 rounded-full blur-3xl"
                    />
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="[font-family:'Poppins',Helvetica] font-bold text-white text-3xl text-center mb-12 relative z-10"
                    >
                        Why Our Cloud Solutions?
                    </motion.h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
                        {benefits.map((b, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.05 }}
                                whileHover={{ x: 10 }}
                                className="flex items-center gap-3 bg-white/5 backdrop-blur-sm p-4 rounded-lg border border-white/10"
                            >
                                <motion.div
                                    whileHover={{ scale: 1.5, rotate: 360 }}
                                    transition={{ duration: 0.4 }}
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
                            scale: [1, 1.5, 1],
                            rotate: [0, 180, 360],
                        }}
                        transition={{ duration: 20, repeat: Infinity }}
                        className="absolute inset-0 bg-white/10 rounded-full blur-3xl"
                    />
                    <motion.h2
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="font-bold text-white text-3xl lg:text-5xl mb-6 relative z-10"
                    >
                        Move to the Cloud Today
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-white/90 text-lg mb-10 relative z-10"
                    >
                        Let us help you leverage the power of cloud computing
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
