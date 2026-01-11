const services = [
    {
        icon: "🏰",
        title: "Web Development",
        description: "We carry more than just good coding skills. Our experience makes us stand out from other web development.",
        color: "from-[#6a5acd] to-[#7b68ee]"
    },
    {
        icon: "📱",
        title: "Mobile Development",
        description: "Create complex enterprise software, ensure reliable software integration, modernize your legacy system.",
        color: "from-[#6a5acd] to-[#7b68ee]"
    },
    {
        icon: "🎨",
        title: "UI/UX Design",
        description: "Build the product you need on time with an experienced team that uses a clear and effective design process.",
        color: "from-[#6a5acd] to-[#7b68ee]"
    },
    {
        icon: "🧪",
        title: "QA & Testing",
        description: "Turn to our experts to perform comprehensive, multi-stage testing and auditing of your software.",
        color: "from-[#6a5acd] to-[#7b68ee]"
    },
    {
        icon: "💼",
        title: "IT Consultancy",
        description: "Trust our top minds to eliminate workflow pain points, implement new tech, and consolidate app portfolios.",
        color: "from-[#6a5acd] to-[#7b68ee]"
    },
    {
        icon: "👥",
        title: "Dedicated Team",
        description: "Over the past decade, our customers succeeded by leveraging Intellectsoft's process of building, motivating.",
        color: "from-[#6a5acd] to-[#7b68ee]"
    }
];

const partners = [
    { name: "IBM Media", logo: "/placeholder-ibm.png" },
    { name: "GREENHOST", logo: "/placeholder-green.png" },
    { name: "Yadep", logo: "/placeholder-yadep.png" },
    { name: "Atomic SEO", logo: "/placeholder-atomic.png" },
    { name: "Bootstarp", logo: "/placeholder-bootstrap.png" },
    { name: "SEO", logo: "/placeholder-seo.png" }
];

export const ServicesSection = () => {
    return (
        <section className="py-20 lg:py-28 bg-white">
            <div className="px-8 lg:px-16 xl:px-24 2xl:px-32">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <p className="text-[#6a5acd] font-semibold text-sm tracking-wider uppercase mb-4">
                        // OUR SERVICES
                    </p>
                    <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#1a1f3a] text-3xl lg:text-4xl xl:text-5xl tracking-tight leading-tight mb-4">
                        We Offer a Wide
                        <br />
                        Variety of IT Services
                    </h2>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-20">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="group relative bg-white rounded-2xl p-8 border-2 border-gray-100 hover:border-transparent hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer"
                        >
                            {/* Icon container */}
                            <div className="mb-6">
                                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#6a5acd]/10 to-[#8a7fd8]/10 flex items-center justify-center text-4xl group-hover:scale-110 transition-transform duration-300">
                                    {service.icon}
                                </div>
                            </div>

                            {/* Content */}
                            <h3 className="[font-family:'Poppins',Helvetica] font-bold text-[#1a1f3a] text-xl mb-3">
                                {service.title}
                            </h3>
                            <p className="[font-family:'Poppins',Helvetica] font-normal text-gray-600 text-sm leading-relaxed">
                                {service.description}
                            </p>

                            {/* Hover gradient background */}
                            <div className="absolute inset-0 bg-gradient-to-br from-[#6a5acd]/5 to-[#8a7fd8]/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
                        </div>
                    ))}
                </div>

                {/* Partners Section */}
                <div className="pt-12 border-t border-gray-200">
                    <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-12">
                        {partners.map((partner, index) => (
                            <div
                                key={index}
                                className="group grayscale hover:grayscale-0 opacity-50 hover:opacity-100 transition-all duration-300 cursor-pointer"
                            >
                                <div className="flex items-center gap-2 text-gray-400 hover:text-gray-600">
                                    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M2 10a8 8 0 018-8v8h8a8 8 0 11-16 0z"/>
                                        <path d="M12 2.252A8.014 8.014 0 0117.748 8H12V2.252z"/>
                                    </svg>
                                    <span className="font-semibold text-sm">{partner.name}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
