import { ArrowRightIcon } from "lucide-react";
import { Button } from "./ui/button";

const services = [
    {
        icon: "⚙️",
        title: "Software Development",
        description: "Custom software solutions tailored to your business needs with cutting-edge technology and best practices.",
        color: "from-blue-500 to-blue-600"
    },
    {
        icon: "📱",
        title: "Mobile Applications",
        description: "Native and cross-platform mobile apps that deliver exceptional user experiences on iOS and Android.",
        color: "from-purple-500 to-purple-600"
    },
    {
        icon: "☁️",
        title: "Cloud Solutions",
        description: "Scalable cloud infrastructure and migration services to modernize your business operations.",
        color: "from-cyan-500 to-cyan-600"
    },
    {
        icon: "🎨",
        title: "UI/UX Design",
        description: "Beautiful, intuitive interfaces that engage users and drive business results.",
        color: "from-pink-500 to-pink-600"
    },
    {
        icon: "🔒",
        title: "Cybersecurity",
        description: "Comprehensive security solutions to protect your business from digital threats.",
        color: "from-red-500 to-red-600"
    },
    {
        icon: "📊",
        title: "Data Analytics",
        description: "Turn your data into actionable insights with advanced analytics and AI solutions.",
        color: "from-green-500 to-green-600"
    }
];

export const ServicesSection = () => {
    return (
        <section className="py-20 lg:py-28 bg-gradient-to-br from-gray-50 to-white">
            <div className="px-8 lg:px-16 xl:px-24 2xl:px-32">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 mb-4 px-6 py-2 bg-[#16205e]/10 rounded-full">
                        <div className="w-2 h-2 rounded-full bg-[#f2cb00]" />
                        <p className="[font-family:'Poppins',Helvetica] font-semibold text-[#16205e] text-sm tracking-wider uppercase">
                            Our Services
                        </p>
                    </div>
                    <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#16205e] text-4xl lg:text-5xl tracking-tight leading-tight mb-4">
                        What We Offer
                    </h2>
                    <p className="[font-family:'Poppins',Helvetica] font-normal text-gray-600 text-lg lg:text-xl max-w-3xl mx-auto">
                        Comprehensive technology solutions to drive your business forward
                    </p>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
                        >
                            {/* Icon container */}
                            <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-300 shadow-md`}>
                                {service.icon}
                            </div>

                            {/* Content */}
                            <h3 className="[font-family:'Poppins',Helvetica] font-bold text-[#16205e] text-xl mb-3">
                                {service.title}
                            </h3>
                            <p className="[font-family:'Poppins',Helvetica] font-normal text-gray-600 text-base leading-relaxed mb-6">
                                {service.description}
                            </p>

                            {/* Learn more link */}
                            <button className="flex items-center gap-2 text-[#16205e] font-semibold group-hover:text-[#f2cb00] transition-colors duration-300">
                                Learn More
                                <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                            </button>

                            {/* Decorative element */}
                            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-[#f2cb00]/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </div>
                    ))}
                </div>

                {/* CTA Button */}
                <div className="text-center mt-12">
                    <Button className="bg-[#16205e] hover:bg-[#f2cb00] hover:text-[#16205e] text-white font-semibold px-8 py-6 text-lg rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl">
                        View All Services
                        <ArrowRightIcon className="ml-2 w-5 h-5" />
                    </Button>
                </div>
            </div>
        </section>
    );
};
