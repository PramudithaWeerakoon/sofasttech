import { motion } from "motion/react";

export const CTASection = () => {
    return (
        <section className="relative h-[450px] lg:h-[500px] flex items-center justify-center overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <img
                    src="/bg-cta-home2.jpg"
                    alt="Consultation"
                    className="w-full h-full object-cover grayscale"
                />
                {/* Heavy Blue-Gray Overlay */}
                <div className="absolute inset-0 bg-[#2d3a4b]/0 mix-blend-multiply"></div>
                <div className="absolute inset-0 bg-[#374151]/60"></div>
            </div>

            <div className="relative z-10 text-center px-4 max-w-5xl mx-auto flex flex-col items-center">
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-white/90 text-lg md:text-xl font-medium tracking-wide mb-6"
                >
                    // Drop us a line! We are here to answer your questions 24/7
                </motion.p>

                <motion.h2
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="text-white font-[900] text-4xl md:text-6xl lg:text-7xl tracking-tighter uppercase mb-8 drop-shadow-xl font-sans"
                >
                    NEED A CONSULTATION?
                </motion.h2>

                <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="bg-[#38b6ff] hover:bg-[#29a1e6] text-white font-bold text-sm md:text-base px-12 py-4 rounded-none shadow-lg transition-all duration-300 tracking-wider uppercase transform hover:scale-105"
                >
                    CONTACT US
                </motion.button>
            </div>
        </section>
    );
};
