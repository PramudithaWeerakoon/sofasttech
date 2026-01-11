import { PageSection } from "../../components/shared/PageSection";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Textarea } from "../../components/ui/textarea";
import { motion } from "motion/react";
import { Award, Users, TrendingUp, Globe, Zap, Shield, Rocket, CheckCircle, Star } from "lucide-react";

const stats = [
    { number: "150+", label: "Projects Completed", icon: Award },
    { number: "50+", label: "Happy Clients", icon: Users },
    { number: "50+", label: "Team Members", icon: TrendingUp },
    { number: "8+", label: "Years Experience", icon: Globe }
];

const milestones = [
    { year: "2017", title: "Company Founded", description: "Started our journey with a vision to transform businesses through technology", icon: Rocket },
    { year: "2019", title: "First 50 Clients", description: "Reached milestone of serving 50+ satisfied clients across multiple industries", icon: Users },
    { year: "2021", title: "Team Expansion", description: "Expanded our team to 50+ talented developers and designers", icon: TrendingUp },
    { year: "2023", title: "150+ Projects", description: "Successfully delivered over 150 projects with 95% client satisfaction rate", icon: Award },
    { year: "2024", title: "Cloud Excellence", description: "Became certified partners with AWS, Azure, and Google Cloud Platform", icon: Shield },
    { year: "2026", title: "Innovation Leader", description: "Leading the market with AI-powered solutions and cutting-edge technologies", icon: Star }
];

const technologies = [
    "React", "Node.js", "Python", "AWS", "Azure", "GCP",
    "TypeScript", "Next.js", "Vue.js", "Angular", "Flutter", "React Native"
];

const certifications = [
    { name: "ISO 9001:2015", desc: "Quality Management" },
    { name: "ISO 27001", desc: "Information Security" },
    { name: "AWS Partner", desc: "Advanced Tier" },
    { name: "Microsoft Gold", desc: "Cloud Platform" }
];

export const AboutUs = () => {
    return (
        <main className="bg-gradient-to-br from-[#1a1f3a] via-[#252b4a] to-[#1a1f3a] overflow-x-hidden">
            {/* Hero Section with Gradient */}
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
                            <span className="[font-family:'Poppins',Helvetica] text-cyan-400 font-semibold text-sm">🚀 Transforming Ideas into Reality</span>
                        </div>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="[font-family:'Poppins',Helvetica] font-bold text-white text-5xl lg:text-6xl mb-6 leading-tight"
                    >
                        Building Digital Excellence
                        <span className="block mt-2 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                            Since 2017
                        </span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="[font-family:'Poppins',Helvetica] font-normal text-white/80 text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed"
                    >
                        We're a passionate team of developers, designers, and innovators committed to delivering cutting-edge software solutions that drive business growth and digital transformation.
                    </motion.p>

                    {/* Quick Stats */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="mt-12 flex flex-wrap justify-center gap-8 lg:gap-12"
                    >
                        {stats.map((stat, index) => (
                            <div key={index} className="text-center">
                                <div className="[font-family:'Poppins',Helvetica] text-4xl lg:text-5xl font-bold text-cyan-400 mb-1">{stat.number}</div>
                                <div className="[font-family:'Poppins',Helvetica] text-white/70 text-sm lg:text-base">{stat.label}</div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Main Content Section */}
            <PageSection backgroundColor="bg-white">
                <div className="max-w-6xl mx-auto">
                    {/* Section Title */}
                    <div className="mb-16 text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="inline-block mb-4"
                        >
                            <span className="text-cyan-500 font-semibold text-sm uppercase tracking-wider">Who We Are</span>
                        </motion.div>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="[font-family:'Poppins',Helvetica] font-bold text-4xl lg:text-5xl mb-6"
                        >
                            <span className="bg-gradient-to-r from-cyan-500 to-purple-600 bg-clip-text text-transparent">
                                Our Company Profile
                            </span>
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="[font-family:'Poppins',Helvetica] font-normal text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto mb-4"
                        >
                            Founded in 2017, Sofast Tech has been transforming businesses through innovative software solutions. We are a team of dedicated professionals committed to delivering excellence in every project we undertake.
                        </motion.p>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                            className="[font-family:'Poppins',Helvetica] font-normal text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto"
                        >
                            Our expertise spans across web development, mobile applications, cloud solutions, and custom software development. We partner with startups, SMEs, and enterprises to turn their digital visions into reality through cutting-edge technology and agile methodologies.
                        </motion.p>
                    </div>

                    {/* Feature Cards Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="group flex gap-6 p-6 rounded-2xl bg-gradient-to-br from-white to-gray-50 border border-gray-200 hover:border-cyan-500/50 hover:shadow-lg transition-all duration-300"
                        >
                            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                                <Users className="w-8 h-8 text-white" />
                            </div>
                            <div>
                                <h3 className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-xl mb-2">
                                    Expert Team
                                </h3>
                                <p className="[font-family:'Poppins',Helvetica] font-normal text-gray-600 text-base leading-relaxed">
                                    Our team consists of 50+ highly skilled developers, designers, and consultants with extensive experience in cutting-edge technologies. Each member brings unique expertise, ensuring comprehensive solutions for complex challenges.
                                </p>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="group flex gap-6 p-6 rounded-2xl bg-gradient-to-br from-white to-gray-50 border border-gray-200 hover:border-purple-500/50 hover:shadow-lg transition-all duration-300"
                        >
                            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                                <Award className="w-8 h-8 text-white" />
                            </div>
                            <div>
                                <h3 className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-xl mb-2">
                                    Proven Track Record
                                </h3>
                                <p className="[font-family:'Poppins',Helvetica] font-normal text-gray-600 text-base leading-relaxed">
                                    With over 150 successfully delivered projects and 50+ satisfied clients worldwide, we have established ourselves as a trusted partner in digital transformation across healthcare, finance, e-commerce, and more.
                                </p>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="group flex gap-6 p-6 rounded-2xl bg-gradient-to-br from-white to-gray-50 border border-gray-200 hover:border-cyan-500/50 hover:shadow-lg transition-all duration-300"
                        >
                            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                                <Zap className="w-8 h-8 text-white" />
                            </div>
                            <div>
                                <h3 className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-xl mb-2">
                                    Agile Methodology
                                </h3>
                                <p className="[font-family:'Poppins',Helvetica] font-normal text-gray-600 text-base leading-relaxed">
                                    We utilize agile development practices with 2-week sprints, continuous integration, and automated testing to ensure rapid delivery and flexibility. Our iterative approach allows for quick adaptations to changing requirements.
                                </p>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                            className="group flex gap-6 p-6 rounded-2xl bg-gradient-to-br from-white to-gray-50 border border-gray-200 hover:border-purple-500/50 hover:shadow-lg transition-all duration-300"
                        >
                            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                                <Globe className="w-8 h-8 text-white" />
                            </div>
                            <div>
                                <h3 className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-xl mb-2">
                                    Client-Focused Approach
                                </h3>
                                <p className="[font-family:'Poppins',Helvetica] font-normal text-gray-600 text-base leading-relaxed">
                                    We prioritize understanding your business goals and challenges. Our dedicated project managers ensure transparent communication, timely delivery, and exceptional support throughout your journey with us.
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </PageSection>

            {/* Statistics Section */}
            <PageSection backgroundColor="bg-gradient-to-br from-[#1a1f3a] via-[#252b4a] to-[#1a1f3a]">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="inline-block mb-4"
                        >
                            <span className="text-cyan-400 font-semibold text-sm uppercase tracking-wider">Our Impact</span>
                        </motion.div>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="[font-family:'Poppins',Helvetica] font-bold text-white text-4xl lg:text-5xl mb-4"
                        >
                            Our Achievements
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="[font-family:'Poppins',Helvetica] text-white/70 text-lg"
                        >
                            Numbers that showcase our commitment to excellence
                        </motion.p>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.5 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, type: "spring" }}
                                className="group relative overflow-hidden bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/20"
                            >
                                {/* Gradient overlay on hover */}
                                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                
                                <div className="relative z-10">
                                    <stat.icon className="w-12 h-12 text-cyan-400 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
                                    <div className="text-5xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">{stat.number}</div>
                                    <p className="[font-family:'Poppins',Helvetica] text-white/70 text-sm">{stat.label}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </PageSection>

            {/* Company Timeline */}
            <PageSection backgroundColor="bg-gradient-to-b from-gray-50 to-white">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="inline-block mb-4"
                        >
                            <span className="text-cyan-500 font-semibold text-sm uppercase tracking-wider">Timeline</span>
                        </motion.div>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="[font-family:'Poppins',Helvetica] font-bold text-4xl lg:text-5xl mb-4"
                        >
                            <span className="bg-gradient-to-r from-cyan-500 to-purple-600 bg-clip-text text-transparent">
                                Our Journey
                            </span>
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="[font-family:'Poppins',Helvetica] text-gray-600 text-lg"
                        >
                            Milestones that shaped our success story
                        </motion.p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {milestones.map((milestone, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="group relative pl-8 border-l-4 border-gradient-to-b from-cyan-500 to-purple-600 hover:border-cyan-400 transition-all duration-300"
                                style={{ borderImage: 'linear-gradient(to bottom, #00d4ff, #6a5acd) 1' }}
                            >
                                <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-gradient-to-br from-cyan-500 to-purple-600 border-4 border-white shadow-lg group-hover:scale-125 transition-transform duration-300">
                                    <milestone.icon className="w-3 h-3 text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" style={{ width: '0px' }} />
                                </div>
                                <div className="text-cyan-500 font-bold text-2xl mb-2">{milestone.year}</div>
                                <h3 className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-xl mb-2 group-hover:text-cyan-500 transition-colors">
                                    {milestone.title}
                                </h3>
                                <p className="[font-family:'Poppins',Helvetica] text-gray-600 text-base leading-relaxed">
                                    {milestone.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </PageSection>

            {/* Technologies & Certifications */}
            <PageSection backgroundColor="bg-white">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Technologies */}
                        <div>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                            >
                                <span className="text-cyan-500 font-semibold text-sm uppercase tracking-wider">Tech Stack</span>
                                <h3 className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-3xl mt-3 mb-6">
                                    Technologies We Master
                                </h3>
                            </motion.div>
                            <div className="flex flex-wrap gap-3">
                                {technologies.map((tech, index) => (
                                    <motion.span
                                        key={index}
                                        initial={{ opacity: 0, scale: 0 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.05 }}
                                        className="px-5 py-2.5 bg-gradient-to-br from-white to-gray-50 border-2 border-gray-200 rounded-xl text-gray-700 [font-family:'Poppins',Helvetica] font-medium text-sm hover:border-cyan-500 hover:text-cyan-600 hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer"
                                    >
                                        {tech}
                                    </motion.span>
                                ))}
                            </div>
                        </div>

                        {/* Certifications */}
                        <div>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                            >
                                <span className="text-purple-500 font-semibold text-sm uppercase tracking-wider">Credentials</span>
                                <h3 className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-3xl mt-3 mb-6">
                                    Certifications & Partnerships
                                </h3>
                            </motion.div>
                            <div className="grid grid-cols-2 gap-4">
                                {certifications.map((cert, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.1 }}
                                        className="group bg-gradient-to-br from-white to-gray-50 p-6 rounded-2xl border-2 border-gray-200 hover:border-purple-500 hover:shadow-xl transition-all duration-300"
                                    >
                                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 mb-4 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                            <Shield className="w-6 h-6 text-white" />
                                        </div>
                                        <h4 className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-base mb-1 group-hover:text-purple-600 transition-colors">
                                            {cert.name}
                                        </h4>
                                        <p className="[font-family:'Poppins',Helvetica] text-gray-600 text-sm">
                                            {cert.desc}
                                        </p>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </PageSection>

            {/* Contact Section */}
            <PageSection backgroundColor="bg-gradient-to-br from-gray-50 to-white">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        {/* Left Side - Enhanced CTA */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="relative rounded-3xl overflow-hidden shadow-2xl h-[600px] bg-gradient-to-br from-[#1a1f3a] via-[#252b4a] to-[#1a1f3a]"
                        >
                            {/* Animated background elements */}
                            <div className="absolute inset-0 overflow-hidden">
                                <div className="absolute top-10 right-10 w-64 h-64 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" />
                                <div className="absolute bottom-10 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-700" />
                            </div>

                            <div className="relative z-20 h-full flex items-center justify-center p-12">
                                <div className="text-white text-center">
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        whileInView={{ scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ type: "spring", duration: 0.6 }}
                                        className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center shadow-2xl"
                                    >
                                        <Rocket className="w-10 h-10 text-white" />
                                    </motion.div>
                                    <h3 className="[font-family:'Poppins',Helvetica] font-bold text-4xl mb-4">
                                        Let's Work Together
                                    </h3>
                                    <p className="[font-family:'Poppins',Helvetica] text-xl opacity-90 mb-8 leading-relaxed">
                                        Join 50+ companies that trust us with their digital transformation
                                    </p>
                                    <div className="space-y-4 text-left max-w-sm mx-auto">
                                        {[
                                            { icon: CheckCircle, text: "Free initial consultation" },
                                            { icon: CheckCircle, text: "Transparent pricing" },
                                            { icon: CheckCircle, text: "Dedicated project manager" },
                                            { icon: CheckCircle, text: "24/7 support" }
                                        ].map((item, index) => (
                                            <motion.div
                                                key={index}
                                                initial={{ opacity: 0, x: -20 }}
                                                whileInView={{ opacity: 1, x: 0 }}
                                                viewport={{ once: true }}
                                                transition={{ delay: index * 0.1 }}
                                                className="flex items-center gap-3"
                                            >
                                                <item.icon className="w-5 h-5 text-cyan-400" />
                                                <span className="text-base">{item.text}</span>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Right Side - Form */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="bg-white rounded-3xl p-8 lg:p-10 shadow-2xl border border-gray-100"
                        >
                            <div className="mb-4">
                                <span className="text-cyan-500 font-semibold text-sm uppercase tracking-wider">Get in Touch</span>
                            </div>
                            <h2 className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-3xl lg:text-4xl mb-2">
                                Connect With Your
                            </h2>
                            <h2 className="[font-family:'Poppins',Helvetica] font-bold bg-gradient-to-r from-cyan-500 to-purple-600 bg-clip-text text-transparent text-3xl lg:text-4xl mb-8">
                                Next Great Partner Today!
                            </h2>

                            <form className="space-y-6">
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="[font-family:'Poppins',Helvetica] text-gray-700 text-sm font-semibold mb-2 block">
                                            Company
                                        </label>
                                        <Input
                                            placeholder="Your Company Name"
                                            className="bg-gray-50 border-gray-300 focus:border-cyan-500 rounded-xl h-12 [font-family:'Poppins',Helvetica] transition-all"
                                        />
                                    </div>
                                    <div>
                                        <label className="[font-family:'Poppins',Helvetica] text-gray-700 text-sm font-semibold mb-2 block">
                                            Your Name
                                        </label>
                                        <Input
                                            placeholder="Full Name"
                                            className="bg-gray-50 border-gray-300 focus:border-cyan-500 rounded-xl h-12 [font-family:'Poppins',Helvetica] transition-all"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="[font-family:'Poppins',Helvetica] text-gray-700 text-sm font-semibold mb-2 block">
                                            Work Number
                                        </label>
                                        <Input
                                            placeholder="+1 (555) 123-4567"
                                            className="bg-gray-50 border-gray-300 focus:border-cyan-500 rounded-xl h-12 [font-family:'Poppins',Helvetica] transition-all"
                                        />
                                    </div>
                                    <div>
                                        <label className="[font-family:'Poppins',Helvetica] text-gray-700 text-sm font-semibold mb-2 block">
                                            Email
                                        </label>
                                        <Input
                                            type="email"
                                            placeholder="email@example.com"
                                            className="bg-gray-50 border-gray-300 focus:border-cyan-500 rounded-xl h-12 [font-family:'Poppins',Helvetica] transition-all"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="[font-family:'Poppins',Helvetica] text-gray-700 text-sm font-semibold mb-2 block">
                                        Project Detail
                                    </label>
                                    <Textarea
                                        placeholder="Tell us about your project requirements..."
                                        className="bg-gray-50 border-gray-300 focus:border-cyan-500 rounded-xl min-h-[120px] [font-family:'Poppins',Helvetica] transition-all"
                                    />
                                </div>

                                <div className="flex items-start gap-3">
                                    <input
                                        type="checkbox"
                                        className="mt-1 w-5 h-5 rounded border-gray-300 text-cyan-500 focus:ring-cyan-500"
                                        id="privacy"
                                    />
                                    <label
                                        htmlFor="privacy"
                                        className="[font-family:'Poppins',Helvetica] text-gray-600 text-sm leading-relaxed"
                                    >
                                        By submitting this, you confirm that you have read and understand the{" "}
                                        <span className="text-cyan-500 font-medium cursor-pointer hover:underline">Privacy Policy</span>
                                    </label>
                                </div>

                                <Button className="w-full rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white font-bold text-base py-6 shadow-lg hover:shadow-xl transition-all duration-300 uppercase tracking-wide">
                                    Get Connected Now
                                </Button>
                            </form>
                        </motion.div>
                    </div>
                </div>
            </PageSection>
        </main>
    );
};
