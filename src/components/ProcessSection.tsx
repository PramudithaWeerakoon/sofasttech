import { motion } from "motion/react";
import { Search, Lightbulb, Code, Rocket } from "lucide-react";

const processSteps = [
    {
        number: "01",
        icon: Search,
        title: "Discovery & Analysis",
        description: "We dive deep into your business needs, goals, and challenges to create a comprehensive project roadmap.",
        color: "from-[#00d4ff] to-[#0096c7]"
    },
    {
        number: "02",
        icon: Lightbulb,
        title: "Design & Planning",
        description: "Our experts craft detailed technical specifications and user-centric designs that align with your vision.",
        color: "from-[#6a5acd] to-[#7b68ee]"
    },
    {
        number: "03",
        icon: Code,
        title: "Development & Testing",
        description: "Agile sprints combined with rigorous QA ensure rapid delivery of high-quality, bug-free solutions.",
        color: "from-[#00d4ff] to-[#6a5acd]"
    },
    {
        number: "04",
        icon: Rocket,
        title: "Launch & Support",
        description: "Smooth deployment followed by ongoing maintenance and optimization to ensure continued success.",
        color: "from-[#7b68ee] to-[#00d4ff]"
    }
];

export const ProcessSection = () => {
    return (
        <section className="relative py-20 lg:py-28 bg-gradient-to-br from-[#1a1f3a] via-[#252b4a] to-[#1a1f3a] overflow-hidden">
            {/* Background effects */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-20 left-20 w-96 h-96 bg-[#00d4ff] rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#6a5acd] rounded-full blur-3xl animate-pulse"></div>
            </div>

            {/* Grid pattern */}
            <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)', backgroundSize: '50px 50px' }} />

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
                        // OUR PROCESS
                    </p>
                    <h2 className="[font-family:'Poppins',Helvetica] font-bold text-white text-3xl lg:text-4xl xl:text-5xl tracking-tight leading-tight mb-4">
                        How We Deliver
                        <br />
                        Exceptional Results
                    </h2>
                    <p className="[font-family:'Poppins',Helvetica] font-normal text-gray-400 text-base lg:text-lg max-w-3xl mx-auto">
                        A proven methodology that transforms ideas into successful digital products.
                    </p>
                </motion.div>

                {/* Process Timeline */}
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
                        {/* Connection Line - Desktop */}
                        <div className="hidden lg:block absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-[#00d4ff] via-[#6a5acd] to-[#00d4ff] opacity-20"></div>

                        {processSteps.map((step, index) => {
                            const IconComponent = step.icon;
                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.15 }}
                                    className="relative"
                                >
                                    {/* Card */}
                                    <div className="relative bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-white/30 transition-all duration-300 group hover:-translate-y-2">
                                        {/* Number Badge */}
                                        <div className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-br from-[#00d4ff] to-[#6a5acd] rounded-full flex items-center justify-center shadow-lg shadow-[#00d4ff]/30">
                                            <span className="text-white font-bold text-lg">{step.number}</span>
                                        </div>

                                        {/* Icon */}
                                        <div className="mb-6">
                                            <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                                                <IconComponent className="w-8 h-8 text-white" />
                                            </div>
                                        </div>

                                        {/* Content */}
                                        <h3 className="[font-family:'Poppins',Helvetica] font-bold text-white text-xl mb-3">
                                            {step.title}
                                        </h3>
                                        <p className="[font-family:'Poppins',Helvetica] font-normal text-gray-400 text-sm leading-relaxed">
                                            {step.description}
                                        </p>

                                        {/* Hover glow */}
                                        <div className={`absolute inset-0 bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300 -z-10`}></div>
                                    </div>

                                    {/* Connecting Arrow - Desktop */}
                                    {index < processSteps.length - 1 && (
                                        <div className="hidden lg:block absolute top-24 -right-4 w-8 h-8 z-20">
                                            <motion.div
                                                initial={{ opacity: 0, x: -10 }}
                                                whileInView={{ opacity: 1, x: 0 }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 0.5, delay: index * 0.15 + 0.3 }}
                                            >
                                                <svg className="w-8 h-8 text-[#00d4ff]" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                                                </svg>
                                            </motion.div>
                                        </div>
                                    )}
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};
