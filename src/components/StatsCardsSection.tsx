import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

const stats = [
    {
        number: "150+",
        title: "Projects Delivered",
        description: "Successfully delivered enterprise-grade solutions across multiple industries, helping businesses achieve their digital transformation goals.",
        color: "from-[#00d4ff] to-[#0096c7]"
    },
    {
        number: "8+",
        title: "Years of Excellence",
        description: "Providing cutting-edge software development and consultancy services with a proven track record of success.",
        color: "from-[#6a5acd] to-[#7b68ee]"
    },
    {
        number: "95%",
        title: "Client Satisfaction",
        description: "Maintaining exceptional client relationships through quality delivery, transparent communication, and dedicated support.",
        color: "from-[#00d4ff] to-[#6a5acd]"
    },
    {
        number: "50+",
        title: "Expert Developers",
        description: "A talented team of certified professionals specializing in modern technologies and agile methodologies.",
        color: "from-[#7b68ee] to-[#00d4ff]"
    }
];

export const StatsCardsSection = () => {
    return (
        <section className="py-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="group relative overflow-hidden min-h-[400px] flex items-center"
                    >
                        {/* Background with gradient */}
                        <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900">
                            {/* Overlay */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-90 group-hover:opacity-95 transition-opacity duration-300`}></div>
                        </div>

                        {/* Animated background effect */}
                        <div className="absolute inset-0 opacity-20">
                            <div className="absolute top-10 right-10 w-40 h-40 bg-white rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700"></div>
                        </div>

                        {/* Content */}
                        <div className="relative z-10 px-8 lg:px-12 py-16 text-white">
                            <motion.h3
                                initial={{ scale: 0.8 }}
                                whileInView={{ scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.1 + 0.2 }}
                                className="text-6xl lg:text-7xl font-bold text-white mb-4 group-hover:scale-110 transition-transform duration-300"
                            >
                                {stat.number}
                            </motion.h3>
                            <h4 className="[font-family:'Poppins',Helvetica] font-bold text-2xl lg:text-3xl mb-4">
                                {stat.title}
                            </h4>
                            <p className="[font-family:'Poppins',Helvetica] font-normal text-white/90 text-sm lg:text-base mb-6 leading-relaxed">
                                {stat.description}
                            </p>
                            <button className="flex items-center gap-2 text-white font-semibold hover:gap-3 transition-all duration-300 opacity-0 group-hover:opacity-100">
                                <ArrowRight className="w-5 h-5" />
                                LEARN MORE
                            </button>
                        </div>

                        {/* Bottom accent line */}
                        <div className="absolute bottom-0 left-0 right-0 h-1 bg-white opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};
