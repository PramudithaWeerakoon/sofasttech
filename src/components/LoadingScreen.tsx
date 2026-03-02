import { motion } from "motion/react";
import { useEffect, useState } from "react";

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
        }, 2500); // Slightly faster loading screen (2.5s) for a better UX

        return () => clearTimeout(timer);
    }, [onLoadingComplete]);

    return (
        <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: isComplete ? 0 : 1 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="fixed inset-0 z-[9999] bg-[#0e1b36] flex items-center justify-center overflow-hidden"
            style={{ pointerEvents: isComplete ? 'none' : 'auto' }}
        >
            <motion.div
                initial={{ opacity: 0, scale: 0.85, filter: "blur(10px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex flex-col items-center justify-center"
            >
                {/* Optional subtle glow behind the logo */}
                <div className="absolute inset-0 bg-[#00d4ff]/10 blur-[60px] rounded-full scale-150" />

                <img
                    src="/Sofat Tech logo.png"
                    alt="SoFast Tech"
                    className="w-48 sm:w-64 md:w-80 object-contain relative z-10"
                />

                {/* Minimalist Loading Bar */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="mt-12 w-48 h-[2px] bg-white/10 rounded-full overflow-hidden relative z-10"
                >
                    <motion.div
                        className="h-full bg-gradient-to-r from-[#00d4ff] to-[#6a5acd] rounded-full"
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 2.0, ease: "easeInOut" }}
                    />
                </motion.div>
            </motion.div>
        </motion.div>
    );
};
