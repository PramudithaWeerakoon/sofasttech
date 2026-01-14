import { PageSection } from "../../components/shared/PageSection";
import { Button } from "../../components/ui/button";
import { ArrowRightIcon, Github, ExternalLink, Code2, Sparkles, Layers, Zap, Award, TrendingUp, Users, Globe } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const categories = ["All", "Web Apps", "Mobile Apps", "Cloud Solutions", "AI/ML", "E-Commerce"];

const projects = [
    {
        id: 1,
        title: "HealthCare Portal",
        category: "Web Apps",
        description: "HIPAA-compliant patient management system with real-time analytics and telemedicine features",
        image: "/hero_images/healthcare.jpg",
        tags: ["React", "Node.js", "PostgreSQL", "AWS"],
        stats: { users: "50K+", uptime: "99.9%", rating: "4.9/5" },
        color: "from-blue-500 to-cyan-600",
        icon: "🏥"
    },
    {
        id: 2,
        title: "FinTech Mobile App",
        category: "Mobile Apps",
        description: "Secure digital banking application with biometric authentication and real-time transactions",
        image: "/hero_images/fintech.jpg",
        tags: ["React Native", "Firebase", "Stripe", "Face ID"],
        stats: { users: "100K+", uptime: "99.95%", rating: "4.8/5" },
        color: "from-green-500 to-emerald-600",
        icon: "💰"
    },
    {
        id: 3,
        title: "E-Commerce Platform",
        category: "E-Commerce",
        description: "Scalable multi-vendor marketplace with AI-powered recommendations and inventory management",
        image: "/hero_images/ecommerce.jpg",
        tags: ["Next.js", "MongoDB", "Stripe", "Redis"],
        stats: { users: "200K+", uptime: "99.8%", rating: "4.7/5" },
        color: "from-purple-500 to-pink-600",
        icon: "🛒"
    },
    {
        id: 4,
        title: "AI Content Generator",
        category: "AI/ML",
        description: "Advanced AI-powered content creation platform with natural language processing",
        image: "/hero_images/ai.jpg",
        tags: ["Python", "TensorFlow", "FastAPI", "OpenAI"],
        stats: { users: "30K+", uptime: "99.7%", rating: "4.9/5" },
        color: "from-indigo-500 to-purple-600",
        icon: "🤖"
    },
    {
        id: 5,
        title: "Cloud Infrastructure",
        category: "Cloud Solutions",
        description: "Multi-cloud deployment platform with automated scaling and monitoring",
        image: "/hero_images/cloud.jpg",
        tags: ["Kubernetes", "Docker", "AWS", "Terraform"],
        stats: { users: "500+", uptime: "99.99%", rating: "5.0/5" },
        color: "from-cyan-500 to-blue-600",
        icon: "☁️"
    },
    {
        id: 6,
        title: "EdTech Learning Platform",
        category: "Web Apps",
        description: "Interactive online learning platform with live classes, assessments, and progress tracking",
        image: "/hero_images/education.jpg",
        tags: ["React", "WebRTC", "Node.js", "MongoDB"],
        stats: { users: "75K+", uptime: "99.6%", rating: "4.8/5" },
        color: "from-orange-500 to-red-600",
        icon: "📚"
    }
];

const achievements = [
    { icon: Award, value: "50+", label: "Projects Delivered", color: "from-blue-500 to-cyan-500" },
    { icon: Users, value: "100K+", label: "Active Users", color: "from-purple-500 to-pink-500" },
    { icon: TrendingUp, value: "99.8%", label: "Client Satisfaction", color: "from-green-500 to-emerald-500" },
    { icon: Globe, value: "25+", label: "Countries Served", color: "from-orange-500 to-red-500" }
];

const technologies = [
    { name: "React", icon: "⚛️", color: "from-blue-400 to-cyan-400" },
    { name: "Node.js", icon: "🟢", color: "from-green-400 to-emerald-400" },
    { name: "Python", icon: "🐍", color: "from-yellow-400 to-orange-400" },
    { name: "AWS", icon: "☁️", color: "from-orange-400 to-yellow-400" },
    { name: "MongoDB", icon: "🍃", color: "from-green-400 to-teal-400" },
    { name: "Docker", icon: "🐳", color: "from-blue-400 to-indigo-400" },
    { name: "TypeScript", icon: "📘", color: "from-blue-400 to-violet-400" },
    { name: "PostgreSQL", icon: "🐘", color: "from-blue-400 to-cyan-400" }
];

export const Projects = () => {
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [hoveredProject, setHoveredProject] = useState<number | null>(null);

    const filteredProjects = selectedCategory === "All" 
        ? projects 
        : projects.filter(p => p.category === selectedCategory);

    return (
        <main className="pt-[96px] lg:pt-0 pb-12 relative overflow-x-hidden">
            {/* Hero Section */}
            <PageSection className="bg-gradient-to-br from-[#1a1f3a] via-[#252b4a] to-[#1a1f3a] relative overflow-hidden">
                {/* Animated background */}
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.15, 0.25, 0.15]
                    }}
                    transition={{ duration: 8, repeat: Infinity }}
                    className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full blur-3xl z-0"
                />
                <motion.div
                    animate={{
                        scale: [1.2, 1, 1.2],
                        opacity: [0.1, 0.2, 0.1]
                    }}
                    transition={{ duration: 10, repeat: Infinity, delay: 1 }}
                    className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full blur-3xl z-0"
                />

                <div className="max-w-6xl mx-auto text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6 }}
                        className="inline-block mb-6"
                    >
                        <div className="px-6 py-2 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border-2 border-cyan-500/30 rounded-full">
                            <span className="[font-family:'Poppins',Helvetica] text-cyan-400 font-semibold text-sm flex items-center gap-2">
                                <Sparkles className="w-4 h-4" />
                                ✨ Our Portfolio
                            </span>
                        </div>
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="[font-family:'Poppins',Helvetica] font-bold text-white text-5xl lg:text-7xl mb-6"
                    >
                        Transforming Ideas into
                        <span className="block mt-2 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                            Digital Excellence
                        </span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="[font-family:'Poppins',Helvetica] font-normal text-white/90 text-xl lg:text-2xl max-w-4xl mx-auto leading-relaxed"
                    >
                        Explore our portfolio of cutting-edge solutions that drive business growth and innovation
                    </motion.p>
                </div>

                {/* Floating particles */}
                {[...Array(20)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-cyan-400 rounded-full"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                        }}
                        animate={{
                            y: [0, -30, 0],
                            opacity: [0, 1, 0],
                        }}
                        transition={{
                            duration: 3 + Math.random() * 2,
                            repeat: Infinity,
                            delay: Math.random() * 2,
                        }}
                    />
                ))}
            </PageSection>

            {/* Achievements Section */}
            <PageSection backgroundColor="bg-white" className="py-16 lg:py-20">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
                    {achievements.map((achievement, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -10, scale: 1.02 }}
                            className="bg-white rounded-2xl p-8 border-2 border-gray-100 hover:border-cyan-400/50 hover:shadow-2xl hover:shadow-cyan-500/20 transition-all text-center"
                        >
                            <motion.div
                                whileHover={{ rotate: 360, scale: 1.2 }}
                                transition={{ duration: 0.6 }}
                                className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${achievement.color} mb-4`}
                            >
                                <achievement.icon className="w-8 h-8 text-white" />
                            </motion.div>
                            <h3 className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-4xl mb-2">
                                {achievement.value}
                            </h3>
                            <p className="[font-family:'Poppins',Helvetica] font-normal text-gray-600 text-sm">
                                {achievement.label}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </PageSection>

            {/* Projects Section */}
            <PageSection backgroundColor="bg-white" className="py-16 lg:py-20">
                <div className="max-w-7xl mx-auto">
                    {/* Category Filter */}
                    <div className="text-center mb-16">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="inline-block px-6 py-2 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border-2 border-purple-500/30 rounded-full mb-6"
                        >
                            <p className="[font-family:'Poppins',Helvetica] font-semibold text-purple-600 text-base tracking-wide uppercase">
                                💼 Featured Projects
                            </p>
                        </motion.div>
                        <motion.h2
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-4xl lg:text-6xl mb-8"
                        >
                            Innovation in Action
                        </motion.h2>

                        {/* Category Pills */}
                        <div className="flex flex-wrap justify-center gap-3 mb-12">
                            {categories.map((category, index) => (
                                <motion.button
                                    key={category}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => setSelectedCategory(category)}
                                    className={`px-6 py-3 rounded-full [font-family:'Poppins',Helvetica] font-semibold transition-all ${
                                        selectedCategory === category
                                            ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/50"
                                            : "bg-white text-gray-700 border-2 border-gray-200 hover:border-cyan-400"
                                    }`}
                                >
                                    {category}
                                </motion.button>
                            ))}
                        </div>
                    </div>

                    {/* Projects Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredProjects.map((project, index) => (
                            <motion.div
                                key={project.id}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                onMouseEnter={() => setHoveredProject(project.id)}
                                onMouseLeave={() => setHoveredProject(null)}
                                className="group relative"
                            >
                                <motion.div
                                    whileHover={{ y: -10 }}
                                    className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border-2 border-gray-100 hover:border-cyan-400/50"
                                >
                                    {/* Project Image */}
                                    <div className="relative h-64 overflow-hidden bg-gradient-to-br from-gray-200 to-gray-300">
                                        <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-90`} />
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <span className="text-8xl">{project.icon}</span>
                                        </div>
                                        
                                        {/* Overlay on hover */}
                                        <motion.div
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: hoveredProject === project.id ? 1 : 0 }}
                                            className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center gap-4"
                                        >
                                            <Button className="bg-white text-gray-900 hover:bg-gray-100">
                                                <ExternalLink className="w-4 h-4 mr-2" />
                                                View Demo
                                            </Button>
                                            <Button variant="outline" className="border-white text-white hover:bg-white hover:text-gray-900">
                                                <Github className="w-4 h-4 mr-2" />
                                                Code
                                            </Button>
                                        </motion.div>
                                    </div>

                                    {/* Project Info */}
                                    <div className="p-6">
                                        <div className="flex items-center justify-between mb-3">
                                            <span className={`px-3 py-1 text-xs font-semibold rounded-full bg-gradient-to-r ${project.color} text-white`}>
                                                {project.category}
                                            </span>
                                            <Zap className="w-5 h-5 text-yellow-500" />
                                        </div>

                                        <h3 className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-xl mb-3">
                                            {project.title}
                                        </h3>
                                        <p className="[font-family:'Poppins',Helvetica] font-normal text-gray-600 text-sm mb-4 line-clamp-2">
                                            {project.description}
                                        </p>

                                        {/* Tech Tags */}
                                        <div className="flex flex-wrap gap-2 mb-4">
                                            {project.tags.map((tag, i) => (
                                                <span
                                                    key={i}
                                                    className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full"
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>

                                        {/* Stats */}
                                        <div className="grid grid-cols-3 gap-3 pt-4 border-t border-gray-200">
                                            <div className="text-center">
                                                <p className="[font-family:'Poppins',Helvetica] font-bold text-cyan-600 text-sm">
                                                    {project.stats.users}
                                                </p>
                                                <p className="[font-family:'Poppins',Helvetica] text-gray-500 text-xs">Users</p>
                                            </div>
                                            <div className="text-center">
                                                <p className="[font-family:'Poppins',Helvetica] font-bold text-green-600 text-sm">
                                                    {project.stats.uptime}
                                                </p>
                                                <p className="[font-family:'Poppins',Helvetica] text-gray-500 text-xs">Uptime</p>
                                            </div>
                                            <div className="text-center">
                                                <p className="[font-family:'Poppins',Helvetica] font-bold text-yellow-600 text-sm">
                                                    {project.stats.rating}
                                                </p>
                                                <p className="[font-family:'Poppins',Helvetica] text-gray-500 text-xs">Rating</p>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </PageSection>

            {/* Technologies Section */}
            <PageSection className="bg-gradient-to-br from-[#1a1f3a] via-[#252b4a] to-[#1a1f3a]">
                <div className="max-w-7xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-block px-6 py-2 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border-2 border-cyan-500/30 rounded-full mb-6"
                    >
                        <p className="[font-family:'Poppins',Helvetica] font-semibold text-cyan-400 text-base tracking-wide uppercase">
                            <Code2 className="w-4 h-4 inline mr-2" />
                            Technologies We Use
                        </p>
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="[font-family:'Poppins',Helvetica] font-bold text-white text-4xl lg:text-6xl mb-6"
                    >
                        Powered by Modern Stack
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="[font-family:'Poppins',Helvetica] font-normal text-white/90 text-lg mb-12 max-w-3xl mx-auto"
                    >
                        We leverage cutting-edge technologies to build scalable, secure, and high-performance applications
                    </motion.p>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {technologies.map((tech, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ y: -10, scale: 1.05 }}
                                className="bg-gradient-to-br from-gray-900/50 to-gray-800/50 backdrop-blur-lg rounded-xl p-6 border-2 border-cyan-500/30 hover:border-cyan-400/50 transition-all"
                            >
                                <motion.div
                                    whileHover={{ rotate: 360, scale: 1.2 }}
                                    transition={{ duration: 0.6 }}
                                    className="text-6xl mb-3"
                                >
                                    {tech.icon}
                                </motion.div>
                                <p className={`[font-family:'Poppins',Helvetica] font-bold text-lg bg-gradient-to-r ${tech.color} bg-clip-text text-transparent`}>
                                    {tech.name}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </PageSection>

            {/* CTA Section */}
            <PageSection backgroundColor="bg-white" className="py-16 lg:py-20">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-5xl mx-auto text-center bg-gradient-to-br from-cyan-500 via-blue-600 to-purple-600 rounded-3xl p-12 lg:p-16 shadow-2xl relative overflow-hidden"
                >
                    {/* Animated background elements */}
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"
                    />
                    <motion.div
                        animate={{ rotate: -360 }}
                        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                        className="absolute bottom-0 left-0 w-64 h-64 bg-purple-400/20 rounded-full blur-3xl"
                    />

                    <div className="relative z-10">
                        <motion.div
                            initial={{ scale: 0 }}
                            whileInView={{ scale: 1 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center gap-2 px-6 py-2 bg-white/20 backdrop-blur-sm rounded-full mb-6"
                        >
                            <Sparkles className="w-5 h-5 text-yellow-300" />
                            <span className="[font-family:'Poppins',Helvetica] text-white font-semibold">
                                Start Your Project Today
                            </span>
                        </motion.div>
                        <h2 className="[font-family:'Poppins',Helvetica] font-bold text-white text-4xl lg:text-5xl mb-6">
                            Ready to Build Something Amazing?
                        </h2>
                        <p className="[font-family:'Poppins',Helvetica] font-normal text-white/90 text-lg mb-8 max-w-3xl mx-auto">
                            Let's transform your vision into reality with our expert development team
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <Button className="[font-family:'Poppins',Helvetica] bg-white text-blue-600 hover:bg-gray-100 font-bold text-lg px-8 py-6 rounded-xl shadow-xl">
                                    Get Started
                                    <ArrowRightIcon className="ml-2 w-5 h-5" />
                                </Button>
                            </motion.div>
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <Button className="[font-family:'Poppins',Helvetica] bg-transparent border-2 border-white text-white hover:bg-white hover:text-blue-600 font-bold text-lg px-8 py-6 rounded-xl shadow-xl">
                                    View All Projects
                                    <Layers className="ml-2 w-5 h-5" />
                                </Button>
                            </motion.div>
                        </div>
                    </div>
                </motion.div>
            </PageSection>
        </main>
    );
};
