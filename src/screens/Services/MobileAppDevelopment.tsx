import { PageSection } from "../../components/shared/PageSection";
import { Button } from "../../components/ui/button";
import { ArrowRightIcon, CheckCircle, MapPin, Mail } from "lucide-react";
import { motion } from "motion/react";

export const MobileAppDevelopment = () => {
    return (
        <main className="overflow-x-hidden">
            {/* Hero Section - Leading Mobile App Development Studio */}
            <section className="relative min-h-[600px] lg:min-h-[800px] flex items-center overflow-hidden bg-[#211F3B]">
                {/* Content */}

                <PageSection backgroundColor="bg-transparent">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
                        {/* Left: 3D Phone Mockups & Abstract Elements */}
                        <div className="relative z-10 w-full h-full">
                            <img
                                src="/banner-home9.png"
                                alt="Mobile App Mockups"
                                className="w-full h-full object-contain drop-shadow-2xl scale-110 group-hover:scale-120 transition-transform duration-700"
                            />
                        </div>


                        {/* Right: Content */}

                        <div className="space-y-8 self-center lg:-mt-96">
                            <h1 className="[font-family:'Poppins',Helvetica] font-bold text-white text-5xl lg:text-6xl xl:text-7xl leading-[1.1] tracking-tight">
                                Leading Mobile <br />
                                App Development <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00d4ff] to-[#6a5acd]">Studio</span>
                            </h1>
                            <p className="[font-family:'Poppins',Helvetica] text-white/80 text-lg lg:text-xl leading-relaxed max-w-lg">
                                We build custom software that allows businesses to meet their needs and constraints.
                            </p>
                            <div className="flex flex-wrap gap-4 pt-4">
                                <Button className="rounded-full bg-gradient-to-r from-[#6a5acd] to-[#00d4ff] hover:from-[#5a4abd] hover:to-[#00b4d8] text-white [font-family:'Poppins',Helvetica] font-semibold text-base px-10 py-7 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1">
                                    Let's Start
                                </Button>
                                <Button variant="outline" className="rounded-full border-0 bg-white/10 hover:bg-white/20 text-white [font-family:'Poppins',Helvetica] font-semibold text-base px-10 py-7 shadow-md hover:shadow-lg transition-all hover:-translate-y-1 backdrop-blur-sm">
                                    Learn More
                                </Button>
                            </div>
                        </div>
                    </div>
                </PageSection>
            </section>

            {/* Partners Section - Floating Circular Cards */}
            <section className="relative py-20 overflow-hidden bg-white">
                <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#f5f5f5] to-white opacity-50" />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-16 items-center">
                        {/* Left: Text */}
                        <div className="space-y-6">
                            <h2 className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-4xl lg:text-5xl leading-tight">
                                The Collect Companies Already Working Sofast Tech
                            </h2>
                            <p className="[font-family:'Poppins',Helvetica] text-gray-500 text-lg leading-relaxed max-w-xl">
                                We partner with companies of all sizes, from startups to enterprises, to create bespoke digital products that solve problems.
                            </p>
                            <a href="#" className="inline-flex items-center gap-2 text-indigo-600 font-semibold hover:gap-4 transition-all group">
                                View More Partners <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-1" />
                            </a>
                        </div>
                        {/* Right: Client Logos */}
                        <div className="relative w-full flex justify-end lg:-mt-60">
                            <motion.img
                                src="/client-logos.png"
                                alt="Client Logos"
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                                className="h-auto w-full object-contain max-w-lg"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Development Process Section */}
            <section className="relative py-24 bg-[#211F3B]">
                <div className="absolute inset-0">
                    <img src="/bg2-home9.png" alt="Background" className="w-full h-full object-cover" />
                </div>
                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="[font-family:'Poppins',Helvetica] font-bold text-white text-3xl lg:text-5xl mb-4"
                        >
                            How Sofast Tech Develops
                            <br />
                            Top-Notch Apps
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="[font-family:'Poppins',Helvetica] text-white/70 text-lg max-w-3xl mx-auto"
                        >
                            That has very much been the secret of our consistent success over the years. Below are a few steps of the process that we follow.
                        </motion.p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                        {[
                            {
                                num: "01.",
                                title: "Bring Together the Right People",
                                desc: "We assemble the perfect team with the right skills and mindset for your specific project needs.",
                            },
                            {
                                num: "02.",
                                title: "Efficient Sprint Planning",
                                desc: "We plan an efficient sprint roadmap for team members to collaborate effectively.",
                            },
                            {
                                num: "03.",
                                title: "Code Tech Architecture",
                                desc: "We decouple the codes which enable our team to work faster and independently.",
                            },
                            {
                                num: "04.",
                                title: "Iterative Delivery Approach",
                                desc: "We follow an iterative delivery approach to ensure continuous improvement.",
                            },
                            {
                                num: "05.",
                                title: "Code Reviews",
                                desc: "Regular code reviews ensure quality and maintainability of the codebase.",
                            },
                            {
                                num: "06.",
                                title: "Standups and Demos",
                                desc: "Daily standups and regular demos keep everyone aligned and informed.",
                            }
                        ].map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-[#1a2332] rounded-none p-10 hover:bg-[#6a5acd] hover:-translate-y-2 transition-all duration-300 group"
                            >
                                <span className="block text-[#00d4ff] font-bold text-5xl mb-6 opacity-100 group-hover:text-white transition-all font-mono">
                                    {step.num}
                                </span>
                                <h3 className="[font-family:'Poppins',Helvetica] font-bold text-white text-xl mb-4 transition-colors">
                                    {step.title}
                                </h3>
                                <p className="[font-family:'Poppins',Helvetica] text-gray-400 text-sm leading-relaxed group-hover:text-white/90 transition-colors">
                                    {step.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Dedicated Team Responsibility Section */}
            <PageSection backgroundColor="bg-white">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Left: Developer Images */}
                    <div className="relative">
                        <img
                            src="/image1-home9.png"
                            alt="Dedicated Team"
                            className="w-full h-auto object-cover rounded-2xl hover:scale-105 transition-transform duration-500"
                        />
                    </div>

                    {/* Right: Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        <div>
                            <h2 className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-3xl lg:text-4xl mb-4">
                                Let Our Dedicated Team Take the Responsibility
                            </h2>
                            <p className="[font-family:'Poppins',Helvetica] text-gray-600 text-lg leading-relaxed">
                                As App Developers we build apps and digital products from the ground up that impact lives, facilitate change and ultimately succeed.
                            </p>
                        </div>

                        {/* What We Do */}
                        <div>
                            <h3 className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-2xl mb-4">
                                What We Do
                            </h3>
                            <p className="[font-family:'Poppins',Helvetica] text-gray-600 mb-4">
                                Our software development center provides you with the best resources, expertise.
                            </p>
                            <ul className="space-y-3">
                                {[
                                    "Upgrade your engineering capacity",
                                    "Employ global development work standards",
                                    "Utilize cutting-edge technologies and tools",
                                    "Maintains transparency throughout the project"
                                ].map((item, idx) => (
                                    <li key={idx} className="flex items-start gap-3">
                                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                                        <span className="[font-family:'Poppins',Helvetica] text-gray-700">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* What You Can Do */}
                        <div>
                            <h3 className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-2xl mb-4">
                                What You Can Do
                            </h3>
                            <p className="[font-family:'Poppins',Helvetica] text-gray-600 mb-4">
                                Our dedicated software development team enables you to do many things.
                            </p>
                            <ul className="space-y-3">
                                {[
                                    "Cut additional costs",
                                    "Increase the speed of delivery",
                                    "Access expertise that is not available in-house",
                                    "Solely focus on your business objectives"
                                ].map((item, idx) => (
                                    <li key={idx} className="flex items-start gap-3">
                                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                                        <span className="[font-family:'Poppins',Helvetica] text-gray-700">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <Button className="rounded-lg bg-gradient-to-r from-[#6a5acd] to-[#00d4ff] hover:from-[#5a4abd] hover:to-[#00b4d8] text-white [font-family:'Poppins',Helvetica] font-semibold text-base px-8 py-6 shadow-lg">
                            Let's Start
                        </Button>
                    </motion.div>
                </div>
            </PageSection>

            {/* World Map Image Section */}
            <section className="relative w-full bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                    <img
                        src="/map-testi-home9.png"
                        alt="World Map Testimonials"
                        className="w-full h-auto object-contain"
                    />
                </div>
            </section>
        </main >
    );
};
