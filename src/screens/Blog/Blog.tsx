import { motion } from "motion/react";
import { PageSection } from "../../components/shared/PageSection";
import { ArrowRight } from "lucide-react";

// Mock data for blog posts
const blogPosts = [
    {
        id: 1,
        title: "The Future of AI in Software Development",
        excerpt: "Artificial Intelligence is revolutionizing the way we write code, test applications, and deploy software. Explore the trends shaping 2026.",
        date: "January 12, 2026",
        author: "Tech Team",
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
        categories: ["TECHNOLOGY", "AI"],
        gradient: "from-[#00d4ff] to-[#0096c7]"
    },
    {
        id: 2,
        title: "Optimizing React Applications for Performance",
        excerpt: "Learn the best practices for building high-performance React applications, from code splitting to efficient state management.",
        date: "January 10, 2026",
        author: "Dev Squad",
        image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800",
        categories: ["DEVELOPMENT", "REACT"],
        gradient: "from-[#6a5acd] to-[#7b68ee]"
    },
    {
        id: 3,
        title: "Cloud-Native Security: A Modern Approach",
        excerpt: "Security in the cloud requires a different mindset. Discover how to secure your microservices and containerized applications.",
        date: "January 5, 2026",
        author: "Security Expert",
        image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800",
        categories: ["SECURITY", "CLOUD"],
        gradient: "from-[#00d4ff] to-[#6a5acd]"
    },
    {
        id: 4,
        title: "UI/UX Trends to Watch in 2026",
        excerpt: "Minimalism, glassmorphism, and immersive interactions. Here are the design trends that will dominate the digital landscape this year.",
        date: "December 28, 2025",
        author: "Design Team",
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=800",
        categories: ["DESIGN", "TRENDS"],
        gradient: "from-[#ff9900] to-[#ff5e62]"
    },
    {
        id: 5,
        title: "Why Custom Software is Better for Scaling",
        excerpt: "Off-the-shelf solutions can be limiting. Find out why custom software development is the key to scalable business growth.",
        date: "December 15, 2025",
        author: "Business Analyst",
        image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=800",
        categories: ["BUSINESS", "SCALING"],
        gradient: "from-[#00d4ff] to-[#0096c7]"
    },
    {
        id: 6,
        title: "Mastering DevOps Pipelines",
        excerpt: "Automate your workflows and deliver software faster. A comprehensive guide to building robust CI/CD pipelines.",
        date: "December 10, 2025",
        author: "DevOps Lead",
        image: "https://images.unsplash.com/photo-1667372393119-c81c0cda0199?auto=format&fit=crop&q=80&w=800",
        categories: ["DEVOPS", "CI/CD"],
        gradient: "from-[#6a5acd] to-[#7b68ee]"
    }
];

export const Blog = () => {
    return (
        <main className="w-full overflow-x-hidden font-['Poppins']">
            {/* Hero Section */}
            <section className="relative h-[300px] flex items-center overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0">
                    <img src="/bg-pheader.jpg" alt="Background Pattern" className="w-full h-full object-cover" />
                </div>

                <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-8 lg:px-16 flex flex-col md:flex-row justify-between items-center h-full">
                    <motion.h1
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="text-white text-4xl md:text-5xl font-bold tracking-wide"
                    >
                        Blog
                    </motion.h1>
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex items-center gap-2 text-sm font-semibold tracking-wider mt-4 md:mt-0"
                    >
                        <span className="text-white hover:text-cyan-400 cursor-pointer uppercase transition-colors">Home</span>
                        <span className="text-cyan-400">▶</span>
                        <span className="text-white uppercase">Blog</span>
                    </motion.div>
                </div>
            </section>

            {/* Blog Grid Section */}
            <PageSection backgroundColor="bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <span className="text-blue-600 font-bold uppercase tracking-wider text-sm mb-2 block">// OUR LATEST UPDATES</span>
                        <h2 className="text-4xl lg:text-5xl font-bold text-[#100C2A] mb-6 leading-tight">
                            Latest News & Articles
                        </h2>
                        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                            Stay up to date with the latest trends in technology, software development, and digital innovation.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {blogPosts.map((post, index) => (
                            <motion.div
                                key={post.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ y: -8 }}
                                className="group bg-white rounded-none overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer border border-gray-100 hover:border-transparent"
                            >
                                {/* Image Header */}
                                <div className="relative h-48 overflow-hidden">
                                    <img
                                        src={post.image}
                                        alt={post.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60"></div>

                                    {/* Categories */}
                                    <div className="absolute top-4 left-4 flex gap-2 z-10">
                                        {post.categories.map((category, idx) => (
                                            <span
                                                key={idx}
                                                className="px-3 py-1 text-white text-xs font-semibold rounded-full uppercase tracking-wider border border-white/30"
                                            >
                                                {category}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Overlay on hover */}
                                    <div className="absolute inset-0 bg-[#00d4ff]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 mix-blend-overlay"></div>
                                </div>

                                {/* Content */}
                                <div className="p-6">
                                    {/* Meta */}
                                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                                        <span className="flex items-center gap-1">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                            </svg>
                                            {post.date}
                                        </span>
                                        <span className="text-gray-300">•</span>
                                        <span>{post.author}</span>
                                    </div>

                                    {/* Title */}
                                    <h3 className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-xl mb-3 line-clamp-2 group-hover:text-[#00b4d8] transition-colors duration-300">
                                        {post.title}
                                    </h3>

                                    {/* Excerpt */}
                                    <p className="[font-family:'Poppins',Helvetica] text-gray-600 text-sm leading-relaxed mb-4 line-clamp-2">
                                        {post.excerpt}
                                    </p>

                                    {/* Learn More Link */}
                                    <button className="flex items-center gap-2 text-[#00b4d8] font-semibold text-sm group-hover:gap-3 transition-all duration-300">
                                        READ MORE
                                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                                    </button>
                                </div>

                                {/* Bottom gradient accent */}
                                <div className={`h-1 bg-gradient-to-r ${post.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Pagination - Visual Mockup */}
                    <div className="flex justify-center mt-16 gap-2">
                        <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-blue-600 text-white font-bold shadow-lg">1</button>
                        <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-white text-gray-600 font-bold hover:bg-gray-100 transition-colors">2</button>
                        <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-white text-gray-600 font-bold hover:bg-gray-100 transition-colors">3</button>
                        <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-white text-gray-600 font-bold hover:bg-gray-100 transition-colors">...</button>
                        <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-white text-gray-600 font-bold hover:bg-gray-100 transition-colors">
                            <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </PageSection>
        </main>
    );
};
