import { ArrowRight } from "lucide-react";

const stats = [
    {
        number: "15+",
        title: "Countries Worldwide",
        description: "To succeed, every software solution must be deeply integrated into the existing tech environment...",
        image: "/placeholder-countries.jpg",
        color: "from-[#00b4d8] to-[#00d4ff]"
    },
    {
        number: "23k",
        title: "Happy Customers",
        description: "To succeed, every software solution must be deeply integrated into the existing tech environment...",
        image: "/placeholder-customers.jpg",
        color: "from-[#7b68ee] to-[#9370db]"
    }
];

export const StatsCardsSection = () => {
    return (
        <section className="py-0">
            <div className="grid grid-cols-1 md:grid-cols-2">
                {stats.map((stat, index) => (
                    <div
                        key={index}
                        className="group relative overflow-hidden min-h-[400px] flex items-center"
                    >
                        {/* Background Image */}
                        <div className="absolute inset-0 bg-gray-800">
                            {/* Placeholder for image */}
                            <div className="w-full h-full bg-gradient-to-br from-gray-700 to-gray-900"></div>
                            {/* Overlay */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-80 group-hover:opacity-70 transition-opacity duration-300`}></div>
                        </div>

                        {/* Content */}
                        <div className="relative z-10 px-8 lg:px-16 xl:px-24 py-16 text-white">
                            <h3 className="text-6xl lg:text-7xl font-bold text-[#00d4ff] mb-4">
                                {stat.number}
                            </h3>
                            <h4 className="[font-family:'Poppins',Helvetica] font-bold text-2xl lg:text-3xl mb-4">
                                {stat.title}
                            </h4>
                            <p className="[font-family:'Poppins',Helvetica] font-normal text-white/90 text-base mb-6 max-w-md">
                                {stat.description}
                            </p>
                            <button className="flex items-center gap-2 text-[#00d4ff] font-semibold hover:gap-3 transition-all duration-300">
                                <ArrowRight className="w-5 h-5" />
                                LEARN MORE
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};
