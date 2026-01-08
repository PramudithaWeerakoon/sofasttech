import { Hero } from "../../components/shared/Hero";
import { PageSection } from "../../components/shared/PageSection";
import { Button } from "../../components/ui/button";
import { ArrowRightIcon, CheckCircle, TrendingUp, Users, Clock } from "lucide-react";

const caseStudies = [
    {
        title: "E-Commerce Platform Transformation",
        client: "RetailCo Inc.",
        industry: "Retail",
        challenge: "Legacy e-commerce platform couldn't handle peak traffic during sales events",
        solution: "Built scalable cloud-native platform using React, Node.js, and AWS",
        results: [
            "300% increase in transaction capacity",
            "99.9% uptime during Black Friday",
            "45% reduction in page load times",
            "2x increase in conversion rates"
        ],
        technologies: ["React", "Node.js", "AWS", "MongoDB", "Redis"],
        image: "/projects/ecommerce.jpg",
        color: "from-blue-500 to-purple-600"
    },
    {
        title: "Healthcare Management System",
        client: "MedTech Solutions",
        industry: "Healthcare",
        challenge: "Manual patient record management causing inefficiencies and compliance issues",
        solution: "Developed HIPAA-compliant healthcare management system with patient portal",
        results: [
            "80% reduction in administrative time",
            "100% HIPAA compliance achieved",
            "15,000+ patients onboarded successfully",
            "95% user satisfaction rating"
        ],
        technologies: ["Angular", "Python", "PostgreSQL", "Azure"],
        image: "/projects/healthcare.jpg",
        color: "from-green-500 to-teal-600"
    },
    {
        title: "Real-Time Analytics Dashboard",
        client: "FinanceHub Ltd.",
        industry: "Finance",
        challenge: "Need for real-time insights into financial data across multiple markets",
        solution: "Built real-time analytics platform with predictive AI capabilities",
        results: [
            "Real-time data processing (< 100ms latency)",
            "60% faster decision-making process",
            "$2M saved in operational costs annually",
            "AI-powered predictions with 92% accuracy"
        ],
        technologies: ["React", "Python", "TensorFlow", "Apache Kafka", "GCP"],
        image: "/projects/analytics.jpg",
        color: "from-orange-500 to-red-600"
    },
    {
        title: "Mobile Banking App",
        client: "SecureBank",
        industry: "Banking",
        challenge: "Required modern mobile banking solution with advanced security",
        solution: "Developed cross-platform mobile app with biometric authentication",
        results: [
            "1M+ downloads in first 6 months",
            "4.8-star rating on app stores",
            "Zero security breaches",
            "500K+ daily active users"
        ],
        technologies: ["React Native", "Node.js", "MongoDB", "AWS"],
        image: "/projects/banking.jpg",
        color: "from-indigo-500 to-blue-600"
    },
    {
        title: "AI-Powered Logistics Platform",
        client: "LogiTech Global",
        industry: "Logistics",
        challenge: "Inefficient route planning and warehouse management",
        solution: "Implemented AI-driven logistics optimization platform",
        results: [
            "35% reduction in delivery times",
            "25% fuel cost savings",
            "98% on-time delivery rate",
            "$5M annual cost savings"
        ],
        technologies: ["Vue.js", "Python", "TensorFlow", "PostgreSQL"],
        image: "/projects/logistics.jpg",
        color: "from-yellow-500 to-orange-600"
    },
    {
        title: "Enterprise CRM System",
        client: "GlobalSales Corp",
        industry: "Sales & Marketing",
        challenge: "Fragmented customer data across multiple systems",
        solution: "Built unified CRM platform with advanced automation",
        results: [
            "360° customer view achieved",
            "50% increase in sales productivity",
            "40% improvement in customer retention",
            "200K+ contacts managed efficiently"
        ],
        technologies: ["Next.js", "Node.js", "MySQL", "Redis", "AWS"],
        image: "/projects/crm.jpg",
        color: "from-pink-500 to-purple-600"
    }
];

const testimonials = [
    {
        quote: "Sofast Tech transformed our business with their innovative e-commerce solution. The results exceeded our expectations!",
        author: "Jane Smith",
        role: "CEO, RetailCo Inc.",
        rating: 5
    },
    {
        quote: "The healthcare management system they built has revolutionized how we operate. Highly professional team!",
        author: "Dr. Michael Chen",
        role: "CTO, MedTech Solutions",
        rating: 5
    },
    {
        quote: "Outstanding work on our analytics platform. The real-time capabilities have given us a competitive edge.",
        author: "Robert Johnson",
        role: "Director of Technology, FinanceHub Ltd.",
        rating: 5
    }
];

export const SuccessStories = () => {
    return (
        <main className="pt-[92px]">
            <Hero
                subtitle="Success Stories"
                title="Real Results for Real Businesses"
                description="Discover how we've helped companies across industries achieve their goals with innovative technology solutions."
            />

            {/* Stats Overview */}
            <PageSection backgroundColor="bg-gradient-to-br from-[#16205e] to-[#001c83]">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
                    {[
                        { icon: CheckCircle, number: "500+", label: "Successful Projects" },
                        { icon: Users, number: "200+", label: "Happy Clients" },
                        { icon: TrendingUp, number: "95%", label: "Client Retention" },
                        { icon: Clock, number: "98%", label: "On-Time Delivery" }
                    ].map((stat, index) => (
                        <div key={index} className="text-center">
                            <div className="w-20 h-20 mx-auto rounded-full bg-white/10 backdrop-blur-lg flex items-center justify-center mb-4">
                                <stat.icon className="w-10 h-10 text-[#f2cb00]" />
                            </div>
                            <div className="text-5xl font-bold text-white mb-2">
                                {stat.number}
                            </div>
                            <p className="[font-family:'Poppins',Helvetica] font-normal text-white/80 text-base">
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </div>
            </PageSection>

            {/* Case Studies */}
            <PageSection backgroundColor="bg-gray-50">
                <div className="text-center mb-16">
                    <p className="[font-family:'Poppins',Helvetica] font-semibold text-[#ff9900] text-xl tracking-wide mb-4 uppercase">
                        Case Studies
                    </p>
                    <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#16205e] text-3xl lg:text-5xl mb-6">
                        Featured Projects
                    </h2>
                </div>

                <div className="space-y-16 max-w-7xl mx-auto">
                    {caseStudies.map((study, index) => (
                        <div
                            key={index}
                            className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center ${index % 2 === 0 ? "" : "lg:flex-row-reverse"
                                }`}
                        >
                            {/* Image */}
                            <div className={`${index % 2 === 0 ? "" : "lg:order-2"}`}>
                                <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
                                    <div className={`absolute inset-0 bg-gradient-to-br ${study.color} opacity-90`} />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="text-center text-white p-8">
                                            <h3 className="text-3xl font-bold mb-4">{study.client}</h3>
                                            <p className="text-xl">{study.industry}</p>
                                        </div>
                                    </div>
                                    <div className="aspect-video" />
                                </div>
                            </div>

                            {/* Content */}
                            <div className={index % 2 === 0 ? "" : "lg:order-1"}>
                                <div className="inline-block px-4 py-1 bg-[#ff9900]/10 rounded-full mb-4">
                                    <span className="[font-family:'Poppins',Helvetica] font-semibold text-[#ff9900] text-sm">
                                        {study.industry}
                                    </span>
                                </div>

                                <h3 className="[font-family:'Poppins',Helvetica] font-bold text-[#16205e] text-2xl lg:text-3xl mb-4">
                                    {study.title}
                                </h3>

                                <div className="space-y-4 mb-6">
                                    <div>
                                        <h4 className="[font-family:'Poppins',Helvetica] font-semibold text-[#16205e] text-lg mb-2">
                                            Challenge
                                        </h4>
                                        <p className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-base">
                                            {study.challenge}
                                        </p>
                                    </div>

                                    <div>
                                        <h4 className="[font-family:'Poppins',Helvetica] font-semibold text-[#16205e] text-lg mb-2">
                                            Solution
                                        </h4>
                                        <p className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-base">
                                            {study.solution}
                                        </p>
                                    </div>
                                </div>

                                <div className="mb-6">
                                    <h4 className="[font-family:'Poppins',Helvetica] font-semibold text-[#16205e] text-lg mb-3">
                                        Results
                                    </h4>
                                    <div className="grid grid-cols-1 gap-2">
                                        {study.results.map((result, idx) => (
                                            <div key={idx} className="flex items-start gap-2">
                                                <CheckCircle className="w-5 h-5 text-[#ff9900] mt-0.5 flex-shrink-0" />
                                                <span className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-base">
                                                    {result}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <h4 className="[font-family:'Poppins',Helvetica] font-semibold text-[#16205e] text-sm mb-3">
                                        Technologies Used
                                    </h4>
                                    <div className="flex flex-wrap gap-2">
                                        {study.technologies.map((tech, idx) => (
                                            <span
                                                key={idx}
                                                className="px-3 py-1 bg-gradient-to-r from-[#ff9900]/10 to-[#f2cb00]/10 rounded-full [font-family:'Poppins',Helvetica] font-medium text-[#16205e] text-sm"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </PageSection>

            {/* Testimonials */}
            <PageSection backgroundColor="bg-white">
                <div className="text-center mb-16">
                    <p className="[font-family:'Poppins',Helvetica] font-semibold text-[#ff9900] text-xl tracking-wide mb-4 uppercase">
                        Testimonials
                    </p>
                    <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#16205e] text-3xl lg:text-5xl mb-6">
                        What Our Clients Say
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
                    {testimonials.map((testimonial, index) => (
                        <div
                            key={index}
                            className="bg-gradient-to-br from-[#16205e] to-[#001c83] rounded-2xl p-8 text-white shadow-xl"
                        >
                            <div className="flex gap-1 mb-6">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <svg
                                        key={i}
                                        className="w-5 h-5 text-[#f2cb00]"
                                        fill="currentColor"
                                        viewBox="0 0 20 20"
                                    >
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                ))}
                            </div>

                            <p className="[font-family:'Poppins',Helvetica] font-normal text-white/90 text-lg mb-6 italic">
                                "{testimonial.quote}"
                            </p>

                            <div className="border-t border-white/20 pt-4">
                                <p className="[font-family:'Poppins',Helvetica] font-bold text-white text-base">
                                    {testimonial.author}
                                </p>
                                <p className="[font-family:'Poppins',Helvetica] font-normal text-white/70 text-sm">
                                    {testimonial.role}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </PageSection>

            {/* CTA */}
            <PageSection backgroundColor="bg-gradient-to-br from-[#ff9900] to-[#f2cb00]">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="[font-family:'Poppins',Helvetica] font-bold text-white text-3xl lg:text-5xl mb-6">
                        Ready to Create Your Success Story?
                    </h2>
                    <p className="[font-family:'Poppins',Helvetica] font-normal text-white/90 text-lg lg:text-xl mb-10">
                        Let's work together to achieve exceptional results for your business.
                    </p>
                    <Button className="rounded-xl bg-white hover:bg-white/95 text-[#16205e] [font-family:'Poppins',Helvetica] font-bold text-lg px-12 py-6 shadow-2xl hover:scale-105 transition-all">
                        Start Your Project
                        <ArrowRightIcon className="ml-2 w-6 h-6" />
                    </Button>
                </div>
            </PageSection>
        </main>
    );
};
