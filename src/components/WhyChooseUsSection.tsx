import { motion } from "motion/react";
import { Zap, Award, Users, Headphones, Rocket, ShieldCheck } from "lucide-react";

const reasons = [
    {
        icon: Zap,
        title: "Lightning Fast Delivery",
        description: "Agile methodology ensures rapid development cycles without compromising quality.",
        color: "from-[#00d4ff] to-[#0096c7]"
    },
    {
        icon: Award,
        title: "Proven Expertise",
        description: "8+ years of experience delivering enterprise-grade solutions across industries.",
        color: "from-[#6a5acd] to-[#7b68ee]"
    },
    {
        icon: Users,
        title: "Dedicated Teams",
        description: "Skilled professionals committed to your project's success from start to finish.",
        color: "from-[#00d4ff] to-[#6a5acd]"
    },
    {
        icon: Headphones,
        title: "24/7 Support",
        description: "Round-the-clock assistance to keep your applications running smoothly.",
        color: "from-[#7b68ee] to-[#00d4ff]"
    },
    {
        icon: Rocket,
        title: "Cutting-Edge Tech",
        description: "We leverage the latest technologies to build future-proof solutions.",
        color: "from-[#00d4ff] to-[#0096c7]"
    },
    {
        icon: ShieldCheck,
        title: "Quality Assurance",
        description: "Rigorous testing and security protocols ensure rock-solid reliability.",
        color: "from-[#6a5acd] to-[#7b68ee]"
    }
];

export const WhyChooseUsSection = () => {
    return (
        <section className="py-20 lg:py-28 bg-white relative overflow-hidden">
            {/* Subtle background pattern */}
            <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle, #6a5acd 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

            <div className="relative px-8 lg:px-16 xl:px-24 2xl:px-32">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <p className="text-[#6a5acd] font-semibold text-sm tracking-wider uppercase mb-4">
                        // WHY CHOOSE US
                    </p>
                    <h2 className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-3xl lg:text-4xl xl:text-5xl tracking-tight leading-tight mb-4">
                        Your Success is
                        <br />
                        Our Priority
                    </h2>
                    <p className="[font-family:'Poppins',Helvetica] font-normal text-gray-600 text-base lg:text-lg max-w-3xl mx-auto">
                        We combine technical excellence with business understanding to deliver solutions that drive real results.
                    </p>
                </motion.div>

                {/* Reasons Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                    {reasons.map((reason, index) => {
                        const IconComponent = reason.icon;
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                whileHover={{ y: -8 }}
                                className="group relative bg-white rounded-2xl p-8 border-2 border-gray-100 hover:border-transparent hover:shadow-2xl transition-all duration-300"
                            >
                                {/* Icon */}
                                <div className="mb-6">
                                    <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${reason.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                                        <IconComponent className="w-8 h-8 text-white" />
                                    </div>
                                </div>

                                {/* Content */}
                                <h3 className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-xl mb-3">
                                    {reason.title}
                                </h3>
                                <p className="[font-family:'Poppins',Helvetica] font-normal text-gray-700 text-sm leading-relaxed">
                                    {reason.description}
                                </p>

                                {/* Hover gradient background */}
                                <div className={`absolute inset-0 bg-gradient-to-br ${reason.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300 -z-10`}></div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
