import { ArrowRightIcon } from "lucide-react";
import { Button } from "./ui/button";

export const EnhancedHero = () => {
    return (
        <section className="relative pt-[92px] min-h-[90vh] flex items-center justify-center bg-gradient-to-br from-[#0a1128] via-[#16205e] to-[#1e3a8a] overflow-hidden">
            {/* Animated background elements */}
            <div className="absolute inset-0 opacity-20">
                <div className="absolute top-20 left-20 w-96 h-96 bg-[#f2cb00] rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#ff9900] rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
            </div>

            {/* Decorative grid pattern */}
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '50px 50px' }} />

            <div className="relative z-10 px-8 lg:px-16 xl:px-24 2xl:px-32 w-full">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                    {/* Left content */}
                    <div className="flex-1 text-left max-w-2xl">
                        <div className="inline-flex items-center gap-2 mb-6 px-6 py-3 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
                            <div className="w-2 h-2 rounded-full bg-[#f2cb00] animate-ping" />
                            <p className="[font-family:'Poppins',Helvetica] font-semibold text-[#f2cb00] text-sm lg:text-base tracking-wider uppercase">
                                Software Development Company
                            </p>
                        </div>

                        <h1 className="[font-family:'Poppins',Helvetica] font-bold text-white text-5xl lg:text-6xl xl:text-7xl tracking-tight leading-tight mb-6">
                            Smart Solutions
                            <span className="block text-[#f2cb00] mt-2">
                                For Your Business
                            </span>
                        </h1>

                        <p className="[font-family:'Poppins',Helvetica] font-normal text-white/90 text-lg lg:text-xl leading-relaxed mb-10">
                            We are a team of talented engineers making innovative solutions to help businesses grow. 
                            Transform your ideas into reality with cutting-edge technology.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Button className="bg-[#f2cb00] hover:bg-[#ffd700] text-[#16205e] font-semibold px-8 py-6 text-lg rounded-lg transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl">
                                Get Started
                                <ArrowRightIcon className="ml-2 w-5 h-5" />
                            </Button>
                            <Button variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-[#16205e] font-semibold px-8 py-6 text-lg rounded-lg transition-all duration-300">
                                Learn More
                            </Button>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-8 mt-12 pt-12 border-t border-white/20">
                            <div>
                                <h3 className="text-4xl font-bold text-[#f2cb00] mb-2">500+</h3>
                                <p className="text-white/80 text-sm">Projects Done</p>
                            </div>
                            <div>
                                <h3 className="text-4xl font-bold text-[#f2cb00] mb-2">15+</h3>
                                <p className="text-white/80 text-sm">Years Experience</p>
                            </div>
                            <div>
                                <h3 className="text-4xl font-bold text-[#f2cb00] mb-2">98%</h3>
                                <p className="text-white/80 text-sm">Client Satisfaction</p>
                            </div>
                        </div>
                    </div>

                    {/* Right content - Image/Illustration */}
                    <div className="flex-1 relative">
                        <div className="relative w-full max-w-lg mx-auto">
                            {/* Decorative elements */}
                            <div className="absolute -top-4 -left-4 w-72 h-72 bg-gradient-to-br from-[#f2cb00]/30 to-[#ff9900]/30 rounded-3xl blur-2xl animate-pulse" />
                            <div className="absolute -bottom-4 -right-4 w-72 h-72 bg-gradient-to-br from-[#ff9900]/30 to-[#f2cb00]/30 rounded-3xl blur-2xl animate-pulse" style={{ animationDelay: '1s' }} />
                            
                            {/* Central image container */}
                            <div className="relative bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl">
                                <div className="aspect-square bg-gradient-to-br from-[#f2cb00]/20 to-[#ff9900]/20 rounded-2xl flex items-center justify-center">
                                    {/* You can add an image or illustration here */}
                                    <div className="text-center">
                                        <svg className="w-48 h-48 mx-auto text-white/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.5" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
