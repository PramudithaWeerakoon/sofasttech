import { PageSection } from "../../components/shared/PageSection";
import { Button } from "../../components/ui/button";
import { ArrowRightIcon, Apple, Code2, CheckCircle, Monitor, Cpu, Battery, Bell, Fingerprint, Share2, Smartphone } from "lucide-react";
import { motion } from "motion/react";

// Custom Android Icon Component
const AndroidIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.6 9.48l1.84-3.18c.16-.31.04-.69-.26-.85-.29-.15-.65-.06-.83.22l-1.88 3.24c-2.86-1.21-6.08-1.21-8.94 0L5.65 5.67c-.19-.28-.55-.37-.83-.22-.3.16-.42.54-.26.85l1.84 3.18C4.1 11.24 2.5 13.8 2.5 16.5h19c0-2.7-1.6-5.26-3.9-7.02zM7 14.5c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm10 0c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z"/>
    </svg>
);

const platforms = [
    { name: "iOS Development", icon: Apple, desc: "Native iOS apps with Swift and SwiftUI", color: "from-gray-800 to-black", features: ["App Store", "Swift", "SwiftUI"] },
    { name: "Android Development", icon: AndroidIcon, desc: "Native Android apps with Kotlin and Jetpack", color: "from-green-500 to-emerald-600", features: ["Play Store", "Kotlin", "Jetpack"] },
    { name: "Cross-Platform", icon: Code2, desc: "React Native and Flutter apps", color: "from-blue-500 to-purple-600", features: ["React Native", "Flutter", "Xamarin"] }
];

const appTypes = [
    {
        icon: Monitor,
        title: "Enterprise Apps",
        description: "Custom business solutions for internal operations and employee productivity",
        features: ["CRM Integration", "Workflow Automation", "Data Security"],
        color: "from-blue-500 to-cyan-500"
    },
    {
        icon: Smartphone,
        title: "Consumer Apps",
        description: "Engaging apps for direct customer interaction and service delivery",
        features: ["Social Features", "Push Notifications", "In-App Purchases"],
        color: "from-purple-500 to-pink-500"
    },
    {
        icon: Cpu,
        title: "IoT Apps",
        description: "Connect and control IoT devices with seamless mobile integration",
        features: ["Device Control", "Real-time Data", "Cloud Sync"],
        color: "from-green-500 to-emerald-500"
    },
    {
        icon: Battery,
        title: "Utility Apps",
        description: "Practical tools and utilities for everyday tasks and productivity",
        features: ["Offline Mode", "Widgets", "Background Tasks"],
        color: "from-orange-500 to-red-500"
    }
];

const features = [
    { icon: Fingerprint, title: "Biometric Auth", description: "Secure authentication with fingerprint and face recognition", color: "from-indigo-500 to-purple-600" },
    { icon: Code2, title: "Clean Code", description: "Maintainable architecture with MVVM and Clean patterns", color: "from-cyan-500 to-blue-600" },
    { icon: Bell, title: "Push Notifications", description: "Real-time engagement with targeted notifications", color: "from-yellow-500 to-orange-600" },
    { icon: Share2, title: "Social Integration", description: "Seamless sharing and social media connectivity", color: "from-pink-500 to-rose-600" }
];

const tech = ["React Native", "Flutter", "Swift", "Kotlin", "Firebase", "GraphQL", "Redux", "SQLite", "Push Notifications", "Analytics"];
const benefits = [
    "4.8+ average app store rating",
    "100+ apps published successfully",
    "Native performance guaranteed",
    "App Store & Play Store submission",
    "Post-launch support included",
    "Regular updates and maintenance",
    "Compliance with platform guidelines",
    "Analytics and monitoring setup"
];

export const MobileAppDevelopment = () => {
    return (
        <main className="bg-gradient-to-br from-[#1a1f3a] via-[#252b4a] to-[#1a1f3a] overflow-x-hidden">
            {/* Hero Section */}
            <section className="relative pt-[96px] lg:pt-6 pb-12 lg:pb-16 flex items-center justify-center overflow-hidden">
                {/* Animated background elements */}
                <div className="absolute inset-0 overflow-hidden z-0">
                    <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse" />
                    <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse delay-700" />
                </div>

                <div className="relative z-20 text-center px-8 max-w-5xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="inline-block mb-6"
                    >
                        <div className="px-6 py-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full border border-purple-500/30">
                            <span className="[font-family:'Poppins',Helvetica] text-purple-400 font-semibold text-sm">📱 Mobile Development</span>
                        </div>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="[font-family:'Poppins',Helvetica] font-bold text-white text-5xl lg:text-6xl mb-6 leading-tight"
                    >
                        Create Amazing
                        <br />
                        <span className="bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
                            Mobile Experiences
                        </span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="[font-family:'Poppins',Helvetica] font-normal text-white/80 text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed"
                    >
                        Build engaging iOS and Android apps that delight users and drive business growth with cutting-edge mobile technologies.
                    </motion.p>
                </div>
            </section>
            {/* App Types Section */}
            <PageSection backgroundColor="bg-white">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-3xl lg:text-5xl mb-6"
                    >
                        Types of Mobile Apps
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="[font-family:'Poppins',Helvetica] font-normal text-gray-600 text-lg max-w-3xl mx-auto"
                    >
                        Mobile solutions tailored for every industry and use case
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-7xl mx-auto">
                    {appTypes.map((type, index) => (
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
                                    <span key={idx} className="px-4 py-2 bg-gradient-to-r from-purple-50 to-pink-50 text-gray-700 rounded-full text-sm font-medium border border-purple-200">
                                        {feature}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </PageSection>

            {/* Platforms Section */}
            <PageSection backgroundColor="bg-gradient-to-br from-[#1a1f3a] via-[#252b4a] to-[#1a1f3a]">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="[font-family:'Poppins',Helvetica] font-bold text-white text-3xl lg:text-5xl mb-6"
                    >
                        Platforms We Support
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="[font-family:'Poppins',Helvetica] font-normal text-white/80 text-lg max-w-3xl mx-auto"
                    >
                        Native and cross-platform development for maximum reach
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

            {/* Features Grid */}
            <PageSection backgroundColor="bg-white">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-3xl lg:text-5xl mb-6"
                    >
                        Advanced Features
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="[font-family:'Poppins',Helvetica] font-normal text-gray-600 text-lg max-w-3xl mx-auto"
                    >
                        Modern capabilities that enhance user experience
                    </motion.p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
                    {features.map((f, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="text-center group"
                        >
                            <motion.div
                                whileHover={{ scale: 1.1, rotate: 360 }}
                                transition={{ duration: 0.5 }}
                                className={`w-24 h-24 mx-auto rounded-2xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-6 shadow-xl`}
                            >
                                <f.icon className="w-12 h-12 text-white" />
                            </motion.div>
                            <h3 className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-lg mb-2">{f.title}</h3>
                            <p className="[font-family:'Poppins',Helvetica] text-gray-600 text-sm">{f.description}</p>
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
                        Mobile Technologies
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="[font-family:'Poppins',Helvetica] font-normal text-gray-600 text-lg max-w-3xl mx-auto"
                    >
                        Modern frameworks and tools we use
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
                        Build Your Mobile App Today
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="[font-family:'Poppins',Helvetica] font-normal text-white/90 text-lg lg:text-xl mb-10 relative z-10"
                    >
                        Let's create an amazing mobile experience for your users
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
