import { CheckCircle2Icon } from "lucide-react";

const features = [
    "15+ Years of Industry Experience",
    "Dedicated Development Teams",
    "Agile Project Management",
    "24/7 Customer Support",
    "Quality Assurance & Testing",
    "Scalable Solutions"
];

export const AboutSection = () => {
    return (
        <section className="py-20 lg:py-28 bg-white">
            <div className="px-8 lg:px-16 xl:px-24 2xl:px-32">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                    {/* Left - Image/Visual */}
                    <div className="flex-1 relative">
                        <div className="relative">
                            {/* Background decorative elements */}
                            <div className="absolute -top-6 -left-6 w-full h-full bg-gradient-to-br from-[#f2cb00]/20 to-[#ff9900]/20 rounded-3xl -z-10" />
                            <div className="absolute -bottom-6 -right-6 w-full h-full bg-gradient-to-br from-[#16205e]/20 to-[#1e3a8a]/20 rounded-3xl -z-10" />
                            
                            {/* Main image container */}
                            <div className="relative bg-gradient-to-br from-[#16205e] to-[#1e3a8a] rounded-2xl p-12 shadow-2xl overflow-hidden">
                                {/* Grid pattern */}
                                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
                                
                                {/* Stats overlay */}
                                <div className="relative space-y-8">
                                    <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
                                        <div className="flex items-center gap-4">
                                            <div className="w-16 h-16 bg-[#f2cb00] rounded-full flex items-center justify-center text-2xl font-bold text-[#16205e]">
                                                500+
                                            </div>
                                            <div>
                                                <p className="text-white font-semibold text-lg">Completed Projects</p>
                                                <p className="text-white/70 text-sm">Across Various Industries</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
                                        <div className="flex items-center gap-4">
                                            <div className="w-16 h-16 bg-[#ff9900] rounded-full flex items-center justify-center text-2xl font-bold text-white">
                                                100+
                                            </div>
                                            <div>
                                                <p className="text-white font-semibold text-lg">Expert Developers</p>
                                                <p className="text-white/70 text-sm">Skilled Professionals</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
                                        <div className="flex items-center gap-4">
                                            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center text-2xl font-bold text-white">
                                                98%
                                            </div>
                                            <div>
                                                <p className="text-white font-semibold text-lg">Client Satisfaction</p>
                                                <p className="text-white/70 text-sm">Positive Feedback</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right - Content */}
                    <div className="flex-1">
                        <div className="inline-flex items-center gap-2 mb-4 px-6 py-2 bg-[#f2cb00]/10 rounded-full">
                            <div className="w-2 h-2 rounded-full bg-[#f2cb00]" />
                            <p className="[font-family:'Poppins',Helvetica] font-semibold text-[#16205e] text-sm tracking-wider uppercase">
                                About Us
                            </p>
                        </div>

                        <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#16205e] text-4xl lg:text-5xl tracking-tight leading-tight mb-6">
                            Why Choose Us
                        </h2>

                        <p className="[font-family:'Poppins',Helvetica] font-normal text-gray-600 text-lg leading-relaxed mb-8">
                            We are a leading software development company delivering innovative solutions to businesses worldwide. 
                            Our team of expert developers, designers, and strategists work together to transform your ideas into reality.
                        </p>

                        <p className="[font-family:'Poppins',Helvetica] font-normal text-gray-600 text-base leading-relaxed mb-10">
                            With a proven track record of successful projects and satisfied clients, we pride ourselves on delivering 
                            high-quality, scalable solutions that drive business growth and exceed expectations.
                        </p>

                        {/* Features List */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                            {features.map((feature, index) => (
                                <div key={index} className="flex items-center gap-3">
                                    <CheckCircle2Icon className="w-6 h-6 text-[#f2cb00] flex-shrink-0" />
                                    <span className="[font-family:'Poppins',Helvetica] font-medium text-[#16205e] text-base">
                                        {feature}
                                    </span>
                                </div>
                            ))}
                        </div>

                        {/* CTA */}
                        <div className="pt-6">
                            <button className="bg-[#16205e] hover:bg-[#f2cb00] text-white hover:text-[#16205e] font-semibold px-8 py-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl">
                                Learn More About Us
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
