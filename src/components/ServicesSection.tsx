const services = [
    {
        icon: "🏰",
        label: "CORE SERVICE",
        title: "Web Development",
        description: "We carry more than just good coding skills. Our experience makes us stand out from other web development.",
        color: "from-[#6a5acd] to-[#7b68ee]"
    },
    {
        icon: "📱",
        label: "MOBILE SOLUTIONS",
        title: "Mobile Development",
        description: "Create complex enterprise software, ensure reliable software integration, modernize your legacy system.",
        color: "from-[#6a5acd] to-[#7b68ee]"
    },
    {
        icon: "🎨",
        label: "DESIGN",
        title: "UI/UX Design",
        description: "Build the product you need on time with an experienced team that uses a clear and effective design process.",
        color: "from-[#6a5acd] to-[#7b68ee]"
    },
    {
        icon: "🧪",
        label: "QUALITY ASSURANCE",
        title: "QA & Testing",
        description: "Turn to our experts to perform comprehensive, multi-stage testing and auditing of your software.",
        color: "from-[#6a5acd] to-[#7b68ee]"
    },
    {
        icon: "💼",
        label: "CONSULTANCY",
        title: "IT Consultancy",
        description: "Trust our top minds to eliminate workflow pain points, implement new tech, and consolidate app portfolios.",
        color: "from-[#6a5acd] to-[#7b68ee]"
    },
    {
        icon: "👥",
        label: "TEAM AUGMENTATION",
        title: "Dedicated Team",
        description: "Over the past decade, our customers succeeded by leveraging Intellectsoft's process of building, motivating.",
        color: "from-[#6a5acd] to-[#7b68ee]"
    }
];


import { Cloud, Database, Box, Boxes, Server, ArrowRightCircle } from "lucide-react";
import { Carousel } from "@/components/ui/carousel";

const partners = [
    { name: "AWS", icon: Cloud, color: "from-[#FF9900] to-[#EC7211]", img: "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg" },
    { name: "Azure", icon: Cloud, color: "from-[#0078D4] to-[#005A9E]", img: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Microsoft_Azure.svg" },
    { name: "Google Cloud", icon: Server, color: "from-[#4285F4] to-[#34A853]", img: "https://upload.wikimedia.org/wikipedia/commons/5/51/Google_Cloud_logo.svg" },
    { name: "MongoDB", icon: Database, color: "from-[#47A248] to-[#3F8C3E]", img: "https://upload.wikimedia.org/wikipedia/commons/9/93/MongoDB_Logo.svg" },
    { name: "Docker", icon: Box, color: "from-[#2496ED] to-[#1D7FC1]", img: "https://upload.wikimedia.org/wikipedia/commons/4/4e/Docker_%28container_engine%29_logo.svg" },
    { name: "Kubernetes", icon: Boxes, color: "from-[#326CE5] to-[#2654B9]", img: "https://upload.wikimedia.org/wikipedia/commons/3/39/Kubernetes_logo_without_workmark.svg" }
];

export const ServicesSection = () => {
    return (
        <section className="py-20 lg:py-28 bg-[#f8f9fa]">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <p className="text-[#6a5acd] font-semibold text-sm tracking-wider uppercase mb-4">
                        // OUR SERVICES
                    </p>
                    <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#0B1B35] text-3xl lg:text-4xl xl:text-5xl tracking-tight leading-tight mb-4">
                        We Offer a Wide
                        <br />
                        Variety of IT Services
                    </h2>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto mb-20">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="group flex flex-col justify-between bg-white rounded-[2rem] p-8 border-[3px] border-gray-200 hover:border-[#82C91E] transition-all duration-300 hover:shadow-xl cursor-pointer"
                        >
                            <div>
                                {/* Header: Icon + Label */}
                                <div className="flex items-center gap-3 mb-6">
                                    <span className="text-2xl">{service.icon}</span>
                                    <span className="font-bold text-gray-500 text-sm tracking-wide uppercase">
                                        {service.label}
                                    </span>
                                </div>

                                {/* Title */}
                                <h3 className="[font-family:'Poppins',Helvetica] font-bold text-[#0B1B35] text-2xl lg:text-3xl mb-8 leading-tight">
                                    {service.title}
                                </h3>

                                {/* Green Divider - Only Green on Hover */}
                                <div className="h-1.5 w-full bg-gray-100 group-hover:bg-[#82C91E] rounded-full mb-8 transition-colors duration-300"></div>

                                {/* Description */}
                                <p className="[font-family:'Poppins',Helvetica] font-normal text-slate-600 text-base leading-relaxed mb-8">
                                    {service.description}
                                </p>
                            </div>

                            {/* Footer: Read More */}
                            <div className="flex items-center justify-between mt-auto">
                                <span className="font-medium text-slate-500 text-sm">
                                    Read Time 3 Mins
                                </span>
                                <button className="flex items-center gap-2 font-bold text-[#0B1B35] group-hover:text-[#82C91E] transition-colors">
                                    READ MORE
                                    <ArrowRightCircle className="w-6 h-6 fill-[#0056D2] group-hover:fill-[#82C91E] text-white transition-colors duration-300" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Technology Partners Section */}
                <div className="mt-20 pt-16 pb-10 relative rounded-[3rem] overflow-hidden">
                    {/* Background Pattern */}
                    <div className="absolute inset-0 bg-[#f8f9fa]">
                        <div className="absolute inset-0 opacity-[0.03]" style={{
                            backgroundImage: `radial-gradient(#6a5acd 1px, transparent 1px)`,
                            backgroundSize: '32px 32px'
                        }}></div>
                    </div>

                    {/* Decorative Elements */}
                    <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#6a5acd]/20 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#6a5acd]/20 to-transparent"></div>

                    <div className="relative z-10">
                        <div className="text-center mb-16">
                            <p className="text-[#6a5acd] font-semibold text-sm tracking-wider uppercase mb-4">
                                // OUR STACK
                            </p>
                            <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#0B1B35] text-3xl lg:text-4xl xl:text-5xl tracking-tight leading-tight mb-6">
                                Technology Partners
                            </h2>
                            <p className="text-slate-600 font-medium text-lg leading-relaxed max-w-2xl mx-auto">
                                Powered by industry-leading platforms and tools
                            </p>
                        </div>

                        <Carousel
                            items={partners.map((partner, index) => {
                                return (
                                    <div
                                        key={index}
                                        className="group relative w-64 h-64 flex-shrink-0 px-4"
                                    >
                                        <div className="relative bg-white rounded-[2rem] p-6 border-2 border-[#6a5acd]/10 hover:border-[#6a5acd] shadow-sm hover:shadow-2xl hover:shadow-[#6a5acd]/20 transition-all duration-500 ease-out hover:-translate-y-2 cursor-pointer overflow-hidden h-full flex flex-col justify-center items-center">
                                            {/* Gradient glow always visible */}
                                            <div className={`absolute inset-0 bg-gradient-to-br ${partner.color} opacity-5 group-hover:opacity-15 transition-opacity duration-300`}></div>

                                            {/* Content */}
                                            <div className="relative z-10 flex flex-col items-center gap-3">
                                                <div className="w-24 h-24 p-4 rounded-xl bg-gray-50 flex items-center justify-center shadow-sm transition-transform duration-300 group-hover:scale-110">
                                                    <img
                                                        src={partner.img}
                                                        alt={partner.name}
                                                        className="w-full h-full object-contain"
                                                    />
                                                </div>
                                                <span className="[font-family:'Poppins',Helvetica] font-semibold text-gray-800 text-lg mt-2">
                                                    {partner.name}
                                                </span>
                                            </div>

                                            {/* Animated corner accent */}
                                            <div className="absolute top-0 right-0 w-20 h-20 bg-gray-100 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                        </div>
                                    </div>
                                );
                            })}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};
