import {
    ArrowRightIcon,
    CheckCircle2Icon,
    UsersIcon,
    HeartIcon,
    LightbulbIcon,
    ShieldCheckIcon,
    StarIcon,
} from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";

// ─── Constants ────────────────────────────────────────────────────────────────


const VALUES = [
    {
        icon: LightbulbIcon,
        title: "Innovation First",
        description: "We stay ahead of emerging technologies to build tomorrow's solutions today — never settling for the ordinary.",
        accent: "#6a5acd",
        bg: "from-[#6a5acd]/10 to-[#6a5acd]/5",
    },
    {
        icon: HeartIcon,
        title: "Client-Obsessed",
        description: "Every decision we make starts and ends with one question: does this create real value for our clients?",
        accent: "#00d4ff",
        bg: "from-[#00d4ff]/10 to-[#00d4ff]/5",
    },
    {
        icon: ShieldCheckIcon,
        title: "Quality Without Compromise",
        description: "Rigorous code reviews, automated testing, and security baked in from day one — we ship with confidence.",
        accent: "#6a5acd",
        bg: "from-[#6a5acd]/10 to-[#6a5acd]/5",
    },
    {
        icon: UsersIcon,
        title: "Radical Transparency",
        description: "No black boxes. Weekly demos, daily standups, and absolute openness about progress, challenges, and timelines.",
        accent: "#00d4ff",
        bg: "from-[#00d4ff]/10 to-[#00d4ff]/5",
    },
];

const EXPERTISE = [
    { label: "Web Development", percent: 95, color: "#00d4ff" },
    { label: "Mobile App Development", percent: 88, color: "#6a5acd" },
    { label: "Cloud & DevOps", percent: 82, color: "#00d4ff" },
    { label: "UI / UX Design", percent: 90, color: "#6a5acd" },
    { label: "Enterprise Software", percent: 85, color: "#00d4ff" },
];

const WHY_US = [
    "Dedicated teams that extend yours seamlessly",
    "Agile delivery with full client visibility",
    "Post-launch SLA support & maintenance",
    "SEO-ready & accessibility-compliant builds",
    "Competitive pricing with no hidden costs",
    "120+ projects delivered across 20+ countries",
];



// ─── Expertise Bar ────────────────────────────────────────────────────────────
function ExpertiseBar({ item, index }: { item: typeof EXPERTISE[number]; index: number }) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: "-40px" });

    return (
        <div ref={ref}>
            <div className="flex justify-between mb-2">
                <span className="text-[#0e1b36] font-semibold text-sm">{item.label}</span>
                <span className="font-bold text-sm" style={{ color: item.color }}>{item.percent}%</span>
            </div>
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <motion.div
                    className="h-full rounded-full"
                    style={{ backgroundColor: item.color }}
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${item.percent}%` } : { width: 0 }}
                    transition={{ duration: 1.2, delay: index * 0.1, ease: "easeOut" }}
                />
            </div>
        </div>
    );
}

// ─── Main Component ────────────────────────────────────────────────────────────
export const AboutUs = () => {
    const whoRef = useRef<HTMLDivElement>(null);
    const whoInView = useInView(whoRef, { once: true, margin: "-80px" });

    return (
        <main className="bg-[#f8fafc] overflow-x-hidden" style={{ fontFamily: "'Poppins', sans-serif" }}>

            {/* ── HERO ─────────────────────────────────────────────────────────── */}
            <section className="relative h-[540px] lg:h-[680px] flex items-center overflow-hidden bg-[#0e1b36]">
                {/* Animated gradient orbs */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    <motion.div
                        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
                        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] bg-[#6a5acd]/20 rounded-full blur-[100px]"
                    />
                    <motion.div
                        animate={{ x: [0, -25, 0], y: [0, 20, 0] }}
                        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute bottom-[-10%] right-[-5%] w-[600px] h-[500px] bg-[#00d4ff]/15 rounded-full blur-[120px]"
                    />
                </div>

                {/* Background image with overlay */}
                <div className="absolute inset-0">
                    <img src="/bg-pheader.jpg" alt="" className="w-full h-full object-cover opacity-20" />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#0e1b36]/90 via-[#0e1b36]/70 to-[#0e1b36]/40" />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 w-full">
                    {/* Breadcrumb */}
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="flex items-center gap-2 text-white/50 text-sm font-medium mb-8 tracking-widest uppercase"
                    >
                        <a href="/" className="hover:text-[#00d4ff] transition-colors">Home</a>
                        <span className="text-[#00d4ff]">›</span>
                        <span className="text-white">About Us</span>
                    </motion.div>

                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="inline-block text-[#00d4ff] font-bold tracking-widest uppercase text-sm mb-5"
                    >
                        Who We Are
                    </motion.span>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.1 }}
                        className="font-extrabold text-white text-4xl md:text-6xl lg:text-7xl leading-[1.1] mb-6 uppercase"
                        style={{ fontFamily: "'Poppins', sans-serif" }}
                    >
                        Building Software <br className="hidden sm:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00d4ff] to-[#6a5acd]">
                            That Matters.
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="text-white/75 text-lg lg:text-xl leading-relaxed max-w-2xl mb-10"
                    >
                        SoFast Tech is a premier software engineering company helping enterprises and startups worldwide build technology that drives real business growth.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="flex flex-col sm:flex-row gap-4"
                    >
                        <a
                            href="/contact"
                            className="inline-flex items-center justify-center gap-2 bg-[#00d4ff] text-[#0e1b36] font-bold text-sm tracking-widest uppercase px-8 py-4 rounded-full hover:bg-white transition-all duration-300 shadow-lg hover:shadow-xl"
                        >
                            Work With Us <ArrowRightIcon className="w-4 h-4" />
                        </a>
                        <a
                            href="/projects"
                            className="inline-flex items-center justify-center gap-2 bg-white/10 border border-white/20 text-white font-bold text-sm tracking-widest uppercase px-8 py-4 rounded-full hover:bg-white/20 transition-all duration-300"
                        >
                            View Our Work
                        </a>
                    </motion.div>
                </div>
            </section>



            {/* ── WHO WE ARE ────────────────────────────────────────────────────── */}
            <section className="py-24 bg-[#f8fafc]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div ref={whoRef} className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        {/* Image side */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={whoInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.8 }}
                            className="relative"
                        >
                            <div className="absolute -top-8 -left-8 w-72 h-72 bg-[#6a5acd]/10 rounded-full blur-3xl -z-10" />
                            <div className="absolute -bottom-8 -right-8 w-72 h-72 bg-[#00d4ff]/10 rounded-full blur-3xl -z-10" />
                            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                                <img
                                    src="/chooseus.png"
                                    alt="SoFast Tech Team"
                                    className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
                                />
                                {/* Floating badge */}
                                <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm rounded-2xl px-5 py-4 shadow-xl">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#6a5acd] to-[#00d4ff] flex items-center justify-center">
                                            <StarIcon className="w-5 h-5 text-white" />
                                        </div>
                                        <div>
                                            <p className="font-extrabold text-[#0e1b36] text-sm">Top-Rated Agency</p>
                                            <p className="text-gray-500 text-xs">Trusted by 100+ global clients</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Content side */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            animate={whoInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.8 }}
                            className="space-y-6"
                        >
                            <span className="inline-block text-[#6a5acd] font-bold tracking-widest uppercase text-sm">
                                About SoFast Tech
                            </span>
                            <h2
                                className="font-extrabold text-[#0e1b36] text-4xl lg:text-5xl leading-tight"
                                style={{ fontFamily: "'Poppins', sans-serif" }}
                            >
                                Your Trusted Partner for Software Innovation
                            </h2>
                            <p className="text-gray-500 text-lg leading-relaxed">
                                Founded with a passion for engineering excellence, SoFast Tech has grown into a full-service software company delivering world-class web, mobile, and enterprise solutions. We act as a technology extension of your business — transparent, accountable, and obsessed with quality.
                            </p>
                            <blockquote className="border-l-4 border-[#00d4ff] pl-5 py-1 italic text-gray-600 font-medium">
                                "We don't just write code. We architect the technology backbone that lets your business scale fearlessly."
                            </blockquote>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                                {WHY_US.map((item, i) => (
                                    <motion.li
                                        key={i}
                                        initial={{ opacity: 0, y: 12 }}
                                        animate={whoInView ? { opacity: 1, y: 0 } : {}}
                                        transition={{ duration: 0.4, delay: 0.3 + i * 0.07 }}
                                        className="flex items-start gap-3"
                                    >
                                        <CheckCircle2Icon className="w-5 h-5 text-[#00d4ff] mt-0.5 shrink-0" />
                                        <span className="text-gray-600 text-sm font-medium">{item}</span>
                                    </motion.li>
                                ))}
                            </ul>
                            <a
                                href="/contact"
                                className="inline-flex items-center gap-2 bg-[#0e1b36] text-white font-bold text-sm tracking-widest uppercase px-8 py-4 rounded-full hover:bg-[#6a5acd] transition-all duration-300 shadow-lg hover:shadow-xl mt-4"
                            >
                                Start a Conversation <ArrowRightIcon className="w-4 h-4" />
                            </a>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ── MISSION / VISION / VALUES ─────────────────────────────────────── */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <motion.span
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="inline-block text-[#00d4ff] font-bold tracking-widest uppercase text-sm mb-3"
                        >
                            What Drives Us
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="font-extrabold text-[#0e1b36] text-4xl lg:text-5xl leading-tight"
                            style={{ fontFamily: "'Poppins', sans-serif" }}
                        >
                            Our Core Values
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="text-gray-500 text-lg mt-4 max-w-2xl mx-auto leading-relaxed"
                        >
                            These aren't just words on a wall — they're the principles embedded into every line of code we write and every relationship we build.
                        </motion.p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {VALUES.map((v, i) => {
                            const Icon = v.icon;
                            return (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.55, delay: i * 0.1 }}
                                    className={`bg-gradient-to-br ${v.bg} rounded-3xl p-10 border border-gray-100 hover:shadow-lg transition-shadow duration-300 group`}
                                >
                                    <div
                                        className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300"
                                        style={{ backgroundColor: `${v.accent}20` }}
                                    >
                                        <Icon className="w-7 h-7" style={{ color: v.accent }} />
                                    </div>
                                    <h3
                                        className="font-extrabold text-[#0e1b36] text-xl mb-3"
                                        style={{ fontFamily: "'Poppins', sans-serif" }}
                                    >
                                        {v.title}
                                    </h3>
                                    <p className="text-gray-500 text-base leading-relaxed">{v.description}</p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ── EXPERTISE BARS ────────────────────────────────────────────────── */}
            <section className="py-24 bg-[#f8fafc]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        {/* Left: bars */}
                        <div>
                            <motion.span
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="inline-block text-[#6a5acd] font-bold tracking-widest uppercase text-sm mb-3"
                            >
                                Our Expertise
                            </motion.span>
                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 }}
                                className="font-extrabold text-[#0e1b36] text-4xl lg:text-5xl mb-4 leading-tight"
                                style={{ fontFamily: "'Poppins', sans-serif" }}
                            >
                                Expertise Across Every Layer
                            </motion.h2>
                            <motion.p
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                                className="text-gray-500 text-lg mb-12 leading-relaxed"
                            >
                                We hire and continuously upskill the best engineers across every major technology domain, so your project is always in expert hands.
                            </motion.p>
                            <div className="space-y-7">
                                {EXPERTISE.map((item, i) => (
                                    <ExpertiseBar key={i} item={item} index={i} />
                                ))}
                            </div>
                        </div>

                        {/* Right: image with overlaid mission/vision cards */}
                        <div className="relative flex items-center justify-center">
                            <div className="absolute -top-6 -left-6 w-64 h-64 bg-[#6a5acd]/8 rounded-full blur-3xl" />
                            <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-[#00d4ff]/8 rounded-full blur-3xl" />
                            <div className="relative grid grid-cols-2 gap-5 w-full max-w-md">
                                {[
                                    { label: "Our Mission", text: "Empower businesses with software that solves real problems and creates lasting competitive advantage.", img: "/developer_workspace_1.png" },
                                    { label: "Our Vision", text: "To be the most trusted technology partner for bold businesses building the future.", img: "/developer_collaboration.png" },
                                    { label: "Our Philosophy", text: "Great software is built on clarity, collaboration, and continuous improvement — never on shortcuts.", img: "/web_apps.webp" },
                                    { label: "Our Approach", text: "Agile by nature, enterprise in quality. We build iteratively, ship fast, and improve constantly.", img: "/maintainweb.jpg" },
                                ].map((card, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.5, delay: i * 0.1 }}
                                        className="relative group rounded-2xl overflow-hidden aspect-square shadow-md hover:shadow-xl transition-shadow duration-300"
                                        style={{ marginTop: i % 2 === 1 ? 28 : 0 }}
                                    >
                                        <img src={card.img} alt={card.label} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                                        <div className="absolute bottom-0 left-0 p-4">
                                            <p className="text-white font-bold text-sm">{card.label}</p>
                                            <p className="text-white/70 text-xs leading-snug mt-1 hidden group-hover:block transition-all">{card.text}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── CTA ──────────────────────────────────────────────────────────── */}
            <section className="py-24 bg-gradient-to-br from-[#6a5acd] via-[#4a3aad] to-[#0e1b36] relative" style={{ overflow: "clip" }}>
                <div className="absolute inset-0 pointer-events-none">
                    <motion.div animate={{ x: [0, 20, 0], y: [0, -15, 0] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
                    <motion.div animate={{ x: [0, -20, 0], y: [0, 15, 0] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }} className="absolute bottom-0 right-0 w-96 h-96 bg-[#00d4ff]/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
                </div>
                <div className="relative max-w-4xl mx-auto px-4 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        <h2
                            className="font-extrabold text-white text-4xl lg:text-5xl mb-6 leading-tight"
                            style={{ fontFamily: "'Poppins', sans-serif" }}
                        >
                            Ready to Build Something Great?
                        </h2>
                        <p className="text-white/85 text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
                            Let's talk about your project. We'll define the scope, design the solution, and deliver on time — every time.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a
                                href="/contact"
                                className="inline-flex items-center justify-center gap-2 bg-white text-[#0e1b36] font-bold text-sm tracking-widest uppercase px-10 py-5 rounded-full hover:bg-[#0e1b36] hover:text-white transition-all duration-300 shadow-xl hover:shadow-2xl"
                            >
                                Start Your Project <ArrowRightIcon className="w-4 h-4" />
                            </a>
                            <a
                                href="/services"
                                className="inline-flex items-center justify-center gap-2 bg-white/15 border-2 border-white text-white font-bold text-sm tracking-widest uppercase px-10 py-5 rounded-full hover:bg-white hover:text-[#0e1b36] transition-all duration-300"
                            >
                                Explore Services
                            </a>
                        </div>
                    </motion.div>
                </div>
            </section>

        </main>
    );
};
