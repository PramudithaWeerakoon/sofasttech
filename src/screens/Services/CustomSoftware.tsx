import { PageSection } from "../../components/shared/PageSection";
import { Button } from "../../components/ui/button";
import { ArrowRightIcon, Code, Target, CheckCircle, Layers, Database, Cpu, Package, Settings, TestTube, Rocket, LayoutGrid } from "lucide-react";
import { motion } from "motion/react";

const solutionTypes = [
    {
        icon: Database,
        title: "Enterprise Resource Planning (ERP)",
        description: "Unified systems for managing business processes",
        features: ["Inventory Management", "Financial Planning", "Supply Chain", "HR Management"],
        color: "from-blue-500 to-indigo-600"
    },
    {
        icon: Cpu,
        title: "Customer Relationship Management (CRM)",
        description: "Custom solutions to manage customer interactions",
        features: ["Sales Pipeline", "Customer Analytics", "Marketing Automation", "Support Ticketing"],
        color: "from-purple-500 to-pink-600"
    },
    {
        icon: Package,
        title: "Business Process Automation",
        description: "Automate workflows and reduce manual tasks",
        features: ["Workflow Engine", "Document Management", "Approval Systems", "Integration APIs"],
        color: "from-green-500 to-emerald-600"
    },
    {
        icon: Settings,
        title: "Legacy System Modernization",
        description: "Upgrade outdated systems with modern technology",
        features: ["System Migration", "API Integration", "Cloud Migration", "Performance Boost"],
        color: "from-orange-500 to-red-600"
    }
];

const industries = [
    { name: "Healthcare", desc: "HIPAA-compliant healthcare management systems", icon: "🏥", color: "from-red-500 to-pink-500" },
    { name: "Finance", desc: "Secure banking and fintech solutions", icon: "💰", color: "from-green-500 to-emerald-600" },
    { name: "E-Commerce", desc: "Scalable online retail platforms", icon: "🛒", color: "from-blue-500 to-indigo-600" },
    { name: "Education", desc: "Learning management and e-learning systems", icon: "📚", color: "from-purple-500 to-violet-600" },
    { name: "Logistics", desc: "Fleet management and tracking systems", icon: "🚚", color: "from-orange-500 to-amber-600" },
    { name: "Manufacturing", desc: "ERP and inventory management solutions", icon: "🏭", color: "from-cyan-500 to-teal-600" }
];

const developmentProcess = [
    { step: 1, title: "Discovery & Analysis", desc: "Understand your business processes and requirements", icon: Target },
    { step: 2, title: "Solution Design", desc: "Architect scalable and secure software solution", icon: Layers },
    { step: 3, title: "Development & Testing", desc: "Build with agile methodology and continuous testing", icon: Code },
    { step: 4, title: "Quality Assurance", desc: "Rigorous testing for bugs, security, and performance", icon: TestTube },
    { step: 5, title: "Deployment", desc: "Smooth deployment with minimal disruption", icon: Rocket },
    { step: 6, title: "Support & Maintenance", desc: "Ongoing updates, monitoring, and optimization", icon: Settings }
];

const tech = [
    "React ⚛️", "Node.js 🟢", "Python 🐍", ".NET ⚡", "Java ☕",
    "PostgreSQL 🐘", "MongoDB 🍃", "Docker 🐳", "Kubernetes ☸️", "AWS ☁️"
];

const benefits = [
    "Fully customized to your workflows",
    "Scalable architecture for growth",
    "Integration with existing systems",
    "Ownership of source code",
    "Ongoing maintenance and updates",
    "Dedicated project manager",
    "Agile development process",
    "Transparent communication and reporting"
];

export const CustomSoftware = () => {
    return (
        <main className="pt-[96px] lg:pt-0 pb-12 lg:pb-16 relative overflow-x-hidden">
            {/* Hero Section */}
            <PageSection backgroundColor="bg-gradient-to-br from-[#1a1f3a] via-[#252b4a] to-[#1a1f3a]">
                <div className="relative z-10">
                    {/* Animated background */}
                    <motion.div
                        animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.15, 0.25, 0.15]
                        }}
                        transition={{ duration: 8, repeat: Infinity }}
                        className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full blur-3xl z-0"
                    />
                    <motion.div
                        animate={{
                            scale: [1.2, 1, 1.2],
                            opacity: [0.1, 0.2, 0.1]
                        }}
                        transition={{ duration: 10, repeat: Infinity, delay: 1 }}
                        className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-full blur-3xl z-0"
                    />

                    <div className="max-w-5xl mx-auto text-center relative z-10">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="inline-block mb-6"
                        >
                            <div className="px-6 py-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full border border-purple-500/30">
                                <span className="[font-family:'Poppins',Helvetica] text-purple-400 font-semibold text-sm flex items-center gap-2">
                                    <LayoutGrid className="w-4 h-4" />
                                    Custom Software Development
                                </span>
                            </div>
                        </motion.div>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="[font-family:'Poppins',Helvetica] font-bold text-white text-4xl lg:text-7xl mb-6"
                        >
                            Built for <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Your Business</span>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            className="[font-family:'Poppins',Helvetica] font-normal text-white/80 text-lg lg:text-xl max-w-3xl mx-auto"
                        >
                            Tailored software solutions designed specifically for your unique business requirements and processes
                        </motion.p>
                    </div>
                </div>
            </PageSection>

            {/* Solution Types */}
            <PageSection backgroundColor="bg-white">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-3xl lg:text-5xl mb-6"
                    >
                        Custom Software Solutions
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="[font-family:'Poppins',Helvetica] font-normal text-gray-600 text-lg max-w-3xl mx-auto"
                    >
                        Tailored solutions for every business need
                    </motion.p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto mb-16">
                    {solutionTypes.map((type, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.15 }}
                            whileHover={{ y: -10, scale: 1.02 }}
                            className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 border-2 border-gray-100 hover:border-purple-200 transition-all shadow-lg hover:shadow-2xl"
                        >
                            <motion.div
                                whileHover={{ rotate: 360, scale: 1.2 }}
                                transition={{ duration: 0.6 }}
                                className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${type.color} flex items-center justify-center mb-6`}
                            >
                                <type.icon className="w-8 h-8 text-white" />
                            </motion.div>
                            <h3 className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-2xl mb-3">{type.title}</h3>
                            <p className="[font-family:'Poppins',Helvetica] text-gray-600 mb-4">{type.description}</p>
                            <div className="flex flex-wrap gap-2">
                                {type.features.map((feat, idx) => (
                                    <span key={idx} className="px-3 py-1 bg-purple-50 text-purple-700 rounded-full text-xs font-medium border border-purple-100">
                                        {feat}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </PageSection>

            {/* Industries We Serve */}
            <PageSection backgroundColor="bg-gradient-to-br from-[#1a1f3a] via-[#252b4a] to-[#1a1f3a]">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="[font-family:'Poppins',Helvetica] font-bold text-white text-3xl lg:text-5xl mb-6"
                    >
                        Industries We Serve
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="[font-family:'Poppins',Helvetica] font-normal text-white/80 text-lg max-w-3xl mx-auto"
                    >
                        Domain expertise across multiple sectors
                    </motion.p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {industries.map((ind, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, type: "spring" }}
                            whileHover={{ y: -10, scale: 1.05 }}
                            className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 relative overflow-hidden group"
                        >
                            <motion.div
                                className="absolute -right-10 -top-10 w-32 h-32 bg-white/10 rounded-full"
                                animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
                                transition={{ duration: 4, repeat: Infinity }}
                            />
                            <div className="text-5xl mb-4 relative z-10">{ind.icon}</div>
                            <h3 className="[font-family:'Poppins',Helvetica] font-bold text-white text-xl mb-3 relative z-10">{ind.name}</h3>
                            <p className="[font-family:'Poppins',Helvetica] text-white/80 relative z-10">{ind.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </PageSection>

            {/* Development Process */}
            <PageSection backgroundColor="bg-white">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-3xl lg:text-5xl mb-6"
                    >
                        Development Process
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="[font-family:'Poppins',Helvetica] font-normal text-gray-600 text-lg max-w-3xl mx-auto"
                    >
                        Structured approach from concept to deployment
                    </motion.p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                    {developmentProcess.map((proc, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border-2 border-gray-100 hover:border-purple-200 transition-all shadow-lg hover:shadow-xl"
                        >
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center text-white font-bold text-lg">
                                    {proc.step}
                                </div>
                                <proc.icon className="w-8 h-8 text-purple-600" />
                            </div>
                            <h3 className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-lg mb-2">{proc.title}</h3>
                            <p className="[font-family:'Poppins',Helvetica] text-gray-600 text-sm">{proc.desc}</p>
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
                        Technologies We Use
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="[font-family:'Poppins',Helvetica] font-normal text-gray-600 text-lg max-w-3xl mx-auto"
                    >
                        Modern technology stack for robust solutions
                    </motion.p>
                </div>
                <div className="flex flex-wrap justify-center gap-4 max-w-5xl mx-auto">
                    {tech.map((t, i) => (
                        <motion.span
                            key={i}
                            initial={{ opacity: 0, scale: 0 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.05, type: "spring" }}
                            whileHover={{ scale: 1.15, y: -5 }}
                            className="px-6 py-3 bg-white rounded-xl font-semibold text-gray-700 border-2 border-purple-200 hover:border-purple-400 hover:shadow-lg transition-all shadow-md"
                        >
                            {t}
                        </motion.span>
                    ))}
                </div>
            </PageSection>

            {/* Benefits */}
            <PageSection backgroundColor="bg-gradient-to-br from-[#1a1f3a] via-[#252b4a] to-[#1a1f3a]">
                <div className="max-w-5xl mx-auto relative">
                    <motion.h2
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="[font-family:'Poppins',Helvetica] font-bold text-white text-3xl lg:text-5xl text-center mb-12"
                    >
                        Why Choose Custom Software?
                    </motion.h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {benefits.map((b, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.05 }}
                                className="flex items-center gap-3 bg-white/5 backdrop-blur-sm p-4 rounded-lg border border-white/10"
                            >
                                <motion.div whileHover={{ scale: 1.3, rotate: 360 }} transition={{ duration: 0.4 }}>
                                    <CheckCircle className="w-6 h-6 text-purple-400" />
                                </motion.div>
                                <p className="text-white/90 text-lg">{b}</p>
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
                        className="absolute -top-20 -left-20 w-40 h-40 bg-purple-500/30 rounded-full blur-2xl"
                    />
                    <motion.h2
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="[font-family:'Poppins',Helvetica] font-bold text-white text-3xl lg:text-5xl mb-6 relative z-10"
                    >
                        Ready to Build Your Custom Solution?
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="[font-family:'Poppins',Helvetica] font-normal text-white/90 text-lg lg:text-xl mb-10 relative z-10"
                    >
                        Let's create software that perfectly fits your business needs
                    </motion.p>
                    <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                        <Button className="rounded-xl bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white [font-family:'Poppins',Helvetica] font-bold text-lg px-12 py-6 shadow-2xl transition-all relative z-10">
                            Get Started <ArrowRightIcon className="ml-2" />
                        </Button>
                    </motion.div>
                </div>
            </PageSection>
        </main>
    );
};
