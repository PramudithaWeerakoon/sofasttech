import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

const stats = [
    {
        number: "15+",
        title: "Countries Worldwide",
        description: "To succeed, every software solution must be deeply integrated into the existing tech environment...",
        color: "from-blue-600/70 via-blue-500/60 to-transparent",
        image: "/hero_images/office.png"
    },
    {
        number: "23k",
        title: "Happy Customers",
        description: "To succeed, every software solution must be deeply integrated into the existing tech environment...",
        color: "from-purple-600/70 via-purple-400/60 to-transparent",
        image: "/hero_images/work.png"
    }
];

export const StatsCardsSection = () => {
    return (
        <section className="py-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2">
                {stats.map((stat, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="group relative overflow-hidden min-h-[500px] flex items-stretch"
                    >
                        {/* Left Side - Image */}
                        <div className="relative w-1/2">
                            {/* Background Image */}
                            <div className="absolute inset-0">
                                <img
                                    src={stat.image}
                                    alt={stat.title}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>

                        {/* Right Side - Content */}
                        <div className="relative w-1/2 bg-white flex items-center px-8 lg:px-12 py-16">
                            <div>
                                <motion.h3
                                    initial={{ scale: 0.8 }}
                                    whileInView={{ scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6, delay: index * 0.1 + 0.2 }}
                                    className="text-5xl lg:text-6xl font-bold text-[#00d4ff] mb-4"
                                >
                                    {stat.number}
                                </motion.h3>
                                <h4 className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-xl lg:text-2xl mb-4">
                                    {stat.title}
                                </h4>
                                <p className="[font-family:'Poppins',Helvetica] font-normal text-gray-600 text-sm lg:text-base mb-6 leading-relaxed">
                                    {stat.description}
                                </p>
                                <button className="flex items-center gap-2 text-[#00d4ff] font-semibold hover:gap-3 transition-all duration-300">
                                    <ArrowRight className="w-5 h-5" />
                                    LEARN MORE
                                </button>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};
