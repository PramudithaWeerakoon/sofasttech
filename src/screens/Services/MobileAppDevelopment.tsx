import { Hero } from "../../components/shared/Hero";
import { PageSection } from "../../components/shared/PageSection";
import { Button } from "../../components/ui/button";
import { ArrowRightIcon, Smartphone, Apple, Chrome, Code2, Zap, Users, CheckCircle } from "lucide-react";
import { motion } from "motion/react";

const platforms = [
    { name: "iOS Development", icon: Apple, desc: "Native iOS apps with Swift and SwiftUI", color: "from-gray-800 to-black" },
    { name: "Android Development", icon: Chrome, desc: "Native Android apps with Kotlin and Jetpack", color: "from-green-500 to-emerald-600" },
    { name: "Cross-Platform", icon: Smartphone, desc: "React Native and Flutter apps", color: "from-blue-500 to-purple-600" }
];

const features = [
    { icon: Smartphone, title: "Native Performance", description: "Apps optimized for each platform's best performance", color: "from-indigo-500 to-purple-600" },
    { icon: Code2, title: "Clean Architecture", description: "Maintainable code with MVVM and Clean Architecture patterns", color: "from-cyan-500 to-blue-600" },
    { icon: Zap, title: "Offline Capability", description: "Work seamlessly even without internet connection", color: "from-yellow-500 to-orange-600" },
    { icon: Users, title: "Intuitive UX", description: "User-friendly interfaces following platform guidelines", color: "from-pink-500 to-rose-600" }
];

const tech = ["React Native", "Flutter", "Swift", "Kotlin", "Firebase", "REST APIs"];
const benefits = [
    "4.8+ average app store rating",
    "Proven track record with 100+ apps",
    "Post-launch support included",
    "App Store submission assistance"
];

export const MobileAppDevelopment = () => {
    return (
        <main className="pt-[92px] relative overflow-hidden">
            {/* Animated Background */}
            <div className="fixed inset-0 pointer-events-none">
                <motion.div
                    animate={{
                        rotate: [0, 360],
                        scale: [1, 1.3, 1],
                    }}
                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                    className="absolute top-20 right-10 w-96 h-96 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full blur-3xl"
                />
                <motion.div
                    animate={{
                        rotate: [360, 0],
                        scale: [1.2, 1, 1.2],
                    }}
                    transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                    className="absolute bottom-40 left-20 w-[500px] h-[500px] bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-full blur-3xl"
                />
            </div>

            <Hero subtitle="Services" title="Mobile App Development" description="Create engaging mobile experiences that delight users and drive business growth on iOS and Android." />

            <PageSection backgroundColor="bg-white">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="[font-family:'Poppins',Helvetica] font-bold text-[#16205e] text-3xl lg:text-5xl mb-6"
                    >
                        Our Platforms
                    </motion.h2>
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
                            className={`bg-gradient-to-br ${platform.color} rounded-3xl p-10 shadow-2xl text-white relative overflow-hidden group`}
                        >
                            <motion.div
                                className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full"
                                animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
                                transition={{ duration: 4, repeat: Infinity }}
                            />
                            <motion.div
                                whileHover={{ rotate: 360, scale: 1.2 }}
                                transition={{ duration: 0.6 }}
                            >
                                <platform.icon className="w-20 h-20 mb-6 relative z-10" />
                            </motion.div>
                            <h3 className="[font-family:'Poppins',Helvetica] font-bold text-2xl mb-3 relative z-10">{platform.name}</h3>
                            <p className="[font-family:'Poppins',Helvetica] opacity-90 relative z-10">{platform.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </PageSection>

            <PageSection backgroundColor="bg-gradient-to-br from-gray-50 to-white">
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
                                className={`w-24 h-24 mx-auto rounded-full bg-gradient-to-br ${f.color} flex items-center justify-center mb-6 shadow-xl`}
                            >
                                <f.icon className="w-12 h-12 text-white" />
                            </motion.div>
                            <h3 className="[font-family:'Poppins',Helvetica] font-bold text-[#16205e] text-lg mb-2">{f.title}</h3>
                            <p className="[font-family:'Poppins',Helvetica] text-[#16205e]/70 text-sm">{f.description}</p>
                        </motion.div>
                    ))}
                </div>
            </PageSection>

            <PageSection backgroundColor="bg-gradient-to-br from-[#16205e] to-[#001c83]">
                <div className="max-w-5xl mx-auto relative">
                    <motion.div
                        animate={{ rotate: [0, 360] }}
                        transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
                        className="absolute -top-20 -right-20 w-60 h-60 border-4 border-[#ff9900]/20 rounded-full"
                    />
                    <motion.h2
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="[font-family:'Poppins',Helvetica] font-bold text-white text-3xl text-center mb-12"
                    >
                        Technologies
                    </motion.h2>
                    <div className="flex flex-wrap justify-center gap-4 mb-12">
                        {tech.map((t, i) => (
                            <motion.span
                                key={i}
                                initial={{ opacity: 0, scale: 0 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, type: "spring" }}
                                whileHover={{ scale: 1.2, rotate: 5 }}
                                className="px-8 py-4 bg-white/10 backdrop-blur-lg rounded-full font-semibold text-white border-2 border-white/20 hover:bg-white/20 transition-all"
                            >
                                {t}
                            </motion.span>
                        ))}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
                        {benefits.map((b, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="flex items-center gap-3 group"
                            >
                                <motion.div whileHover={{ scale: 1.3, rotate: 360 }} transition={{ duration: 0.4 }}>
                                    <CheckCircle className="w-7 h-7 text-[#f2cb00]" />
                                </motion.div>
                                <p className="text-white/90 text-lg">{b}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </PageSection>

            <PageSection backgroundColor="bg-gradient-to-r from-[#ff9900] to-[#f2cb00]">
                <div className="max-w-4xl mx-auto text-center relative">
                    {[...Array(3)].map((_, i) => (
                        <motion.div
                            key={i}
                            animate={{
                                scale: [1, 2, 1],
                                opacity: [0.1, 0.3, 0.1],
                                rotate: [0, 180, 360]
                            }}
                            transition={{ duration: 8 + i * 2, repeat: Infinity, delay: i * 2 }}
                            className="absolute w-32 h-32 bg-white rounded-full blur-2xl"
                            style={{ top: `${20 * i}%`, left: `${30 * i}%` }}
                        />
                    ))}
                    <motion.h2
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="font-bold text-white text-3xl lg:text-5xl mb-6 relative z-10"
                    >
                        Build Your Mobile App Today
                    </motion.h2>
                    <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                        <Button className="rounded-xl bg-white text-[#16205e] font-bold text-lg px-12 py-6 hover:scale-105 transition-all relative z-10 shadow-2xl">
                            Get Started <ArrowRightIcon className="ml-2" />
                        </Button>
                    </motion.div>
                </div>
            </PageSection>
        </main>
    );
};
