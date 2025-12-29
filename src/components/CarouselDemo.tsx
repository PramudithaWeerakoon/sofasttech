import React from "react";
import Carousel from "./ui/carousel";

export function CarouselDemo() {
    const slideData = [
        {
            title: "Hire Permanent and Remote Developers",
            description: "From full-time remote engineering teams to hourly contractors, work with remote devs as needed",
            button: "Start Hiring",
            src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2670&auto=format&fit=crop",
        },
        {
            title: "Dedicated Teams",
            description: "Find your next team member",
            button: "Learn More",
            src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2670&auto=format&fit=crop",
        },
        {
            title: "Staff Augmentation",
            description: "Build a distributed development team",
            button: "Explore",
            src: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=2670&auto=format&fit=crop",
        },
        {
            title: "Software Outsourcing",
            description: "End-to-End Software Development Outsourcing Solutions",
            button: "Discover",
            src: "https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=2669&auto=format&fit=crop",
        },
        {
            title: "Remote Office",
            description: "Open your own remote development center and grow your business",
            button: "Get Started",
            src: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2670&auto=format&fit=crop",
        },
    ];
    return (
        <div className="relative w-full h-full py-10">
            <Carousel slides={slideData} />
        </div>
    );
}
