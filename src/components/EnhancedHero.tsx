

import { StarfieldBackground } from "./ui/starfield-background";

export const EnhancedHero = () => {
    return (
        <StarfieldBackground className="relative pt-[92px] lg:pt-32 min-h-[90vh] flex items-center overflow-visible pb-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    {/* Left content - Image */}
                    <div className="relative flex justify-center lg:justify-start order-2 lg:order-1">
                        <div className="relative w-full max-w-[600px] aspect-square">
                            {/* Abstract Shape/Mask placeholder - using rounded-full for now to mimic the circle */}
                            <div className="absolute inset-0 bg-blue-500/20 rounded-full opacity-0 transform -translate-x-10 scale-95"></div>
                            {/* Main Image */}
                            <div className="relative rounded-full overflow-hidden border-8 border-white/10 shadow-2xl w-full h-full">
                                <img
                                    src="/hero.jpg"
                                    alt="Sofat Tech Team"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Right content - Text */}
                    <div className="text-left order-1 lg:order-2">
                        <h1 className="[font-family:'Poppins',Helvetica] font-bold text-white text-5xl lg:text-7xl tracking-tight leading-[1.1] mb-6">
                            Sofat Tech
                            <br />
                            <span className="text-blue-400">
                                built for global business
                            </span>
                        </h1>

                        <p className="[font-family:'Poppins',Helvetica] font-normal text-slate-300 text-lg lg:text-xl leading-relaxed mb-10 max-w-xl">
                            Powerful automation, deep expertise, and continuous compliance are built into every solution to keep you aligned, adaptive, and audit ready.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <button className="px-8 py-4 bg-[#0056D2] hover:bg-[#0044A8] text-white rounded-full font-semibold text-base transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                                Start your journey now
                            </button>
                            <button className="px-8 py-4 bg-transparent border-2 border-white/20 text-white hover:bg-white hover:text-[#0056D2] rounded-full font-semibold text-base transition-all duration-300">
                                Book a demo
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </StarfieldBackground>
    );
};
