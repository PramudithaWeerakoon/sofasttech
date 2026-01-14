import { PlayIcon } from "lucide-react";

export const EnhancedHero = () => {
    return (
        <section className="relative pt-[92px] lg:pt-0 min-h-[100vh] flex items-center bg-[#1a1f3a] overflow-visible pb-32 md:pb-40">
            {/* Background Image */}
            <div className="absolute inset-0 opacity-100">
                <img
                    src="/home9-bg-1.png"
                    alt="Background"
                    className="w-full h-full object-cover"
                />
            </div>





            <div className="relative z-[5] px-8 lg:px-16 xl:px-24 2xl:px-32 w-full py-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto mt-32">
                    {/* Left content */}
                    <div className="text-left">
                        <p className="text-white/60 text-sm lg:text-base mb-4 tracking-wider">
                            // FOR OVER 15 YEARS. FOR MILLIONS OF USERS
                        </p>

                        <h1 className="[font-family:'Poppins',Helvetica] font-bold text-white text-4xl lg:text-5xl xl:text-6xl tracking-tight leading-tight mb-6">
                            Custom Software
                            <br />
                            <span className="text-white">
                                Development
                            </span>
                        </h1>

                        <p className="[font-family:'Poppins',Helvetica] font-normal text-white/80 text-base lg:text-lg leading-relaxed mb-8 max-w-xl">
                            We are 100+ professional software engineers with more than 10 years of experience in delivering superior products.
                        </p>

                        {/* Video Showcase Button */}
                        <button className="group flex items-center gap-4 transition-all duration-300 hover:gap-6">
                            <div className="relative">
                                <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-lg group-hover:shadow-2xl transition-all duration-300">
                                    <PlayIcon className="w-6 h-6 text-[#1a1f3a] ml-1" fill="currentColor" />
                                </div>
                                <div className="absolute inset-0 rounded-full bg-white animate-ping opacity-20"></div>
                            </div>
                            <span className="[font-family:'Poppins',Helvetica] font-semibold text-white text-base uppercase tracking-wider">
                                Video Showcase
                            </span>
                        </button>
                    </div>


                    {/* Right content */}
                    <div className="relative flex justify-center lg:justify-end">
                        <img
                            src="/home16-image1.png"
                            alt="Hero Image"
                            className="w-full max-w-8xl scale-125 h-auto object-contain"
                        />
                    </div>
                </div>

                {/* Service Cards at bottom */}

            </div>
        </section>
    );
};
