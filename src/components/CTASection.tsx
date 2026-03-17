import { motion } from "motion/react";
import { Link } from "react-router-dom";

export const CTASection = () => {
    return (
        <section className="relative h-[450px] lg:h-[500px] flex items-center justify-center overflow-hidden bg-[#0A0A0A]">
            {/* Background Decoration - Animated Gradients */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-[#00d4ff]/20 rounded-full blur-[120px] animate-pulse"></div>
                <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-[#6a5acd]/20 rounded-full blur-[120px] animate-pulse delay-1000"></div>
                <div className="absolute top-[30%] left-[40%] w-[30%] h-[30%] bg-purple-500/10 rounded-full blur-[100px] animate-pulse delay-500"></div>
            </div>

            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-[0.03] z-0" style={{
                backgroundImage: `radial-gradient(#ffffff 1px, transparent 1px)`,
                backgroundSize: '32px 32px'
            }}></div>

            <div className="relative z-10 text-center px-4 max-w-5xl mx-auto flex flex-col items-center">
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-[#00d4ff] text-sm md:text-base font-bold tracking-widest uppercase mb-6"
                >
                    // Drop us a line! We are here to answer your questions 24/7
                </motion.p>

                <motion.h2
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="[font-family:'Poppins',Helvetica] text-white font-extrabold text-4xl md:text-6xl lg:text-7xl tracking-tight mb-10 drop-shadow-xl"
                >
                    NEED A CONSULTATION?
                </motion.h2>

                <Link to="/contact">
                    <motion.button
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="bg-white hover:bg-[#00d4ff] text-[#0e1b36] hover:text-white font-bold text-sm md:text-base px-12 py-5 rounded-full shadow-lg transition-all duration-300 tracking-widest uppercase transform hover:-translate-y-1"
                    >
                        CONTACT US
                    </motion.button>
                </Link>
            </div>
        </section>
    );
};
