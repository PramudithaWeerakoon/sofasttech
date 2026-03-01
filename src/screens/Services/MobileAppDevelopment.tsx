import { Button } from "../../components/ui/button";
import {
    ChevronLeftIcon,
    ChevronRightIcon,
    SmartphoneIcon,
    TabletIcon,
    ZapIcon,
    ShieldCheckIcon,
    BarChart3Icon,
    RefreshCwIcon,
    ArrowRightIcon,
    CheckCircle2Icon,
    SparklesIcon,
} from "lucide-react";
import {
    motion,
    AnimatePresence,
    useInView,
} from "motion/react";
import { useState, useEffect, useCallback, useRef } from "react";

// ─── Constants ────────────────────────────────────────────────────────────────
const SLIDE_DURATION = 5000;

const HERO_SLIDES = [
    {
        id: 0,
        image: "/banner-home9.png",
        objectPosition: "center 30%",
        tag: "End-to-End Mobile App Studio",
        headline: ["Leading Mobile", "App Development"],
        description:
            "We craft high-performance iOS and Android apps that users love and businesses rely on — from concept to App Store.",
        cta: "Start Your App",
        accent: "#6a5acd",
    },
    {
        id: 1,
        image: "/developer_collaboration.png",
        objectPosition: "center center",
        tag: "Cross-Platform & Native",
        headline: ["iOS, Android", "& Beyond"],
        description:
            "Native and cross-platform apps built with React Native and Flutter — one codebase, two platforms, zero compromise.",
        cta: "See Our Work",
        accent: "#00d4ff",
    },
    {
        id: 2,
        image: "/image1-home9.png",
        objectPosition: "center 20%",
        tag: "Dedicated App Teams",
        headline: ["Expert Teams,", "Agile Delivery"],
        description:
            "Our dedicated development squads operate with full transparency — weekly demos, daily standups, real accountability.",
        cta: "Meet the Team",
        accent: "#6a5acd",
    },
    {
        id: 3,
        image: "/bg-s1-home4.jpg",
        objectPosition: "center center",
        tag: "Scalable Architecture",
        headline: ["Apps Built to", "Scale & Grow"],
        description:
            "We engineer apps on cloud-native backends with robust APIs, real-time data, and security baked in from day one.",
        cta: "Get In Touch",
        accent: "#00d4ff",
    },
];

// Bento grid config — colSpan/rowSpan drive the editorial varied layout:
// iOS (2×2 hero) | Android (1×1) / Cross (1×1) | Backend (3×1 wide) | UX (1×1) + Support (2×1 medium)
const BENTO_SERVICES = [
    {
        id: "ios",
        label: "iOS Development",
        icon: SmartphoneIcon,
        tagline: "Swift · SwiftUI · App Store",
        description:
            "Native iOS apps crafted in Swift and SwiftUI for iPhone, iPad, and Apple Watch — polished, performant, and App Store-ready.",
        features: ["Swift & SwiftUI", "App Store submission", "Apple Watch extensions", "In-App Purchases"],
        gradient: "from-[#6a5acd] to-[#9b8fdf]",
        textColor: "text-white",
        colSpan: 2,
        rowSpan: 2,
        image: "/developer_workspace_1.png",
    },
    {
        id: "android",
        label: "Android",
        icon: TabletIcon,
        tagline: "Kotlin · Jetpack Compose",
        description: "Material 3 Android apps optimised for thousands of device configurations with robust Play Store pipelines.",
        features: ["Jetpack Compose", "Material 3", "Play Store deployment"],
        gradient: "from-[#0e1b36] to-[#1a2f5a]",
        textColor: "text-white",
        colSpan: 1,
        rowSpan: 1,
        image: "/developer_collaboration.png",
    },
    {
        id: "crossplatform",
        label: "Cross-Platform",
        icon: RefreshCwIcon,
        tagline: "React Native · Flutter",
        description: "One codebase, two platforms — near-native on iOS & Android with lower cost and faster delivery.",
        features: ["React Native & Flutter", "Shared business logic", "Hot reload"],
        gradient: "from-[#ede9fe] to-[#ddd6fe]",
        textColor: "text-[#0e1b36]",
        colSpan: 1,
        rowSpan: 1,
        image: "/image1-home4.png",
    },
    {
        id: "backend",
        label: "App Backend & APIs",
        icon: BarChart3Icon,
        tagline: "REST · GraphQL · Firebase · AWS",
        description:
            "Scalable APIs, real-time WebSockets, push notifications, and auto-scaling cloud infra to power your mobile app at any scale.",
        features: ["REST & GraphQL APIs", "Firebase / WebSockets", "FCM / APNs push", "Auto-scaling deployment"],
        gradient: "from-[#00d4ff] to-[#0099bb]",
        textColor: "text-white",
        colSpan: 3,
        rowSpan: 1,
        image: "/bg-s1-home4.jpg",
    },
    {
        id: "ux",
        label: "UI/UX Design",
        icon: ZapIcon,
        tagline: "Figma · Prototypes · WCAG",
        description: "User-first mobile interfaces — wireframes, interactive prototypes, and pixel-perfect design systems.",
        features: ["User research", "Figma prototypes", "Accessibility (WCAG 2.1)"],
        gradient: "from-[#f8fafc] to-[#cffafe]",
        textColor: "text-[#0e1b36]",
        colSpan: 1,
        rowSpan: 1,
        image: "/developer_workspace_1.png",
    },
    {
        id: "maintenance",
        label: "Support & Updates",
        icon: ShieldCheckIcon,
        tagline: "SLA · Crashlytics · CI/CD",
        description: "SLA-backed maintenance, OS update compatibility, crash monitoring, and CI/CD to keep your app flawless.",
        features: ["Crash monitoring", "CI/CD pipelines", "Feature sprints"],
        gradient: "from-[#0e1b36] to-[#6a5acd]",
        textColor: "text-white",
        colSpan: 2,
        rowSpan: 1,
        image: "/slide3-home4.jpg",
    },
];

const PROCESS_STEPS = [
    {
        step: "01",
        title: "Discovery & Scoping",
        body: "We deep-dive into your product vision, target audience, and technical constraints to define a clear, deliverable scope with realistic timelines.",
        color: "#6a5acd",
        emoji: "🔍",
        align: "left",
    },
    {
        step: "02",
        title: "UX Design & Prototype",
        body: "Our designers create wireframes and interactive Figma prototypes reviewed with you before a single line of code is written.",
        color: "#00d4ff",
        emoji: "🎨",
        align: "right",
    },
    {
        step: "03",
        title: "Agile Development",
        body: "Two-week sprints with daily standups, weekly demos, and code reviews. Full transparency into progress at every stage.",
        color: "#6a5acd",
        emoji: "⚡",
        align: "left",
    },
    {
        step: "04",
        title: "QA, Launch & Scale",
        body: "Comprehensive device testing, App Store / Play Store submission, and post-launch monitoring for a smooth rollout.",
        color: "#00d4ff",
        emoji: "🚀",
        align: "right",
    },
];

const TECH_ITEMS = [
    "React Native", "Flutter", "Swift", "Kotlin", "Node.js",
    "Firebase", "AWS", "GCP", "PostgreSQL", "GraphQL",
    "Figma", "Fastlane", "Sentry", "Crashlytics", "Expo",
];

const WHY_US = [
    "Native iOS & Android + cross-platform expertise",
    "100+ mobile apps shipped across 12 countries",
    "Agile sprints with full client visibility",
    "UX-first approach — users love what we build",
    "App Store & Play Store optimisation (ASO)",
    "Post-launch SLA support & maintenance plans",
];

// ─── Bento Grid ───────────────────────────────────────────────────────────────
function BentoGrid() {
    return (
        <div
            className="gap-5"
            style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)" }}
        >
            {BENTO_SERVICES.map((card, i) => (
                <BentoCard key={card.id} card={card} index={i} />
            ))}
        </div>
    );
}

function BentoCard({ card, index }: { card: typeof BENTO_SERVICES[number]; index: number }) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: "-60px" });
    const isWide = card.colSpan === 3;

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: index * 0.08, ease: "easeOut" }}
            className="relative rounded-3xl overflow-hidden group cursor-pointer"
            style={{
                gridColumn: `span ${card.colSpan}`,
                gridRow: `span ${card.rowSpan}`,
                minHeight: card.rowSpan === 2 ? 460 : isWide ? 200 : 270,
            }}
        >
            {/* Background image */}
            <div className="absolute inset-0">
                <img
                    src={card.image}
                    alt=""
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
            </div>

            {/* Gradient overlay */}
            <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-90 group-hover:opacity-95 transition-opacity duration-500`} />

            {/* Noise texture overlay for premium feel */}
            <div className="absolute inset-0 opacity-[0.04]" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                backgroundSize: "200px 200px",
            }} />

            {/* Content */}
            <div className={`relative z-10 h-full flex flex-col justify-between p-7 ${card.textColor}`}>
                <div>
                    <div className="flex items-start justify-between mb-5">
                        <div
                            className="w-11 h-11 rounded-2xl flex items-center justify-center mb-1"
                            style={{ backgroundColor: "rgba(255,255,255,0.15)" }}
                        >
                            <card.icon className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-bold tracking-wider opacity-70 uppercase pt-1">
                            {card.tagline}
                        </span>
                    </div>

                    <h3 className="font-extrabold text-2xl mb-3" style={{ fontFamily: "'Poppins', sans-serif" }}>
                        {card.label}
                    </h3>
                    <p className="text-sm leading-relaxed opacity-80 mb-5">
                        {card.description}
                    </p>
                </div>

                {/* Features — shown animated on large cards */}
                <div className="space-y-2">
                    {card.features.map((f, fi) => (
                        <motion.div
                            key={fi}
                            initial={{ opacity: 0, x: -12 }}
                            animate={inView ? { opacity: 1, x: 0 } : {}}
                            transition={{ delay: 0.3 + index * 0.06 + fi * 0.07 }}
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
                        transition={{ delay: 0.5 + index * 0.06 }}
                        className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase mt-4 opacity-80 hover:opacity-100 transition-opacity"
                    >
                        Get Started <ArrowRightIcon className="w-3.5 h-3.5" />
                    </motion.a>
                </div>
            </div>
        </motion.div>
    );
}

// ─── Zigzag Process ────────────────────────────────────────────────────────────
function ZigzagProcess() {
    return (
        <div className="relative max-w-4xl mx-auto">
            {/* Vertical centre connector */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#6a5acd] via-[#00d4ff] to-[#6a5acd] opacity-20 hidden lg:block" />

            <div className="space-y-10 lg:space-y-0">
                {PROCESS_STEPS.map((step, i) => (
                    <ZigzagStep key={i} step={step} />
                ))}
            </div>
        </div>
    );
}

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
            className={`relative flex flex-col lg:flex-row items-center gap-6 lg:gap-0 py-6 ${isLeft ? "" : "lg:flex-row-reverse"}`}
        >
            {/* Text block */}
            <div className={`lg:w-[calc(50%-3rem)] ${isLeft ? "lg:pr-12 lg:text-right" : "lg:pl-12"}`}>
                <span
                    className="inline-block text-xs font-black tracking-widest uppercase mb-2 px-3 py-1 rounded-full"
                    style={{ backgroundColor: `${step.color}18`, color: step.color }}
                >
                    Step {step.step}
                </span>
                <h3
                    className="font-extrabold text-[#0e1b36] text-2xl lg:text-3xl mb-3"
                    style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                    {step.title}
                </h3>
                <p className="text-gray-500 text-base leading-relaxed">{step.body}</p>
            </div>

            {/* Centre node */}
            <div className="relative z-10 flex-shrink-0 w-20 h-20 lg:mx-8 rounded-full flex items-center justify-center text-4xl shadow-xl border-4 border-white"
                style={{ backgroundColor: step.color }}>
                {step.emoji}
                {/* Pulse ring */}
                <motion.div
                    className="absolute inset-0 rounded-full"
                    style={{ border: `2px solid ${step.color}` }}
                    animate={{ scale: [1, 1.35], opacity: [0.5, 0] }}
                    transition={{ duration: 1.8, repeat: Infinity }}
                />
            </div>

            {/* Spacer for opposite side */}
            <div className="hidden lg:block lg:w-[calc(50%-3rem)]" />
        </motion.div>
    );
}

// ─── Scrolling Tech Marquee ────────────────────────────────────────────────────
function TechMarquee() {
    const items = [...TECH_ITEMS, ...TECH_ITEMS]; // doubled for loop
    return (
        <div className="overflow-hidden py-6 relative">
            {/* fade edges */}
            <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#0e1b36] to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#0e1b36] to-transparent z-10 pointer-events-none" />

            <motion.div
                className="flex gap-5 w-max"
                animate={{ x: ["0%", "-50%"] }}
                transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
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

// ─── Main Component ────────────────────────────────────────────────────────────
export const MobileAppDevelopment = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [direction, setDirection] = useState<1 | -1>(1);
    const [isPaused, setIsPaused] = useState(false);
    const [progress, setProgress] = useState(0);

    const goToSlide = useCallback(
        (index: number, dir?: 1 | -1) => {
            const resolvedDir = dir ?? (index > currentSlide ? 1 : -1);
            setDirection(resolvedDir);
            setCurrentSlide(index);
            setProgress(0);
        },
        [currentSlide]
    );

    const goNext = useCallback(() => {
        goToSlide((currentSlide + 1) % HERO_SLIDES.length, 1);
    }, [currentSlide, goToSlide]);

    const goPrev = useCallback(() => {
        goToSlide((currentSlide - 1 + HERO_SLIDES.length) % HERO_SLIDES.length, -1);
    }, [currentSlide, goToSlide]);

    useEffect(() => {
        if (isPaused) return;
        const interval = setInterval(goNext, SLIDE_DURATION);
        return () => clearInterval(interval);
    }, [goNext, isPaused]);

    useEffect(() => {
        if (isPaused) return;
        setProgress(0);
        const start = Date.now();
        const raf = requestAnimationFrame(function tick() {
            const elapsed = Date.now() - start;
            setProgress(Math.min((elapsed / SLIDE_DURATION) * 100, 100));
            if (elapsed < SLIDE_DURATION) requestAnimationFrame(tick);
        });
        return () => cancelAnimationFrame(raf);
    }, [currentSlide, isPaused]);

    const slide = HERO_SLIDES[currentSlide];

    const bgVariants = {
        enter: (dir: number) => ({ x: dir > 0 ? "100%" : "-100%", opacity: 0 }),
        center: { x: 0, opacity: 1 },
        exit: (dir: number) => ({ x: dir > 0 ? "-100%" : "100%", opacity: 0 }),
    };
    const contentVariants = {
        enter: { opacity: 0, y: 40 },
        center: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -30 },
    };

    return (
        <main className="bg-[#f8fafc]">

            {/* ── HERO ──────────────────────────────────────────────────────────── */}
            <section
                className="relative h-[600px] lg:h-[750px] flex items-center overflow-x-hidden overflow-y-hidden bg-gray-900 select-none"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
            >
                <AnimatePresence initial={false} custom={direction}>
                    <motion.div
                        key={slide.id}
                        custom={direction}
                        variants={bgVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ duration: 0.8, ease: "easeInOut" }}
                        className="absolute inset-0"
                    >
                        <img src={slide.image} alt="" className="w-full h-full object-cover" style={{ objectPosition: slide.objectPosition }} />
                        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/10" />
                    </motion.div>
                </AnimatePresence>

                <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-8 w-full h-full flex flex-col justify-center">
                    <AnimatePresence mode="wait" custom={direction}>
                        <motion.div
                            key={`content-${slide.id}`}
                            custom={direction}
                            variants={contentVariants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{ duration: 0.6, ease: "easeOut" }}
                            className="max-w-2xl"
                        >
                            <span className="inline-block text-white/90 font-semibold tracking-[0.15em] uppercase mb-4 text-sm pl-3" style={{ borderLeft: `4px solid ${slide.accent}` }}>
                                {slide.tag}
                            </span>
                            <h1 className="font-extrabold text-white text-4xl md:text-6xl lg:text-7xl mb-6 leading-[1.1] uppercase drop-shadow-lg" style={{ fontFamily: "'Poppins', sans-serif" }}>
                                {slide.headline[0]} <br /> {slide.headline[1]}
                            </h1>
                            <p className="text-white/85 text-lg lg:text-xl leading-relaxed mb-10 max-w-lg font-medium">
                                {slide.description}
                            </p>
                            <Button className="text-white px-10 py-6 rounded-full font-bold text-sm tracking-widest uppercase shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105" style={{ backgroundColor: slide.accent }}>
                                {slide.cta}
                            </Button>
                        </motion.div>
                    </AnimatePresence>
                </div>

                <button onClick={goPrev} aria-label="Previous slide" className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-white/10 hover:bg-white/25 border border-white/30 flex items-center justify-center text-white transition-all duration-200 backdrop-blur-sm">
                    <ChevronLeftIcon className="w-6 h-6" />
                </button>
                <button onClick={goNext} aria-label="Next slide" className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-white/10 hover:bg-white/25 border border-white/30 flex items-center justify-center text-white transition-all duration-200 backdrop-blur-sm">
                    <ChevronRightIcon className="w-6 h-6" />
                </button>

                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-3">
                    <div className="flex items-center gap-2">
                        {HERO_SLIDES.map((s, i) => (
                            <button key={s.id} onClick={() => goToSlide(i)} aria-label={`Slide ${i + 1}`}
                                className={`rounded-full transition-all duration-300 ${i === currentSlide ? "w-8 h-3" : "w-3 h-3 bg-white/40 hover:bg-white/70"}`}
                                style={i === currentSlide ? { backgroundColor: slide.accent } : {}} />
                        ))}
                    </div>
                    <div className="w-40 h-[2px] bg-white/20 rounded-full overflow-hidden">
                        <div className="h-full rounded-full" style={{ width: `${progress}%`, backgroundColor: slide.accent }} />
                    </div>
                </div>

                <div className="absolute top-8 right-8 z-30 text-white/60 font-mono text-sm hidden sm:block">
                    <span className="text-white font-bold text-base">{String(currentSlide + 1).padStart(2, "0")}</span> / {String(HERO_SLIDES.length).padStart(2, "0")}
                </div>
            </section>

            {/* ── BENTO SERVICES GRID ───────────────────────────────────────────── */}
            <section className="py-24 bg-[#f8fafc]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-14">
                        <motion.span initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="inline-block text-[#6a5acd] font-bold tracking-widest uppercase text-sm mb-3">
                            What We Build
                        </motion.span>
                        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="font-extrabold text-[#0e1b36] text-4xl lg:text-5xl mb-4" style={{ fontFamily: "'Poppins', sans-serif" }}>
                            Mobile App Services
                        </motion.h2>
                        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="text-gray-500 text-lg max-w-2xl mx-auto">
                            Six specialisations that cover every layer of your mobile product — from pixel-perfect UI to cloud-scale infrastructure.
                        </motion.p>
                    </div>
                    <BentoGrid />
                </div>
            </section>

            {/* ── ZIGZAG PROCESS ────────────────────────────────────────────────── */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-20">
                        <motion.span initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="inline-block text-[#6a5acd] font-bold tracking-widest uppercase text-sm mb-3">
                            How We Work
                        </motion.span>
                        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="font-extrabold text-[#0e1b36] text-4xl lg:text-5xl" style={{ fontFamily: "'Poppins', sans-serif" }}>
                            Our App Development Process
                        </motion.h2>
                        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="text-gray-500 text-lg mt-4 max-w-xl mx-auto">
                            A battle-tested process refined across 100+ mobile projects.
                        </motion.p>
                    </div>
                    <ZigzagProcess />
                </div>
            </section>

            {/* ── WHY CHOOSE US ─────────────────────────────────────────────────── */}
            <section className="py-24 bg-[#f8fafc]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.75 }} className="relative">
                            <div className="absolute -top-8 -left-8 w-72 h-72 bg-[#6a5acd]/10 rounded-full blur-3xl -z-10" />
                            <div className="absolute -bottom-8 -right-8 w-72 h-72 bg-[#00d4ff]/10 rounded-full blur-3xl -z-10" />
                            <img src="/image1-home9.png" alt="Mobile dev team" className="relative w-full max-w-xl mx-auto rounded-3xl object-cover hover:scale-[1.02] transition-transform duration-500 shadow-2xl" />
                        </motion.div>

                        <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.75 }} className="space-y-6">
                            <span className="inline-block text-[#6a5acd] font-bold tracking-widest uppercase text-sm">Why Choose SoFast Tech</span>
                            <h2 className="font-extrabold text-[#0e1b36] text-4xl lg:text-5xl leading-tight" style={{ fontFamily: "'Poppins', sans-serif" }}>
                                Your Dedicated Mobile App Partner
                            </h2>
                            <p className="text-gray-500 text-lg leading-relaxed">
                                We've shipped over 100 mobile apps for startups, SMEs, and enterprises across 12 countries. Our dedicated teams operate as an extension of yours — transparent, accountable, and obsessed with quality.
                            </p>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                                {WHY_US.map((item, i) => (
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

            {/* ── TECH STACK — MARQUEE ─────────────────────────────────────────── */}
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

            {/* ── CTA ─────────────────────────────────────────────────── */}
            <section className="py-24 bg-gradient-to-br from-[#6a5acd] via-[#4a3aad] to-[#00d4ff] relative" style={{ overflow: "clip" }}>
                <div className="absolute inset-0 pointer-events-none">
                    <motion.div animate={{ x: [0, 20, 0], y: [0, -15, 0] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
                    <motion.div animate={{ x: [0, -20, 0], y: [0, 15, 0] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }} className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
                </div>
                <div className="relative max-w-4xl mx-auto px-4 text-center">
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
                        <h2 className="font-extrabold text-white text-4xl lg:text-5xl mb-6 leading-tight" style={{ fontFamily: "'Poppins', sans-serif" }}>
                            Ready to Build Your Next App?
                        </h2>
                        <p className="text-white/85 text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
                            Let's turn your mobile app idea into a product your users can't put down. Book a free consultation today.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a href="/contact" className="inline-flex items-center justify-center gap-2 bg-white text-[#0e1b36] font-bold text-sm tracking-widest uppercase px-10 py-5 rounded-full hover:bg-[#0e1b36] hover:text-white transition-all duration-300 shadow-xl hover:shadow-2xl">
                                Get a Free Quote <ArrowRightIcon className="w-4 h-4" />
                            </a>
                            <a href="/projects" className="inline-flex items-center justify-center gap-2 bg-white/15 border-2 border-white text-white font-bold text-sm tracking-widest uppercase px-10 py-5 rounded-full hover:bg-white hover:text-[#0e1b36] transition-all duration-300">
                                View Our Work
                            </a>
                        </div>
                    </motion.div>
                </div>
            </section>

        </main>
    );
};
