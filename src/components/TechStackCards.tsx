"use client";
import { motion } from "motion/react";
import React from "react";
import { cn } from "@/lib/utils";
import { SiMongodb, SiPostgresql } from "react-icons/si";
import { FaAws } from "react-icons/fa";
import { VscAzure } from "react-icons/vsc";

const stack = [
    {
        title: "MongoDB",
        description: "Flexible document-based NoSQL database.",
        icon: <SiMongodb className="h-10 w-10 text-green-500" />,
    },
    {
        title: "Neon",
        description: "Serverless Postgres for the cloud.",
        icon: <SiPostgresql className="h-10 w-10 text-blue-400" />,
    },
    {
        title: "Azure",
        description: "Enterprise-grade cloud services.",
        icon: <VscAzure className="h-10 w-10 text-blue-600" />,
    },
    {
        title: "AWS",
        description: "Comprehensive cloud platform.",
        icon: <FaAws className="h-10 w-10 text-orange-500" />,
    },
];

export function TechStackCards() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto w-full px-4">
            {stack.map((item, index) => (
                <Card key={index} className="p-6">
                    <CardSkeletonContainer className="h-48">
                        <Skeleton icon={item.icon} />
                    </CardSkeletonContainer>
                    <CardTitle className="mt-4 text-xl">{item.title}</CardTitle>
                    <CardDescription className="text-sm">{item.description}</CardDescription>
                </Card>
            ))}
        </div>
    );
}

const Skeleton = ({ icon }: { icon: React.ReactNode }) => {
    return (
        <div className="overflow-hidden h-full relative flex items-center justify-center">
            <div className="z-10 relative">
                <motion.div
                    animate={{
                        scale: [1, 1.1, 1],
                        y: [0, -5, 0],
                    }}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                >
                    <Container>
                        {icon}
                    </Container>
                </motion.div>
            </div>

            <div className="h-40 w-px absolute top-10 m-auto z-0 bg-gradient-to-b from-transparent via-cyan-500 to-transparent animate-move opacity-50">
                <div className="w-10 h-32 top-1/2 -translate-y-1/2 absolute -left-10">
                    <Sparkles />
                </div>
            </div>
        </div>
    );
};

const Sparkles = () => {
    const randomMove = () => Math.random() * 2 - 1;
    const randomOpacity = () => Math.random();
    const random = () => Math.random();
    return (
        <div className="absolute inset-0">
            {[...Array(8)].map((_, i) => (
                <motion.span
                    key={`star-${i}`}
                    animate={{
                        top: `calc(${random() * 100}% + ${randomMove()}px)`,
                        left: `calc(${random() * 100}% + ${randomMove()}px)`,
                        opacity: randomOpacity(),
                        scale: [1, 1.2, 0],
                    }}
                    transition={{
                        duration: random() * 2 + 3,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                    style={{
                        position: "absolute",
                        top: `${random() * 100}%`,
                        left: `${random() * 100}%`,
                        width: `2px`,
                        height: `2px`,
                        borderRadius: "50%",
                        zIndex: 1,
                    }}
                    className="inline-block bg-black dark:bg-white"
                ></motion.span>
            ))}
        </div>
    );
};

export const Card = ({
    className,
    children,
}: {
    className?: string;
    children: React.ReactNode;
}) => {
    return (
        <div
            className={cn(
                "w-full mx-auto rounded-xl border border-[rgba(255,255,255,0.10)] dark:bg-[rgba(40,40,40,0.70)] bg-gray-50 shadow-sm hover:shadow-md transition-shadow duration-300 group",
                className
            )}
        >
            {children}
        </div>
    );
};

export const CardTitle = ({
    children,
    className,
}: {
    children: React.ReactNode;
    className?: string;
}) => {
    return (
        <h3
            className={cn(
                "font-semibold text-gray-800 dark:text-white py-1",
                className
            )}
        >
            {children}
        </h3>
    );
};

export const CardDescription = ({
    children,
    className,
}: {
    children: React.ReactNode;
    className?: string;
}) => {
    return (
        <p
            className={cn(
                "font-normal text-neutral-600 dark:text-neutral-400",
                className
            )}
        >
            {children}
        </p>
    );
};

export const CardSkeletonContainer = ({
    className,
    children,
    showGradient = true,
}: {
    className?: string;
    children: React.ReactNode;
    showGradient?: boolean;
}) => {
    return (
        <div
            className={cn(
                "rounded-xl z-40 relative flex items-center justify-center bg-gray-100/50 dark:bg-black/20",
                className,
                showGradient &&
                "[mask-image:radial-gradient(60%_60%_at_50%_50%,white_0%,transparent_100%)]"
            )}
        >
            {children}
        </div>
    );
};

const Container = ({
    className,
    children,
}: {
    className?: string;
    children: React.ReactNode;
}) => {
    return (
        <div
            className={cn(
                `h-16 w-16 rounded-full flex items-center justify-center bg-white dark:bg-[#111]
    shadow-lg ring-1 ring-black/5
    `,
                className
            )}
        >
            {children}
        </div>
    );
};
