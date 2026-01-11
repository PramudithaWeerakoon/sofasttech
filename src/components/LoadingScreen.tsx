import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { SiReact, SiAngular, SiVuedotjs, SiNodedotjs, SiTypescript } from "react-icons/si";
import type { IconType } from "react-icons";

interface LoadingScreenProps {
    onLoadingComplete?: () => void;
}

export const LoadingScreen = ({ onLoadingComplete }: LoadingScreenProps) => {
    const [isComplete, setIsComplete] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsComplete(true);
            if (onLoadingComplete) {
                setTimeout(onLoadingComplete, 500);
            }
        }, 3500);

        return () => clearTimeout(timer);
    }, [onLoadingComplete]);

    return (
        <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: isComplete ? 0 : 1 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-[9999] bg-black flex items-center justify-center overflow-hidden"
            style={{ pointerEvents: isComplete ? 'none' : 'auto' }}
        >
            {/* Animated Logo Paths */}
            <div className="absolute inset-0">
                {/* Path 1 - Top (Chrome/C) */}
                <motion.div
                    className="absolute"
                    initial={{ left: "5%", top: "15%" }}
                    animate={{
                        left: ["5%", "40%", "48%"],
                        top: ["15%", "25%", "40%"]
                    }}
                    transition={{ duration: 2.5, ease: "easeInOut" }}
                >
                    <svg width="400" height="150" className="absolute" style={{ left: 0, top: 0 }}>
                        <motion.path
                            d="M 0 20 Q 200 40, 400 80"
                            stroke="url(#gradient1)"
                            strokeWidth="3"
                            fill="none"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 2, ease: "easeInOut" }}
                        />
                        <defs>
                            <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="#00d4ff" stopOpacity="0" />
                                <stop offset="50%" stopColor="#00d4ff" stopOpacity="1" />
                                <stop offset="100%" stopColor="#00d4ff" stopOpacity="0" />
                            </linearGradient>
                        </defs>
                    </svg>
                    <motion.div
                        className="w-12 h-12 rounded-full bg-gradient-to-br from-[#00d4ff] to-[#0096c7] flex items-center justify-center shadow-lg shadow-[#00d4ff]/50 relative z-10"
                        style={{ marginLeft: "385px", marginTop: "60px" }}
                        initial={{ scale: 0 }}
                        animate={{ scale: [0, 1, 1] }}
                        transition={{ duration: 0.5, delay: 1.8 }}
                    >
                        {<SiNodedotjs className="text-white w-7 h-7" /> as any}
                    </motion.div>
                </motion.div>

                {/* Path 2 - Second (Blue C) */}
                <motion.div
                    className="absolute"
                    initial={{ left: "5%", top: "30%" }}
                    animate={{
                        left: ["5%", "40%", "48%"],
                        top: ["30%", "35%", "42%"]
                    }}
                    transition={{ duration: 2.5, ease: "easeInOut", delay: 0.2 }}
                >
                    <svg width="400" height="120" className="absolute" style={{ left: 0, top: 0 }}>
                        <motion.path
                            d="M 0 20 Q 200 30, 400 60"
                            stroke="url(#gradient2)"
                            strokeWidth="3"
                            fill="none"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 2, ease: "easeInOut", delay: 0.2 }}
                        />
                        <defs>
                            <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="#0096c7" stopOpacity="0" />
                                <stop offset="50%" stopColor="#0096c7" stopOpacity="1" />
                                <stop offset="100%" stopColor="#0096c7" stopOpacity="0" />
                            </linearGradient>
                        </defs>
                    </svg>
                    <motion.div
                        className="w-12 h-12 rounded-full bg-gradient-to-br from-[#3178c6] to-[#235a97] flex items-center justify-center shadow-lg shadow-blue-500/50 relative z-10"
                        style={{ marginLeft: "385px", marginTop: "40px" }}
                        initial={{ scale: 0 }}
                        animate={{ scale: [0, 1, 1] }}
                        transition={{ duration: 0.5, delay: 2.0 }}
                    >
                        {<SiTypescript className="text-white w-7 h-7" /> as any}
                    </motion.div>
                </motion.div>

                {/* Path 3 - Middle (Vue/Angular/React) */}
                <motion.div
                    className="absolute"
                    initial={{ left: "5%", top: "45%" }}
                    animate={{
                        left: ["5%", "42%", "50%"],
                        top: ["45%", "42%", "44%"]
                    }}
                    transition={{ duration: 2.8, ease: "easeInOut", delay: 0.4 }}
                >
                    <svg width="450" height="100" className="absolute" style={{ left: 0, top: 0 }}>
                        <motion.path
                            d="M 0 30 Q 250 20, 450 50"
                            stroke="url(#gradient3)"
                            strokeWidth="3"
                            fill="none"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 2.2, ease: "easeInOut", delay: 0.4 }}
                        />
                        <defs>
                            <linearGradient id="gradient3" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="#6a5acd" stopOpacity="0" />
                                <stop offset="50%" stopColor="#6a5acd" stopOpacity="1" />
                                <stop offset="100%" stopColor="#6a5acd" stopOpacity="0" />
                            </linearGradient>
                        </defs>
                    </svg>
                    <div className="flex gap-2" style={{ marginLeft: "410px", marginTop: "30px" }}>
                        <motion.div
                            className="w-11 h-11 rounded-full bg-gradient-to-br from-[#42b883] to-[#35495e] flex items-center justify-center shadow-lg shadow-green-500/50"
                            initial={{ scale: 0 }}
                            animate={{ scale: [0, 1, 1] }}
                            transition={{ duration: 0.4, delay: 2.2 }}
                        >
                            {<SiVuedotjs className="text-white w-6 h-6" /> as any}
                        </motion.div>
                        <motion.div
                            className="w-11 h-11 rounded-full bg-gradient-to-br from-[#dd0031] to-[#c3002f] flex items-center justify-center shadow-lg shadow-red-500/50"
                            initial={{ scale: 0 }}
                            animate={{ scale: [0, 1, 1] }}
                            transition={{ duration: 0.4, delay: 2.3 }}
                        >
                            {<SiAngular className="text-white w-6 h-6" /> as any}
                        </motion.div>
                        <motion.div
                            className="w-11 h-11 rounded-full bg-gradient-to-br from-[#61dafb] to-[#0088cc] flex items-center justify-center shadow-lg shadow-cyan-400/50"
                            initial={{ scale: 0 }}
                            animate={{ scale: [0, 1, 1] }}
                            transition={{ duration: 0.4, delay: 2.4 }}
                        >
                            {<SiReact className="text-white w-6 h-6" /> as any}
                        </motion.div>
                    </div>
                </motion.div>

                {/* Path 4 - Orange/Gold */}
                <motion.div
                    className="absolute"
                    initial={{ left: "5%", top: "60%" }}
                    animate={{
                        left: ["5%", "35%", "48%"],
                        top: ["60%", "55%", "48%"]
                    }}
                    transition={{ duration: 2.6, ease: "easeInOut", delay: 0.6 }}
                >
                    <svg width="420" height="80" className="absolute" style={{ left: 0, top: 0 }}>
                        <motion.path
                            d="M 0 50 Q 200 30, 420 20"
                            stroke="url(#gradient4)"
                            strokeWidth="3"
                            fill="none"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 2.1, ease: "easeInOut", delay: 0.6 }}
                        />
                        <defs>
                            <linearGradient id="gradient4" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="#ffa500" stopOpacity="0" />
                                <stop offset="50%" stopColor="#ffa500" stopOpacity="1" />
                                <stop offset="100%" stopColor="#ffa500" stopOpacity="0" />
                            </linearGradient>
                        </defs>
                    </svg>
                </motion.div>

                {/* Path 5 - Pink/Rose */}
                <motion.div
                    className="absolute"
                    initial={{ left: "5%", top: "75%" }}
                    animate={{
                        left: ["5%", "38%", "50%"],
                        top: ["75%", "65%", "52%"]
                    }}
                    transition={{ duration: 2.7, ease: "easeInOut", delay: 0.8 }}
                >
                    <svg width="450" height="60" className="absolute" style={{ left: 0, top: 0 }}>
                        <motion.path
                            d="M 0 50 Q 220 20, 450 10"
                            stroke="url(#gradient5)"
                            strokeWidth="3"
                            fill="none"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 2.2, ease: "easeInOut", delay: 0.8 }}
                        />
                        <defs>
                            <linearGradient id="gradient5" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="#ff6b9d" stopOpacity="0" />
                                <stop offset="50%" stopColor="#ff6b9d" stopOpacity="1" />
                                <stop offset="100%" stopColor="#ff6b9d" stopOpacity="0" />
                            </linearGradient>
                        </defs>
                    </svg>
                </motion.div>
            </div>

            {/* Center Content */}
            <div className="relative z-10 text-center">
                <motion.h1
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.5, duration: 0.8 }}
                    className="font-['Poppins'] font-bold text-white text-5xl lg:text-7xl mb-6"
                >
                    Sofast Tech
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 2, duration: 0.6 }}
                    className="font-['Poppins'] text-gray-400 text-lg lg:text-xl max-w-2xl mx-auto px-8"
                >
                    A Leading Software Development & Consultancy.
                    <br />
                    Innovating your future with expert solutions.
                </motion.p>

                {/* Loading Indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2.5 }}
                    className="mt-12"
                >
                    <div className="w-64 h-1 bg-gray-800 rounded-full mx-auto overflow-hidden">
                        <motion.div
                            className="h-full bg-gradient-to-r from-[#00d4ff] via-[#6a5acd] to-[#00d4ff] rounded-full"
                            initial={{ width: "0%" }}
                            animate={{ width: "100%" }}
                            transition={{ duration: 2.5, ease: "easeInOut" }}
                        />
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
};
