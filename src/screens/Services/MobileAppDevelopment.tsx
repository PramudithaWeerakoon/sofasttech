import { PageSection } from "../../components/shared/PageSection";
import { Button } from "../../components/ui/button";
import { ArrowRightIcon, CheckCircle, MapPin, Mail } from "lucide-react";
import { motion } from "motion/react";

export const MobileAppDevelopment = () => {
    return (
        <main className="overflow-x-hidden">
            {/* Hero Section - Leading Mobile App Development Studio */}
            <section className="relative min-h-[600px] lg:min-h-[800px] flex items-center overflow-hidden bg-[#1a1f3a]">
                {/* Decorative 3D-like shapes */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    {/* Top Left Sphere */}
                    <div className="absolute top-[10%] left-[5%] w-32 h-32 bg-gradient-to-br from-[#6a5acd] to-[#00d4ff] rounded-full blur-2xl opacity-40 animate-pulse" />
                    {/* Bottom Right Cube-ish */}
                    <div className="absolute bottom-[10%] right-[5%] w-64 h-64 bg-gradient-to-tr from-cyan-200 to-blue-200 rounded-[3rem] blur-3xl opacity-50" />
                    {/* Center details */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-[#1a1f3a] to-[#0e1b36] rounded-full blur-3xl -z-10" />
                </div>

                <PageSection backgroundColor="bg-transparent">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
                        {/* Left: 3D Phone Mockups & Abstract Elements */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="relative h-[500px] lg:h-[600px] flex items-center justify-center group"
                        >
                            <div className="relative z-10 w-full h-full">
                                <img
                                    src="/mobile_phones_hero.png"
                                    alt="Mobile App Mockups"
                                    className="w-full h-full object-contain drop-shadow-2xl scale-105 group-hover:scale-110 transition-transform duration-700"
                                />
                            </div>
                            {/* Floating elements behind */}
                            <motion.div 
                                animate={{ y: [0, -20, 0] }}
                                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute top-20 right-10 w-24 h-24 bg-gradient-to-br from-yellow-200 to-orange-200 rounded-2xl rotate-12 blur-sm opacity-80"
                            />
                            <motion.div 
                                animate={{ y: [0, 30, 0] }}
                                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                                className="absolute bottom-20 left-10 w-32 h-32 bg-gradient-to-tr from-blue-200 to-purple-200 rounded-full blur-md opacity-70"
                            />
                        </motion.div>

                        {/* Right: Content */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="space-y-8 text-left"
                        >
                            <h1 className="[font-family:'Poppins',Helvetica] font-bold text-white text-5xl lg:text-6xl xl:text-7xl leading-[1.1] tracking-tight">
                                Leading Mobile <br/>
                                App Development <br/>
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
                        </motion.div>
                    </div>
                </PageSection>
            </section>

            {/* Partners Section - Floating Circular Cards */}
            <section className="relative py-20 overflow-hidden bg-white">
                 <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#f5f5f5] to-white opacity-50" />
                 
                 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        {/* Left: Text */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="space-y-6"
                        >
                            <h2 className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-4xl lg:text-5xl leading-tight">
                                The Collect Companies Already Working Engitech
                            </h2>
                            <p className="[font-family:'Poppins',Helvetica] text-gray-500 text-lg leading-relaxed">
                                We partner with companies of all sizes, from startups to enterprises, to create bespoke digital products that solve problems.
                            </p>
                            <a href="#" className="inline-flex items-center gap-2 text-indigo-600 font-semibold hover:gap-4 transition-all group">
                                View More Partners <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-1" />
                            </a>
                        </motion.div>

                        {/* Right: Floating Logo Bubbles */}
                        <div className="relative h-[500px] w-full">
                            {[
                                { name: "SEO Mind", size: "w-32 h-32", top: "10%", left: "10%", delay: 0 },
                                { name: "Yaday", size: "w-24 h-24", top: "5%", left: "60%", delay: 0.2 },
                                { name: "Boosterio", size: "w-40 h-40", top: "40%", left: "40%", delay: 0.4 },
                                { name: "IBM Media", size: "w-28 h-28", top: "70%", left: "15%", delay: 0.1 },
                                { name: "Yodgy", size: "w-20 h-20", top: "60%", left: "75%", delay: 0.3 },
                            ].map((logo, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, scale: 0 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ type: "spring", stiffness: 260, damping: 20, delay: logo.delay }}
                                    className={`absolute ${logo.top} ${logo.left} ${logo.size} bg-white rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.08)] flex items-center justify-center p-4 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 cursor-pointer border border-gray-50`}
                                    style={{ top: logo.top, left: logo.left }}
                                >
                                    <span className="[font-family:'Poppins',Helvetica] font-semibold text-gray-400 text-center text-sm lg:text-base leading-tight">
                                        {logo.name}
                                    </span>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                 </div>
            </section>

            {/* Development Process Section */}
            <PageSection backgroundColor="bg-[#0f1729]">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="[font-family:'Poppins',Helvetica] font-bold text-white text-3xl lg:text-5xl mb-4"
                    >
                        How Engitech Develops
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
                            className="bg-[#1a2332] rounded-none p-10 hover:-translate-y-2 transition-all duration-300 group"
                        >
                            <span className="block text-[#00d4ff] font-bold text-5xl mb-6 opacity-30 group-hover:opacity-100 transition-opacity font-mono">
                                {step.num}
                            </span>
                            <h3 className="[font-family:'Poppins',Helvetica] font-bold text-white text-xl mb-4 group-hover:text-[#00d4ff] transition-colors">
                                {step.title}
                            </h3>
                            <p className="[font-family:'Poppins',Helvetica] text-gray-400 text-sm leading-relaxed">
                                {step.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </PageSection>

            {/* Dedicated Team Responsibility Section */}
            <PageSection backgroundColor="bg-white">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Left: Developer Images */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="grid grid-cols-2 gap-4"
                    >
                        <img
                            src="/developer_vr_workspace.png"
                            alt="Developer with VR"
                            className="w-full rounded-2xl shadow-lg"
                        />
                        <div className="space-y-4">
                            <img
                                src="/developer_workspace_1.png"
                                alt="Developer workspace"
                                className="w-full rounded-2xl shadow-lg"
                            />
                            <img
                                src="/developer_collaboration.png"
                                alt="Team collaboration"
                                className="w-full rounded-2xl shadow-lg"
                            />
                        </div>
                    </motion.div>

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



            {/* Case Studies Section */}
            <section className="py-20 bg-[#f8f9fc]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-3xl lg:text-5xl mb-6"
                        >
                            Case Studies
                        </motion.h2>
                        <p className="[font-family:'Poppins',Helvetica] text-gray-500 text-lg max-w-3xl mx-auto">
                            We help businesses from healthcare, transportation, real estate, communication, and other industries seize new opportunities.
                        </p>
                    </div>

                    <div className="space-y-12">
                        {/* Case 1 */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="group relative bg-[#1a1f3a] rounded-[30px] overflow-hidden min-h-[500px] flex flex-col lg:flex-row items-center transition-transform hover:scale-[1.01] border border-gray-800"
                        >
                            <div className="flex-1 p-12 lg:p-16 relative z-10">
                                <span className="inline-block px-4 py-1.5 bg-white/20 text-white rounded-full text-sm font-semibold mb-6">
                                    App
                                </span>
                                <h3 className="[font-family:'Poppins',Helvetica] font-bold text-white text-3xl lg:text-4xl mb-6">
                                    Application for <br /> Buying Tickets Online
                                </h3>
                                <p className="text-white/80 text-lg mb-8 max-w-md leading-relaxed">
                                    Our software development center provides you with the best resources, expertise.
                                </p>
                                <a href="#" className="inline-flex items-center text-white font-semibold hover:gap-3 transition-all gap-2">
                                    View More Details <ArrowRightIcon className="w-4 h-4" />
                                </a>
                            </div>
                            <div className="flex-1 relative h-full min-h-[400px] w-full flex items-center justify-center p-8 lg:p-0">
                                <div className="relative z-10 w-4/5 lg:absolute lg:right-[-10%] lg:top-[15%] lg:w-[110%] transition-transform duration-500 group-hover:-translate-x-4">
                                    <img src="/mobile_phones_hero.png" alt="App Mockup" className="w-full h-auto object-contain drop-shadow-2xl" />
                                </div>
                                {/* Abstract background pattern */}
                                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay" />
                            </div>
                        </motion.div>

                        {/* Case 2 */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="group relative bg-[#0e1b36] rounded-[30px] overflow-hidden min-h-[500px] flex flex-col lg:flex-row-reverse items-center transition-transform hover:scale-[1.01] border border-gray-800"
                        >
                            <div className="flex-1 p-12 lg:p-16 relative z-10">
                                <span className="inline-block px-4 py-1.5 bg-[#00d4ff]/20 text-[#00d4ff] rounded-full text-sm font-semibold mb-6">
                                    App
                                </span>
                                <h3 className="[font-family:'Poppins',Helvetica] font-bold text-white text-3xl lg:text-4xl mb-6">
                                    Plant Sales Store <br /> Application
                                </h3>
                                <p className="text-white/70 text-lg mb-8 max-w-md leading-relaxed">
                                    Our software development center provides you with the best resources, expertise to build vibrant e-commerce platforms.
                                </p>
                                <a href="#" className="inline-flex items-center text-[#00d4ff] font-semibold hover:gap-3 transition-all gap-2">
                                    View More Details <ArrowRightIcon className="w-4 h-4" />
                                </a>
                            </div>
                            <div className="flex-1 relative h-full min-h-[400px] w-full flex items-center justify-center p-8 lg:p-0">
                                <div className="relative z-10 w-4/5 lg:absolute lg:left-[-10%] lg:bottom-[-10%] lg:w-[110%] transition-transform duration-500 group-hover:translate-x-4">
                                    <img src="/plant_store_app_mockup.png" alt="Plant App Mockup" className="w-full h-auto object-contain drop-shadow-2xl" />
                                </div>
                            </div>
                        </motion.div>

                         {/* Case 3 */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="group relative bg-[#0f1729] rounded-[30px] overflow-hidden min-h-[500px] flex flex-col lg:flex-row items-center transition-transform hover:scale-[1.01]"
                        >
                            <div className="flex-1 p-12 lg:p-16 relative z-10">
                                <span className="inline-block px-4 py-1.5 bg-white/10 text-white rounded-full text-sm font-semibold mb-6">
                                    App
                                </span>
                                <h3 className="[font-family:'Poppins',Helvetica] font-bold text-white text-3xl lg:text-4xl mb-6">
                                    Meditation and <br /> Sleep App
                                </h3>
                                <p className="text-white/70 text-lg mb-8 max-w-md leading-relaxed">
                                    A beautiful meditation and sleep tracking app designed to help users find peace.
                                </p>
                                <a href="#" className="inline-flex items-center text-white font-semibold hover:gap-3 transition-all gap-2">
                                    View More Details <ArrowRightIcon className="w-4 h-4" />
                                </a>
                            </div>
                            <div className="flex-1 relative h-full min-h-[400px] w-full flex items-center justify-center p-8 lg:p-0">
                                <div className="relative z-10 w-3/4 lg:absolute lg:right-[5%] lg:bottom-[0%] lg:w-[80%] transition-transform duration-500 group-hover:-rotate-3">
                                    <img src="/meditation_app_mockup.png" alt="Meditation App Mockup" className="w-full h-auto object-contain drop-shadow-2xl" />
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    <div className="text-center mt-12">
                         <Button className="rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white [font-family:'Poppins',Helvetica] font-semibold text-base px-12 py-6 shadow-lg shadow-purple-200">
                             More Cases
                         </Button>
                    </div>
                </div>
            </section>

             {/* Testimonials Section */}
            <section className="py-24 bg-gradient-to-b from-[#f8f9fc] to-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                     <div className="flex flex-col lg:flex-row gap-16">
                         <div className="lg:w-1/3">
                            <span className="block text-indigo-600 font-semibold mb-2 tracking-wide uppercase text-sm">Testimonials</span>
                            <h2 className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-3xl lg:text-4xl mb-6">
                                What Our <br/> Clients Say
                            </h2>
                            <div className="flex gap-4 mt-8">
                                <button className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center hover:bg-indigo-600 hover:border-indigo-600 hover:text-white transition-all">
                                    <ArrowRightIcon className="w-5 h-5 rotate-180" />
                                </button>
                                <button className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center hover:bg-indigo-600 hover:border-indigo-600 hover:text-white transition-all">
                                    <ArrowRightIcon className="w-5 h-5" />
                                </button>
                            </div>
                            <div className="mt-8 text-gray-400 font-mono">
                                01 <span className="mx-2">/</span> 03
                            </div>
                         </div>
                         
                         <div className="lg:w-2/3 bg-white p-10 lg:p-14 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.05)] relative">
                             <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-purple-500 to-indigo-600 rounded-l-3xl" />
                             <div className="text-6xl text-purple-200 font-serif leading-none absolute top-10 left-10 opacity-50">"</div>
                             <p className="[font-family:'Poppins',Helvetica] text-gray-700 text-xl lg:text-2xl leading-relaxed relative z-10 pl-8 pt-4">
                                "The mobile app developed by this team exceeded our expectations. The attention to detail, smooth user experience, and robust architecture have helped us increase our user engagement by 300% since launch. Highly recommended!"
                             </p>
                             <div className="mt-8 pl-8">
                                 <h4 className="font-bold text-gray-900 text-lg">Sarah Johnson</h4>
                                 <p className="text-gray-500">CEO, TechStart Inc.</p>
                             </div>
                         </div>
                     </div>
                </div>
            </section>

            {/* World Map Stats Section */}
            <section className="py-24 bg-[#f8f9fa] relative overflow-hidden">
                {/* Simple CSS World Map representation or Placeholder */}
                 <div className="absolute inset-0 opacity-10 pointer-events-none">
                     <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gray-500 to-transparent" />
                     {/* Horizontal Lines simulating map grid */}
                     <div className="absolute top-1/4 left-0 w-full h-[1px] bg-gray-300" />
                     <div className="absolute top-2/4 left-0 w-full h-[1px] bg-gray-300" />
                     <div className="absolute top-3/4 left-0 w-full h-[1px] bg-gray-300" />
                     {/* Vertical Lines */}
                     <div className="absolute top-0 left-1/4 h-full w-[1px] bg-gray-300" />
                     <div className="absolute top-0 left-2/4 h-full w-[1px] bg-gray-300" />
                     <div className="absolute top-0 left-3/4 h-full w-[1px] bg-gray-300" />
                 </div>
                 
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="relative h-[400px] mb-20 hidden lg:block">
                        {/* Map avatars positioned absolutely */}
                        {[
                            { img: "/developer_collaboration.png", top: "20%", left: "20%" },
                            { img: "/developer_workspace_1.png", top: "50%", left: "50%" },
                            { img: "/developer_vr_workspace.png", top: "30%", left: "70%" },
                            { img: "/developer_collaboration.png", top: "60%", left: "30%" },
                            { img: "/developer_workspace_1.png", top: "40%", left: "85%" },
                        ].map((avatar, idx) => (
                             <motion.div
                                key={idx}
                                initial={{ scale: 0, opacity: 0 }}
                                whileInView={{ scale: 1, opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="absolute w-16 h-16 rounded-full border-4 border-white shadow-lg overflow-hidden"
                                style={{ top: avatar.top, left: avatar.left }}
                            >
                                <img src={avatar.img} alt="User" className="w-full h-full object-cover" />
                            </motion.div>
                        ))}
                         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                             <span className="block text-9xl font-bold text-gray-100 select-none">WORLD</span>
                         </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
                         {[
                            { number: "1M+", label: "Users downloaded & installation" },
                            { number: "620k", label: "Transactions Everyday" },
                            { number: "10k", label: "Happy client satisfied on worldwide" }
                        ].map((stat, idx) => (
                             <div key={idx}>
                                 <h3 className="text-5xl lg:text-6xl font-bold text-indigo-600 mb-2">{stat.number}</h3>
                                 <p className="text-gray-500 text-lg">{stat.label}</p>
                             </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section className="py-24 bg-gradient-to-br from-[#eff3ff] to-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-pink-100 rounded-full blur-[100px] opacity-40 -z-10" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        {/* Contact Info */}
                        <div className="space-y-10">
                            <div>
                                <h2 className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-4xl lg:text-5xl mb-6">
                                    Got a project or <br/> idea in mind?
                                </h2>
                                <p className="text-gray-500 text-lg">
                                    Let's create an amazing mobile experience for your users. Our team is ready to help you every step of the way.
                                </p>
                            </div>
                            
                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                     <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-indigo-600 mt-1">
                                        <Mail className="w-5 h-5" />
                                     </div>
                                     <div>
                                         <p className="text-sm text-gray-400 font-semibold uppercase tracking-wider">Project Inquiries</p>
                                         <p className="text-lg font-medium text-gray-900">hello@engitech.com</p>
                                     </div>
                                </div>
                                <div className="flex items-start gap-4">
                                     <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-indigo-600 mt-1">
                                        <MapPin className="w-5 h-5" />
                                     </div>
                                     <div>
                                         <p className="text-sm text-gray-400 font-semibold uppercase tracking-wider">Our Offices</p>
                                         <div className="flex gap-8 mt-1">
                                             <div>
                                                 <p className="font-bold text-gray-900">USA Office</p>
                                                 <p className="text-gray-500 text-sm">198 West 21th Street, New York</p>
                                             </div>
                                              <div>
                                                 <p className="font-bold text-gray-900">Germany Office</p>
                                                 <p className="text-gray-500 text-sm">Bergmannstraße 5, Berlin</p>
                                             </div>
                                         </div>
                                     </div>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="bg-white rounded-[30px] p-8 lg:p-12 shadow-[0_20px_60px_rgba(0,0,0,0.05)]">
                            <h3 className="font-bold text-gray-900 text-2xl mb-8">Send us a message</h3>
                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-gray-600">Full Name</label>
                                        <input type="text" placeholder="John Doe" className="w-full px-4 py-3 bg-gray-50 rounded-lg border-0 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-gray-600">Email Address</label>
                                        <input type="email" placeholder="john@example.com" className="w-full px-4 py-3 bg-gray-50 rounded-lg border-0 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-gray-600">Company Name</label>
                                    <input type="text" placeholder="Your Company Ltd" className="w-full px-4 py-3 bg-gray-50 rounded-lg border-0 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-gray-600">Message</label>
                                    <textarea rows={4} placeholder="Tell us about your project..." className="w-full px-4 py-3 bg-gray-50 rounded-lg border-0 focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none" />
                                </div>
                                <Button className="w-full rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-semibold text-lg py-6 shadow-lg">
                                    Send Message <ArrowRightIcon className="ml-2 w-5 h-5" />
                                </Button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};
