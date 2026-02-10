import { motion } from "motion/react";
import ProcessKanban from "./ProcessKanban";
import { Meteors } from "./ui/meteors";

export const ProcessSection = () => {
    return (
        <section className="relative py-32 lg:py-48 min-h-[800px] overflow-hidden bg-neutral-950">
            {/* Meteors Background */}
            <div className="absolute inset-0">
                <Meteors count={30} />
            </div>

            <div className="relative z-10 px-8 lg:px-16 xl:px-24 2xl:px-32">
                {/* Section Header - Left Aligned */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-16"
                >
                    <p className="text-[#00d4ff] font-semibold text-xs tracking-widest uppercase mb-4">
                        // OUR PROCESS
                    </p>
                    <h2 className="[font-family:'Poppins',Helvetica] font-bold text-white text-3xl lg:text-4xl xl:text-5xl tracking-tight leading-tight mb-4">
                        How We Deliver Exceptional Results
                    </h2>
                    <p className="[font-family:'Poppins',Helvetica] font-normal text-white/80 text-base lg:text-lg max-w-3xl">
                        A proven methodology that transforms ideas into successful digital products.
                    </p>
                </motion.div>

                {/* Kanban Board */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <ProcessKanban />
                </motion.div>
            </div>
        </section>
    );
};
