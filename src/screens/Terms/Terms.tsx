import { PageSection } from "../../components/shared/PageSection";
import { motion } from "motion/react";
import { Shield, FileText, Users, CreditCard, Lock, Scale, AlertCircle, Mail, Phone, MapPin, CheckCircle } from "lucide-react";

const sections = [
    {
        icon: FileText,
        title: "Services",
        content: "Sofast Tech provides software development, consulting, and related technology services. The specific scope, deliverables, timelines, and pricing for each project will be outlined in a separate Statement of Work (SOW) or service agreement.",
        points: [
            "We reserve the right to modify or discontinue services at any time",
            "Service availability may vary based on technical requirements",
            "Additional terms may apply for specific services"
        ]
    },
    {
        icon: Users,
        title: "Client Responsibilities",
        content: "As a client, you agree to:",
        points: [
            "Provide accurate and complete information required for project execution",
            "Respond to requests for information or approvals in a timely manner",
            "Ensure you have the necessary rights and permissions for all materials provided",
            "Make timely payments as outlined in the service agreement",
            "Comply with all applicable laws and regulations"
        ]
    },
    {
        icon: Shield,
        title: "Intellectual Property Rights",
        subsections: [
            {
                title: "Client-Owned IP",
                content: "Upon full payment, you will own the intellectual property rights to custom software and deliverables specifically created for your project, subject to any third-party licenses and our retained rights."
            },
            {
                title: "Our Retained Rights",
                content: "We retain ownership of our pre-existing intellectual property, tools, methodologies, and any general knowledge or skills gained during the project. We reserve the right to use project work for portfolio and marketing purposes, subject to confidentiality agreements."
            }
        ]
    },
    {
        icon: CreditCard,
        title: "Payment Terms",
        points: [
            "Payment schedules will be outlined in the service agreement",
            "Late payments may incur additional fees and service suspension",
            "All prices are exclusive of applicable taxes unless stated otherwise",
            "Refund policies are outlined in individual service agreements"
        ]
    },
    {
        icon: Lock,
        title: "Confidentiality",
        content: "Both parties agree to maintain confidentiality of proprietary information shared during the course of our business relationship. This obligation continues beyond the termination of services. We implement reasonable security measures to protect confidential information and will not disclose it to third parties without prior written consent, except as required by law."
    },
    {
        icon: AlertCircle,
        title: "Warranties and Disclaimers",
        subsections: [
            {
                title: "Our Warranties",
                content: "We warrant that services will be performed in a professional and workmanlike manner consistent with industry standards. Specific warranty periods for deliverables will be outlined in the service agreement."
            },
            {
                title: "Disclaimer",
                content: "EXCEPT AS EXPRESSLY PROVIDED, SERVICES ARE PROVIDED \"AS IS\" WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, OR NON-INFRINGEMENT."
            }
        ]
    },
    {
        icon: Scale,
        title: "Limitation of Liability",
        content: "TO THE MAXIMUM EXTENT PERMITTED BY LAW:",
        points: [
            "Our total liability shall not exceed the fees paid for the specific service giving rise to the liability",
            "We shall not be liable for indirect, incidental, special, consequential, or punitive damages",
            "We are not responsible for losses resulting from your failure to protect passwords or access credentials"
        ]
    }
];

export const Terms = () => {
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
                            <span className="[font-family:'Poppins',Helvetica] text-cyan-400 font-semibold text-sm">📋 Legal</span>
                        </div>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="[font-family:'Poppins',Helvetica] font-bold text-white text-5xl lg:text-6xl mb-6 leading-tight"
                    >
                        Terms & Conditions
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="[font-family:'Poppins',Helvetica] font-normal text-white/80 text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed"
                    >
                        Please read these terms and conditions carefully before using our services. Last updated: January 11, 2026.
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
                            These Terms and Conditions ("Terms") govern your use of Sofast Tech's services and website. By accessing or using our services, you agree to be bound by these Terms. If you disagree with any part of these Terms, you may not access our services.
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

                        {/* Additional Sections */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="border-t border-gray-200 pt-12"
                        >
                            <h2 className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-2xl lg:text-3xl mb-6">
                                8. Termination
                            </h2>
                            <div className="ml-0 lg:ml-6 space-y-4">
                                <p className="[font-family:'Poppins',Helvetica] font-normal text-gray-600 text-base leading-relaxed">
                                    Either party may terminate services under the following conditions:
                                </p>
                                <ul className="space-y-3">
                                    {[
                                        "For convenience with written notice as specified in the service agreement",
                                        "For cause if the other party breaches material terms and fails to cure within 30 days",
                                        "Immediately if the other party becomes insolvent or files for bankruptcy"
                                    ].map((point, idx) => (
                                        <li key={idx} className="flex items-start gap-3">
                                            <CheckCircle className="w-5 h-5 text-cyan-500 mt-0.5 flex-shrink-0" />
                                            <span className="[font-family:'Poppins',Helvetica] font-normal text-gray-600 text-base leading-relaxed">
                                                {point}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                                <p className="[font-family:'Poppins',Helvetica] font-normal text-gray-600 text-base leading-relaxed mt-4">
                                    Upon termination, you must pay for all services rendered up to the termination date.
                                </p>
                            </div>
                        </motion.div>

                        {/* Dispute Resolution & Governing Law */}
                        {[
                            {
                                num: 9,
                                title: "Dispute Resolution",
                                content: "In the event of any dispute arising from these Terms, both parties agree to first attempt resolution through good faith negotiation. If negotiation fails, disputes shall be resolved through binding arbitration in accordance with the rules of the American Arbitration Association. The arbitration shall take place in Colombo, Sri Lanka, and be conducted in English."
                            },
                            {
                                num: 10,
                                title: "Governing Law",
                                content: "These Terms shall be governed by and construed in accordance with the laws of Sri Lanka, without regard to its conflict of law provisions. You agree to submit to the exclusive jurisdiction of the courts located in Colombo, Sri Lanka for any disputes."
                            },
                            {
                                num: 11,
                                title: "Changes to Terms",
                                content: "We reserve the right to modify these Terms at any time. We will notify you of any changes by posting the new Terms on this page and updating the \"Last updated\" date. Your continued use of services after such modifications constitutes acceptance of the updated Terms."
                            }
                        ].map((section, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="border-t border-gray-200 pt-12"
                            >
                                <h2 className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-2xl lg:text-3xl mb-4">
                                    {section.num}. {section.title}
                                </h2>
                                <p className="ml-0 lg:ml-6 [font-family:'Poppins',Helvetica] font-normal text-gray-600 text-base leading-relaxed">
                                    {section.content}
                                </p>
                            </motion.div>
                        ))}

                        {/* Contact Information */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="border-t border-gray-200 pt-12"
                        >
                            <h2 className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-2xl lg:text-3xl mb-6">
                                12. Contact Information
                            </h2>
                            <p className="[font-family:'Poppins',Helvetica] font-normal text-gray-600 text-base leading-relaxed mb-6">
                                For questions about these Terms, please contact us:
                            </p>
                            <div className="bg-gradient-to-br from-[#1a1f3a] via-[#252b4a] to-[#1a1f3a] rounded-3xl p-8 text-white space-y-4 shadow-2xl border border-cyan-500/20">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                                        <Mail className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <p className="[font-family:'Poppins',Helvetica] font-normal text-white/60 text-sm">Email</p>
                                        <p className="[font-family:'Poppins',Helvetica] font-semibold text-white text-lg">legal@sofasttech.com</p>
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
