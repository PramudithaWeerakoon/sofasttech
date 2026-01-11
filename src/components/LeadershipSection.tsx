const teamMembers = [
    {
        name: "John Doe",
        role: "CEO & Founder",
        image: "/placeholder-team-1.jpg"
    },
    {
        name: "Jane Smith",
        role: "CTO",
        image: "/placeholder-team-2.jpg"
    },
    {
        name: "Mike Johnson",
        role: "Lead Developer",
        image: "/placeholder-team-3.jpg"
    },
    {
        name: "Sarah Williams",
        role: "Design Director",
        image: "/placeholder-team-4.jpg"
    }
];

export const LeadershipSection = () => {
    return (
        <section className="py-20 lg:py-28 bg-gradient-to-br from-gray-50 via-white to-gray-50">
            <div className="px-8 lg:px-16 xl:px-24 2xl:px-32">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <p className="text-[#6a5acd] font-semibold text-sm tracking-wider uppercase mb-4">
                        // OUR SERVICES
                    </p>
                    <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#1a1f3a] text-3xl lg:text-4xl xl:text-5xl tracking-tight leading-tight mb-4">
                        Our Leadership Team
                    </h2>
                    <p className="[font-family:'Poppins',Helvetica] font-normal text-gray-600 text-base lg:text-lg max-w-3xl mx-auto">
                        We help businesses elevate their value through custom software development,
                        <br />
                        product design, QA and consultancy services.
                    </p>
                </div>

                {/* Team Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
                    {teamMembers.map((member, index) => (
                        <div
                            key={index}
                            className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
                        >
                            {/* Image Container */}
                            <div className="aspect-[3/4] bg-gradient-to-br from-gray-200 to-gray-300 relative overflow-hidden">
                                {/* Placeholder for actual image */}
                                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#00b4d8]/20 to-[#6a5acd]/20">
                                    <svg className="w-24 h-24 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                </div>

                                {/* Overlay on hover */}
                                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1f3a]/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                                {/* Social icons on hover */}
                                <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-3 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                                    <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-[#00b4d8] transition-colors group/icon">
                                        <svg className="w-5 h-5 text-[#1a1f3a] group-hover/icon:text-white" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                                        </svg>
                                    </a>
                                    <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-[#00b4d8] transition-colors group/icon">
                                        <svg className="w-5 h-5 text-[#1a1f3a] group-hover/icon:text-white" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                                        </svg>
                                    </a>
                                    <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-[#00b4d8] transition-colors group/icon">
                                        <svg className="w-5 h-5 text-[#1a1f3a] group-hover/icon:text-white" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                                        </svg>
                                    </a>
                                </div>
                            </div>

                            {/* Info Section */}
                            <div className="bg-white p-6 text-center">
                                <h3 className="[font-family:'Poppins',Helvetica] font-bold text-[#1a1f3a] text-xl mb-1">
                                    {member.name}
                                </h3>
                                <p className="text-gray-600 text-sm">{member.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
