import { motion } from "motion/react";

const clients = [
    { name: "Atomic SEO", icon: "⚛️" },
    { name: "Boosterio", icon: "🎯" },
    { name: "SEO Mind", icon: "🧠" },
    { name: "IBM Media", icon: "📊" },
    { name: "GREEN HOST", icon: "💚" },
    { name: "Yodgy", icon: "🐾" },
];

export const ClientLogosSection = () => {
    return (
        <section className="py-12">
            <div className="px-8 lg:px-16 xl:px-24 2xl:px-32">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-items-center">
                        {clients.map((client, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.4 }}
                                whileHover={{ scale: 1.05 }}
                                className="flex items-center gap-2 text-gray-500 hover:text-gray-800 transition-colors duration-300 cursor-pointer"
                            >
                                <span className="text-2xl">{client.icon}</span>
                                <span className="[font-family:'Poppins',Helvetica] font-medium text-sm whitespace-nowrap">
                                    {client.name}
                                </span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
