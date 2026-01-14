
import { motion } from "motion/react";
import { Shield, FileText, Users, CreditCard, Lock, Scale, AlertCircle, CheckCircle } from "lucide-react";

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
        <main className="bg-[#1a1f3a] overflow-x-hidden">
            {/* Hero Section */}
            <section className="relative pt-[120px] pb-20 lg:pt-32 lg:pb-24 overflow-hidden">
                {/* Dynamic Background */}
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
                    >
                        Terms & <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">Conditions</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.6 }}
                        className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed"
                    >
                        Please read these terms carefully before using our services. They define the rules and regulations for the use of Sofast Tech's Website and Services.
                        <br/>
                        <span className="text-sm text-gray-400 block mt-4">Last updated: January 11, 2026</span>
                    </motion.p>
                </div>
            </section>

            {/* Main Content */}
            <div className="relative z-10 bg-white rounded-t-[40px] lg:rounded-t-[60px] px-6 py-16 lg:py-24 shadow-[0_-20px_40px_-15px_rgba(0,0,0,0.3)]">
                <div className="container mx-auto max-w-6xl">
                    
                    {/* Intro Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="bg-gradient-to-r from-cyan-50 to-purple-50 rounded-3xl p-8 lg:p-12 mb-16 text-center border border-cyan-100"
                    >
                        <p className="text-lg md:text-xl text-gray-700 leading-relaxed font-medium">
                            &quot;By accessing or using our services, you agree to be bound by these Terms. If you disagree with any part of these Terms, you may not access our services.&quot;
                        </p>
                    </motion.div>

                    {/* Fun Grid Layout */}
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
                                        <div className="w-14 h-14 rounded-2xl bg-cyan-50 group-hover:bg-cyan-100 flex items-center justify-center flex-shrink-0 transition-colors duration-300">
                                            <section.icon className="w-7 h-7 text-cyan-600 group-hover:text-cyan-700 transition-colors" />
                                        </div>
                                        <h2 className="text-2xl font-bold text-gray-900 group-hover:text-cyan-900 transition-colors">
                                            {index + 1}. {section.title}
                                        </h2>
                                    </div>

                                    <div className="space-y-4 flex-grow">
                                        {section.content && (
                                            <p className="text-gray-600 leading-relaxed">
                                                {section.content}
                                            </p>
                                        )}

                                        {section.points && (
                                            <ul className="space-y-3 mt-4">
                                                {section.points.map((point, idx) => (
                                                    <li key={idx} className="flex items-start gap-3">
                                                        <div className="mt-1 w-5 h-5 rounded-full bg-cyan-100 text-cyan-600 flex items-center justify-center flex-shrink-0 text-xs">✓</div>
                                                        <span className="text-gray-600 font-medium">{point}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}

                                        {section.subsections && (
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                                                {section.subsections.map((sub, idx) => (
                                                    <div key={idx} className="bg-gray-50 rounded-2xl p-6 border border-gray-100 group-hover:bg-white/80 transition-colors">
                                                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                                            {sub.title}
                                                        </h3>
                                                        <p className="text-gray-600 text-sm leading-relaxed">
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

                    {/* Termination Section - Full Width Feature */}
                     <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="bg-[#1a1f3a] rounded-3xl p-8 lg:p-12 mb-16 text-white relative overflow-hidden"
                    >
                         <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl" />
                         <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl" />

                         <div className="relative z-10">
                            <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                                <span className="text-cyan-400">8.</span> Termination
                            </h2>
                            
                            <div className="grid md:grid-cols-2 gap-8 items-center">
                                <div>
                                    <p className="text-gray-300 mb-6 text-lg">
                                        Either party may terminate services under the following conditions:
                                    </p>
                                    <ul className="space-y-4">
                                        {[
                                            "For convenience with written notice as specified in the service agreement",
                                            "For cause if the other party breaches material terms and fails to cure within 30 days",
                                            "Immediately if the other party becomes insolvent or files for bankruptcy"
                                        ].map((point, idx) => (
                                            <li key={idx} className="flex items-start gap-3">
                                                <CheckCircle className="w-6 h-6 text-cyan-400 flex-shrink-0" />
                                                <span className="text-gray-200">{point}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="bg-white/5 rounded-2xl p-6 border border-white/10 backdrop-blur-sm">
                                    <AlertCircle className="w-10 h-10 text-yellow-400 mb-4" />
                                    <p className="text-white font-medium">Important Note</p>
                                    <p className="text-gray-400 text-sm mt-2">
                                        Upon termination, you must pay for all services rendered up to the termination date. We believe in fair and transparent exit processes.
                                    </p>
                                </div>
                            </div>
                         </div>
                    </motion.div>

                    {/* Legal Columns: Dispute, Governing, Changes */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-20">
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
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-gray-50 rounded-3xl p-8 border border-gray-100 hover:bg-white hover:shadow-lg transition-all duration-300"
                            >
                                <span className="text-4xl font-bold text-gray-200 mb-4 block">{section.num}</span>
                                <h3 className="text-xl font-bold text-gray-900 mb-4">{section.title}</h3>
                                <p className="text-gray-600 text-sm leading-relaxed">
                                    {section.content}
                                </p>
                            </motion.div>
                        ))}
                    </div>



                </div>
            </div>
        </main>
    );
};
