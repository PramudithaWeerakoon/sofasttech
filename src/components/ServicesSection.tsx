const services = [
    {
        icon: "🏰",
        title: "Web Development",
        description: "We carry more than just good coding skills. Our experience makes us stand out from other web development.",
        color: "from-[#6a5acd] to-[#7b68ee]"
    },
    {
        icon: "📱",
        title: "Mobile Development",
        description: "Create complex enterprise software, ensure reliable software integration, modernize your legacy system.",
        color: "from-[#6a5acd] to-[#7b68ee]"
    },
    {
        icon: "🎨",
        title: "UI/UX Design",
        description: "Build the product you need on time with an experienced team that uses a clear and effective design process.",
        color: "from-[#6a5acd] to-[#7b68ee]"
    },
    {
        icon: "🧪",
        title: "QA & Testing",
        description: "Turn to our experts to perform comprehensive, multi-stage testing and auditing of your software.",
        color: "from-[#6a5acd] to-[#7b68ee]"
    },
    {
        icon: "💼",
        title: "IT Consultancy",
        description: "Trust our top minds to eliminate workflow pain points, implement new tech, and consolidate app portfolios.",
        color: "from-[#6a5acd] to-[#7b68ee]"
    },
    {
        icon: "👥",
        title: "Dedicated Team",
        description: "Over the past decade, our customers succeeded by leveraging Intellectsoft's process of building, motivating.",
        color: "from-[#6a5acd] to-[#7b68ee]"
    }
];

import { motion } from "motion/react";
import { Cloud, Database, Box, Boxes, Server } from "lucide-react";

const partners = [
    { name: "AWS", icon: Cloud, color: "from-[#FF9900] to-[#EC7211]" },
    { name: "Azure", icon: Cloud, color: "from-[#0078D4] to-[#005A9E]" },
    { name: "Google Cloud", icon: Server, color: "from-[#4285F4] to-[#34A853]" },
    { name: "MongoDB", icon: Database, color: "from-[#47A248] to-[#3F8C3E]" },
    { name: "Docker", icon: Box, color: "from-[#2496ED] to-[#1D7FC1]" },
    { name: "Kubernetes", icon: Boxes, color: "from-[#326CE5] to-[#2654B9]" }
];

export const ServicesSection = () => {
    return (
        <section className="py-20 lg:py-28 bg-gradient-to-br from-gray-50 via-purple-50/30 to-cyan-50/30">
            <div className="px-8 lg:px-16 xl:px-24 2xl:px-32">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <p className="text-[#6a5acd] font-semibold text-sm tracking-wider uppercase mb-4">
                        // OUR SERVICES
                    </p>
                    <h2 className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-3xl lg:text-4xl xl:text-5xl tracking-tight leading-tight mb-4">
                        We Offer a Wide
                        <br />
                        Variety of IT Services
                    </h2>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-20">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="group relative bg-white rounded-2xl p-8 border-2 border-gray-100 hover:border-transparent hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer"
                        >
                            {/* Icon container */}
                            <div className="mb-6">
                                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#6a5acd]/10 to-[#8a7fd8]/10 flex items-center justify-center text-4xl group-hover:scale-110 transition-transform duration-300">
                                    {service.icon}
                                </div>
                            </div>

                            {/* Content */}
                            <h3 className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-xl mb-3">
                                {service.title}
                            </h3>
                            <p className="[font-family:'Poppins',Helvetica] font-normal text-gray-700 text-sm leading-relaxed">
                                {service.description}
                            </p>

                            {/* Hover gradient background */}
                            <div className="absolute inset-0 bg-gradient-to-br from-[#6a5acd]/5 to-[#8a7fd8]/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
                        </div>
                    ))}
                </div>

                {/* Technology Partners Section */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mt-20 pt-16 relative"
                >
                    {/* Gradient Background */}
                    <div className="absolute inset-0 bg-gradient-to-br from-[#1a1f3a] via-[#252b4a] to-[#1a1f3a] rounded-3xl -mx-8 px-8"></div>
                    
                    {/* Animated background elements */}
                    <div className="absolute inset-0 opacity-10 rounded-3xl overflow-hidden">
                        <div className="absolute top-10 left-20 w-64 h-64 bg-[#00d4ff] rounded-full blur-3xl animate-pulse"></div>
                        <div className="absolute bottom-10 right-20 w-80 h-80 bg-[#6a5acd] rounded-full blur-3xl animate-pulse delay-1000"></div>
                    </div>

                    <div className="relative z-10 py-12">
                        <div className="text-center mb-12">
                            <h3 className="[font-family:'Poppins',Helvetica] font-bold text-white text-2xl lg:text-3xl mb-3">
                                Technology Partners
                            </h3>
                            <p className="text-gray-400 text-sm">
                                Powered by industry-leading platforms and tools
                            </p>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 max-w-6xl mx-auto">
                            {partners.map((partner, index) => {
                                const IconComponent = partner.icon;
                                return (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.4, delay: index * 0.1 }}
                                        whileHover={{ y: -8, scale: 1.05 }}
                                        className="group relative"
                                    >
                                        <div className="relative bg-white/10 backdrop-blur-sm rounded-xl p-6 border-2 border-white/20 hover:border-white/40 hover:bg-white/20 transition-all duration-300 cursor-pointer overflow-hidden">
                                            {/* Gradient glow on hover */}
                                            <div className={`absolute inset-0 bg-gradient-to-br ${partner.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`}></div>
                                            
                                            {/* Content */}
                                            <div className="relative z-10 flex flex-col items-center gap-3">
                                                <motion.div
                                                    whileHover={{ rotate: 360 }}
                                                    transition={{ duration: 0.6 }}
                                                    className={`w-12 h-12 rounded-lg bg-gradient-to-br ${partner.color} flex items-center justify-center shadow-lg`}
                                                >
                                                    <IconComponent className="w-6 h-6 text-white" />
                                                </motion.div>
                                                <span className="[font-family:'Poppins',Helvetica] font-semibold text-white text-sm">
                                                    {partner.name}
                                                </span>
                                            </div>

                                            {/* Animated corner accent */}
                                            <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
