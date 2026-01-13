import { PageSection } from "../../components/shared/PageSection";
import { Button } from "../../components/ui/button";
import { ArrowRightIcon, Cloud, Server, Database, Shield, Zap, TrendingUp, CheckCircle, Layers, Boxes, Container, Network, Lock, Activity } from "lucide-react";
import { motion } from "motion/react";

const cloudTypes = [
    { 
        icon: Layers, 
        title: "Infrastructure as a Service (IaaS)", 
        description: "Virtual machines, storage, and networking on demand",
        features: ["Compute Instances", "Block Storage", "Virtual Networks", "Load Balancers"],
        color: "from-blue-500 to-cyan-500"
    },
    { 
        icon: Boxes, 
        title: "Platform as a Service (PaaS)", 
        description: "Fully managed platforms for application development",
        features: ["App Services", "Database Services", "Container Platforms", "Serverless Functions"],
        color: "from-purple-500 to-pink-500"
    },
    { 
        icon: Container, 
        title: "Software as a Service (SaaS)", 
        description: "Ready-to-use cloud-based software solutions",
        features: ["Email & Collaboration", "CRM Solutions", "Business Analytics", "Development Tools"],
        color: "from-green-500 to-emerald-500"
    },
    { 
        icon: Zap, 
        title: "Serverless Computing", 
        description: "Event-driven computing without server management",
        features: ["Lambda Functions", "Event Processing", "Auto-scaling", "Pay-per-use"],
        color: "from-orange-500 to-red-500"
    }
];

const platforms = [
    { 
        name: "Amazon Web Services", 
        icon: Cloud, 
        desc: "Complete AWS cloud solutions with 200+ services", 
        color: "from-orange-500 to-yellow-500",
        features: ["EC2", "S3", "Lambda", "RDS", "CloudFront"]
    },
    { 
        name: "Microsoft Azure", 
        icon: Server, 
        desc: "Enterprise Azure infrastructure and hybrid solutions", 
        color: "from-blue-600 to-cyan-500",
        features: ["App Service", "Cosmos DB", "Azure Functions", "AKS", "CDN"]
    },
    { 
        name: "Google Cloud Platform", 
        icon: Database, 
        desc: "Advanced GCP deployment with AI/ML capabilities", 
        color: "from-red-500 to-pink-500",
        features: ["Compute Engine", "Cloud Storage", "Cloud Functions", "BigQuery", "Kubernetes"]
    }
];

const services = [
    { icon: Cloud, title: "Cloud Migration", desc: "Seamless migration from on-premise to cloud with zero downtime", color: "from-blue-500 to-indigo-600" },
    { icon: Server, title: "Infrastructure Setup", desc: "Scalable and secure cloud architecture design", color: "from-purple-500 to-pink-600" },
    { icon: Database, title: "Database Management", desc: "Managed databases with automatic backups and scaling", color: "from-green-500 to-emerald-600" },
    { icon: Shield, title: "Security & Compliance", desc: "Enterprise-grade security, encryption, and compliance (GDPR, HIPAA)", color: "from-red-500 to-orange-600" },
    { icon: Zap, title: "Performance Optimization", desc: "Cost-effective high-performance solutions with CDN", color: "from-yellow-500 to-orange-500" },
    { icon: TrendingUp, title: "Monitoring & Support", desc: "24/7 monitoring, alerting, and technical support", color: "from-cyan-500 to-blue-600" }
];

const migrationProcess = [
    { step: 1, title: "Assessment & Planning", desc: "Analyze current infrastructure and define migration strategy", icon: Activity },
    { step: 2, title: "Architecture Design", desc: "Design scalable, secure cloud architecture", icon: Network },
    { step: 3, title: "Security Setup", desc: "Configure security, compliance, and access controls", icon: Lock },
    { step: 4, title: "Migration Execution", desc: "Move applications and data to the cloud", icon: Cloud },
    { step: 5, title: "Testing & Validation", desc: "Comprehensive testing and performance validation", icon: CheckCircle },
    { step: 6, title: "Optimization & Support", desc: "Ongoing monitoring, optimization, and support", icon: TrendingUp }
];

const benefits = [
    "99.9% uptime SLA guarantee",
    "Cost optimization strategies",
    "Automated scaling and load balancing",
    "Disaster recovery planning",
    "Multi-region deployment support",
    "DevOps automation (CI/CD)",
    "AWS/Azure/GCP certified architects",
    "Comprehensive documentation & training"
];

const tech = [
    "AWS ☁️", "Azure ⚡", "Google Cloud 🌐", "Terraform 🏗️", "Kubernetes ☸️",
    "Docker 🐳", "Jenkins 🔧", "Ansible 🤖", "Prometheus 📊", "CloudFormation 📝"
];

export const CloudSolutions = () => {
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
                        className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[#6a5acd] to-[#00d4ff] rounded-full blur-3xl z-0"
                    />
                    <motion.div
                        animate={{
                            scale: [1.2, 1, 1.2],
                            opacity: [0.1, 0.2, 0.1]
                        }}
                        transition={{ duration: 10, repeat: Infinity, delay: 1 }}
                        className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-br from-[#00d4ff] to-[#6a5acd] rounded-full blur-3xl z-0"
                    />

                    <div className="max-w-5xl mx-auto text-center relative z-10">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="inline-block mb-6"
                        >
                            <div className="px-6 py-2 bg-gradient-to-r from-[#6a5acd]/20 to-[#00d4ff]/20 rounded-full border border-[#6a5acd]/30">
                                <span className="[font-family:'Poppins',Helvetica] text-[#00d4ff] font-semibold text-sm flex items-center gap-2">
                                    ☁️ Cloud Solutions
                                </span>
                            </div>
                        </motion.div>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="[font-family:'Poppins',Helvetica] font-bold text-white text-4xl lg:text-7xl mb-6"
                        >
                            Scale with <span className="bg-gradient-to-r from-[#00d4ff] to-[#6a5acd] bg-clip-text text-transparent">Cloud Infrastructure</span>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            className="[font-family:'Poppins',Helvetica] font-normal text-white/80 text-lg lg:text-xl max-w-3xl mx-auto"
                        >
                            Secure, reliable, and cost-effective cloud infrastructure on AWS, Azure, and Google Cloud with 99.9% uptime SLA
                        </motion.p>
                    </div>
                </div>
            </PageSection>

            {/* Cloud Service Types */}
            <PageSection backgroundColor="bg-white">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-3xl lg:text-5xl mb-6"
                    >
                        Cloud Service Models
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="[font-family:'Poppins',Helvetica] font-normal text-gray-600 text-lg max-w-3xl mx-auto"
                    >
                        Choose the right cloud service model for your business needs
                    </motion.p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                    {cloudTypes.map((type, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.15 }}
                            whileHover={{ y: -10, scale: 1.02 }}
                            className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 border-2 border-gray-100 hover:border-blue-200 transition-all shadow-lg hover:shadow-2xl"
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
                                    <span key={idx} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium border border-blue-100">
                                        {feat}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </PageSection>

            {/* Cloud Platforms */}
            <PageSection backgroundColor="bg-gradient-to-br from-[#1a1f3a] via-[#252b4a] to-[#1a1f3a]">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="[font-family:'Poppins',Helvetica] font-bold text-white text-3xl lg:text-5xl mb-6"
                    >
                        Cloud Platforms We Support
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="[font-family:'Poppins',Helvetica] font-normal text-white/80 text-lg max-w-3xl mx-auto"
                    >
                        Expert solutions across major cloud providers
                    </motion.p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {platforms.map((platform, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2 }}
                            whileHover={{ y: -10, scale: 1.05 }}
                            className="bg-white/10 backdrop-blur-lg rounded-3xl p-10 border border-white/20 relative overflow-hidden group"
                        >
                            <motion.div
                                className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full"
                                animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
                                transition={{ duration: 4, repeat: Infinity }}
                            />
                            <motion.div
                                whileHover={{ rotate: 360, scale: 1.2 }}
                                transition={{ duration: 0.6 }}
                                className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${platform.color} flex items-center justify-center mb-6 relative z-10`}
                            >
                                <platform.icon className="w-10 h-10 text-white" />
                            </motion.div>
                            <h3 className="[font-family:'Poppins',Helvetica] font-bold text-white text-2xl mb-3 relative z-10">{platform.name}</h3>
                            <p className="[font-family:'Poppins',Helvetica] text-white/80 mb-4 relative z-10">{platform.desc}</p>
                            <div className="flex flex-wrap gap-2 relative z-10">
                                {platform.features.map((feat, idx) => (
                                    <span key={idx} className="px-3 py-1 bg-white/10 text-white/80 rounded-full text-xs border border-white/20">
                                        {feat}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </PageSection>

            {/* Our Services */}
            <PageSection backgroundColor="bg-white">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-3xl lg:text-5xl mb-6"
                    >
                        Comprehensive Cloud Services
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="[font-family:'Poppins',Helvetica] font-normal text-gray-600 text-lg max-w-3xl mx-auto"
                    >
                        End-to-end cloud solutions for modern businesses
                    </motion.p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                    {services.map((s, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            whileHover={{ y: -10, scale: 1.03 }}
                            className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 border-2 border-gray-100 hover:border-blue-200 transition-all shadow-lg hover:shadow-2xl"
                        >
                            <motion.div
                                whileHover={{ scale: 1.1, rotate: 360 }}
                                transition={{ duration: 0.5 }}
                                className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${s.color} flex items-center justify-center mb-6 shadow-xl`}
                            >
                                <s.icon className="w-10 h-10 text-white" />
                            </motion.div>
                            <h3 className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-xl mb-3">{s.title}</h3>
                            <p className="[font-family:'Poppins',Helvetica] text-gray-600">{s.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </PageSection>

            {/* Migration Process */}
            <PageSection backgroundColor="bg-gradient-to-br from-[#1a1f3a] via-[#252b4a] to-[#1a1f3a]">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="[font-family:'Poppins',Helvetica] font-bold text-white text-3xl lg:text-5xl mb-6"
                    >
                        Cloud Migration Process
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="[font-family:'Poppins',Helvetica] font-normal text-white/80 text-lg max-w-3xl mx-auto"
                    >
                        Structured approach to seamless cloud migration
                    </motion.p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                    {migrationProcess.map((proc, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 relative"
                        >
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#00d4ff] to-[#6a5acd] flex items-center justify-center text-white font-bold text-lg">
                                    {proc.step}
                                </div>
                                <proc.icon className="w-8 h-8 text-[#00d4ff]" />
                            </div>
                            <h3 className="[font-family:'Poppins',Helvetica] font-bold text-white text-lg mb-2">{proc.title}</h3>
                            <p className="[font-family:'Poppins',Helvetica] text-white/70 text-sm">{proc.desc}</p>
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
                        Cloud Technologies
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="[font-family:'Poppins',Helvetica] font-normal text-gray-600 text-lg max-w-3xl mx-auto"
                    >
                        Modern tools and platforms we utilize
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
                            className="px-6 py-3 bg-white rounded-xl font-semibold text-gray-700 border-2 border-blue-200 hover:border-blue-400 hover:shadow-lg transition-all shadow-md"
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
                        Why Choose Us?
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
                                    <CheckCircle className="w-6 h-6 text-[#00d4ff]" />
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
                        className="absolute -top-20 -left-20 w-40 h-40 bg-[#00d4ff]/30 rounded-full blur-2xl"
                    />
                    <motion.h2
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="[font-family:'Poppins',Helvetica] font-bold text-white text-3xl lg:text-5xl mb-6 relative z-10"
                    >
                        Ready to Move to the Cloud?
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="[font-family:'Poppins',Helvetica] font-normal text-white/90 text-lg lg:text-xl mb-10 relative z-10"
                    >
                        Transform your infrastructure with our cloud expertise
                    </motion.p>
                    <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                        <Button className="rounded-xl bg-gradient-to-r from-[#00d4ff] to-[#6a5acd] hover:from-[#00b4d8] hover:to-[#5a4abd] text-white [font-family:'Poppins',Helvetica] font-bold text-lg px-12 py-6 shadow-2xl transition-all relative z-10">
                            Get Started <ArrowRightIcon className="ml-2" />
                        </Button>
                    </motion.div>
                </div>
            </PageSection>
        </main>
    );
};
