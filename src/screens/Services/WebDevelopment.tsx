import { PageSection } from "../../components/shared/PageSection";
import { Button } from "../../components/ui/button";
import { ArrowRightIcon, Code, Smartphone, Globe, Zap, Shield, TrendingUp, CheckCircle, Layers, Rocket, Monitor, Database, Cloud, Lock, BarChart3, GitBranch } from "lucide-react";
import { motion } from "motion/react";

const technologies = [
    { name: "React", icon: "⚛️", color: "from-cyan-400 to-blue-500" },
    { name: "Next.js", icon: "▲", color: "from-gray-800 to-gray-900" },
    { name: "Vue.js", icon: "🟢", color: "from-green-400 to-emerald-500" },
    { name: "Angular", icon: "🅰️", color: "from-red-500 to-pink-600" },
    { name: "Node.js", icon: "🟩", color: "from-green-600 to-lime-500" },
    { name: "TypeScript", icon: "TS", color: "from-blue-600 to-indigo-700" },
    { name: "GraphQL", icon: "◈", color: "from-pink-500 to-purple-600" },
    { name: "MongoDB", icon: "🍃", color: "from-green-500 to-teal-600" },
    { name: "PostgreSQL", icon: "🐘", color: "from-blue-600 to-cyan-600" },
    { name: "Docker", icon: "🐳", color: "from-blue-500 to-sky-600" }
];

const webTypes = [
    {
        icon: Monitor,
        title: "Corporate Websites",
        description: "Professional, SEO-optimized websites that establish your brand's online presence",
        features: ["Responsive Design", "CMS Integration", "SEO Optimization"],
        color: "from-blue-500 to-cyan-500"
    },
    {
        icon: Database,
        title: "E-Commerce Platforms",
        description: "Full-featured online stores with secure payment integration and inventory management",
        features: ["Payment Gateway", "Product Management", "Analytics"],
        color: "from-purple-500 to-pink-500"
    },
    {
        icon: Cloud,
        title: "SaaS Applications",
        description: "Scalable cloud-based software solutions with subscription management",
        features: ["Multi-tenancy", "API Integration", "Real-time Updates"],
        color: "from-green-500 to-emerald-500"
    },
    {
        icon: Layers,
        title: "Web Portals",
        description: "Interactive platforms for customer engagement and internal operations",
        features: ["User Dashboard", "Role Management", "Notifications"],
        color: "from-orange-500 to-red-500"
    }
];

const techStack = [
    {
        category: "Frontend",
        icon: Monitor,
        technologies: ["React", "Vue.js", "Angular", "Next.js", "Nuxt.js", "TypeScript"],
        color: "from-cyan-500 to-blue-600"
    },
    {
        category: "Backend",
        icon: Database,
        technologies: ["Node.js", "Python", "PHP", "Java", "Ruby on Rails", ".NET"],
        color: "from-green-500 to-emerald-600"
    },
    {
        category: "Database",
        icon: Database,
        technologies: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Elasticsearch", "Firebase"],
        color: "from-purple-500 to-pink-600"
    },
    {
        category: "DevOps",
        icon: GitBranch,
        technologies: ["Docker", "Kubernetes", "AWS", "Azure", "CI/CD", "Jenkins"],
        color: "from-orange-500 to-red-600"
    }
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
        <main className="bg-gradient-to-br from-[#1a1f3a] via-[#252b4a] to-[#1a1f3a] overflow-x-hidden">
            {/* Hero Section */}
            <section className="relative pt-[96px] lg:pt-6 pb-12 lg:pb-16 flex items-center justify-center overflow-hidden">
                {/* Animated background elements */}
                <div className="absolute inset-0 overflow-hidden z-0">
                    <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" />
                    <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-700" />
                </div>

                <div className="relative z-20 text-center px-8 max-w-5xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="inline-block mb-6"
                    >
                        <div className="px-6 py-2 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-full border border-cyan-500/30">
                            <span className="[font-family:'Poppins',Helvetica] text-cyan-400 font-semibold text-sm">💻 Web Development</span>
                        </div>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="[font-family:'Poppins',Helvetica] font-bold text-white text-5xl lg:text-6xl mb-6 leading-tight"
                    >
                        Build Modern Web
                        <br />
                        <span className="bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">
                            Applications
                        </span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="[font-family:'Poppins',Helvetica] font-normal text-white/80 text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed"
                    >
                        Create powerful, scalable web solutions with cutting-edge technologies. From responsive websites to complex web applications.
                    </motion.p>
                </div>
            </section>

            {/* Web Types Section */}
            <PageSection backgroundColor="bg-white">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-3xl lg:text-5xl mb-6"
                    >
                        Web Solutions We Build
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="[font-family:'Poppins',Helvetica] font-normal text-gray-600 text-lg max-w-3xl mx-auto"
                    >
                        Tailored web development services for every business need
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-7xl mx-auto">
                    {webTypes.map((type, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="group relative bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200"
                        >
                            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${type.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                                <type.icon className="w-8 h-8 text-white" />
                            </div>

                            <h3 className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-2xl mb-3">
                                {type.title}
                            </h3>

                            <p className="[font-family:'Poppins',Helvetica] font-normal text-gray-600 text-base leading-relaxed mb-6">
                                {type.description}
                            </p>

                            <div className="flex flex-wrap gap-2">
                                {type.features.map((feature, idx) => (
                                    <span key={idx} className="px-4 py-2 bg-gradient-to-r from-cyan-50 to-purple-50 text-gray-700 rounded-full text-sm font-medium border border-cyan-200">
                                        {feature}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </PageSection>

            {/* Tech Stack Section */}
            <PageSection backgroundColor="bg-gradient-to-br from-[#1a1f3a] via-[#252b4a] to-[#1a1f3a]">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="[font-family:'Poppins',Helvetica] font-bold text-white text-3xl lg:text-5xl mb-6"
                    >
                        Our Technology Stack
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="[font-family:'Poppins',Helvetica] font-normal text-white/80 text-lg max-w-3xl mx-auto"
                    >
                        Cutting-edge technologies for robust, scalable web applications
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
                    {techStack.map((stack, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white/5 backdrop-blur-lg rounded-3xl p-6 border border-white/10 hover:border-cyan-500/50 transition-all duration-300"
                        >
                            <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${stack.color} flex items-center justify-center mb-4`}>
                                <stack.icon className="w-7 h-7 text-white" />
                            </div>

                            <h3 className="[font-family:'Poppins',Helvetica] font-bold text-white text-xl mb-4">
                                {stack.category}
                            </h3>

                            <div className="space-y-2">
                                {stack.technologies.map((tech, idx) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: (index * 0.1) + (idx * 0.05) }}
                                        className="flex items-center gap-2 text-white/70 hover:text-cyan-400 transition-colors"
                                    >
                                        <CheckCircle className="w-4 h-4 text-cyan-400" />
                                        <span className="text-sm">{tech}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </PageSection>

            {/* Features Grid */}
            <PageSection backgroundColor="bg-white">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-3xl lg:text-5xl mb-6"
                    >
                        Key Features
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="[font-family:'Poppins',Helvetica] font-normal text-gray-600 text-lg max-w-3xl mx-auto"
                    >
                        Advanced features that make your web application stand out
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
                            className="group relative bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300"
                        >
                            {/* Animated border gradient */}
                            <div className={`absolute -inset-0.5 bg-gradient-to-r ${feature.color} rounded-2xl opacity-0 group-hover:opacity-20 blur transition-all duration-500`} />

                            <div className="relative">
                                <motion.div
                                    whileHover={{ rotate: 360, scale: 1.1 }}
                                    transition={{ duration: 0.5 }}
                                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6`}
                                >
                                    <feature.icon className="w-8 h-8 text-white" />
                                </motion.div>

                                <h3 className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-xl mb-3">
                                    {feature.title}
                                </h3>

                                <p className="[font-family:'Poppins',Helvetica] font-normal text-gray-600 text-base leading-relaxed">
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
                        className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-3xl lg:text-5xl mb-6"
                    >
                        Modern Web Technologies
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="[font-family:'Poppins',Helvetica] font-normal text-gray-600 text-lg max-w-3xl mx-auto"
                    >
                        Industry-leading tools and frameworks we use
                    </motion.p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-6 max-w-6xl mx-auto">
                    {technologies.map((tech, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.5 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05, type: "spring" }}
                            whileHover={{ scale: 1.15, rotate: 5 }}
                            className="group"
                        >
                            <div className={`bg-gradient-to-br ${tech.color} rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 relative overflow-hidden min-w-[140px]`}>
                                <motion.div
                                    className="absolute inset-0 bg-white"
                                    initial={{ scale: 0, opacity: 0 }}
                                    whileHover={{ scale: 1, opacity: 0.1 }}
                                    transition={{ duration: 0.3 }}
                                />
                                <div className="relative z-10 text-center">
                                    <div className="text-3xl mb-2">{tech.icon}</div>
                                    <p className="[font-family:'Poppins',Helvetica] font-bold text-white text-base">{tech.name}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </PageSection>

            {/* Process */}
            <PageSection backgroundColor="bg-gradient-to-br from-[#1a1f3a] via-[#252b4a] to-[#1a1f3a]">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="[font-family:'Poppins',Helvetica] font-bold text-white text-3xl lg:text-5xl mb-6"
                    >
                        Our Development Process
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="[font-family:'Poppins',Helvetica] font-normal text-white/80 text-lg max-w-3xl mx-auto"
                    >
                        A proven methodology for successful web application delivery
                    </motion.p>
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
                                className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 rounded-full blur-2xl"
                                animate={{
                                    scale: [1, 1.5, 1],
                                    opacity: [0.3, 0.6, 0.3]
                                }}
                                transition={{ duration: 3, repeat: Infinity }}
                            />
                            <div className="text-6xl font-bold text-cyan-400/20 mb-4">{item.step}</div>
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
                            className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-3xl lg:text-5xl mb-6"
                        >
                            Why Choose SoFast Tech?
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
                                    <CheckCircle className="w-6 h-6 text-cyan-500 flex-shrink-0 mt-1" />
                                </motion.div>
                                <p className="[font-family:'Poppins',Helvetica] font-normal text-gray-600 text-lg group-hover:text-gray-900 transition-colors">
                                    {benefit}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </PageSection>

            {/* CTA */}
            <PageSection backgroundColor="bg-gradient-to-br from-[#1a1f3a] via-[#252b4a] to-[#1a1f3a]">
                <div className="max-w-4xl mx-auto text-center relative">
                    <motion.div
                        animate={{
                            scale: [1, 1.5, 1],
                            rotate: [0, 180, 360],
                            opacity: [0.1, 0.3, 0.1]
                        }}
                        transition={{ duration: 10, repeat: Infinity }}
                        className="absolute -top-20 -left-20 w-40 h-40 bg-cyan-500/30 rounded-full blur-2xl"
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
                        <Button className="rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white [font-family:'Poppins',Helvetica] font-bold text-lg px-12 py-6 shadow-2xl transition-all relative z-10">
                            Get Started Today
                            <ArrowRightIcon className="ml-2 w-6 h-6" />
                        </Button>
                    </motion.div>
                </div>
            </PageSection>
        </main>
    );
};
