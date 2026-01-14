import { motion } from "motion/react";
import { Code2, Smartphone, PenTool, CheckSquare, BarChart2, Globe } from "lucide-react";

const services = [
    {
        icon: Code2,
        title: "Web Development",
        description: "We carry more than just good coding skills. Our experience makes us stand out from other web development.",
        image: "/hero_images/team.png"
    },
    {
        icon: Smartphone,
        title: "Mobile Development",
        description: "Create complex enterprise software, ensure reliable software integration, modernise your legacy system.",
        image: "/hero_images/work.png"
    },
    {
        icon: PenTool,
        title: "UI/UX Design",
        description: "Build the product you need on time with an experienced team that uses a clear and effective design.",
        image: "/hero_images/office.png"
    },
    {
        icon: CheckSquare,
        title: "QA & Testing",
        description: "Turn to our experts to perform comprehensive, multi-stage testing and auditing of your software.",
        image: "/hero_images/team.png"
    },
    {
        icon: BarChart2,
        title: "IT Consultancy",
        description: "Trust our top minds to eliminate workflow pain points, implement new tech, and consolidate app portfolios.",
        image: "/hero_images/work.png"
    },
    {
        icon: Globe,
        title: "Dedicated Team",
        description: "Over the past decade, our customers succeeded by leveraging Intellectsoft's process of building teams.",
        image: "/hero_images/global.png"
    }
];

export const WhyChooseUsSection = () => {
    return (
        <section className="py-20 lg:py-28 bg-white relative overflow-hidden">
            <div className="relative px-8 lg:px-16 xl:px-24 2xl:px-32">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <p className="text-[#6a5acd] font-bold text-sm tracking-widest uppercase mb-3">
                        // OUR SERVICES
                    </p>
                    <h2 className="[font-family:'Poppins',Helvetica] font-extrabold text-gray-900 text-3xl lg:text-5xl tracking-tight leading-tight">
                        We Offer a Wide <br /> Variety of IT Services
                    </h2>
                </motion.div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                    {services.map((service, index) => {
                        const IconComponent = service.icon;
                        return (
                            <motion.div
                                key={index}
                                initial="initial"
                                whileInView="visible"
                                whileHover="hover"
                                viewport={{ once: true }}
                                variants={{
                                    initial: { opacity: 0, y: 30 },
                                    visible: {
                                        opacity: 1,
                                        y: 0,
                                        transition: { duration: 0.5, delay: index * 0.1 }
                                    },
                                    hover: { y: -5 }
                                }}
                                className="group relative bg-white rounded-none p-10 border-2 border-gray-300 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center overflow-hidden"
                            >
                                {/* Background Image Slide Animation */}
                                <motion.div
                                    variants={{
                                        initial: { x: "-101%" },
                                        hover: { x: 0 }
                                    }}
                                    transition={{ duration: 0.4, ease: "easeInOut" }}
                                    className="absolute inset-0 z-0 bg-cover bg-center"
                                    style={{
                                        backgroundImage: `url(${service.image})`,
                                        width: '100%',
                                        left: 0
                                    }}
                                >
                                    {/* Dark Overlay for readability */}
                                    <div className="absolute inset-0 bg-slate-900/75" />
                                </motion.div>

                                {/* Icon */}
                                <div className="mb-6 z-10 relative">
                                    <IconComponent className="w-12 h-12 text-[#6a5acd] stroke-[1.5] group-hover:text-[#00d4ff] transition-colors duration-300" />
                                </div>

                                {/* Content */}
                                <h3 className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-xl mb-4 z-10 relative group-hover:text-white transition-colors duration-300">
                                    {service.title}
                                </h3>
                                <p className="[font-family:'Poppins',Helvetica] font-normal text-gray-500 text-sm leading-relaxed z-10 relative group-hover:text-gray-200 transition-colors duration-300">
                                    {service.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

