import { Button } from "../../components/ui/button";
import {
    ArrowRightIcon,
    CheckCircle2Icon,
    LayersIcon,
    CpuIcon,
    DatabaseIcon,
    ShieldCheckIcon,
    BarChart3Icon,
    RefreshCwIcon,
    SparklesIcon,
} from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";

// ─── Constants ────────────────────────────────────────────────────────────────
const SERVICES = [
    {
        id: "enterprise",
        icon: LayersIcon,
        accent: "#6a5acd",
        label: "Enterprise Application Development",
        tagline: "Built for Scale. Built to Last.",
        description:
            "We architect and build large-scale enterprise software — ERP, CRM, HRM, and custom portals — designed to handle thousands of concurrent users with 99.9% uptime SLAs.",
        features: [
            "Custom ERP & CRM systems",
            "Role-based access control (RBAC)",
            "Multi-tenant SaaS architecture",
            "Integration with legacy systems",
        ],
        image: "/developer_workspace_1.png",
        colSpan: 2,
        rowSpan: 2,
        gradient: "from-[#6a5acd] to-[#3d2f8f]",
        textColor: "text-white",
    },
    {
        id: "automation",
        icon: RefreshCwIcon,
        accent: "#00d4ff",
        label: "Process Automation",
        tagline: "Eliminate Manual Work",
        description:
            "Custom workflow automation engines that eliminate repetitive tasks, reduce errors, and free your team to focus on high-value work.",
        features: ["BPA & RPA solutions", "API-driven workflows", "Event-driven pipelines"],
        image: "/developer_collaboration.png",
        colSpan: 1,
        rowSpan: 1,
        gradient: "from-[#0e1b36] to-[#1a3060]",
        textColor: "text-white",
    },
    {
        id: "data",
        icon: DatabaseIcon,
        accent: "#6a5acd",
        label: "Data & Analytics",
        tagline: "Decisions Backed by Data",
        description:
            "Real-time dashboards, data warehouses, and BI integrations that turn your raw data into actionable business intelligence.",
        features: ["Custom dashboards", "Data warehouse design", "ETL pipelines"],
        image: "/image1-home4.png",
        colSpan: 1,
        rowSpan: 1,
        gradient: "from-[#ede9fe] to-[#c4b5fd]",
        textColor: "text-[#0e1b36]",
    },
    {
        id: "integration",
        icon: CpuIcon,
        accent: "#00d4ff",
        label: "System Integration & APIs",
        tagline: "Connect Everything",
        description:
            "We build the connective tissue between your systems — REST & GraphQL APIs, middleware, event brokers, and third-party integrations across your entire tech stack.",
        features: ["REST & GraphQL API design", "Microservices & event brokers", "Third-party API integrations", "Legacy system modernisation"],
        image: "/bg-s1-home4.jpg",
        colSpan: 3,
        rowSpan: 1,
        gradient: "from-[#00d4ff] to-[#0099bb]",
        textColor: "text-white",
    },
    {
        id: "security",
        icon: ShieldCheckIcon,
        accent: "#6a5acd",
        label: "Security & Compliance",
        tagline: "Zero-Trust by Default",
        description:
            "Security-first software with penetration testing, GDPR/HIPAA compliance guidelines, and continuous vulnerability scanning baked into the development lifecycle.",
        features: ["Penetration testing", "GDPR / HIPAA guidance", "Vulnerability scanning"],
        image: "/developer_workspace_1.png",
        colSpan: 1,
        rowSpan: 1,
        gradient: "from-[#f8fafc] to-[#cffafe]",
        textColor: "text-[#0e1b36]",
    },
    {
        id: "reporting",
        icon: BarChart3Icon,
        accent: "#00d4ff",
        label: "Reporting & BI Portals",
        tagline: "The Full Picture, Always",
        description:
            "Client-facing and internal reporting portals with real-time KPI tracking, exportable reports, and white-labelled dashboards.",
        features: ["KPI dashboards", "White-label portals", "Scheduled report delivery"],
        image: "/slide3-home4.jpg",
        colSpan: 2,
        rowSpan: 1,
        gradient: "from-[#0e1b36] to-[#6a5acd]",
        textColor: "text-white",
    },
];

const PROCESS_STEPS = [
    {
        step: "01",
        icon: "🧩",
        title: "Requirements & Architecture",
        body: "We start with deep discovery sessions to map your business processes, define system boundaries, and architect a solution that can grow with you.",
        color: "#6a5acd",
        align: "left",
    },
    {
        step: "02",
        icon: "🎨",
        title: "UX & Prototype Review",
        body: "Before any code is written, our UX team produces wireframes and interactive prototypes — signed off by you before development begins.",
        color: "#00d4ff",
        align: "right",
    },
    {
        step: "03",
        icon: "⚙️",
        title: "Iterative Development",
        body: "Two-week agile sprints with demo sessions, automated testing, and CI/CD pipelines. You see progress every fortnight.",
        color: "#6a5acd",
        align: "left",
    },
    {
        step: "04",
        icon: "🚀",
        title: "Deployment & Handover",
        body: "Zero-downtime deployment, staff training, full documentation, and an SLA-backed support package to keep your system running smoothly.",
        color: "#00d4ff",
        align: "right",
    },
];

const TECH_ITEMS = [
    "React", "TypeScript", "Node.js", "Python", "Java",
    "PostgreSQL", "MongoDB", "Redis", "Docker", "Kubernetes",
    "AWS", "Azure", "GCP", "GraphQL", "REST APIs",
    "Microservices", "Kafka", "Terraform",
];

const STATS = [
    { value: "$50M+", label: "Value Delivered" },
    { value: "100+", label: "Enterprise Projects" },
    { value: "98%", label: "Client Retention" },
    { value: "24/7", label: "SLA Support" },
];

const WHY_ITEMS = [
    "End-to-end ownership — from discovery to deployment",
    "Domain expertise across finance, health, logistics & more",
    "Agile delivery with bi-weekly demos and full transparency",
    "Scalable cloud-native architectures (AWS, Azure, GCP)",
    "Security-first development and code reviews",
    "Post-launch SLA support & dedicated account managers",
];

// ─── Bento Card ──────────────────────────────────────────────────────────────
function BentoCard({ card, index }: { card: typeof SERVICES[number]; index: number }) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: "-60px" });
    const isWide = card.colSpan === 3;

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, scale: 0.93, y: 28 }}
            animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: index * 0.07, ease: "easeOut" }}
            className="relative rounded-3xl overflow-hidden group cursor-pointer"
            style={{
                gridColumn: `span ${card.colSpan}`,
                gridRow: `span ${card.rowSpan}`,
                minHeight: card.rowSpan === 2 ? 460 : isWide ? 200 : 270,
            }}
        >
            <div className="absolute inset-0">
                <img src={card.image} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            </div>
            <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-92 group-hover:opacity-95 transition-opacity duration-500`} />

            <div className={`relative z-10 h-full flex flex-col justify-between p-8 ${card.textColor}`}>
                <div>
                    <div className="flex items-start justify-between mb-5">
                        <div className="w-11 h-11 rounded-2xl flex items-center justify-center" style={{ backgroundColor: "rgba(255,255,255,0.15)" }}>
                            <card.icon className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-bold tracking-wider opacity-60 uppercase">{card.tagline}</span>
                    </div>
                    <h3 className="font-extrabold text-2xl mb-3" style={{ fontFamily: "'Poppins', sans-serif" }}>
                        {card.label}
                    </h3>
                    <p className={`text-sm leading-relaxed opacity-80 ${isWide ? "max-w-2xl" : ""}`}>
                        {card.description}
                    </p>
                </div>

                <div className={`mt-6 ${isWide ? "flex flex-wrap gap-x-8 gap-y-2" : "space-y-2"}`}>
                    {card.features.map((f, fi) => (
                        <motion.div
                            key={fi}
                            initial={{ opacity: 0, x: -12 }}
                            animate={inView ? { opacity: 1, x: 0 } : {}}
                            transition={{ delay: 0.3 + index * 0.05 + fi * 0.07 }}
                            className="flex items-center gap-2"
                        >
                            <CheckCircle2Icon className="w-4 h-4 opacity-80 shrink-0" />
                            <span className="text-xs font-semibold opacity-90">{f}</span>
                        </motion.div>
                    ))}
                    <motion.a
                        href="/contact"
                        initial={{ opacity: 0 }}
                        animate={inView ? { opacity: 1 } : {}}
                        transition={{ delay: 0.5 + index * 0.05 }}
                        className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase mt-4 opacity-70 hover:opacity-100 transition-opacity"
                    >
                        Discuss Project <ArrowRightIcon className="w-3.5 h-3.5" />
                    </motion.a>
                </div>
            </div>
        </motion.div>
    );
}

// ─── Zigzag Process ───────────────────────────────────────────────────────────
function ZigzagStep({ step }: { step: typeof PROCESS_STEPS[number] }) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: "-80px" });
    const isLeft = step.align === "left";

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className={`relative flex flex-col lg:flex-row items-center gap-6 lg:gap-0 py-8 ${isLeft ? "" : "lg:flex-row-reverse"}`}
        >
            <div className={`lg:w-[calc(50%-4rem)] ${isLeft ? "lg:pr-12 lg:text-right" : "lg:pl-12"}`}>
                <span
                    className="inline-block text-xs font-black tracking-widest uppercase mb-2 px-3 py-1 rounded-full"
                    style={{ backgroundColor: `${step.color}18`, color: step.color }}
                >
                    Step {step.step}
                </span>
                <h3 className="font-extrabold text-[#0e1b36] text-2xl lg:text-3xl mb-3" style={{ fontFamily: "'Poppins', sans-serif" }}>
                    {step.title}
                </h3>
                <p className="text-gray-500 text-base leading-relaxed">{step.body}</p>
            </div>

            <div
                className="relative z-10 shrink-0 w-20 h-20 lg:mx-10 rounded-full flex items-center justify-center text-4xl shadow-xl border-4 border-white"
                style={{ backgroundColor: step.color }}
            >
                {step.icon}
                <motion.div
                    className="absolute inset-0 rounded-full"
                    style={{ border: `2px solid ${step.color}` }}
                    animate={{ scale: [1, 1.4], opacity: [0.5, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                />
            </div>

            <div className="hidden lg:block lg:w-[calc(50%-4rem)]" />
        </motion.div>
    );
}

// ─── Tech Marquee ──────────────────────────────────────────────────────────────
function TechMarquee() {
    const items = [...TECH_ITEMS, ...TECH_ITEMS];
    return (
        <div className="overflow-hidden py-6 relative">
            <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#0e1b36] to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#0e1b36] to-transparent z-10 pointer-events-none" />
            <motion.div
                className="flex gap-4 w-max"
                animate={{ x: ["0%", "-50%"] }}
                transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
            >
                {items.map((item, i) => (
                    <span
                        key={i}
                        className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/10 bg-white/5 text-white/80 text-sm font-semibold whitespace-nowrap"
                    >
                        <SparklesIcon className="w-3 h-3 text-[#6a5acd]" />
                        {item}
                    </span>
                ))}
            </motion.div>
        </div>
    );
}

// ─── Stat Card ────────────────────────────────────────────────────────────────
function StatCard({ stat, index }: { stat: typeof STATS[number]; index: number }) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: "-60px" });
    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: index * 0.1 }}
            className="text-center"
        >
            <div className="text-5xl font-extrabold text-white mb-2" style={{ fontFamily: "'Poppins', sans-serif" }}>
                {stat.value}
            </div>
            <div className="text-white/75 font-semibold text-sm uppercase tracking-widest">{stat.label}</div>
        </motion.div>
    );
}

// ─── Main Component ────────────────────────────────────────────────────────────
export const CustomSoftware = () => {
    return (
        <main className="bg-[#f8fafc]">

            {/* ── HERO ──────────────────────────────────────────────────────────── */}
            <section className="relative min-h-[700px] lg:min-h-[780px] flex items-center bg-[#0e1b36] overflow-x-hidden overflow-y-hidden">
                {/* Background image */}
                <div className="absolute inset-0">
                    <img
                        src="/custom-software-hero-bg.png"
                        alt=""
                        className="w-full h-full object-cover opacity-30"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#0e1b36]/95 via-[#0e1b36]/70 to-transparent" />
                </div>

                {/* Animated blobs */}
                <div className="absolute inset-0 pointer-events-none">
                    <motion.div
                        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
                        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute top-20 right-1/4 w-80 h-80 bg-[#6a5acd]/15 rounded-full blur-3xl"
                    />
                    <motion.div
                        animate={{ x: [0, -20, 0], y: [0, 20, 0] }}
                        transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute bottom-20 right-10 w-64 h-64 bg-[#00d4ff]/10 rounded-full blur-3xl"
                    />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 w-full py-24">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        {/* Left: text */}
                        <motion.div
                            initial={{ opacity: 0, x: -40 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.7 }}
                            className="space-y-7"
                        >
                            <span
                                className="inline-block text-white/90 font-semibold tracking-[0.15em] uppercase text-sm pl-3"
                                style={{ borderLeft: "4px solid #6a5acd" }}
                            >
                                Custom Software Development
                            </span>
                            <h1
                                className="font-extrabold text-white text-5xl lg:text-7xl leading-[1.08] uppercase"
                                style={{ fontFamily: "'Poppins', sans-serif" }}
                            >
                                Software Built <br />
                                <span style={{ color: "#6a5acd" }}>For You,</span>
                                <br />
                                Not Everyone.
                            </h1>
                            <p className="text-white/75 text-lg lg:text-xl leading-relaxed max-w-lg">
                                Off-the-shelf software holds your business back. We engineer bespoke systems — tailored to your exact workflow, scalable to your vision.
                            </p>
                            <div className="flex flex-wrap gap-4 pt-2">
                                <a
                                    href="/contact"
                                    className="inline-flex items-center gap-2 bg-[#6a5acd] text-white font-bold text-sm tracking-widest uppercase px-9 py-4 rounded-full hover:bg-[#5544bb] transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105"
                                >
                                    Start a Project <ArrowRightIcon className="w-4 h-4" />
                                </a>
                                <a
                                    href="/contact"
                                    className="inline-flex items-center gap-2 bg-white/10 border-2 border-white/30 text-white font-bold text-sm tracking-widest uppercase px-9 py-4 rounded-full hover:bg-white/20 transition-all duration-300"
                                >
                                    Request Demo
                                </a>
                            </div>
                        </motion.div>

                        {/* Right: dashboard image */}
                        <motion.div
                            initial={{ opacity: 0, x: 40, scale: 0.95 }}
                            animate={{ opacity: 1, x: 0, scale: 1 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="hidden lg:flex items-center justify-center"
                        >
                            <div className="relative">
                                <div className="absolute -inset-8 bg-[#6a5acd]/20 rounded-3xl blur-2xl" />
                                <img
                                    src="/custom-software-dashboard.png"
                                    alt="Custom software dashboard"
                                    className="relative w-full max-w-lg object-contain drop-shadow-2xl rounded-2xl"
                                />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ── BENTO SERVICES ────────────────────────────────────────────────── */}
            <section className="py-24 bg-[#f8fafc]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-14">
                        <motion.span initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="inline-block text-[#6a5acd] font-bold tracking-widest uppercase text-sm mb-3">
                            What We Build
                        </motion.span>
                        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="font-extrabold text-[#0e1b36] text-4xl lg:text-5xl mb-4" style={{ fontFamily: "'Poppins', sans-serif" }}>
                            Custom Software Services
                        </motion.h2>
                        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="text-gray-500 text-lg max-w-2xl mx-auto">
                            Six practice areas covering every layer of your software product — from architecture to analytics.
                        </motion.p>
                    </div>

                    <div
                        className="gap-5"
                        style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)" }}
                    >
                        {SERVICES.map((card, i) => (
                            <BentoCard key={card.id} card={card} index={i} />
                        ))}
                    </div>
                </div>
            </section>

            {/* ── STATS BAR ─────────────────────────────────────────────────────── */}
            <section className="py-20 bg-[#6a5acd]">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-10">
                        {STATS.map((stat, i) => (
                            <StatCard key={i} stat={stat} index={i} />
                        ))}
                    </div>
                </div>
            </section>

            {/* ── WHY CHOOSE US ─────────────────────────────────────────────────── */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.75 }}
                            className="relative"
                        >
                            <div className="absolute -top-8 -left-8 w-72 h-72 bg-[#6a5acd]/10 rounded-full blur-3xl -z-10" />
                            <div className="absolute -bottom-8 -right-8 w-72 h-72 bg-[#00d4ff]/10 rounded-full blur-3xl -z-10" />
                            <img src="/hero_images/work.png" alt="Our team at work" className="w-full max-w-xl mx-auto rounded-3xl object-cover shadow-2xl hover:scale-[1.02] transition-transform duration-500" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.75 }}
                            className="space-y-6"
                        >
                            <span className="inline-block text-[#6a5acd] font-bold tracking-widest uppercase text-sm">Why Choose SoFast Tech</span>
                            <h2 className="font-extrabold text-[#0e1b36] text-4xl lg:text-5xl leading-tight" style={{ fontFamily: "'Poppins', sans-serif" }}>
                                Your End-to-End Software Partner
                            </h2>
                            <p className="text-gray-500 text-lg leading-relaxed">
                                We don't just write code — we understand your business first. Every system we build is designed to solve real operational problems, integrate with your existing tools, and scale as you grow.
                            </p>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                                {WHY_ITEMS.map((item, i) => (
                                    <motion.li key={i} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.07 }} className="flex items-start gap-3">
                                        <CheckCircle2Icon className="w-5 h-5 text-[#6a5acd] mt-0.5 shrink-0" />
                                        <span className="text-gray-600 text-sm font-medium">{item}</span>
                                    </motion.li>
                                ))}
                            </ul>
                            <a href="/contact" className="inline-flex items-center gap-2 bg-[#0e1b36] text-white font-bold text-sm tracking-widest uppercase px-8 py-4 rounded-full hover:bg-[#6a5acd] transition-all duration-300 shadow-lg hover:shadow-xl mt-4">
                                Start Your Project <ArrowRightIcon className="w-4 h-4" />
                            </a>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ── ZIGZAG PROCESS ────────────────────────────────────────────────── */}
            <section className="py-24 bg-[#f8fafc]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-20">
                        <motion.span initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="inline-block text-[#6a5acd] font-bold tracking-widest uppercase text-sm mb-3">
                            How We Work
                        </motion.span>
                        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="font-extrabold text-[#0e1b36] text-4xl lg:text-5xl" style={{ fontFamily: "'Poppins', sans-serif" }}>
                            Our Development Process
                        </motion.h2>
                        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="text-gray-500 text-lg mt-4 max-w-xl mx-auto">
                            A proven, transparent delivery methodology refined across 100+ enterprise projects.
                        </motion.p>
                    </div>

                    <div className="relative max-w-4xl mx-auto">
                        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#6a5acd] via-[#00d4ff] to-[#6a5acd] opacity-20 hidden lg:block" />
                        <div className="space-y-6 lg:space-y-0">
                            {PROCESS_STEPS.map((step, i) => (
                                <ZigzagStep key={i} step={step} />
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ── TECH STACK — MARQUEE ──────────────────────────────────────────── */}
            <section className="py-20 bg-[#0e1b36]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-10">
                    <motion.span initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="inline-block text-[#00d4ff] font-bold tracking-widest uppercase text-sm mb-3">
                        Our Stack
                    </motion.span>
                    <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="font-extrabold text-white text-4xl lg:text-5xl" style={{ fontFamily: "'Poppins', sans-serif" }}>
                        Technologies We Master
                    </motion.h2>
                </div>
                <TechMarquee />
            </section>

            {/* ── CTA ───────────────────────────────────────────────────────────── */}
            <section className="py-24 bg-gradient-to-br from-[#6a5acd] via-[#4a3aad] to-[#00d4ff] relative" style={{ overflow: "clip" }}>
                <div className="absolute inset-0 pointer-events-none">
                    <motion.div animate={{ x: [0, 20, 0], y: [0, -15, 0] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
                    <motion.div animate={{ x: [0, -20, 0], y: [0, 15, 0] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }} className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
                </div>
                <div className="relative max-w-4xl mx-auto px-4 text-center">
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
                        <h2 className="font-extrabold text-white text-4xl lg:text-5xl mb-6 leading-tight" style={{ fontFamily: "'Poppins', sans-serif" }}>
                            Ready to Build Your Custom System?
                        </h2>
                        <p className="text-white/85 text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
                            Tell us your challenge. We'll design a bespoke solution and show you a demo within 5 business days.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a href="/contact" className="inline-flex items-center justify-center gap-2 bg-white text-[#0e1b36] font-bold text-sm tracking-widest uppercase px-10 py-5 rounded-full hover:bg-[#0e1b36] hover:text-white transition-all duration-300 shadow-xl hover:shadow-2xl">
                                Get a Free Quote <ArrowRightIcon className="w-4 h-4" />
                            </a>
                            <Button className="bg-white/15 border-2 border-white text-white font-bold text-sm tracking-widest uppercase px-10 py-5 rounded-full hover:bg-white hover:text-[#0e1b36] transition-all duration-300 h-auto">
                                Request a Demo
                            </Button>
                        </div>
                    </motion.div>
                </div>
            </section>

        </main>
    );
};
