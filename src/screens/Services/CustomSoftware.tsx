import {
    ArrowRightIcon,
    LayersIcon,
    CpuIcon,
    DatabaseIcon,
    ShieldCheckIcon,
    RefreshCwIcon,
    SparklesIcon,
} from "lucide-react";
import { motion } from "motion/react";

// ─── Constants ────────────────────────────────────────────────────────────────
const SERVICES = [
    {
        id: "enterprise",
        icon: LayersIcon,
        title: "Enterprise Architecture",
        description: "Robust, scalable ERP and CRM solutions engineered to automate operations and handle complex workflows effortlessly across your entire organization. We build platforms designed for uncompromising scale.",
        tags: ["ERP & CRM", "Microservices", "High Load Architecture"],
        gradient: "from-blue-600 to-indigo-600",
        tagStyle: "text-indigo-700 bg-indigo-50 border-indigo-200",
    },
    {
        id: "automation",
        icon: RefreshCwIcon,
        title: "Process Automation",
        description: "Intelligent workflow engines that eliminate manual input. We reduce human error and free your team for strategic, high-value tasks by automating repetitive processes with absolute precision.",
        tags: ["API Workflows", "BPA / RPA", "Event-Driven Logic"],
        gradient: "from-cyan-500 to-blue-500",
        tagStyle: "text-cyan-800 bg-cyan-50 border-cyan-200",
    },
    {
        id: "data",
        icon: DatabaseIcon,
        title: "Data Intelligence",
        description: "Unified data lakes and real-time BI dashboards that transform fragmented silos into actionable, precision decision-making frameworks. Always know the truth about your business.",
        tags: ["Data Warehousing", "ETL Pipelines", "Business Intelligence"],
        gradient: "from-rose-500 to-pink-600",
        tagStyle: "text-rose-700 bg-rose-50 border-rose-200",
    },
    {
        id: "integration",
        icon: CpuIcon,
        title: "System Integration",
        description: "Flawless connectivity across your legacy software and modern cloud stack. We design secure REST and GraphQL APIs that act as the vital, unbreakable glue for your enterprise.",
        tags: ["GraphQL / REST APIs", "Middleware Design", "Legacy Modernization"],
        gradient: "from-purple-500 to-fuchsia-600",
        tagStyle: "text-purple-700 bg-purple-50 border-purple-200",
    },
    {
        id: "security",
        icon: ShieldCheckIcon,
        title: "Security & Compliance",
        description: "Zero-trust architectures with continuous vulnerability scanning. We ensure GDPR, HIPAA, and SOC2 compliance out-of-the-box, making rigorous security an enabler, not a blocker.",
        tags: ["GDPR / HIPAA", "Penstration Testing", "Zero Trust Design"],
        gradient: "from-emerald-500 to-teal-500",
        tagStyle: "text-emerald-800 bg-emerald-50 border-emerald-200",
    }
];

const PROCESS_STEPS = [
    {
        num: "01",
        title: "Discovery & Blueprinting",
        desc: "We decode your business logic, map out complex user flows, and draw up a scalable system blueprint before writing a single line of code. Clarity is our core foundation.",
    },
    {
        num: "02",
        title: "UX Design & Prototyping",
        desc: "High-fidelity, interactive prototypes ensure we nail the user experience intuitively and align on hard requirements early.",
    },
    {
        num: "03",
        title: "Agile Engineering",
        desc: "Two-week development sprints packed with continuous integration, strict automated testing, and frequent, highly transparent demo sessions.",
    },
    {
        num: "04",
        title: "Deployment & Scale",
        desc: "Zero-downtime production launches, comprehensive hand-over documentation, and an SLA-backed support agreement for guaranteed long-term stability and iteration.",
    },
];




// ─── Main Page Component ───────────────────────────────────────────────────────
export const CustomSoftware = () => {
    return (
        <main className="bg-white selection:bg-slate-900 selection:text-white overflow-x-hidden">

            {/* ── MASSIVE TYPOGRAPHY HERO ───────────────────────────────────────── */}
            <section className="relative pt-32 lg:pt-40 pb-24 lg:pb-32 flex flex-col items-center justify-center text-center px-4 overflow-hidden bg-slate-50">
                {/* Background animated gradients - Mesh Gradient Effect */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    <motion.div
                        animate={{
                            x: [0, 100, 0],
                            y: [0, 50, 0],
                            scale: [1, 1.2, 1],
                        }}
                        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] bg-indigo-500/10 blur-[120px] rounded-full"
                    />
                    <motion.div
                        animate={{
                            x: [0, -80, 0],
                            y: [0, 120, 0],
                            scale: [1, 1.1, 1],
                        }}
                        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute top-[20%] -right-[10%] w-[45%] h-[45%] bg-cyan-500/10 blur-[100px] rounded-full"
                    />
                    <motion.div
                        animate={{
                            x: [0, 50, 0],
                            y: [0, -100, 0],
                        }}
                        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute -bottom-[10%] left-[20%] w-[40%] h-[40%] bg-purple-500/10 blur-[110px] rounded-full"
                    />
                    
                    {/* Floating Geometric Shapes for Depth */}
                    <motion.div 
                        animate={{ y: [0, -20, 0], rotate: 45 }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute top-1/4 left-10 w-12 h-12 border-2 border-indigo-200/30 rounded-lg hidden lg:block"
                    />
                    <motion.div 
                        animate={{ y: [0, 25, 0], rotate: -20 }}
                        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute bottom-1/3 right-12 w-16 h-16 border-2 border-cyan-200/30 rounded-full hidden lg:block"
                    />
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.9, ease: "easeOut" }}
                    className="relative z-10 max-w-6xl mx-auto w-full"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm mb-10 mx-auto">
                        <SparklesIcon className="w-4 h-4 text-indigo-600" />
                        <span className="text-sm font-bold text-slate-700 tracking-widest uppercase">Bespoke Enterprise Systems</span>
                    </div>

                    <h1 className="font-extrabold text-[#0e1b36] text-5xl md:text-7xl lg:text-8xl mb-8 leading-[1.05] tracking-tight uppercase" style={{ fontFamily: "'Poppins', sans-serif" }}>
                        Architected for <br className="hidden sm:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 drop-shadow-sm">
                            Peak Performance.
                        </span>
                    </h1>

                    <p className="text-gray-500 text-lg max-w-3xl mx-auto leading-relaxed mb-14">
                        We engineer robust, high-performance software that automates workflows, integrates deeply, and acts as the engine driving your business forward.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-5 justify-center mt-4 mb-20">

                        <a
                            href="#deck"
                            className="inline-flex items-center justify-center gap-2 bg-white text-[#0e1b36] font-bold text-sm tracking-widest uppercase px-10 py-5 rounded-full border border-slate-200 hover:border-indigo-300 hover:bg-slate-50 transition-all duration-300"
                        >
                            Explore Capabilities
                        </a>
                    </div>

                    {/* Floating Dashboard Abstract */}
                    <motion.div
                        initial={{ opacity: 0, y: 60 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="relative max-w-5xl mx-auto rounded-xl sm:rounded-[2.5rem] bg-white border border-slate-200/60 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] p-2 sm:p-4 overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/60 pointer-events-none" />
                        <img
                            src="/tech.hero.jpg"
                            alt="Dashboard abstract"
                            className="w-full rounded-lg sm:rounded-[2rem] border border-slate-100 object-cover bg-slate-50 relative z-10"
                            style={{ aspectRatio: "16/9", objectFit: "cover", objectPosition: "top" }}
                            onError={(e) => {
                                (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2070";
                            }}
                        />
                    </motion.div>
                </motion.div>
            </section>

            {/* ── STICKY DECK CAPABILITIES ─────────────────────────────────────── */}
            <section id="deck" className="py-32 bg-slate-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="text-center max-w-3xl mx-auto mb-20 sm:mb-32">
                        <motion.span
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="inline-block text-indigo-600 font-bold tracking-widest uppercase text-sm mb-3"
                        >
                            Core Competencies
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="font-extrabold text-[#0e1b36] text-4xl lg:text-5xl mb-4 leading-tight"
                            style={{ fontFamily: "'Poppins', sans-serif" }}
                        >
                            Intelligent systems,<br /> flawlessly executed.
                        </motion.h2>
                    </div>

                    {/* Stacking Cards Container */}
                    <div className="relative pb-32">
                        {SERVICES.map((card, idx) => (
                                <div
                                    key={card.id}
                                    className={`sticky w-full rounded-[2.5rem] sm:rounded-[3.5rem] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.1)] border border-white/40 p-8 sm:p-14 lg:p-20 flex flex-col lg:flex-row gap-12 lg:gap-20 items-center bg-white/60 backdrop-blur-[40px] transition-all hover:bg-white/80 group/card mb-16 last:mb-0`}
                                    style={{
                                        top: `calc(12vh + ${idx * 30}px)`, // Dynamic offset creates the deck stacking
                                        zIndex: idx + 10,
                                    }}
                                >
                                    {/* Subtle internal glow on hover */}
                                    <div className="absolute inset-0 rounded-[2.5rem] sm:rounded-[3.5rem] bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity pointer-events-none" />
                                {/* Left Hand: Content */}
                                <div className="w-full lg:w-1/2 space-y-8 lg:space-y-10 order-2 lg:order-1">
                                    <div className={`w-24 h-24 rounded-[2rem] flex items-center justify-center bg-gradient-to-br ${card.gradient} text-white shadow-2xl shadow-${card.gradient.split('to-')[1]}/40 group-hover/card:scale-110 transition-transform duration-500`}>
                                        <card.icon className="w-12 h-12" />
                                    </div>
                                    <h3 className="font-extrabold text-[#0e1b36] text-2xl lg:text-3xl mb-4" style={{ fontFamily: "'Poppins', sans-serif" }}>
                                        {card.title}
                                    </h3>
                                    <p className="text-gray-500 text-base leading-relaxed max-w-xl">
                                        {card.description}
                                    </p>
                                    <div className="flex flex-wrap gap-3 pt-4">
                                        {card.tags.map(tag => (
                                            <span key={tag} className={`px-4 py-2 rounded-full text-sm font-bold border ${card.tagStyle}`}>
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Right Hand: Abstract Graphic Area */}
                                <div className="w-full lg:w-1/2 order-1 lg:order-2 h-64 sm:h-80 lg:h-full lg:min-h-[500px] rounded-[2rem] sm:rounded-[2.5rem] bg-white relative overflow-hidden flex items-center justify-center shadow-inner border border-slate-100">
                                    {card.id !== "enterprise" && <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-10`} />}
                                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.7)_0%,transparent_80%)] mix-blend-overlay pointer-events-none" />
                                    {card.id === "enterprise" ? (
                                        <img src="/EA.png" alt={card.title} className="relative z-10 h-full w-full object-contain p-2 scale-110" />
                                    ) : card.id === "automation" ? (
                                        <img src="/process-automation.png" alt={card.title} className="relative z-10 h-full w-full object-contain p-2 scale-110" />
                                    ) : card.id === "data" ? (
                                        <img src="/DataIntelligence.webp" alt={card.title} className="relative z-10 h-full w-full object-contain p-2 scale-110" />
                                    ) : card.id === "integration" ? (
                                        <img src="/SI.png" alt={card.title} className="relative z-10 h-full w-full object-contain p-2 scale-120" />
                                    ) : card.id === "security" ? (
                                        <img src="/Important-IT-security-threats.png" alt={card.title} className="relative z-10 h-full w-full object-contain p-2 scale-150" />
                                    ) : (
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            whileInView={{ opacity: 0.15, scale: 1 }}
                                            transition={{ duration: 1 }}
                                            viewport={{ once: true, margin: "-100px" }}
                                        >
                                            <card.icon className={`w-40 h-40 sm:w-64 sm:h-64 filter blur-sm ${card.tagStyle.split(" ")[0]}`} />
                                        </motion.div>
                                    )}

                                    {/* Glass reflection */}
                                    <div className="absolute -top-[50%] -left-[50%] w-[200%] h-[200%] bg-gradient-to-br from-white/40 to-transparent rotate-[30deg] pointer-events-none" />
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </section>

            {/* ── GIANT TYPOGRAPHY PROCESS ───────────────────────────────────────── */}
            <section className="py-32 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-20">
                        <motion.span
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="inline-block text-indigo-600 font-bold tracking-widest uppercase text-sm mb-3"
                        >
                            Our Methodology
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="font-extrabold text-[#0e1b36] text-4xl lg:text-5xl leading-tight"
                            style={{ fontFamily: "'Poppins', sans-serif" }}
                        >
                            How we build.
                        </motion.h2>
                    </div>

                    <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                        {PROCESS_STEPS.map((step, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                className="relative p-8 lg:p-12 rounded-[2.5rem] bg-slate-50 border border-slate-200/60 hover:bg-white hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] hover:border-indigo-200 transition-all duration-500 group"
                            >
                                {/* Floating Number Asset */}
                                <div className="absolute -top-6 -left-6 w-20 h-20 rounded-3xl bg-white shadow-xl flex items-center justify-center text-4xl font-black text-indigo-600 border border-slate-100 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-500" style={{ fontFamily: "'Poppins', sans-serif" }}>
                                    {step.num}
                                </div>
                                <div className="mt-6 md:mt-8">
                                    <h3 className="font-extrabold text-[#0e1b36] text-2xl mb-4 group-hover:text-indigo-600 transition-colors" style={{ fontFamily: "'Poppins', sans-serif" }}>{step.title}</h3>
                                    <p className="text-gray-500 text-base leading-relaxed">{step.desc}</p>
                                </div>
                                
                                {/* Corner Accent */}
                                <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                    <SparklesIcon className="w-6 h-6 text-indigo-400" />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>



            {/* ── CTA SECTION ───────────────────────────────────────────────────── */}
            <section className="py-32 bg-slate-50">
                <div className="max-w-6xl mx-auto px-4 sm:px-6">
                    <div className="relative rounded-[3.5rem] overflow-hidden bg-[#0e1b36] py-28 px-8 text-center shadow-[0_40px_100px_-20px_rgba(14,27,54,0.4)]">
                        {/* Dynamic Mesh Glows */}
                        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-500/30 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none" />
                        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-cyan-500/20 blur-[100px] rounded-full -translate-x-1/2 translate-y-1/2 pointer-events-none" />

                        <div className="relative z-10">
                            <motion.h2 
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="font-extrabold text-white text-4xl md:text-5xl lg:text-6xl mb-8 leading-tight tracking-tight" 
                                style={{ fontFamily: "'Poppins', sans-serif" }}
                            >
                                Ready to orchestrate <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">scale?</span>
                            </motion.h2>
                            <motion.p 
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 }}
                                className="text-white/80 text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
                            >
                                Let's discuss your technical challenges and architect a solution that drives your business forward securely and rapidly.
                            </motion.p>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                            >
                                <a
                                    href="/contact"
                                    className="inline-flex items-center justify-center gap-3 bg-white text-[#0e1b36] font-bold text-sm tracking-widest uppercase px-12 py-6 rounded-full hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-white/20"
                                >
                                    Schedule Free Discovery <ArrowRightIcon className="w-5 h-5" />
                                </a>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

        </main>
    );
};
