import { ArrowRight, Code2, Rocket, Shield } from "lucide-react";
import { motion } from "motion/react";

const newsArticles = [
    {
        categories: ["AI & ML", "INNOVATION"],
        date: "January 8, 2026",
        author: "SoFast Team",
        title: "Leveraging AI for Enterprise Software Development",
        excerpt: "Discover how artificial intelligence is transforming enterprise application development and deployment strategies.",
        icon: Code2,
        gradient: "from-[#00d4ff] to-[#0096c7]"
    },
    {
        categories: ["CLOUD", "SECURITY"],
        date: "January 5, 2026",
        author: "SoFast Team",
        title: "Cloud-Native Security Best Practices in 2026",
        excerpt: "Essential security measures every organization should implement for cloud-native applications.",
        icon: Shield,
        gradient: "from-[#6a5acd] to-[#7b68ee]"
    },
    {
        categories: ["DEVOPS", "AGILE"],
        date: "December 28, 2025",
        author: "SoFast Team",
        title: "Modern DevOps: Accelerating Digital Transformation",
        excerpt: "How modern DevOps practices are enabling businesses to deliver value faster and more reliably.",
        icon: Rocket,
        gradient: "from-[#00d4ff] to-[#6a5acd]"
    }
];

export const NewsSection = () => {
    return (
        <section className="py-20 lg:py-28 bg-gradient-to-br from-gray-50 via-white to-gray-50">
            <div className="px-8 lg:px-16 xl:px-24 2xl:px-32">
                {/* Section Header */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col lg:flex-row items-start lg:items-center justify-between mb-12 gap-6"
                >
                    <div>
                        <p className="text-[#6a5acd] font-semibold text-sm tracking-wider uppercase mb-2">
                            // LATEST INSIGHTS
                        </p>
                        <h2 className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-3xl lg:text-4xl xl:text-5xl tracking-tight">
                            Expert Tech Insights & Updates
                        </h2>
                    </div>
                    <button className="hidden lg:block bg-gradient-to-r from-[#00d4ff] to-[#0096c7] hover:from-[#00b4d8] hover:to-[#0077a8] text-white font-semibold px-8 py-3 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105">
                        VIEW ALL INSIGHTS
                    </button>
                </motion.div>

                {/* News Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                    {newsArticles.map((article, index) => {
                        const IconComponent = article.icon;
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                whileHover={{ y: -8 }}
                                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer border border-gray-100 hover:border-transparent"
                            >
                                {/* Gradient Header with Icon */}
                                <div className={`relative h-48 bg-gradient-to-br ${article.gradient} overflow-hidden`}>
                                    {/* Animated background pattern */}
                                    <div className="absolute inset-0 opacity-10">
                                        <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full blur-2xl"></div>
                                        <div className="absolute bottom-0 left-0 w-40 h-40 bg-white rounded-full blur-2xl"></div>
                                    </div>

                                    {/* Categories */}
                                    <div className="absolute top-4 left-4 flex gap-2 z-10">
                                        {article.categories.map((category, idx) => (
                                            <span
                                                key={idx}
                                                className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold rounded-full uppercase tracking-wider border border-white/30"
                                            >
                                                {category}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Large Icon */}
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <motion.div
                                            whileHover={{ scale: 1.1, rotate: 5 }}
                                            transition={{ duration: 0.3 }}
                                            className="w-20 h-20 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30"
                                        >
                                            <IconComponent className="w-10 h-10 text-white" />
                                        </motion.div>
                                    </div>

                                    {/* Overlay on hover */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                </div>

                                {/* Content */}
                                <div className="p-6">
                                    {/* Meta */}
                                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                                        <span className="flex items-center gap-1">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                            </svg>
                                            {article.date}
                                        </span>
                                        <span className="text-gray-300">•</span>
                                        <span>{article.author}</span>
                                    </div>

                                    {/* Title */}
                                    <h3 className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-xl mb-3 line-clamp-2 group-hover:text-[#00b4d8] transition-colors duration-300">
                                        {article.title}
                                    </h3>

                                    {/* Excerpt */}
                                    <p className="[font-family:'Poppins',Helvetica] text-gray-600 text-sm leading-relaxed mb-4 line-clamp-2">
                                        {article.excerpt}
                                    </p>

                                    {/* Learn More Link */}
                                    <button className="flex items-center gap-2 text-[#00b4d8] font-semibold text-sm group-hover:gap-3 transition-all duration-300">
                                        READ MORE
                                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                                    </button>
                                </div>

                                {/* Bottom gradient accent */}
                                <div className={`h-1 bg-gradient-to-r ${article.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Mobile VIEW ALL button */}
                <motion.div 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="lg:hidden text-center mt-8"
                >
                    <button className="bg-gradient-to-r from-[#00d4ff] to-[#0096c7] hover:from-[#00b4d8] hover:to-[#0077a8] text-white font-semibold px-8 py-3 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105">
                        VIEW ALL INSIGHTS
                    </button>
                </motion.div>
            </div>
        </section>
    );
};
