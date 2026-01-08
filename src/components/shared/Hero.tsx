import { ReactNode } from "react";

interface HeroProps {
    title: string;
    subtitle?: string;
    description?: string;
    backgroundImage?: string;
    overlayOpacity?: number;
}

export const Hero = ({
    title,
    subtitle,
    description,
    backgroundImage = "/gig.gif",
    overlayOpacity = 0.7
}: HeroProps) => {
    return (
        <section
            className="relative pt-[92px] min-h-[60vh] flex items-center justify-center bg-cover bg-center"
            style={{ backgroundImage: `url(${backgroundImage})` }}
        >
            <div
                className="absolute inset-0 bg-black z-0"
                style={{ opacity: overlayOpacity }}
            />

            <div className="relative z-10 px-8 lg:px-16 xl:px-24 2xl:px-32 py-20 text-center max-w-5xl mx-auto">
                {subtitle && (
                    <p className="[font-family:'Poppins',Helvetica] font-semibold text-[#f2cb00] text-xl lg:text-2xl tracking-wide mb-4 uppercase">
                        {subtitle}
                    </p>
                )}

                <h1 className="[font-family:'Poppins',Helvetica] font-bold text-white text-4xl lg:text-5xl xl:text-6xl tracking-tight leading-tight mb-6">
                    {title}
                </h1>

                {description && (
                    <p className="[font-family:'Poppins',Helvetica] font-normal text-white/90 text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed">
                        {description}
                    </p>
                )}
            </div>
        </section>
    );
};
