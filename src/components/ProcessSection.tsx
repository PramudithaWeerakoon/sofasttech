import { motion, useScroll, useTransform, useInView } from "motion/react";
import { useRef } from "react";
import { Meteors } from "./ui/meteors";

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

function ProcessTimeline() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start 80%", "end 50%"],
    });
    const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

    return (
        <div ref={containerRef} className="relative max-w-3xl mx-auto mt-20">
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
                className="absolute -left-[4.5rem] top-0 w-9 h-9 rounded-full border-2 items-center justify-center font-extrabold text-xs text-white hidden md:flex z-10"
                style={{ backgroundColor: "#0a0a0a", borderColor: step.color, fontFamily: "'Poppins', sans-serif" }}
            >
                {index + 1}
            </div>

            <div className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 hover:bg-white/10 hover:border-[#00d4ff]/30 transition-all duration-300 relative z-20">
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

export const ProcessSection = () => {
    return (
        <section className="relative py-32 lg:py-48 min-h-[800px] overflow-hidden bg-[#0A0A0A]">
            {/* Meteors Background */}
            <div className="absolute inset-0">
                <Meteors count={30} />
            </div>

            <div className="relative z-10 px-8 lg:px-16 xl:px-24 2xl:px-32 max-w-7xl mx-auto">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <p className="text-[#00d4ff] font-bold text-sm tracking-widest uppercase mb-4">
                        // OUR PROCESS
                    </p>
                    <h2 className="[font-family:'Poppins',Helvetica] font-extrabold text-white text-4xl lg:text-5xl leading-tight mb-6">
                        How We Deliver Exceptional Results
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
                        A proven methodology that transforms ideas into successful digital products.
                    </p>
                </motion.div>

                <ProcessTimeline />
            </div>
        </section>
    );
};
