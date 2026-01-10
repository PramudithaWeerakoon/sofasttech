import { Users, Briefcase, Award, Globe } from "lucide-react";

const stats = [
    {
        icon: Briefcase,
        number: "500+",
        label: "Projects Completed",
        description: "Successfully delivered"
    },
    {
        icon: Users,
        number: "150+",
        label: "Happy Clients",
        description: "Worldwide"
    },
    {
        icon: Award,
        number: "15+",
        label: "Years Experience",
        description: "In the industry"
    },
    {
        icon: Globe,
        number: "25+",
        label: "Countries Served",
        description: "Global presence"
    }
];

export const StatsSection = () => {
    return (
        <section className="relative py-20 lg:py-28 bg-gradient-to-br from-[#16205e] via-[#1e3a8a] to-[#16205e] overflow-hidden">
            {/* Background effects */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#f2cb00] rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#ff9900] rounded-full blur-3xl" />
            </div>

            {/* Grid pattern */}
            <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

            <div className="relative z-10 px-8 lg:px-16 xl:px-24 2xl:px-32">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 mb-4 px-6 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
                        <div className="w-2 h-2 rounded-full bg-[#f2cb00] animate-pulse" />
                        <p className="[font-family:'Poppins',Helvetica] font-semibold text-[#f2cb00] text-sm tracking-wider uppercase">
                            Our Achievements
                        </p>
                    </div>
                    <h2 className="[font-family:'Poppins',Helvetica] font-bold text-white text-4xl lg:text-5xl tracking-tight leading-tight mb-4">
                        Numbers Speak For Themselves
                    </h2>
                    <p className="[font-family:'Poppins',Helvetica] font-normal text-white/80 text-lg lg:text-xl max-w-2xl mx-auto">
                        Trusted by businesses worldwide to deliver exceptional results
                    </p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {stats.map((stat, index) => {
                        const Icon = stat.icon;
                        return (
                            <div
                                key={index}
                                className="group relative bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:-translate-y-2"
                            >
                                {/* Decorative corner */}
                                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-[#f2cb00]/20 to-transparent rounded-bl-full" />

                                {/* Icon */}
                                <div className="mb-6 relative">
                                    <div className="w-16 h-16 bg-gradient-to-br from-[#f2cb00] to-[#ff9900] rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                                        <Icon className="w-8 h-8 text-[#16205e]" strokeWidth={2.5} />
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="relative">
                                    <h3 className="[font-family:'Poppins',Helvetica] font-bold text-white text-5xl mb-2 group-hover:text-[#f2cb00] transition-colors duration-300">
                                        {stat.number}
                                    </h3>
                                    <p className="[font-family:'Poppins',Helvetica] font-semibold text-white text-lg mb-1">
                                        {stat.label}
                                    </p>
                                    <p className="[font-family:'Poppins',Helvetica] font-normal text-white/70 text-sm">
                                        {stat.description}
                                    </p>
                                </div>

                                {/* Hover effect line */}
                                <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-[#f2cb00] to-[#ff9900] group-hover:w-full transition-all duration-500 rounded-b-2xl" />
                            </div>
                        );
                    })}
                </div>

                {/* Additional content */}
                <div className="mt-16 text-center">
                    <p className="[font-family:'Poppins',Helvetica] font-medium text-white/90 text-xl">
                        Join hundreds of satisfied clients who have transformed their businesses with us
                    </p>
                </div>
            </div>
        </section>
    );
};
