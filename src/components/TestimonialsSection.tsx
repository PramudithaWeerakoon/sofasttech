import { Star } from "lucide-react";
import { motion } from "motion/react";

const testimonials = [
    {
        company: "TechVision Inc.",
        role: "CTO",
        author: "Michael Chen",
        quote: "SoFast Tech delivered an exceptional enterprise solution that transformed our operations. Their expertise in cloud architecture and agile methodology exceeded our expectations.",
        rating: 5
    },
    {
        company: "DataFlow Solutions",
        role: "Product Manager",
        author: "Sarah Williams",
        quote: "Working with SoFast Tech was a game-changer. Their team's dedication, technical skills, and clear communication made our complex project a smooth success.",
        rating: 5
    },
    {
        company: "Innovate Digital",
        role: "CEO",
        author: "James Rodriguez",
        quote: "Outstanding development team! They took our vision and created a robust, scalable platform. The attention to detail and quality assurance was impressive.",
        rating: 5
    }
];

export const TestimonialsSection = () => {
    return (
        <section className="relative py-20 lg:py-28 bg-gradient-to-br from-[#1a1f3a] via-[#252b4a] to-[#1a1f3a] overflow-hidden">
            {/* Background effects */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#00d4ff] rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#6a5acd] rounded-full blur-3xl animate-pulse" />
            </div>

            {/* Dotted pattern */}
            <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

            <div className="relative z-10 px-8 lg:px-16 xl:px-24 2xl:px-32">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <p className="text-[#00d4ff] font-semibold text-sm tracking-wider uppercase mb-4">
                        // CLIENT SUCCESS STORIES
                    </p>
                    <h2 className="[font-family:'Poppins',Helvetica] font-bold text-white text-3xl lg:text-4xl xl:text-5xl tracking-tight leading-tight mb-4">
                        What Our Clients Say
                        <br />
                        <span className="text-white">About Working With Us</span>
                    </h2>
                </motion.div>

                {/* Testimonials Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -8 }}
                            className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 hover:border-white/30 transition-all duration-300"
                        >
                            {/* Stars Rating */}
                            <div className="flex gap-1 mb-6">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <Star key={i} className="w-5 h-5 fill-[#00d4ff] text-[#00d4ff]" />
                                ))}
                            </div>

                            {/* Quote */}
                            <p className="[font-family:'Poppins',Helvetica] font-normal text-white/90 text-base leading-relaxed mb-6">
                                "{testimonial.quote}"
                            </p>

                            {/* Author Info */}
                            <div className="pt-6 border-t border-white/10">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-gradient-to-br from-[#00d4ff] to-[#6a5acd] rounded-full flex items-center justify-center">
                                        <span className="text-white font-bold text-lg">
                                            {testimonial.author.charAt(0)}
                                        </span>
                                    </div>
                                    <div>
                                        <h3 className="[font-family:'Poppins',Helvetica] font-bold text-white text-base">
                                            {testimonial.author}
                                        </h3>
                                        <p className="text-white/60 text-sm">
                                            {testimonial.role}, {testimonial.company}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
