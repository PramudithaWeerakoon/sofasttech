import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

const testimonials = [
    {
        company: "Moonkle LTD,",
        role: "Client of Company",
        logo: "/placeholder-logo.png",
        quote: "Very well thought out and articulate communication. Clear milestones, deadlines and fast work. Patience. Infinite patience. No shortcuts. Even if the client is being careless. The best part...always solving problems with great original ideas!."
    },
    {
        company: "SoftTech,",
        role: "Manager of Company",
        logo: "/placeholder-logo.png",
        quote: "Patience. Infinite patience. No shortcuts. Very well thought out and articulate communication. Clear milestones, deadlines and fast work. Even if the client is being careless. The best part...always solving problems with great original ideas!."
    }
];

export const TestimonialsSection = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextTestimonial = () => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    };

    const prevTestimonial = () => {
        setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    return (
        <section className="relative py-20 lg:py-28 bg-gradient-to-br from-[#1a1f3a] via-[#2d3561] to-[#1a1f3a] overflow-hidden">
            {/* Background effects */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#00b4d8] rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#6a5acd] rounded-full blur-3xl" />
            </div>

            {/* Dotted pattern */}
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

            <div className="relative z-10 px-8 lg:px-16 xl:px-24 2xl:px-32">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <p className="text-[#00b4d8] font-semibold text-sm tracking-wider uppercase mb-4">
                        // OUR CLIENTS
                    </p>
                    <h2 className="[font-family:'Poppins',Helvetica] font-bold text-white text-3xl lg:text-4xl xl:text-5xl tracking-tight leading-tight mb-4">
                        We are Trusted
                        <br />
                        <span className="text-white">15+ Countries Worldwide</span>
                    </h2>
                </div>

                {/* Testimonials Carousel */}
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
                        {testimonials.map((testimonial, index) => (
                            <div
                                key={index}
                                className={`bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 transition-all duration-500 ${
                                    index === currentIndex ? 'opacity-100 scale-100' : 'opacity-50 scale-95'
                                }`}
                            >
                                {/* Header */}
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                                        <svg className="w-8 h-8 text-[#00b4d8]" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M2 10a8 8 0 018-8v8h8a8 8 0 11-16 0z"/>
                                            <path d="M12 2.252A8.014 8.014 0 0117.748 8H12V2.252z"/>
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="[font-family:'Poppins',Helvetica] font-bold text-white text-xl">
                                            {testimonial.company}
                                        </h3>
                                        <p className="text-white/60 text-sm">{testimonial.role}</p>
                                    </div>
                                </div>

                                {/* Quote */}
                                <p className="[font-family:'Poppins',Helvetica] font-normal text-white/80 text-base leading-relaxed">
                                    "{testimonial.quote}"
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Navigation Arrows */}
                    <div className="flex items-center justify-center gap-4">
                        <button
                            onClick={prevTestimonial}
                            className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-[#00b4d8] hover:border-[#00b4d8] transition-all duration-300 group"
                        >
                            <ChevronLeft className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
                        </button>

                        <div className="flex gap-2">
                            {testimonials.map((_, index) => (
                                <div
                                    key={index}
                                    className={`h-2 rounded-full transition-all duration-300 ${
                                        index === currentIndex ? 'w-8 bg-[#00b4d8]' : 'w-2 bg-white/30'
                                    }`}
                                />
                            ))}
                        </div>

                        <button
                            onClick={nextTestimonial}
                            className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-[#00b4d8] hover:border-[#00b4d8] transition-all duration-300 group"
                        >
                            <ChevronRight className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};
