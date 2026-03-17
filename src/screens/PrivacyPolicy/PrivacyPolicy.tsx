import { motion } from "framer-motion";
import { Database, Eye, Share2, Lock, UserCheck, Cookie, Globe, Baby, Bell, Mail, Phone, MapPin, CheckCircle, Shield } from "lucide-react";

const sections = [
    {
        icon: Database,
        title: "Information We Collect",
        subsections: [
            {
                title: "Personal Information",
                content: "We collect information that you voluntarily provide to us, including name and contact information (email, phone number, address), company name and job title, project requirements and specifications, and payment and billing information."
            },
            {
                title: "Automatically Collected Information",
                content: "When you visit our website, we may automatically collect certain information about your device and usage patterns, including IP address, browser type, operating system, referring URLs, and pages viewed."
            }
        ]
    },
    {
        icon: Eye,
        title: "How We Use Your Information",
        content: "We use the information we collect to provide, maintain, and improve our services, process transactions, and send related information.",
        points: [
            "Provide, maintain, and improve our services",
            "Process transactions and send related information",
            "Send you technical notices, updates, and support messages",
            "Respond to your comments and questions",
            "Monitor and analyze trends, usage, and activities",
            "Detect, prevent, and address technical issues and security threats"
        ]
    },
    {
        icon: Share2,
        title: "Information Sharing and Disclosure",
        content: "We do not sell, trade, or rent your personal information to third parties. We may share your information in the following circumstances:",
        points: [
            "With service providers who perform services on our behalf",
            "When required by law or to protect our rights",
            "With your consent or at your direction",
            "In connection with a merger, sale, or acquisition of all or a portion of our business"
        ]
    },
    {
        icon: Lock,
        title: "Data Security",
        content: "We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. These measures include encryption, secure servers, access controls, and regular security assessments. However, no method of transmission over the Internet or electronic storage is 100% secure."
    },
    {
        icon: UserCheck,
        title: "Your Rights and Choices",
        content: "You have the following rights regarding your personal information:",
        points: [
            "Access and update your personal information",
            "Request deletion of your data",
            "Opt-out of marketing communications",
            "Object to processing of your data",
            "Request data portability"
        ]
    },
    {
        icon: Cookie,
        title: "Cookies and Tracking Technologies",
        content: "We use cookies and similar tracking technologies to track activity on our website and hold certain information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, you may not be able to use some portions of our website."
    },
    {
        icon: Globe,
        title: "International Data Transfers",
        content: "Your information may be transferred to and maintained on computers located outside of your state, province, country, or other governmental jurisdiction where data protection laws may differ. We will take all steps reasonably necessary to ensure that your data is treated securely and in accordance with this Privacy Policy."
    },
    {
        icon: Baby,
        title: "Children's Privacy",
        content: "Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information from children. If you become aware that a child has provided us with personal information, please contact us immediately."
    },
    {
        icon: Bell,
        title: "Changes to This Privacy Policy",
        content: "We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the \"Last updated\" date. We encourage you to review this Privacy Policy periodically for any changes."
    }
];

export const PrivacyPolicy = () => {
    return (
        <main className="bg-[#1a1f3a] overflow-x-hidden">
            {/* Hero Section */}
            <section className="relative pt-[120px] pb-20 lg:pt-32 lg:pb-24 overflow-hidden">
                {/* Dynamic Background orbs */}
                <div className="absolute inset-0 pointer-events-none">
                     <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-cyan-500/20 rounded-full blur-[100px] animate-pulse" />
                     <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[100px] animate-pulse delay-1000" />
                     <div className="absolute top-[20%] right-[10%] w-72 h-72 bg-pink-500/10 rounded-full blur-[80px]" />
                </div>

                <div className="relative z-10 container mx-auto px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-6"
                    >
                        <Shield className="w-4 h-4 text-cyan-400" />
                        <span className="text-sm font-medium text-cyan-400 tracking-wide uppercase">Legal Documentation</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                        className="text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-6 tracking-tight"
                        style={{ fontFamily: "'Poppins', sans-serif" }}
                    >
                        Privacy <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">Policy</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.6 }}
                        className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed"
                    >
                        At Sofast Tech, your privacy is our priority. This policy outlines how we handle your data with transparency and security.
                        <br/>
                        <span className="text-sm text-gray-400 block mt-4">Last updated: January 11, 2026</span>
                    </motion.p>
                </div>
            </section>

            {/* Main Content Container */}
            <div className="relative z-10 bg-white rounded-t-[40px] lg:rounded-t-[60px] px-6 py-16 lg:py-24 shadow-[0_-20px_40px_-15px_rgba(0,0,0,0.3)]">
                <div className="container mx-auto max-w-6xl">
                    
                    {/* Intro Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="bg-gradient-to-r from-cyan-50 to-purple-50 rounded-3xl p-8 lg:p-12 mb-16 text-center border border-cyan-100"
                    >
                        <p className="[font-family:'Poppins',Helvetica] text-lg md:text-xl text-gray-700 leading-relaxed font-medium">
                            &quot;We are committed to protecting your privacy and ensuring the security of your personal information. This page explains our practices in plain, simple language.&quot;
                        </p>
                    </motion.div>

                    {/* Grid Layout */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-16">
                        {sections.map((section, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className={`group relative bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl hover:border-cyan-200 transition-all duration-300 ${section.subsections ? 'md:col-span-2' : ''}`}
                            >
                                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110 duration-500">
                                    <section.icon className="w-24 h-24" />
                                </div>

                                <div className="flex flex-col h-full">
                                    <div className="flex items-center gap-4 mb-6">
                                        <div className="w-14 h-14 rounded-2xl bg-cyan-50 group-hover:bg-cyan-100 flex items-center justify-center flex-shrink-0 transition-colors duration-300 shadow-sm">
                                            <section.icon className="w-7 h-7 text-cyan-600 group-hover:text-cyan-700 transition-colors" />
                                        </div>
                                        <h2 className="[font-family:'Poppins',Helvetica] text-2xl font-bold text-gray-900 group-hover:text-cyan-900 transition-colors">
                                            {index + 1}. {section.title}
                                        </h2>
                                    </div>

                                    <div className="space-y-4 flex-grow">
                                        {section.content && (
                                            <p className="[font-family:'Poppins',Helvetica] text-gray-600 leading-relaxed">
                                                {section.content}
                                            </p>
                                        )}

                                        {section.points && (
                                            <ul className="space-y-3 mt-4">
                                                {section.points.map((point, idx) => (
                                                    <li key={idx} className="flex items-start gap-3">
                                                        <div className="mt-1 w-5 h-5 rounded-full bg-cyan-100 text-cyan-600 flex items-center justify-center flex-shrink-0 text-xs">✓</div>
                                                        <span className="[font-family:'Poppins',Helvetica] text-gray-600 font-medium">{point}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}

                                        {section.subsections && (
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                                                {section.subsections.map((sub, idx) => (
                                                    <div key={idx} className="bg-gray-50 rounded-2xl p-6 border border-gray-100 group-hover:bg-white/80 transition-colors">
                                                        <h3 className="[font-family:'Poppins',Helvetica] font-semibold text-gray-900 mb-2">
                                                            {sub.title}
                                                        </h3>
                                                        <p className="[font-family:'Poppins',Helvetica] text-gray-600 text-sm leading-relaxed">
                                                            {sub.content}
                                                        </p>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Contact Section - Full Width Feature Block */}
                     <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="bg-[#1a1f3a] rounded-3xl p-8 lg:p-12 text-white relative overflow-hidden"
                    >
                         <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl" />
                         <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl" />

                         <div className="relative z-10">
                            <h2 className="[font-family:'Poppins',Helvetica] text-3xl font-bold mb-8 flex items-center gap-3">
                                <span className="text-cyan-400">10.</span> Contact Us
                            </h2>
                            
                            <div className="grid md:grid-cols-2 gap-12 items-center">
                                <div className="space-y-6">
                                    <p className="text-gray-300 text-lg leading-relaxed">
                                        If you have any questions about this Privacy Policy, please reach out to our team. We're here to help you understand your data rights.
                                    </p>
                                    <div className="space-y-4">
                                        {[
                                            { icon: Mail, label: "Email", value: "privacy@sofasttech.com" },
                                            { icon: Phone, label: "Phone", value: "+94 77 375 7039" },
                                            { icon: MapPin, label: "Address", value: "123 Queen Street, Auckland CBD" },
                                        ].map((item, idx) => (
                                            <div key={idx} className="flex items-center gap-4 group/item cursor-pointer">
                                                <div className="w-10 h-10 rounded-xl bg-white/5 group-hover/item:bg-white/10 flex items-center justify-center transition-colors">
                                                    <item.icon className="w-5 h-5 text-cyan-400" />
                                                </div>
                                                <div>
                                                    <p className="text-gray-400 text-xs uppercase tracking-widest">{item.label}</p>
                                                    <p className="text-white font-bold">{item.value}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="bg-white/5 rounded-3xl p-8 border border-white/10 backdrop-blur-sm relative overflow-hidden group">
                                    <div className="absolute -top-10 -right-10 w-32 h-32 bg-cyan-500/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
                                    <CheckCircle className="w-12 h-12 text-cyan-400 mb-6" />
                                    <p className="text-white text-xl font-bold mb-3">Your Rights Guaranteed</p>
                                    <p className="text-gray-400 text-sm leading-relaxed">
                                        We respect GDPR, CCPA, and global privacy standards. You can request a copy of your data or its deletion at any time by contacting us.
                                    </p>
                                </div>
                            </div>
                         </div>
                    </motion.div>
                </div>
            </div>
        </main>
    );
};
