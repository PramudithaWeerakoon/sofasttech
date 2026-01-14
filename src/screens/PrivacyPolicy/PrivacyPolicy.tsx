import { PageSection } from "../../components/shared/PageSection";
import { motion } from "framer-motion";
import { Shield, Database, Eye, Share2, Lock, UserCheck, Cookie, Globe, Baby, Bell, Mail, Phone, MapPin, CheckCircle } from "lucide-react";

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
                            <span className="[font-family:'Poppins',Helvetica] text-cyan-400 font-semibold text-sm">🔒 Legal</span>
                        </div>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="[font-family:'Poppins',Helvetica] font-bold text-white text-5xl lg:text-6xl mb-6 leading-tight"
                    >
                        Privacy Policy
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="[font-family:'Poppins',Helvetica] font-normal text-white/80 text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed"
                    >
                        Your privacy is important to us. This policy outlines how we collect, use, and protect your personal information. Last updated: January 11, 2026.
                    </motion.p>
                </div>
            </section>

            {/* Introduction */}
            <PageSection backgroundColor="bg-white">
                <div className="max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="bg-gradient-to-br from-cyan-50 to-purple-50 rounded-3xl p-8 lg:p-10 border border-cyan-500/20 mb-12"
                    >
                        <p className="[font-family:'Poppins',Helvetica] font-normal text-gray-700 text-lg leading-relaxed">
                            At Sofast Tech, we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
                        </p>
                    </motion.div>

                    {/* Sections */}
                    <div className="space-y-12">
                        {sections.map((section, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="group"
                            >
                                <div className="flex items-start gap-4 mb-4">
                                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                                        <section.icon className="w-6 h-6 text-white" />
                                    </div>
                                    <div className="flex-1">
                                        <h2 className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-2xl lg:text-3xl">
                                            {index + 1}. {section.title}
                                        </h2>
                                    </div>
                                </div>

                                <div className="ml-16 space-y-4">
                                    {section.content && (
                                        <p className="[font-family:'Poppins',Helvetica] font-normal text-gray-600 text-base leading-relaxed">
                                            {section.content}
                                        </p>
                                    )}

                                    {section.points && (
                                        <ul className="space-y-3">
                                            {section.points.map((point, idx) => (
                                                <li key={idx} className="flex items-start gap-3 group/item">
                                                    <CheckCircle className="w-5 h-5 text-cyan-500 mt-0.5 flex-shrink-0 group-hover/item:scale-110 transition-transform" />
                                                    <span className="[font-family:'Poppins',Helvetica] font-normal text-gray-600 text-base leading-relaxed">
                                                        {point}
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>
                                    )}

                                    {section.subsections && (
                                        <div className="space-y-6 mt-6">
                                            {section.subsections.map((sub, idx) => (
                                                <div key={idx} className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border border-gray-200">
                                                    <h3 className="[font-family:'Poppins',Helvetica] font-semibold text-gray-900 text-xl mb-3">
                                                        {sub.title}
                                                    </h3>
                                                    <p className="[font-family:'Poppins',Helvetica] font-normal text-gray-600 text-base leading-relaxed">
                                                        {sub.content}
                                                    </p>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        ))}

                        {/* Contact Section */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="border-t border-gray-200 pt-12"
                        >
                            <h2 className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-2xl lg:text-3xl mb-6">
                                10. Contact Us
                            </h2>
                            <p className="[font-family:'Poppins',Helvetica] font-normal text-gray-600 text-base leading-relaxed mb-6">
                                If you have any questions about this Privacy Policy, please contact us:
                            </p>
                            <div className="bg-gradient-to-br from-[#1a1f3a] via-[#252b4a] to-[#1a1f3a] rounded-3xl p-8 text-white space-y-4 shadow-2xl border border-cyan-500/20">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                                        <Mail className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <p className="[font-family:'Poppins',Helvetica] font-normal text-white/60 text-sm">Email</p>
                                        <p className="[font-family:'Poppins',Helvetica] font-semibold text-white text-lg">privacy@sofasttech.com</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center flex-shrink-0">
                                        <Phone className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <p className="[font-family:'Poppins',Helvetica] font-normal text-white/60 text-sm">Phone</p>
                                        <p className="[font-family:'Poppins',Helvetica] font-semibold text-white text-lg">+94 713249222</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                                        <MapPin className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <p className="[font-family:'Poppins',Helvetica] font-normal text-white/60 text-sm">Address</p>
                                        <p className="[font-family:'Poppins',Helvetica] font-semibold text-white text-lg">Level 35, World Trade Center, Colombo 01, Sri Lanka</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </PageSection>
        </main>
    );
};
