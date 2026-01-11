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

                {/* Vertical Timeline */}
                <div className="max-w-4xl mx-auto">
                    <div className="relative">
                        {/* Vertical Line */}
                        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#00d4ff] via-[#6a5acd] to-[#00d4ff] opacity-30 hidden md:block" />

                        {/* Process Steps */}
                        <div className="space-y-12">
                            {processSteps.map((step, index) => {
                                const IconComponent = step.icon;
                                return (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, x: -30 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.6, delay: index * 0.2 }}
                                        className="relative flex items-start gap-8"
                                    >
                                        {/* Number Circle on Timeline */}
                                        <div className="relative flex-shrink-0 hidden md:block">
                                            <motion.div
                                                initial={{ scale: 0 }}
                                                whileInView={{ scale: 1 }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
                                                className="w-16 h-16 bg-gradient-to-br from-[#00d4ff] to-[#6a5acd] rounded-full flex items-center justify-center shadow-lg shadow-[#00d4ff]/30 border-4 border-[#1a1f3a]"
                                            >
                                                <span className="text-white font-bold text-xl">{step.number}</span>
                                            </motion.div>
                                        </div>

                                        {/* Card */}
                                        <div className="flex-1">
                                            <div className="relative bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-white/30 transition-all duration-300 group hover:-translate-y-1">
                                                {/* Mobile Number Badge */}
                                                <div className="md:hidden absolute -top-3 -left-3 w-12 h-12 bg-gradient-to-br from-[#00d4ff] to-[#6a5acd] rounded-full flex items-center justify-center shadow-lg shadow-[#00d4ff]/30">
                                                    <span className="text-white font-bold text-lg">{step.number}</span>
                                                </div>

                                                <div className="flex items-start gap-6">
                                                    {/* Icon */}
                                                    <div className="flex-shrink-0">
                                                        <div className={`w-20 h-20 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                                                            <IconComponent className="w-10 h-10 text-white" />
                                                        </div>
                                                    </div>

                                                    {/* Content */}
                                                    <div className="flex-1 pt-2">
                                                        <h3 className="[font-family:'Poppins',Helvetica] font-bold text-white text-2xl mb-3">
                                                            {step.title}
                                                        </h3>
                                                        <p className="[font-family:'Poppins',Helvetica] font-normal text-gray-400 text-base leading-relaxed">
                                                            {step.description}
                                                        </p>
                                                    </div>
                                                </div>

                                                {/* Hover glow */}
                                                <div className={`absolute inset-0 bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300 -z-10`}></div>
                                            </div>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
