import { motion, useSpring, useTransform, useInView } from "framer-motion";
import { useEffect, useRef } from "react";

const CountUp = ({ to, suffix = "" }: { to: string; suffix?: string }) => {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true });

    // Extract numeric value if 'to' contains non-numeric chars (like 15+ or 23k)
    const numericValue = parseInt(to.replace(/[^0-9]/g, '')) || 0;
    // Determine the suffix if not provided (e.g., "+" or "k")
    const calculatedSuffix = suffix || to.replace(/[0-9]/g, '');

    const count = useSpring(0, {
        stiffness: 30,
        damping: 15,
        mass: 1,
    });

    const rounded = useTransform(count, (latest) => Math.round(latest));

    useEffect(() => {
        if (inView) {
            count.set(numericValue);
        }
    }, [inView, numericValue, count]);

    return (
        <span className="flex">
            <motion.span ref={ref}>{rounded}</motion.span>
            {calculatedSuffix}
        </span>
    );
};

const stats = [
    {
        number: "98%",
        title: "Client Satisfaction",
        description: "Our commitment to excellence ensures that every project not only meets but exceeds client expectations.",
        color: "from-blue-600/70 via-blue-500/60 to-transparent",
        shadowColor: "shadow-blue-500/20",
        borderColor: "hover:border-blue-500/50",
        image: "/fun-fact1.jpg"
    },
    {
        number: "24",
        suffix: "/7",
        title: "Support & Maintenance",
        description: "Round-the-clock technical support ensuring your mission-critical applications are always secure and running.",
        color: "from-purple-600/70 via-purple-400/60 to-transparent",
        shadowColor: "shadow-purple-500/20",
        borderColor: "hover:border-purple-500/50",
        image: "/fun-fact2.jpg"
    }
];

export const StatsCardsSection = () => {
    return (
        <section className="py-20 lg:py-28 bg-[#f8f9fa] relative overflow-hidden">
            {/* Background Decoration - Animated Gradients */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-200/30 rounded-full blur-[100px] animate-pulse"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-200/30 rounded-full blur-[100px] animate-pulse delay-1000"></div>
            </div>

            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-[0.03] z-0" style={{
                backgroundImage: `radial-gradient(#6a5acd 1px, transparent 1px)`,
                backgroundSize: '32px 32px'
            }}></div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: index * 0.2, ease: "easeOut" }}
                            className={`group relative bg-white/60 backdrop-blur-xl rounded-[2.5rem] p-8 lg:p-12 border border-white/50 ${stat.borderColor} hover:shadow-2xl ${stat.shadowColor} transition-all duration-500 hover:-translate-y-2 overflow-hidden`}
                        >
                            {/* Moving Gradient on Hover */}
                            <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

                            {/* Decorative Gradient Blob */}
                            <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${stat.color} opacity-10 rounded-full blur-3xl -mr-16 -mt-16 transition-opacity duration-500 group-hover:opacity-25`}></div>

                            <div className="relative z-10 flex flex-col h-full">
                                {/* Number */}
                                <div className="mb-6 pointer-events-none">
                                    <span className={`text-6xl lg:text-7xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent flex items-center`}>
                                        <CountUp to={stat.number} suffix={stat.suffix} />
                                    </span>
                                </div>

                                {/* Title */}
                                <h3 className="[font-family:'Poppins',Helvetica] text-2xl lg:text-3xl font-extrabold text-[#0e1b36] mb-4 group-hover:text-[#00d4ff] transition-colors duration-300">
                                    {stat.title}
                                </h3>

                                {/* Description */}
                                <p className="text-gray-500 text-base leading-relaxed mb-8 flex-grow font-medium">
                                    {stat.description}
                                </p>

                                {/* Action */}
                                <div className="mt-auto"></div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
