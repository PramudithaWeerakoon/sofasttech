import { motion } from "motion/react";

const technologies = [
  { src: "/react-logo-wordmark-1.png", alt: "React" },
  { src: "/angular-logo-icon-png-svg-1.png", alt: "Angular" },
  { src: "/image-3.png", alt: "Vue" },
  { src: "/image-4.png", alt: "Node" },
];

export const TechLogosSection = () => {
    return (
        <section className="relative py-16 lg:py-20 bg-gradient-to-br from-[#6a5acd] via-[#7b68ee] to-[#6a5acd] overflow-hidden">
            {/* Animated background pattern */}
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
            
            <div className="px-8 lg:px-16 xl:px-24 2xl:px-32">
                <div className="max-w-7xl mx-auto">
                    {/* Title */}
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="font-['Poppins'] font-bold text-white text-2xl lg:text-3xl text-center mb-12"
                    >
                        Technologies We Master
                    </motion.h2>

                    {/* Logo Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 items-center">
                        {technologies.map((tech, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.5 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                whileHover={{ 
                                    scale: 1.1,
                                    rotate: [0, -5, 5, -5, 0],
                                    transition: { duration: 0.5 }
                                }}
                                className="flex items-center justify-center"
                            >
                                <motion.div
                                    animate={{
                                        y: [0, -10, 0],
                                    }}
                                    transition={{
                                        duration: 2 + index * 0.3,
                                        repeat: Infinity,
                                        ease: "easeInOut"
                                    }}
                                    className="relative group"
                                >
                                    <img
                                        src={tech.src}
                                        alt={tech.alt}
                                        className="h-16 md:h-20 lg:h-24 w-auto object-contain filter brightness-0 invert opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                                    />
                                    
                                    {/* Glow effect on hover */}
                                    <div className="absolute inset-0 blur-xl bg-white/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
                                </motion.div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Decorative Elements */}
                    <div className="absolute top-1/2 left-0 w-40 h-40 bg-gradient-to-r from-white/10 to-transparent rounded-full blur-3xl"></div>
                    <div className="absolute top-1/2 right-0 w-40 h-40 bg-gradient-to-l from-white/10 to-transparent rounded-full blur-3xl"></div>
                </div>
            </div>
        </section>
    );
};
