import { Button } from "../../components/ui/button";
import {
    ChevronLeftIcon,
    ChevronRightIcon,
    CodeIcon,
    SmartphoneIcon,
    GlobeIcon,
    ShieldCheckIcon,
    ZapIcon,
    BarChart3Icon,
    ArrowRightIcon,
    CheckCircle2Icon,
} from "lucide-react";
import {
    motion,
    AnimatePresence,
    useInView,
    useScroll,
    useTransform,
} from "motion/react";
import {
    useState,
    useEffect,
    useCallback,
    useRef,
} from "react";

// ─── Constants ────────────────────────────────────────────────────────────────
const SLIDE_DURATION = 5000;

const HERO_SLIDES = [
    {
        id: 0,
        image: "/slide3-home4.jpg",
        objectPosition: "center 35%",
        tag: "End-to-end Application Services",
        headline: ["Custom Web", "Development"],
        description:
            "We design and build high-performance web applications that scale with your business and delight your users.",
        cta: "Explore Services",
        accent: "#00d4ff",
    },
    {
        id: 1,
        image: "/developer_collaboration.png",
        objectPosition: "center center",
        tag: "Agile & Collaborative Teams",
        headline: ["Scalable", "Software Solutions"],
        description:
            "We build modern, high-performance applications tailored to your business needs — on time and on budget.",
        cta: "Our Process",
        accent: "#6a5acd",
    },
    {
        id: 2,
        image: "/developer_workspace_1.png",
        objectPosition: "center 25%",
        tag: "Full-Stack Excellence",
        headline: ["Frontend &", "Backend Mastery"],
        description:
            "From pixel-perfect UIs to robust server-side architectures, our engineers deliver end-to-end excellence.",
        cta: "View Portfolio",
        accent: "#00d4ff",
    },
    {
        id: 3,
        image: "/bg-s1-home4.jpg",
        objectPosition: "center center",
        tag: "Modern Technology Stack",
        headline: ["Future-Ready", "Tech Partners"],
        description:
            "We engineer solutions using the latest frameworks and cloud infrastructures to keep your business ahead.",
        cta: "Get In Touch",
        accent: "#6a5acd",
    },
];



const SERVICE_TABS = [
    {
        id: "web-apps",
        label: "Web Applications",
        icon: GlobeIcon,
        accent: "#00d4ff",
        tagline: "Fast, Responsive & Scalable",
        description:
            "We build full-stack web applications using React, Next.js, Angular and more. Our apps are fast-loading, mobile-first and built to handle rapid growth — from MVP to enterprise scale.",
        features: [
            "Server-side rendering (SSR) & static generation",
            "Progressive Web App (PWA) support",
            "REST & GraphQL API integration",
            "CI/CD pipeline & cloud deployment",
        ],
        image: "/developer_workspace_1.png",
    },
    {
        id: "ecommerce",
        label: "E-Commerce",
        icon: BarChart3Icon,
        accent: "#6a5acd",
        tagline: "Sell More, Worry Less",
        description:
            "Custom e-commerce platforms built for conversion. We integrate payment gateways, inventory management, and analytics dashboards tailored to your retail or B2B model.",
        features: [
            "Custom storefronts & checkout flows",
            "Payment gateway integration (Stripe, PayHere)",
            "Inventory & order management",
            "SEO-optimised product catalogue",
        ],
        image: "/home16-image1.png",
    },
    {
        id: "portals",
        label: "Portals & Dashboards",
        icon: CodeIcon,
        accent: "#00d4ff",
        tagline: "Powerful Internal Tools",
        description:
            "Custom client portals, admin dashboards, and internal business tools with role-based access control, real-time data, and beautiful visualisations.",
        features: [
            "Role-based access control (RBAC)",
            "Real-time data with WebSockets",
            "Custom data visualisation & charts",
            "Integration with third-party APIs & CRMs",
        ],
        image: "/image1-home4.png",
    },
    {
        id: "cms",
        label: "CMS & Content",
        icon: SmartphoneIcon,
        accent: "#6a5acd",
        tagline: "Content That You Control",
        description:
            "Headless CMS solutions, WordPress builds, and custom blog platforms that let your team manage content without touching code — while still performing at top speed.",
        features: [
            "Headless CMS (Sanity, Contentful, Strapi)",
            "WordPress custom theme development",
            "Multi-language & localisation support",
            "SEO metadata & sitemap automation",
        ],
        image: "/bg-s1-home4.jpg",
    },
    {
        id: "security",
        label: "Security & Performance",
        icon: ShieldCheckIcon,
        accent: "#00d4ff",
        tagline: "Built to be Bulletproof",
        description:
            "Security isn't an afterthought. We bake OWASP best practices, penetration testing, SSL, and performance profiling into every project from day one.",
        features: [
            "OWASP Top 10 vulnerability remediation",
            "Core Web Vitals & Lighthouse optimisation",
            "DDoS protection & rate limiting",
            "GDPR-compliant data handling",
        ],
        image: "/developer_collaboration.png",
    },
    {
        id: "maintenance",
        label: "Support & Maintenance",
        icon: ZapIcon,
        accent: "#6a5acd",
        tagline: "We Stay After Launch",
        description:
            "Your app doesn't stop growing after launch, and neither do we. We offer SLA-backed support plans, proactive monitoring, and continuous improvement sprints.",
        features: [
            "24/7 uptime monitoring & alerting",
            "Scheduled maintenance & security patches",
            "Feature enhancements via sprint retainers",
            "Dedicated account manager",
        ],
        image: "/slide3-home4.jpg",
    },
];

const PROCESS_STEPS = [
    {
        step: "01",
        title: "Discovery",
        description:
            "We learn about your business goals, target users, and constraints to define a crystal-clear project scope.",
        color: "#00d4ff",
    },
    {
        step: "02",
        title: "Design",
        description:
            "Our UI/UX team crafts wireframes and high-fidelity prototypes — reviewed and approved by you before a single line of code is written.",
        color: "#6a5acd",
    },
    {
        step: "03",
        title: "Development",
        description:
            "Agile sprints with weekly demos. Clean git history, code reviews, and automated testing at every stage.",
        color: "#00d4ff",
    },
    {
        step: "04",
        title: "Launch & Support",
        description:
            "Zero-downtime deployment, thorough QA, and ongoing maintenance to keep your app running at peak performance.",
        color: "#6a5acd",
    },
];

const TECH_STACK = [
    { img: "/react-logo-wordmark-1.png", label: "React" },
    { img: "/angular-logo-icon-png-svg-1.png", label: "Angular" },
    { img: "/php.png", label: "PHP" },
    { img: "/go-logo-black-1.png", label: "GoLang" },
    { img: "/wordpress-logo.png", label: "WordPress" },
    { img: "/database-1.png", label: "Databases" },
];

const WHY_US = [
    "10+ years of full-stack experience",
    "120+ web projects delivered globally",
    "Agile teams, transparent communication",
    "Post-launch maintenance & SLA support",
    "SEO-ready & accessibility-compliant builds",
    "Competitive pricing with no hidden costs",
];



// ─── Process Timeline ───────────────────────────────────────────────────────────
function ProcessTimeline() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start 80%", "end 50%"],
    });
    const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

    return (
        <div ref={containerRef} className="relative max-w-3xl mx-auto">
            {/* Animated vertical line */}
            <div className="absolute left-8 top-0 bottom-0 w-[2px] bg-white/10 hidden md:block">
                <motion.div
                    className="w-full bg-gradient-to-b from-[#00d4ff] to-[#6a5acd] origin-top"
                    style={{ scaleY: lineScaleY, height: "100%" }}
                />
            </div>

            <div className="space-y-10 md:pl-24">
                {PROCESS_STEPS.map((step, i) => (
                    <ProcessCard key={i} step={step} index={i} />
                ))}
            </div>
        </div>
    );
}

function ProcessCard({ step, index }: { step: typeof PROCESS_STEPS[number]; index: number }) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: "-60px" });
    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="relative"
        >
            {/* Circle on line */}
            <div
                className="absolute -left-[4.5rem] top-0 w-9 h-9 rounded-full border-2 items-center justify-center font-extrabold text-xs text-white hidden md:flex"
                style={{ backgroundColor: step.color, borderColor: step.color, fontFamily: "'Poppins', sans-serif" }}
            >
                {index + 1}
            </div>

            <div className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 hover:bg-white/10 hover:border-[#00d4ff]/30 transition-all duration-300">
                <div className="flex items-start gap-5">
                    <span
                        className="text-6xl font-extrabold leading-none shrink-0 hidden sm:block"
                        style={{ color: `${step.color}25`, fontFamily: "'Poppins', sans-serif" }}
                    >
                        {step.step}
                    </span>
                    <div>
                        <h3 className="text-white font-bold text-xl mb-2">{step.title}</h3>
                        <p className="text-gray-400 text-sm leading-relaxed">{step.description}</p>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}

// ─── Scrollable Services Section ───────────────────────────────────────────────
function ServicesSection() {
    const [activeIndex, setActiveIndex] = useState(0);
    const panelRefs = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        const observers: IntersectionObserver[] = [];
        panelRefs.current.forEach((el, i) => {
            if (!el) return;
            const obs = new IntersectionObserver(
                ([entry]) => {
                    if (entry.isIntersecting) setActiveIndex(i);
                },
                { threshold: 0.4 }
            );
            obs.observe(el);
            observers.push(obs);
        });
        return () => observers.forEach((o) => o.disconnect());
    }, []);

    const scrollToPanel = (i: number) => {
        panelRefs.current[i]?.scrollIntoView({ behavior: "smooth", block: "center" });
    };

    return (
        <section className="py-24 bg-[#f8fafc]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section header */}
                <div className="text-center mb-16">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-block text-[#00d4ff] font-bold tracking-widest uppercase text-sm mb-3"
                    >
                        What We Build
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="font-extrabold text-[#0e1b36] text-4xl lg:text-5xl mb-4 leading-tight"
                        style={{ fontFamily: "'Poppins', sans-serif" }}
                    >
                        Web Development Services
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed"
                    >
                        From sleek marketing sites to complex enterprise platforms — scroll to explore what we offer.
                    </motion.p>
                </div>

                <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-start">
                    {/* ── Sticky left nav (desktop) ── */}
                    <aside className="hidden lg:block lg:sticky lg:top-28 lg:self-start lg:w-64 shrink-0">
                        <nav className="space-y-1">
                            {SERVICE_TABS.map((tab, i) => {
                                const Icon = tab.icon;
                                const isActive = activeIndex === i;
                                return (
                                    <button
                                        key={tab.id}
                                        onClick={() => scrollToPanel(i)}
                                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left font-semibold text-sm transition-all duration-300 ${isActive
                                            ? "text-white shadow-lg"
                                            : "text-gray-500 hover:text-[#0e1b36] hover:bg-white/80"
                                            }`}
                                        style={isActive ? { backgroundColor: tab.accent } : {}}
                                    >
                                        <Icon className="w-4 h-4 shrink-0" />
                                        <span>{tab.label}</span>
                                        {isActive && (
                                            <motion.span
                                                layoutId="active-service-dot"
                                                className="ml-auto w-2 h-2 rounded-full bg-white"
                                            />
                                        )}
                                    </button>
                                );
                            })}
                        </nav>
                        {/* Progress indicator */}
                        <div className="mt-8 px-4">
                            <div className="w-full h-1 bg-gray-200 rounded-full overflow-hidden">
                                <motion.div
                                    className="h-full rounded-full bg-gradient-to-r from-[#00d4ff] to-[#6a5acd]"
                                    animate={{ width: `${((activeIndex + 1) / SERVICE_TABS.length) * 100}%` }}
                                    transition={{ duration: 0.4 }}
                                />
                            </div>
                            <p className="text-xs text-gray-400 mt-2 font-medium">
                                {activeIndex + 1} / {SERVICE_TABS.length}
                            </p>
                        </div>
                    </aside>

                    {/* ── Scrollable panels ── */}
                    <div className="flex-1 space-y-10">
                        {SERVICE_TABS.map((service, i) => (
                            <div
                                key={service.id}
                                ref={(el) => { panelRefs.current[i] = el; }}
                            >
                                <ServicePanel service={service} index={i} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

function ServicePanel({ service, index }: { service: typeof SERVICE_TABS[number]; index: number }) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow duration-500"
        >
            <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[380px]">
                {/* Content — alternates side for visual rhythm */}
                <div
                    className={`p-10 lg:p-12 flex flex-col justify-center ${index % 2 !== 0 ? "lg:order-2" : ""
                        }`}
                >
                    <span
                        className="inline-block text-xs font-bold tracking-widest uppercase mb-3 px-3 py-1 rounded-full w-fit"
                        style={{ backgroundColor: `${service.accent}18`, color: service.accent }}
                    >
                        {service.tagline}
                    </span>
                    <h3
                        className="font-extrabold text-[#0e1b36] text-2xl lg:text-3xl mb-4"
                        style={{ fontFamily: "'Poppins', sans-serif" }}
                    >
                        {service.label}
                    </h3>
                    <p className="text-gray-500 text-base leading-relaxed mb-7">
                        {service.description}
                    </p>
                    <ul className="space-y-2.5 mb-8">
                        {service.features.map((f, fi) => (
                            <motion.li
                                key={fi}
                                initial={{ opacity: 0, x: -16 }}
                                animate={inView ? { opacity: 1, x: 0 } : {}}
                                transition={{ duration: 0.4, delay: 0.3 + fi * 0.08 }}
                                className="flex items-start gap-3"
                            >
                                <CheckCircle2Icon
                                    className="w-5 h-5 mt-0.5 shrink-0"
                                    style={{ color: service.accent }}
                                />
                                <span className="text-gray-600 text-sm font-medium">{f}</span>
                            </motion.li>
                        ))}
                    </ul>
                    <a
                        href="/contact"
                        className="inline-flex items-center gap-2 font-bold text-sm tracking-widest uppercase px-7 py-3.5 rounded-full text-white transition-all duration-300 hover:scale-105 shadow-md w-fit"
                        style={{ backgroundColor: service.accent }}
                    >
                        Get a Quote <ArrowRightIcon className="w-4 h-4" />
                    </a>
                </div>

                {/* Image */}
                <div
                    className={`relative min-h-[240px] lg:min-h-0 overflow-hidden ${index % 2 !== 0 ? "lg:order-1" : ""
                        }`}
                >
                    <img
                        src={service.image}
                        alt={service.label}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
                    {/* Service number watermark */}
                    <span
                        className="absolute bottom-4 right-5 text-7xl font-extrabold text-white/10 leading-none"
                        style={{ fontFamily: "'Poppins', sans-serif" }}
                    >
                        {String(index + 1).padStart(2, "0")}
                    </span>
                </div>
            </div>
        </motion.div>
    );
}

// ─── Main Component ────────────────────────────────────────────────────────────
export const WebDevelopment = () => {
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

            {/* ── HERO SLIDESHOW ────────────────────────────────────────────────── */}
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
                        <img
                            src={slide.image}
                            alt=""
                            className="w-full h-full object-cover"
                            style={{ objectPosition: slide.objectPosition }}
                        />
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
                            <span
                                className="inline-block text-white/90 font-semibold tracking-[0.15em] uppercase mb-4 text-sm pl-3"
                                style={{ borderLeft: `4px solid ${slide.accent}` }}
                            >
                                {slide.tag}
                            </span>
                            <h1
                                className="font-extrabold text-white text-4xl md:text-6xl lg:text-7xl mb-6 leading-[1.1] uppercase drop-shadow-lg"
                                style={{ fontFamily: "'Poppins', sans-serif" }}
                            >
                                {slide.headline[0]} <br /> {slide.headline[1]}
                            </h1>
                            <p className="text-white/85 text-lg lg:text-xl leading-relaxed mb-10 max-w-lg font-medium">
                                {slide.description}
                            </p>
                            <Button
                                className="text-white px-10 py-6 rounded-full font-bold text-sm tracking-widest uppercase shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
                                style={{ backgroundColor: slide.accent }}
                            >
                                {slide.cta}
                            </Button>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Prev / Next */}
                <button
                    onClick={goPrev}
                    aria-label="Previous slide"
                    className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-white/10 hover:bg-white/25 border border-white/30 flex items-center justify-center text-white transition-all duration-200 backdrop-blur-sm"
                >
                    <ChevronLeftIcon className="w-6 h-6" />
                </button>
                <button
                    onClick={goNext}
                    aria-label="Next slide"
                    className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-white/10 hover:bg-white/25 border border-white/30 flex items-center justify-center text-white transition-all duration-200 backdrop-blur-sm"
                >
                    <ChevronRightIcon className="w-6 h-6" />
                </button>

                {/* Dots + progress */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-3">
                    <div className="flex items-center gap-2">
                        {HERO_SLIDES.map((s, i) => (
                            <button
                                key={s.id}
                                onClick={() => goToSlide(i)}
                                aria-label={`Go to slide ${i + 1}`}
                                className={`rounded-full transition-all duration-300 ${i === currentSlide
                                    ? "w-8 h-3"
                                    : "w-3 h-3 bg-white/40 hover:bg-white/70"
                                    }`}
                                style={i === currentSlide ? { backgroundColor: slide.accent } : {}}
                            />
                        ))}
                    </div>
                    <div className="w-40 h-[2px] bg-white/20 rounded-full overflow-hidden">
                        <div
                            className="h-full rounded-full"
                            style={{ width: `${progress}%`, backgroundColor: slide.accent }}
                        />
                    </div>
                </div>

                {/* Counter */}
                <div className="absolute top-8 right-8 z-30 text-white/60 font-mono text-sm hidden sm:block">
                    <span className="text-white font-bold text-base">
                        {String(currentSlide + 1).padStart(2, "0")}
                    </span>{" "}
                    / {String(HERO_SLIDES.length).padStart(2, "0")}
                </div>
            </section>

            {/* ── SERVICES (SCROLL INTERACTIVE) ────────────────────────────────── */}
            <ServicesSection />

            {/* ── WHY CHOOSE US ────────────────────────────────────────────────── */}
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
                            <div className="absolute -top-8 -left-8 w-72 h-72 bg-[#00d4ff]/10 rounded-full blur-3xl -z-10" />
                            <div className="absolute -bottom-8 -right-8 w-72 h-72 bg-[#6a5acd]/10 rounded-full blur-3xl -z-10" />
                            <img
                                src="/image1-home4.png"
                                alt="Web development partner"
                                className="relative w-full max-w-xl mx-auto rounded-3xl object-cover hover:scale-[1.02] transition-transform duration-500 shadow-2xl"
                            />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.75 }}
                            className="space-y-6"
                        >
                            <span className="inline-block text-[#6a5acd] font-bold tracking-widest uppercase text-sm">
                                Why Choose SoFast Tech
                            </span>
                            <h2
                                className="font-extrabold text-[#0e1b36] text-4xl lg:text-5xl leading-tight"
                                style={{ fontFamily: "'Poppins', sans-serif" }}
                            >
                                Your Trusted Partner for Software Innovation
                            </h2>
                            <p className="text-gray-500 text-lg leading-relaxed">
                                SoFast Tech is the partner of choice for enterprises, SMEs, and technology challengers
                                worldwide. We help businesses elevate their value through custom software development,
                                product design, QA, and consultancy services.
                            </p>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                                {WHY_US.map((item, i) => (
                                    <motion.li
                                        key={i}
                                        initial={{ opacity: 0, y: 16 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.4, delay: i * 0.07 }}
                                        className="flex items-start gap-3"
                                    >
                                        <CheckCircle2Icon className="w-5 h-5 text-[#00d4ff] mt-0.5 shrink-0" />
                                        <span className="text-gray-600 text-sm font-medium">{item}</span>
                                    </motion.li>
                                ))}
                            </ul>
                            <a
                                href="/contact"
                                className="inline-flex items-center gap-2 bg-[#0e1b36] text-white font-bold text-sm tracking-widest uppercase px-8 py-4 rounded-full hover:bg-[#00d4ff] transition-all duration-300 shadow-lg hover:shadow-xl mt-4"
                            >
                                Start Your Project <ArrowRightIcon className="w-4 h-4" />
                            </a>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ── PROCESS TIMELINE ─────────────────────────────────────────────── */}
            <section className="py-28 bg-[#0e1b36] relative" style={{ overflow: 'clip' }}>
                <div className="absolute top-0 left-1/4 w-[600px] h-[400px] bg-[#00d4ff]/5 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute bottom-0 right-1/4 w-[500px] h-[400px] bg-[#6a5acd]/5 rounded-full blur-3xl pointer-events-none" />
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-20">
                        <motion.span
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="inline-block text-[#00d4ff] font-bold tracking-widest uppercase text-sm mb-3"
                        >
                            How We Work
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="font-extrabold text-white text-4xl lg:text-5xl leading-tight"
                            style={{ fontFamily: "'Poppins', sans-serif" }}
                        >
                            Our Development Process
                        </motion.h2>
                    </div>
                    <ProcessTimeline />
                </div>
            </section>

            {/* ── TECHNOLOGY STACK ──────────────────────────────────────────────── */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <motion.span
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="inline-block text-[#6a5acd] font-bold tracking-widest uppercase text-sm mb-3"
                        >
                            Our Stack
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="font-extrabold text-[#0e1b36] text-4xl lg:text-5xl"
                            style={{ fontFamily: "'Poppins', sans-serif" }}
                        >
                            Technologies We Excel In
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="text-gray-500 text-lg mt-4 max-w-xl mx-auto leading-relaxed"
                        >
                            Our engineers are certified experts in the frameworks and tools that power modern web products.
                        </motion.p>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
                        {TECH_STACK.map((tech, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.45, delay: i * 0.08 }}
                                className="group bg-[#f8fafc] rounded-2xl p-6 flex flex-col items-center justify-center gap-4 hover:bg-white hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border border-transparent hover:border-[#00d4ff]/30 cursor-pointer"
                            >
                                <div className="h-12 flex items-center justify-center">
                                    <img
                                        src={tech.img}
                                        alt={tech.label}
                                        className="max-h-full max-w-full object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
                                    />
                                </div>
                                <span className="text-xs font-bold tracking-wider text-gray-400 group-hover:text-[#0e1b36] transition-colors uppercase">
                                    {tech.label}
                                </span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── CTA BANNER ────────────────────────────────────────────────────── */}
            <section className="py-24 bg-gradient-to-br from-[#00d4ff] via-[#0099bb] to-[#6a5acd] relative" style={{ overflow: 'clip' }}>
                <div className="absolute inset-0 pointer-events-none">
                    <motion.div
                        animate={{ x: [0, 20, 0], y: [0, -15, 0] }}
                        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"
                    />
                    <motion.div
                        animate={{ x: [0, -20, 0], y: [0, 15, 0] }}
                        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"
                    />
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
                            Ready to Build Something Amazing?
                        </h2>
                        <p className="text-white/85 text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
                            Let's turn your idea into a world-class web product. Schedule a free 30-minute consultation
                            with our team today.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a
                                href="/contact"
                                className="inline-flex items-center justify-center gap-2 bg-white text-[#0e1b36] font-bold text-sm tracking-widest uppercase px-10 py-5 rounded-full hover:bg-[#0e1b36] hover:text-white transition-all duration-300 shadow-xl hover:shadow-2xl"
                            >
                                Get a Free Quote <ArrowRightIcon className="w-4 h-4" />
                            </a>
                            <a
                                href="/projects"
                                className="inline-flex items-center justify-center gap-2 bg-white/15 border-2 border-white text-white font-bold text-sm tracking-widest uppercase px-10 py-5 rounded-full hover:bg-white hover:text-[#0e1b36] transition-all duration-300"
                            >
                                View Our Work
                            </a>
                        </div>
                    </motion.div>
                </div>
            </section>

        </main>
    );
};
