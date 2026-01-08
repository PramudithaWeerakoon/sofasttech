import { Hero } from "../../components/shared/Hero";
import { PageSection } from "../../components/shared/PageSection";
import { Button } from "../../components/ui/button";
import { ArrowRightIcon, Code, Smartphone, Globe, Zap, Shield, TrendingUp, CheckCircle } from "lucide-react";
import { motion } from "motion/react";

const technologies = [
    { name: "React", color: "from-cyan-400 to-blue-500" },
    { name: "Next.js", color: "from-gray-800 to-gray-900" },
    { name: "Vue.js", color: "from-green-400 to-emerald-500" },
    { name: "Angular", color: "from-red-500 to-pink-600" },
    { name: "Node.js", color: "from-green-600 to-lime-500" },
    { name: "TypeScript", color: "from-blue-600 to-indigo-700" }
];

const features = [
    {
        icon: Code,
        title: "Custom Web Applications",
        description: "Tailored solutions built from scratch to meet your specific business requirements and workflows.",
        color: "from-purple-500 to-pink-500"
    },
    {
        icon: Smartphone,
        title: "Responsive Design",
        description: "Seamless experiences across all devices - desktop, tablet, and mobile with pixel-perfect designs.",
        color: "from-blue-500 to-cyan-500"
    },
    {
        icon: Globe,
        title: "Progressive Web Apps",
        description: "Modern web apps that work offline and provide native-like experiences for maximum engagement.",
        color: "from-green-500 to-emerald-500"
    },
    {
        icon: Zap,
        title: "High Performance",
        description: "Optimized for speed and efficiency with fast load times and smooth user interactions.",
        color: "from-yellow-500 to-orange-500"
    },
    {
        icon: Shield,
        title: "Enterprise Security",
        description: "Bank-level security with encryption, authentication, and compliance with industry standards.",
        color: "from-red-500 to-rose-500"
    },
    {
        icon: TrendingUp,
        title: "Scalable Architecture",
        description: "Built to grow with your business, handling increased traffic and data without performance degradation.",
        color: "from-indigo-500 to-purple-500"
    }
];

const process = [
    { step: "01", title: "Discovery & Planning", description: "We understand your requirements, goals, and target audience" },
    { step: "02", title: "Design & Prototyping", description: "Create wireframes and interactive prototypes for your approval" },
    { step: "03", title: "Development", description: "Build your application using modern technologies and best practices" },
    { step: "04", title: "Testing & QA", description: "Rigorous testing to ensure quality, performance, and security" },
    { step: "05", title: "Deployment", description: "Launch your application to production with zero downtime" },
    { step: "06", title: "Support & Maintenance", description: "Ongoing updates, monitoring, and technical support" }
];

const benefits = [
    "Experienced team with 15+ years in web development",
    "Agile methodology for faster delivery and flexibility",
    "Clean, maintainable code following industry best practices",
    "SEO-optimized solutions for better search visibility",
    "Cross-browser compatibility guaranteed",
    "Comprehensive documentation and training",
    "Post-launch support and maintenance",
    "Transparent pricing with no hidden costs"
];

export const WebDevelopment = () => {
    return (
        <main className="pt-[92px] relative overflow-hidden">
            {/* Animated Background Shapes */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, 90, 0],
                        opacity: [0.3, 0.5, 0.3]
                    }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute -top-40 -left-40 w-96 h-96 bg-gradient-to-br from-[#ff9900]/20 to-[#f2cb00]/20 rounded-full blur-3xl"
                />
                <motion.div
                    animate={{
                        scale: [1.2, 1, 1.2],
                        rotate: [90, 0, 90],
                        opacity: [0.3, 0.5, 0.3]
                    }}
                    transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                    className="absolute top-1/4 -right-40 w-[500px] h-[500px] bg-gradient-to-br from-[#16205e]/20 to-[#001c83]/20 rounded-full blur-3xl"
                />
                <motion.div
                    animate={{
                        y: [0, -50, 0],
                        opacity: [0.2, 0.4, 0.2]
                    }}
                    transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute bottom-20 left-1/4 w-80 h-80 bg-gradient-to-br from-[#ff9900]/20 to-[#16205e]/20 rounded-full blur-3xl"
                />
            </div>

            <Hero
                subtitle="Services"
                title="Web Development Solutions"
                description="Build powerful, scalable web applications that drive business growth and deliver exceptional user experiences."
            />

            {/* Features Grid */}
            <PageSection backgroundColor="bg-white">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="[font-family:'Poppins',Helvetica] font-bold text-[#16205e] text-3xl lg:text-5xl mb-6"
                    >
                        What We Offer
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-lg max-w-3xl mx-auto"
                    >
                        Comprehensive web development services tailored to your business needs
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto relative">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -10, scale: 1.02 }}
                            className="group relative bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300"
                        >
                            {/* Animated border gradient */}
                            <div className={`absolute -inset-0.5 bg-gradient-to-r ${feature.color} rounded-2xl opacity-0 group-hover:opacity-100 blur transition-all duration-500`} />

                            <div className="relative bg-white rounded-2xl p-8">
                                <motion.div
                                    whileHover={{ rotate: 360, scale: 1.1 }}
                                    transition={{ duration: 0.5 }}
                                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6`}
                                >
                                    <feature.icon className="w-8 h-8 text-white" />
                                </motion.div>

                                <h3 className="[font-family:'Poppins',Helvetica] font-bold text-[#16205e] text-xl mb-3">
                                    {feature.title}
                                </h3>

                                <p className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-base leading-relaxed">
                                    {feature.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </PageSection>

            {/* Technologies */}
            <PageSection backgroundColor="bg-gradient-to-br from-gray-50 to-white">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="[font-family:'Poppins',Helvetica] font-bold text-[#16205e] text-3xl lg:text-5xl mb-6"
                    >
                        Technologies We Use
                    </motion.h2>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-8 max-w-6xl mx-auto">
                    {technologies.map((tech, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.5 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, type: "spring" }}
                            whileHover={{ scale: 1.2, rotate: 5 }}
                            className="group"
                        >
                            <div className={`bg-gradient-to-br ${tech.color} rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 relative overflow-hidden`}>
                                <motion.div
                                    className="absolute inset-0 bg-white"
                                    initial={{ scale: 0, opacity: 0 }}
                                    whileHover={{ scale: 1, opacity: 0.1 }}
                                    transition={{ duration: 0.3 }}
                                />
                                <p className="[font-family:'Poppins',Helvetica] font-bold text-white text-xl relative z-10">{tech.name}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </PageSection>

            {/* Process */}
            <PageSection backgroundColor="bg-gradient-to-br from-[#16205e] to-[#001c83]">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="[font-family:'Poppins',Helvetica] font-bold text-white text-3xl lg:text-5xl mb-6"
                    >
                        Our Development Process
                    </motion.h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                    {process.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ scale: 1.05 }}
                            className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300 relative overflow-hidden group"
                        >
                            <motion.div
                                className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#ff9900]/20 to-[#f2cb00]/20 rounded-full blur-2xl"
                                animate={{
                                    scale: [1, 1.5, 1],
                                    opacity: [0.3, 0.6, 0.3]
                                }}
                                transition={{ duration: 3, repeat: Infinity }}
                            />
                            <div className="text-6xl font-bold text-[#f2cb00]/20 mb-4">{item.step}</div>
                            <h3 className="[font-family:'Poppins',Helvetica] font-bold text-white text-xl mb-3 relative z-10">
                                {item.title}
                            </h3>
                            <p className="[font-family:'Poppins',Helvetica] font-normal text-white/80 text-base relative z-10">
                                {item.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </PageSection>

            {/* Benefits */}
            <PageSection backgroundColor="bg-white">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-16">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="[font-family:'Poppins',Helvetica] font-bold text-[#16205e] text-3xl lg:text-5xl mb-6"
                        >
                            Why Choose Us?
                        </motion.h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {benefits.map((benefit, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                                className="flex items-start gap-4 group"
                            >
                                <motion.div
                                    whileHover={{ scale: 1.2, rotate: 360 }}
                                    transition={{ duration: 0.5 }}
                                >
                                    <CheckCircle className="w-6 h-6 text-[#ff9900] flex-shrink-0 mt-1" />
                                </motion.div>
                                <p className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-lg group-hover:text-[#16205e] transition-colors">
                                    {benefit}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </PageSection>

            {/* CTA */}
            <PageSection backgroundColor="bg-gradient-to-r from-[#ff9900] to-[#f2cb00]">
                <div className="max-w-4xl mx-auto text-center relative">
                    <motion.div
                        animate={{
                            scale: [1, 1.5, 1],
                            rotate: [0, 180, 360],
                            opacity: [0.1, 0.3, 0.1]
                        }}
                        transition={{ duration: 10, repeat: Infinity }}
                        className="absolute -top-20 -left-20 w-40 h-40 bg-white rounded-full blur-2xl"
                    />
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="[font-family:'Poppins',Helvetica] font-bold text-white text-3xl lg:text-5xl mb-6 relative z-10"
                    >
                        Ready to Build Your Web Application?
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="[font-family:'Poppins',Helvetica] font-normal text-white/90 text-lg lg:text-xl mb-10 relative z-10"
                    >
                        Let's discuss your project and create something amazing together.
                    </motion.p>
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <Button className="rounded-xl bg-white hover:bg-white/95 text-[#16205e] [font-family:'Poppins',Helvetica] font-bold text-lg px-12 py-6 shadow-2xl transition-all relative z-10">
                            Get Started Today
                            <ArrowRightIcon className="ml-2 w-6 h-6" />
                        </Button>
                    </motion.div>
                </div>
            </PageSection>
        </main>
    );
};
