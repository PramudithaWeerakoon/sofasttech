import {
    ArrowRightIcon,
    LayersIcon,
    CpuIcon,
    DatabaseIcon,
    ShieldCheckIcon,
    RefreshCwIcon,
    SparklesIcon,
    Code2Icon,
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

const TECH_ITEMS = [
    "AWS", "Google Cloud", "Azure", "Docker", "Kubernetes", "Terraform",
    "React", "Node.js", "Python", "TypeScript", "GraphQL", "PostgreSQL",
    "Redis", "Kafka", "Elasticsearch", "Microservices", "CI/CD"
];


// ─── Main Page Component ───────────────────────────────────────────────────────
export const CustomSoftware = () => {
    return (
        <main className="bg-white selection:bg-slate-900 selection:text-white overflow-x-hidden">

            {/* ── MASSIVE TYPOGRAPHY HERO ───────────────────────────────────────── */}
            <section className="relative pt-32 lg:pt-40 pb-24 lg:pb-32 flex flex-col items-center justify-center text-center px-4 overflow-hidden bg-slate-50">
                {/* Background animated gradients */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden flex items-center justify-center">
                    <motion.div
                        animate={{ scale: [1, 1.1, 1], rotate: [0, 90, 0] }}
                        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                        className="w-[600px] h-[600px] sm:w-[800px] sm:h-[800px] bg-gradient-to-tr from-indigo-500/10 via-purple-500/10 to-transparent blur-[120px] rounded-full absolute"
                    />
                    <motion.div
                        animate={{ scale: [1, 1.2, 1], rotate: [0, -90, 0] }}
                        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                        className="w-[500px] h-[500px] sm:w-[700px] sm:h-[700px] bg-gradient-to-tr from-cyan-500/10 to-blue-500/10 blur-[100px] rounded-full absolute"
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

                    <h1 className="font-extrabold text-white text-4xl md:text-6xl lg:text-7xl mb-6 leading-[1.1] uppercase drop-shadow-lg" style={{ fontFamily: "'Poppins', sans-serif", color: "#0e1b36" }}>
                        Architected for <br className="hidden sm:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-cyan-500">
                            Unprecedented Scale.
                        </span>
                    </h1>

                    <p className="text-gray-500 text-lg max-w-3xl mx-auto leading-relaxed mb-14">
                        We engineer robust, high-performance software that automates workflows, integrates deeply, and acts as the engine driving your business forward.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-5 justify-center mt-4 mb-20">
                        <a
                            href="/contact"
                            className="inline-flex items-center justify-center gap-2 bg-[#0e1b36] text-white font-bold text-sm tracking-widest uppercase px-10 py-5 rounded-full hover:bg-indigo-600 transition-all duration-300 shadow-lg hover:shadow-xl"
                        >
                            Start Your Project <ArrowRightIcon className="w-4 h-4" />
                        </a>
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
                                className={`sticky w-full rounded-[2.5rem] sm:rounded-[3.5rem] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.15)] border border-slate-200/50 p-8 sm:p-14 lg:p-20 flex flex-col lg:flex-row gap-12 lg:gap-20 items-center bg-white/95 backdrop-blur-xl transition-all mb-16 last:mb-0`}
                                style={{
                                    top: `calc(10vh + ${idx * 30}px)`, // Dynamic offset creates the deck stacking
                                    zIndex: idx + 10,
                                }}
                            >
                                {/* Left Hand: Content */}
                                <div className="w-full lg:w-1/2 space-y-8 lg:space-y-10 order-2 lg:order-1">
                                    <div className={`w-20 h-20 rounded-[1.5rem] flex items-center justify-center bg-gradient-to-br ${card.gradient} text-white shadow-2xl shadow-${card.gradient.split('to-')[1]}/30`}>
                                        <card.icon className="w-10 h-10" />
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

                    <div className="max-w-6xl mx-auto space-y-4">
                        {PROCESS_STEPS.map((step, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.6, delay: i * 0.1 }}
                                className="flex flex-col md:flex-row gap-6 md:gap-16 items-start py-10 md:py-16 border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors rounded-3xl md:px-12 group"
                            >
                                <div className="text-6xl md:text-7xl font-extrabold text-slate-200 leading-none shrink-0 group-hover:text-indigo-100 transition-colors" style={{ fontFamily: "'Poppins', sans-serif" }}>
                                    {step.num}
                                </div>
                                <div className="pt-2 md:pt-4">
                                    <h3 className="font-extrabold text-[#0e1b36] text-xl mb-2 group-hover:text-indigo-600 transition-colors" style={{ fontFamily: "'Poppins', sans-serif" }}>{step.title}</h3>
                                    <p className="text-gray-500 text-sm leading-relaxed max-w-2xl">{step.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── TECH MARQUEE ─────────────────────────────────────────────────── */}
            <section className="py-24 bg-slate-50 border-y border-slate-200 overflow-hidden">
                <div className="text-center mb-16">
                    <h3 className="text-xs font-black tracking-widest uppercase text-slate-400">Our Certified Stack</h3>
                </div>

                <div className="relative">
                    <div className="absolute left-0 top-0 bottom-0 w-32 sm:w-64 bg-gradient-to-r from-slate-50 to-transparent z-10 pointer-events-none" />
                    <div className="absolute right-0 top-0 bottom-0 w-32 sm:w-64 bg-gradient-to-l from-slate-50 to-transparent z-10 pointer-events-none" />

                    <motion.div
                        className="flex gap-6 w-max"
                        animate={{ x: ["0%", "-50%"] }}
                        transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
                    >
                        {[...TECH_ITEMS, ...TECH_ITEMS].map((item, i) => (
                            <div key={i} className="flex items-center gap-3 px-8 py-5 rounded-2xl bg-white border border-slate-200 shadow-sm text-slate-700 font-bold text-base hover:border-indigo-300 transition-colors group cursor-default">
                                <Code2Icon className="w-5 h-5 text-indigo-500 group-hover:text-indigo-600" />
                                {item}
                            </div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* ── CTA SECTION ───────────────────────────────────────────────────── */}
            <section className="py-32 bg-white">
                <div className="max-w-6xl mx-auto px-4 sm:px-6">
                    <div className="relative rounded-[3rem] sm:rounded-[4rem] overflow-hidden bg-slate-900 border border-slate-800 py-24 px-8 text-center shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)]">
                        {/* Glow effects */}
                        <div className="absolute top-0 right-0 w-[500px] sm:w-[800px] h-[500px] sm:h-[800px] bg-indigo-500/20 blur-[130px] rounded-full translate-x-1/3 -translate-y-1/3 pointer-events-none" />
                        <div className="absolute bottom-0 left-0 w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] bg-cyan-500/15 blur-[100px] rounded-full -translate-x-1/3 translate-y-1/3 pointer-events-none" />

                        <div className="relative z-10">
                            <h2 className="font-extrabold text-white text-4xl lg:text-5xl mb-6 leading-tight" style={{ fontFamily: "'Poppins', sans-serif" }}>Ready to orchestrate scale?</h2>
                            <p className="text-white/85 text-xl max-w-3xl mx-auto mb-10 leading-relaxed font-medium">
                                Let's discuss your technical challenges and architect a solution that drives your business forward securely and rapidly.
                            </p>
                            <a
                                href="/contact"
                                className="inline-flex items-center justify-center gap-2 bg-white text-[#0e1b36] font-bold text-sm tracking-widest uppercase px-10 py-5 rounded-full hover:bg-[#0e1b36] hover:text-white transition-all duration-300 shadow-xl hover:shadow-2xl"
                            >
                                Schedule Free Discovery Call <ArrowRightIcon className="w-4 h-4" />
                            </a>
                        </div>
                    </div>
                </div>
            </section>

        </main>
    );
};
