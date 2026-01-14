import { cn } from "../lib/utils";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Settings, TrendingUp, Link, Shield, Zap, Users } from "lucide-react";

export const WhyChooseModern = () => {
    return (
        <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <span className="text-[#00d4ff] font-bold uppercase tracking-wider text-sm mb-2 block">// BENEFITS</span>
                    <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#1a1f3a] text-4xl lg:text-5xl">
                        Why Choose <br /> Custom Software?
                    </h2>
                </div>
                <HoverEffect items={features} />
            </div>
        </section>
    );
};

export const HoverEffect = ({
    items,
    className,
}: {
    items: {
        title: string;
        description: string;
        icon: React.ElementType;
    }[];
    className?: string;
}) => {
    let [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    return (
        <div
            className={cn(
                "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 py-10",
                className
            )}
        >
            {items.map((item, idx) => (
                <div
                    key={item?.title}
                    className="relative group p-2 block h-full w-full"
                    onMouseEnter={() => setHoveredIndex(idx)}
                    onMouseLeave={() => setHoveredIndex(null)}
                >
                    <AnimatePresence>
                        {hoveredIndex === idx && (
                            <motion.span
                                className="absolute inset-0 h-full w-full bg-[#e6f7ff] dark:bg-slate-800/[0.8] block rounded-3xl"
                                layoutId="hoverBackground"
                                initial={{ opacity: 0 }}
                                animate={{
                                    opacity: 1,
                                    transition: { duration: 0.15 },
                                }}
                                exit={{
                                    opacity: 0,
                                    transition: { duration: 0.15, delay: 0.2 },
                                }}
                            />
                        )}
                    </AnimatePresence>
                    <Card>
                        <div className="w-12 h-12 bg-[#00d4ff]/10 rounded-full flex items-center justify-center text-[#00d4ff] mb-4 group-hover:bg-[#00d4ff] group-hover:text-white transition-colors duration-300">
                            <item.icon className="w-6 h-6" />
                        </div>
                        <CardTitle>{item.title}</CardTitle>
                        <CardDescription>{item.description}</CardDescription>
                    </Card>
                </div>
            ))}
        </div>
    );
};

export const Card = ({
    className,
    children,
}: {
    className?: string;
    children: React.ReactNode;
}) => {
    return (
        <div
            className={cn(
                "rounded-2xl h-full w-full p-8 overflow-hidden bg-white border border-transparent dark:border-white/[0.2] group-hover:border-[#00d4ff]/20 relative z-20 shadow-sm hover:shadow-md transition-all duration-300",
                className
            )}
        >
            <div className="relative z-50">
                <div className="p-0">{children}</div>
            </div>
        </div>
    );
};
export const CardTitle = ({
    className,
    children,
}: {
    className?: string;
    children: React.ReactNode;
}) => {
    return (
        <h4 className={cn("text-[#1a1f3a] font-bold tracking-wide mt-4 text-xl", className)}>
            {children}
        </h4>
    );
};
export const CardDescription = ({
    className,
    children,
}: {
    className?: string;
    children: React.ReactNode;
}) => {
    return (
        <p
            className={cn(
                "mt-4 text-gray-500 tracking-wide leading-relaxed text-sm",
                className
            )}
        >
            {children}
        </p>
    );
};

const features = [
    {
        title: "Tailored Solutions",
        description:
            "Software built specifically for your unique business processes and goals, giving you a competitive edge in your industry.",
        icon: Settings,
    },
    {
        title: "Scalability & Growth",
        description:
            "Architecture designed to grow with your business, supporting increased users, data, and complexity without performance degradation.",
        icon: TrendingUp,
    },
    {
        title: "Seamless Integration",
        description:
            "Connect perfectly with your existing ecosystem of tools and third-party services using custom APIs and middleware.",
        icon: Link,
    },
    {
        title: "Enhanced Security",
        description:
            "Implement security protocols specific to your business needs, ensuring data protection and compliance with industry standards.",
        icon: Shield,
    },
    {
        title: "Ownership & Control",
        description:
            "You own the code and the data. No vendor lock-in, licensing fees, or restrictions on how you use your own software.",
        icon: Users,
    },
    {
        title: "High Performance",
        description:
            "Optimized for speed and efficiency, eliminating the bloat often found in off-the-shelf software solutions.",
        icon: Zap,
    },
];
