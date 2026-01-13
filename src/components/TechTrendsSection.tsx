export const TechTrendsSection = () => {
    const technologies = [
        { name: "MOBILE DEVELOPMENT", percentage: 100 },
        { name: "WEB DEVELOPMENT", percentage: 100 },
        { name: "UI/UX DESIGN", percentage: 100 }
    ];

    const cards = [
        { title: "Our Mission", image: "/hero_images/team.png" },
        { title: "Our Vision", image: "/hero_images/office.png" },
        { title: "Our Philosophy", image: "/hero_images/work.png" },
        { title: "Our Strategy", image: "/hero_images/global.png" }
    ];

    return (
        <section className="py-20 lg:py-28 bg-white relative overflow-hidden">
            <div className="px-8 lg:px-16 xl:px-24 2xl:px-32">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-7xl mx-auto">
                    {/* Left - Tech Progress Bars */}
                    <div>
                        <p className="text-[#6a5acd] font-semibold text-sm tracking-wider uppercase mb-4">
                            // TECHNOLOGY INDEX
                        </p>
                        <h2 className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-3xl lg:text-4xl xl:text-5xl tracking-tight leading-tight mb-6">
                            Improve and Innovate
                            <br />
                            with the Tech Trends
                        </h2>
                        <p className="[font-family:'Poppins',Helvetica] font-normal text-gray-600 text-base lg:text-lg mb-12">
                            We hire and build your own remote dedicated development teams tailored to your specific needs.
                        </p>

                        {/* Progress Bars */}
                        <div className="space-y-8">
                            {technologies.map((tech, index) => (
                                <div key={index}>
                                    <div className="flex justify-between items-center mb-2">
                                        <span className="[font-family:'Poppins',Helvetica] font-semibold text-gray-900 text-sm">
                                            {tech.name}
                                        </span>
                                        <span className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-sm">
                                            {tech.percentage}%
                                        </span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                                        <div
                                            className="h-full bg-gradient-to-r from-[#00d4ff] to-[#00b4d8] rounded-full transition-all duration-1000 ease-out"
                                            style={{ width: `${tech.percentage}%` }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right - Cards Grid */}
                    <div className="grid grid-cols-2 gap-4">
                        {cards.map((card, index) => (
                            <div
                                key={index}
                                className={`group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 aspect-[4/5] cursor-pointer ${index % 2 === 0 ? 'mt-0' : 'mt-8'}`}
                            >
                                {/* Background Image */}
                                <div className="absolute inset-0">
                                    <img
                                        src={card.image}
                                        alt={card.title}
                                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                                    />
                                </div>

                                {/* Teal/Blue Duotone Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-br from-[#2c5f6f]/70 to-[#1a3a47]/80 group-hover:opacity-0 transition-all duration-500 mix-blend-overlay"></div>

                                {/* Diagonal accent */}
                                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-[#00d4ff]/80 to-transparent rounded-bl-full"></div>

                                {/* Content */}
                                <div className="absolute inset-0 flex items-center justify-center p-6">
                                    <h3 className="[font-family:'Poppins',Helvetica] font-bold text-white text-xl lg:text-2xl text-center group-hover:scale-110 transition-transform duration-300">
                                        {card.title}
                                    </h3>
                                </div>

                                {/* Hover effect overlay */}
                                <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-all duration-300"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
