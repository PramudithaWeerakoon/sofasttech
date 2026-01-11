import { motion } from "motion/react";
import { Shield, Lock, Eye, FileCheck, Server, ShieldCheck, KeyRound, Cloud } from "lucide-react";

const securityFeatures = [
    {
        icon: Shield,
        title: "Enterprise Security",
        description: "Bank-level encryption and security protocols to protect your sensitive data and applications.",
        color: "from-[#00d4ff] to-[#0096c7]"
    },
    {
        icon: Lock,
        title: "Data Protection",
        description: "Advanced encryption methods ensure your data remains confidential and secure at all times.",
        color: "from-[#6a5acd] to-[#7b68ee]"
    },
    {
        icon: Eye,
        title: "24/7 Monitoring",
        description: "Round-the-clock security monitoring to detect and prevent potential threats immediately.",
        color: "from-[#00d4ff] to-[#0096c7]"
    },
    {
        icon: FileCheck,
        title: "Compliance Ready",
        description: "GDPR, HIPAA, and ISO certified solutions that meet international security standards.",
        color: "from-[#6a5acd] to-[#7b68ee]"
    }
];

const securityStats = [
    { value: "99.9%", label: "Uptime Guarantee" },
    { value: "256-bit", label: "AES Encryption" },
    { value: "ISO 27001", label: "Certified" },
    { value: "24/7", label: "Security Monitoring" }
];

const certifications = [
    { icon: ShieldCheck, name: "ISO 27001" },
    { icon: KeyRound, name: "SOC 2 Type II" },
    { icon: Cloud, name: "GDPR Compliant" },
    { icon: Server, name: "PCI DSS" }
];

export const SecuritySection = () => {
    return (
        <section className="relative py-20 lg:py-28 bg-gradient-to-br from-[#1a1f3a] via-[#252b4a] to-[#1a1f3a] overflow-hidden">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-20 left-10 w-72 h-72 bg-[#00d4ff] rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#6a5acd] rounded-full blur-3xl animate-pulse delay-1000"></div>
            </div>

            <div className="relative px-8 lg:px-16 xl:px-24 2xl:px-32">
                {/* Section Header */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <p className="text-[#00d4ff] font-semibold text-sm tracking-wider uppercase mb-4">
                        // SECURITY & COMPLIANCE
                    </p>
                    <h2 className="[font-family:'Poppins',Helvetica] font-bold text-white text-3xl lg:text-4xl xl:text-5xl tracking-tight leading-tight mb-4">
                        Enterprise-Grade Security
                        <br />
                        You Can Trust
                    </h2>
                    <p className="[font-family:'Poppins',Helvetica] font-normal text-gray-400 text-base lg:text-lg max-w-3xl mx-auto">
                        We implement industry-leading security measures to protect your data and ensure
                        <br className="hidden lg:block" />
                        compliance with international standards.
                    </p>
                </motion.div>

                {/* Security Features Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto mb-20">
                    {securityFeatures.map((feature, index) => {
                        const IconComponent = feature.icon;
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                whileHover={{ y: -8 }}
                                className="group relative bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-[#00d4ff]/50 transition-all duration-300 cursor-pointer"
                            >
                                {/* Icon */}
                                <div className={`mb-4 w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                                    <IconComponent className="w-7 h-7 text-white" />
                                </div>

                                {/* Content */}
                                <h3 className="[font-family:'Poppins',Helvetica] font-bold text-white text-lg mb-3">
                                    {feature.title}
                                </h3>
                                <p className="[font-family:'Poppins',Helvetica] font-normal text-gray-400 text-sm leading-relaxed">
                                    {feature.description}
                                </p>

                                {/* Hover Glow Effect */}
                                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300 -z-10`}></div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Security Stats */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto mb-20 py-12 px-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10"
                >
                    {securityStats.map((stat, index) => (
                        <div key={index} className="text-center">
                            <div className="[font-family:'Poppins',Helvetica] font-bold text-3xl lg:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-[#00d4ff] to-[#6a5acd] mb-2">
                                {stat.value}
                            </div>
                            <div className="[font-family:'Poppins',Helvetica] font-medium text-gray-400 text-sm">
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </motion.div>

                {/* Certifications */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="text-center"
                >
                    <h3 className="[font-family:'Poppins',Helvetica] font-bold text-white text-2xl mb-8">
                        Certified & Compliant
                    </h3>
                    <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-12">
                        {certifications.map((cert, index) => {
                            const IconComponent = cert.icon;
                            return (
                                <motion.div
                                    key={index}
                                    whileHover={{ scale: 1.1, rotate: 5 }}
                                    className="group flex flex-col items-center gap-3 p-4 rounded-xl hover:bg-white/5 transition-all duration-300 cursor-pointer"
                                >
                                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#00d4ff]/20 to-[#6a5acd]/20 flex items-center justify-center group-hover:from-[#00d4ff]/30 group-hover:to-[#6a5acd]/30 transition-all duration-300">
                                        <IconComponent className="w-8 h-8 text-[#00d4ff] group-hover:text-white transition-colors duration-300" />
                                    </div>
                                    <span className="[font-family:'Poppins',Helvetica] font-semibold text-gray-400 text-sm group-hover:text-white transition-colors duration-300">
                                        {cert.name}
                                    </span>
                                </motion.div>
                            );
                        })}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
