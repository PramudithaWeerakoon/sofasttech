import { motion } from "motion/react";
import { Shield, Lock, Eye, FileCheck, Server, ShieldCheck, KeyRound, Cloud } from "lucide-react";
import { Compare } from "./ui/compare";

const securityFeatures = [
    {
        icon: Shield,
        title: "Enterprise Security",
        description: "Bank-level encryption and security protocols to protect your sensitive data and applications.",
        color: "from-[#00d4ff] to-[#0096c7]"
    },
    {
        icon: Lock,
        title: "Data Protection",
        description: "Advanced encryption methods ensure your data remains confidential and secure at all times.",
        color: "from-[#6a5acd] to-[#7b68ee]"
    },
    {
        icon: Eye,
        title: "24/7 Monitoring",
        description: "Round-the-clock security monitoring to detect and prevent potential threats immediately.",
        color: "from-[#00d4ff] to-[#0096c7]"
    },
    {
        icon: FileCheck,
        title: "Compliance Ready",
        description: "GDPR, HIPAA, and ISO certified solutions that meet international security standards.",
        color: "from-[#6a5acd] to-[#7b68ee]"
    }
];



const InsecureCode = () => (
    <div className="w-full h-full bg-[#1e1e1e] p-6 lg:p-8 font-mono text-sm lg:text-base text-gray-300 overflow-hidden leading-relaxed select-none">
        <div className="flex items-center gap-2 mb-4 opacity-50">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="ml-2 text-xs">legacy_auth.js</span>
        </div>
        <div className="relative">
            <div className="absolute -right-4 top-0 bg-red-500/20 text-red-500 text-[10px] px-2 py-1 rounded border border-red-500/50">VULNERABLE</div>
            <pre>
                <span className="text-purple-400">function</span> <span className="text-blue-400">authenticate</span>(user, pass) {'{'}{'\n'}
                {'  '}<span className="text-gray-500">// TODO: Add encryption later</span>{'\n'}
                {'  '}<span className="text-pink-400">if</span> (user === <span className="text-green-400">'admin'</span> && pass === <span className="text-green-400">'password123'</span>) {'{'}{'\n'}
                {'    '}<span className="text-blue-400">return</span> <span className="text-green-400">true</span>;{'\n'}
                {'  '}{'}'} <span className="text-pink-400">else</span> {'{'}{'\n'}
                {'    '}<span className="text-blue-400">return</span> <span className="text-green-400">false</span>;{'\n'}
                {'  '}{'}'}{'\n'}
                {'}'}
            </pre>
            <div className="mt-4 p-2 bg-red-500/10 border-l-2 border-red-500 text-red-400 text-xs">
                ⚠️ Hardcoded credentials detected
            </div>
            <div className="mt-2 p-2 bg-red-500/10 border-l-2 border-red-500 text-red-400 text-xs">
                ⚠️ No Hashing
            </div>
        </div>
    </div>
);

const SecureCode = () => (
    <div className="w-full h-full bg-[#0d1117] p-6 lg:p-8 font-mono text-sm lg:text-base text-gray-300 overflow-hidden leading-relaxed select-none">
        <div className="flex items-center gap-2 mb-4 opacity-50">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="ml-2 text-xs">secure_auth_v2.ts</span>
        </div>
        <div className="relative">
            <div className="absolute -right-4 top-0 bg-green-500/20 text-green-500 text-[10px] px-2 py-1 rounded border border-green-500/50">SECURE</div>
            <pre>
                <span className="text-purple-400">async function</span> <span className="text-blue-400">authenticate</span>(user, pass) {'{'}{'\n'}
                {'  '}<span className="text-purple-400">try</span> {'{'}{'\n'}
                {'    '}<span className="text-purple-400">const</span> hash = <span className="text-blue-400">await</span> bcrypt.hash(pass, SALT);{'\n'}
                {'    '}<span className="text-purple-400">const</span> isValid = <span className="text-blue-400">await</span> verify(user, hash);{'\n'}
                {'    '}<span className="text-blue-400">return</span> isValid ? generateToken(user) : <span className="text-green-400">null</span>;{'\n'}
                {'  '}{'}'} <span className="text-purple-400">catch</span> (err) {'{'}{'\n'}
                {'    '}logger.error(<span className="text-green-400">'Auth Failed'</span>, err);{'\n'}
                {'    '}<span className="text-pink-400">throw</span> <span className="text-blue-400">new</span> AuthError();{'\n'}
                {'  '}{'}'}{'\n'}
                {'}'}
            </pre>
            <div className="mt-4 p-2 bg-green-500/10 border-l-2 border-green-500 text-green-400 text-xs">
                ✅ Bcrypt Hashing & Salting
            </div>
            <div className="mt-2 p-2 bg-green-500/10 border-l-2 border-green-500 text-green-400 text-xs">
                ✅ Secure Token Generation
            </div>
        </div>
    </div>
);

export const SecuritySection = () => {
    return (
        <section className="relative py-20 lg:py-28 bg-[rgb(33,28,69)] overflow-hidden">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-20 left-10 w-72 h-72 bg-[#00d4ff] rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#6a5acd] rounded-full blur-3xl animate-pulse delay-1000"></div>
            </div>

            <div className="relative px-8 lg:px-16 xl:px-24 2xl:px-32">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <p className="text-[#00d4ff] font-semibold text-sm tracking-wider uppercase mb-4">
                        // SECURE DATA HANDLING
                    </p>
                    <h2 className="[font-family:'Poppins',Helvetica] font-bold text-white text-3xl lg:text-4xl xl:text-5xl tracking-tight leading-tight mb-4">
                        Enterprise-Grade Security
                        <br />
                        You Can Trust
                    </h2>
                    <p className="[font-family:'Poppins',Helvetica] font-normal text-gray-400 text-base lg:text-lg max-w-3xl mx-auto">
                        We implement industry-leading security measures to protect your data and ensure
                        <br className="hidden lg:block" />
                        compliance with international standards.
                    </p>
                </motion.div>

                {/* Main Content with Single Evervault Card */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto mb-20">
                    {/* Left - Evervault Card */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="flex justify-center"
                    >
                        <div className="border border-white/[0.2] p-2 relative w-full h-[500px] lg:h-[600px] bg-white/5 backdrop-blur-sm rounded-3xl overflow-hidden shadow-2xl">
                            <Compare
                                firstImage={<InsecureCode />}
                                secondImage={<SecureCode />}
                                firstImageClassName="object-cover object-left-top"
                                secondImageClassname="object-cover object-left-top"
                                className="h-full w-full rounded-2xl"
                                slideMode="hover"
                            />
                        </div>
                    </motion.div>

                    {/* Right - Security Information */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <h3 className="[font-family:'Poppins',Helvetica] font-bold text-white text-2xl lg:text-3xl mb-6">
                            Enterprise-Level Data Protection
                        </h3>
                        <p className="[font-family:'Poppins',Helvetica] font-normal text-gray-400 text-base lg:text-lg leading-relaxed mb-8">
                            Your data security is our top priority. We implement military-grade encryption,
                            multi-layered security protocols, and continuous monitoring to ensure your sensitive
                            information remains protected at all times. Our infrastructure is built on zero-trust
                            architecture with end-to-end encryption for all data in transit and at rest.
                        </p>

                        {/* Security Features List */}
                        <div className="space-y-4">
                            {securityFeatures.map((feature, index) => {
                                const IconComponent = feature.icon;
                                return (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, x: 20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                                        className="flex items-start gap-4"
                                    >
                                        <div className={`flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br ${feature.color} flex items-center justify-center`}>
                                            <IconComponent className="w-5 h-5 text-white" />
                                        </div>
                                        <div>
                                            <h4 className="[font-family:'Poppins',Helvetica] font-semibold text-white text-base mb-1">
                                                {feature.title}
                                            </h4>
                                            <p className="[font-family:'Poppins',Helvetica] font-normal text-gray-400 text-sm leading-relaxed">
                                                {feature.description}
                                            </p>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </motion.div>
                </div>


            </div>
        </section>
    );
};
