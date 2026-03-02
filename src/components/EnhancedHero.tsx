

import { StarfieldBackground } from "./ui/starfield-background";

export const EnhancedHero = () => {
    return (
        <StarfieldBackground className="relative pt-[92px] lg:pt-32 min-h-[90vh] flex items-center overflow-visible pb-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    {/* Left content - Image */}
                    <div className="relative flex justify-center lg:justify-start order-2 lg:order-1">
                        <div className="relative w-full max-w-[400px] lg:max-w-[450px] flex justify-center items-center -mt-12 lg:-mt-20">
                            {/* Main Image */}
                            <div className="relative w-full">
                                <img
                                    src="/mascotbg.png"
                                    alt="Sofast Tech Mascot"
                                    className="w-full h-auto object-contain drop-shadow-2xl"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Right content - Text */}
                    <div className="text-left order-1 lg:order-2">
                        <h1 className="[font-family:'Poppins',Helvetica] font-bold text-white text-5xl lg:text-7xl tracking-tight leading-[1.1] mb-6">
                            Sofast Tech
                            <br />
                            <span className="text-blue-400">
                                built for global business
                            </span>
                        </h1>

                        <p className="[font-family:'Poppins',Helvetica] font-normal text-slate-300 text-lg lg:text-xl leading-relaxed mb-10 max-w-xl">
                            Powerful automation, deep expertise, and continuous compliance are built into every solution to keep you aligned, adaptive, and audit ready.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <button className="px-8 py-4 bg-[#00d4ff] hover:bg-[#00b8e6] text-[#0e1b36] rounded-full font-bold text-sm tracking-widest uppercase transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                                Start your journey now
                            </button>
                            <button className="px-8 py-4 bg-transparent border-2 border-white/20 text-white hover:bg-white hover:text-[#0e1b36] rounded-full font-bold text-sm tracking-widest uppercase transition-all duration-300">
                                Book a demo
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </StarfieldBackground>
    );
};
