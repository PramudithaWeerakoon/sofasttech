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
        image: "/MAD1.png",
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
        image: "/MAD2.png",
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
        image: "/MAD3.jpeg",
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

const SERVICE_PANELS = [
    {
        id: "ios",
        label: "iOS Development",
        icon: SmartphoneIcon,
        accent: "#6a5acd",
        tagline: "Swift · SwiftUI · App Store",
        description:
            "Native iOS apps crafted in Swift and SwiftUI for iPhone, iPad, and Apple Watch — polished, performant, and App Store-ready.",
        features: ["Swift & SwiftUI", "App Store submission", "Apple Watch extensions", "In-App Purchases"],
        image: "/developer_workspace_1.png",
    },
    {
        id: "android",
        label: "Android Development",
        icon: TabletIcon,
        accent: "#00d4ff",
        tagline: "Kotlin · Jetpack Compose",
        description: "Material 3 Android apps optimised for thousands of device configurations with robust Play Store pipelines.",
        features: ["Jetpack Compose", "Material 3", "Play Store deployment", "Adaptive layouts"],
        image: "/developer_collaboration.png",
    },
    {
        id: "crossplatform",
        label: "Cross-Platform",
        icon: RefreshCwIcon,
        accent: "#6a5acd",
        tagline: "React Native · Flutter",
        description: "One codebase, two platforms — near-native on iOS & Android with lower cost and faster delivery.",
        features: ["React Native & Flutter", "Shared business logic", "Hot reload", "Single codebase"],
        image: "/image1-home4.png",
    },
    {
        id: "backend",
        label: "App Backend & APIs",
        icon: BarChart3Icon,
        accent: "#00d4ff",
        tagline: "REST · GraphQL · Firebase · AWS",
        description:
            "Scalable APIs, real-time WebSockets, push notifications, and auto-scaling cloud infra to power your mobile app at any scale.",
        features: ["REST & GraphQL APIs", "Firebase / WebSockets", "FCM / APNs push", "Auto-scaling deployment"],
        image: "/bg-s1-home4.jpg",
    },
    {
        id: "ux",
        label: "UI/UX Design",
        icon: ZapIcon,
        accent: "#6a5acd",
        tagline: "Figma · Prototypes · WCAG",
        description: "User-first mobile interfaces — wireframes, interactive prototypes, and pixel-perfect design systems.",
        features: ["User research", "Figma prototypes", "Accessibility (WCAG 2.1)", "Design systems"],
        image: "/developer_workspace_1.png",
    },
    {
        id: "maintenance",
        label: "Support & Updates",
        icon: ShieldCheckIcon,
        accent: "#00d4ff",
        tagline: "SLA · Crashlytics · CI/CD",
        description: "SLA-backed maintenance, OS update compatibility, crash monitoring, and CI/CD to keep your app flawless.",
        features: ["Crash monitoring", "CI/CD pipelines", "Feature sprints", "Dedicated account manager"],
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

const WHY_US = [
    "Native iOS & Android + cross-platform expertise",
    "100+ mobile apps shipped across 12 countries",
    "Agile sprints with full client visibility",
    "UX-first approach — users love what we build",
    "App Store & Play Store optimisation (ASO)",
    "Post-launch SLA support & maintenance plans",
];

// ─── Unique Tab-Switcher Services Section ────────────────────────────────────
function MobileServicesSection() {
    const [active, setActive] = useState(0);
    const service = SERVICE_PANELS[active];

    return (
        <div className="space-y-10">
            {/* ── App-icon tab row ── */}
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                {SERVICE_PANELS.map((s, i) => {
                    const Icon = s.icon;
                    const isActive = active === i;
                    return (
                        <button
                            key={s.id}
                            onClick={() => setActive(i)}
                            className="relative flex flex-col items-center gap-2 p-4 rounded-2xl transition-all duration-300 group"
                            style={{
                                background: isActive ? `${s.accent}15` : "transparent",
                                border: `2px solid ${isActive ? s.accent : "#e2e8f044"}`,
                            }}
                        >
                            {isActive && (
                                <motion.div
                                    layoutId="tab-glow"
                                    className="absolute inset-0 rounded-2xl pointer-events-none"
                                    style={{ boxShadow: `0 0 20px ${s.accent}40` }}
                                    transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                                />
                            )}
                            <div
                                className="relative w-12 h-12 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                                style={{ backgroundColor: isActive ? s.accent : `${s.accent}20` }}
                            >
                                <Icon
                                    className="w-6 h-6"
                                    style={{ color: isActive ? "#fff" : s.accent }}
                                />
                            </div>
                            <span
                                className="text-[10px] font-bold tracking-wide text-center leading-tight uppercase"
                                style={{ color: isActive ? s.accent : "#94a3b8" }}
                            >
                                {s.label.split(" ").slice(0, 2).join(" ")}
                            </span>
                        </button>
                    );
                })}
            </div>

            {/* ── Animated showcase panel ── */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={active}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    className="grid grid-cols-1 lg:grid-cols-5 rounded-3xl overflow-hidden min-h-[460px] shadow-xl border border-gray-100"
                >
                    {/* Image side */}
                    <div className="relative lg:col-span-2 min-h-[260px] lg:min-h-0">
                        <img
                            src={service.image}
                            alt={service.label}
                            className="absolute inset-0 w-full h-full object-cover"
                        />
                        <div
                            className="absolute inset-0"
                            style={{ background: `linear-gradient(135deg, ${service.accent}cc 0%, ${service.accent}44 60%, transparent 100%)` }}
                        />
                        <span
                            className="absolute bottom-5 left-6 text-[7rem] font-black leading-none text-white/10"
                            style={{ fontFamily: "'Poppins', sans-serif" }}
                        >
                            {String(active + 1).padStart(2, "0")}
                        </span>
                        <div className="absolute top-5 left-5">
                            <span
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-white text-xs font-bold tracking-widest uppercase backdrop-blur-sm"
                                style={{ backgroundColor: `${service.accent}99` }}
                            >
                                {(() => { const Icon = service.icon; return <Icon className="w-3.5 h-3.5" />; })()}
                                {service.label}
                            </span>
                        </div>
                    </div>

                    {/* Content side */}
                    <div className="lg:col-span-3 bg-white p-10 lg:p-14 flex flex-col justify-center">
                        <motion.span
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 }}
                            className="inline-block text-xs font-bold tracking-widest uppercase mb-4 px-3 py-1 rounded-full w-fit"
                            style={{ backgroundColor: `${service.accent}15`, color: service.accent }}
                        >
                            {service.tagline}
                        </motion.span>

                        <motion.h3
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.15 }}
                            className="font-extrabold text-[#0e1b36] text-2xl lg:text-3xl mb-4"
                            style={{ fontFamily: "'Poppins', sans-serif" }}
                        >
                            {service.label}
                        </motion.h3>

                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            className="text-gray-500 text-base leading-relaxed mb-8"
                        >
                            {service.description}
                        </motion.p>

                        <div className="flex flex-wrap gap-3 mb-10">
                            {service.features.map((f, fi) => (
                                <motion.span
                                    key={fi}
                                    initial={{ opacity: 0, scale: 0.85 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.25 + fi * 0.07 }}
                                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border"
                                    style={{
                                        backgroundColor: `${service.accent}08`,
                                        borderColor: `${service.accent}30`,
                                        color: "#0e1b36",
                                    }}
                                >
                                    <CheckCircle2Icon className="w-4 h-4 shrink-0" style={{ color: service.accent }} />
                                    {f}
                                </motion.span>
                            ))}
                        </div>

                        <div className="flex items-center gap-6">
                            <a
                                href="/contact"
                                className="inline-flex items-center gap-2 font-bold text-sm tracking-widest uppercase px-7 py-3.5 rounded-full text-white transition-all duration-300 hover:scale-105 shadow-md"
                                style={{ backgroundColor: service.accent }}
                            >
                                Get a Quote <ArrowRightIcon className="w-4 h-4" />
                            </a>
                            <div className="flex items-center gap-2">
                                {SERVICE_PANELS.map((_, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setActive(i)}
                                        className="rounded-full transition-all duration-300"
                                        style={{
                                            width: active === i ? 24 : 8,
                                            height: 8,
                                            backgroundColor: active === i ? service.accent : "#e2e8f0",
                                        }}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>
            </AnimatePresence>
        </div>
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
                        <img src={slide.image} alt="" className="w-full h-full object-fill brightness-[0.45]" style={{ objectPosition: slide.objectPosition }} />
                        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/90 to-black/80" />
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
                    <MobileServicesSection />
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
                            <img src="/mobile-application-development.png" alt="Mobile dev team" className="relative w-full max-w-xl mx-auto rounded-3xl object-cover hover:scale-[1.02] transition-transform duration-500 shadow-2xl" />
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
