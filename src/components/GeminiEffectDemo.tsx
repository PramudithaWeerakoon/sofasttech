"use client";
import React from "react";
import { GoogleGeminiEffect } from "../../components/ui/google-gemini-effect";
import { useScroll, useTransform } from "motion/react";

export const GeminiEffectDemo = () => {
    const ref = React.useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    });

    // All waves complete together by the end of scrolling through this section
    const pathLengthFirst = useTransform(scrollYProgress, [0, 0.65], [0.2, 1.2]);
    const pathLengthSecond = useTransform(scrollYProgress, [0, 0.65], [0.15, 1.2]);
    const pathLengthThird = useTransform(scrollYProgress, [0, 0.65], [0.1, 1.2]);
    const pathLengthFourth = useTransform(scrollYProgress, [0, 0.65], [0.05, 1.2]);
    const pathLengthFifth = useTransform(scrollYProgress, [0, 0.65], [0, 1.2]);

    return (
        <div
            className="h-[300vh] w-full relative"
            style={{ backgroundColor: "#000000" }}
            ref={ref}
        >
            <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden" style={{ backgroundColor: "#000000" }}>
                <GoogleGeminiEffect
                    className="w-full"
                    title="Sofast Tech"
                    description="A Leading Software Developing Entity & Consultancy. Innovating your future with expert solutions."
                    pathLengths={[
                        pathLengthFirst,
                        pathLengthSecond,
                        pathLengthThird,
                        pathLengthFourth,
                        pathLengthFifth,
                    ]}
                />
            </div>
        </div>
    );
};
