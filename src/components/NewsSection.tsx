import { ArrowRight } from "lucide-react";

const newsArticles = [
    {
        categories: ["DESIGN", "DEVELOPMENT"],
        date: "November 21, 2019",
        author: "Tom Black",
        title: "Plan Your Project with Your Software",
        image: "/placeholder-news-1.jpg"
    },
    {
        categories: ["DESIGN", "DEVELOPMENT"],
        date: "November 21, 2019",
        author: "Tom Black",
        title: "You have a Great Business Idea?",
        image: "/placeholder-news-2.jpg"
    },
    {
        categories: ["DEVELOPMENT"],
        date: "September 24, 2019",
        author: "Tom Black",
        title: "Building Data Analytics Software",
        image: "/placeholder-news-3.jpg"
    }
];

export const NewsSection = () => {
    return (
        <section className="py-20 lg:py-28 bg-white">
            <div className="px-8 lg:px-16 xl:px-24 2xl:px-32">
                {/* Section Header */}
                <div className="flex items-center justify-between mb-12">
                    <div>
                        <p className="text-[#6a5acd] font-semibold text-sm tracking-wider uppercase mb-2">
                            // OUR RECENT NEWS
                        </p>
                        <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#1a1f3a] text-3xl lg:text-4xl xl:text-5xl tracking-tight">
                            Read Our Latest News
                        </h2>
                    </div>
                    <button className="hidden lg:block bg-[#00d4ff] hover:bg-[#00b4d8] text-white font-semibold px-8 py-3 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl">
                        ALL NEWS
                    </button>
                </div>

                {/* News Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                    {newsArticles.map((article, index) => (
                        <div
                            key={index}
                            className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer"
                        >
                            {/* Image */}
                            <div className="relative aspect-[16/10] bg-gradient-to-br from-gray-200 to-gray-300 overflow-hidden">
                                {/* Placeholder */}
                                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#00b4d8]/20 to-[#00d4ff]/20">
                                    <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                </div>

                                {/* Categories */}
                                <div className="absolute top-4 left-4 flex gap-2">
                                    {article.categories.map((category, idx) => (
                                        <span
                                            key={idx}
                                            className="px-4 py-1 bg-[#00d4ff] text-white text-xs font-semibold rounded-full uppercase tracking-wider"
                                        >
                                            {category}
                                        </span>
                                    ))}
                                </div>

                                {/* Overlay on hover */}
                                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1f3a]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                {/* Meta */}
                                <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                                    <span>_ {article.date}</span>
                                    <span>_ {article.author}</span>
                                </div>

                                {/* Title */}
                                <h3 className="[font-family:'Poppins',Helvetica] font-bold text-[#1a1f3a] text-xl mb-4 group-hover:text-[#00b4d8] transition-colors duration-300">
                                    {article.title}
                                </h3>

                                {/* Learn More Link */}
                                <button className="flex items-center gap-2 text-[#00b4d8] font-semibold text-sm hover:gap-3 transition-all duration-300">
                                    <ArrowRight className="w-4 h-4" />
                                    LEARN MORE
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Mobile ALL NEWS button */}
                <div className="lg:hidden text-center mt-8">
                    <button className="bg-[#00d4ff] hover:bg-[#00b4d8] text-white font-semibold px-8 py-3 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl">
                        ALL NEWS
                    </button>
                </div>
            </div>
        </section>
    );
};
