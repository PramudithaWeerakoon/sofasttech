import { Hero } from "../../components/shared/Hero";
import { PageSection } from "../../components/shared/PageSection";
import { Button } from "../../components/ui/button";
import { ArrowRightIcon, MessageSquare, FileText, Handshake, Award } from "lucide-react";

const steps = [
    {
        number: "01",
        title: "You Asked",
        icon: MessageSquare,
        description: "Share your project requirements, goals, and vision with us. We'll schedule a free consultation to understand your needs in detail.",
        details: [
            "Free initial consultation call",
            "Discuss your project requirements",
            "Share your business goals and timeline",
            "Ask questions about our services and process"
        ]
    },
    {
        number: "02",
        title: "We Proceed",
        icon: FileText,
        description: "Our team analyzes your requirements and creates a detailed proposal with timeline, technology stack, and cost estimates.",
        details: [
            "Detailed project analysis and planning",
            "Technology stack recommendation",
            "Project timeline and milestones",
            "Transparent cost breakdown",
            "Team composition and roles"
        ]
    },
    {
        number: "03",
        title: "Negotiate",
        icon: Handshake,
        description: "We work together to finalize the project scope, timeline, and budget. Our flexible approach ensures we meet your needs.",
        details: [
            "Review and refine the proposal",
            "Adjust scope and timeline if needed",
            "Discuss payment terms and schedule",
            "Sign service agreement and NDA",
            "Set clear expectations and deliverables"
        ]
    },
    {
        number: "04",
        title: "You Get",
        icon: Award,
        description: "We kick off development and keep you updated throughout the project. You receive a high-quality solution that exceeds expectations.",
        details: [
            "Dedicated project manager assigned",
            "Regular progress updates and demos",
            "Agile development with sprints",
            "Thorough testing and QA",
            "Deployment and launch support",
            "Post-launch maintenance and support"
        ]
    }
];

const faqs = [
    {
        question: "How long does a typical project take?",
        answer: "Project timelines vary based on complexity. A simple web app might take 2-3 months, while enterprise solutions can take 6-12 months. We'll provide a detailed timeline during the proposal phase."
    },
    {
        question: "What if I need to make changes during development?",
        answer: "We use Agile methodology, which allows for flexibility. Changes can be incorporated through our change request process, and we'll adjust timeline and budget accordingly."
    },
    {
        question: "Do you provide support after launch?",
        answer: "Yes! We offer various support and maintenance packages to ensure your solution continues to perform optimally. This includes bug fixes, updates, and technical support."
    },
    {
        question: "How do you ensure project success?",
        answer: "We follow industry best practices, maintain transparent communication, provide regular updates, conduct thorough testing, and assign dedicated project managers to oversee every aspect."
    },
    {
        question: "What payment terms do you offer?",
        answer: "We typically work with milestone-based payments (e.g., 30% upfront, 40% at midpoint, 30% on completion). We're flexible and can discuss terms that work for both parties."
    }
];

export const HowToStart = () => {
    return (
        <main className="pt-[92px]">
            <Hero
                subtitle="Get Started"
                title="How to Start Your Project"
                description="Our proven 4-step process makes it easy to transform your ideas into reality. Here's how we work together."
            />

            {/* Detailed Process Steps */}
            <PageSection backgroundColor="bg-white">
                <div className="max-w-7xl mx-auto space-y-20">
                    {steps.map((step, index) => (
                        <div
                            key={index}
                            className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 0 ? "" : "lg:flex-row-reverse"
                                }`}
                        >
                            {/* Icon & Number */}
                            <div className={index % 2 === 0 ? "" : "lg:order-2"}>
                                <div className="relative">
                                    <div className="absolute -inset-4 bg-gradient-to-r from-[#ff9900] to-[#f2cb00] rounded-3xl opacity-20 blur-2xl" />
                                    <div className="relative bg-gradient-to-br from-[#16205e] to-[#001c83] rounded-3xl p-12 text-center">
                                        <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-[#ff9900] to-[#f2cb00] flex items-center justify-center mb-6">
                                            <step.icon className="w-16 h-16 text-white" />
                                        </div>
                                        <div className="text-8xl font-bold text-white/20 mb-4">{step.number}</div>
                                        <h3 className="[font-family:'Poppins',Helvetica] font-bold text-white text-3xl">
                                            {step.title}
                                        </h3>
                                    </div>
                                </div>
                            </div>

                            {/* Content */}
                            <div className={index % 2 === 0 ? "" : "lg:order-1"}>
                                <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#16205e] text-2xl lg:text-4xl mb-6">
                                    Step {step.number}: {step.title}
                                </h2>
                                <p className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-lg leading-relaxed mb-8">
                                    {step.description}
                                </p>

                                <div className="space-y-3">
                                    {step.details.map((detail, idx) => (
                                        <div key={idx} className="flex items-start gap-3">
                                            <div className="w-2 h-2 rounded-full bg-[#ff9900] mt-2 flex-shrink-0" />
                                            <p className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-base">
                                                {detail}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </PageSection>

            {/* Timeline Estimate */}
            <PageSection backgroundColor="bg-gradient-to-br from-[#16205e] to-[#001c83]">
                <div className="max-w-5xl mx-auto text-center">
                    <h2 className="[font-family:'Poppins',Helvetica] font-bold text-white text-3xl lg:text-5xl mb-6">
                        Typical Project Timeline
                    </h2>
                    <p className="[font-family:'Poppins',Helvetica] font-normal text-white/80 text-lg mb-12">
                        From first contact to successful launch
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {[
                            { phase: "Consultation", duration: "1 Week" },
                            { phase: "Planning & Design", duration: "2-3 Weeks" },
                            { phase: "Development", duration: "8-16 Weeks" },
                            { phase: "Testing & Launch", duration: "2-3 Weeks" }
                        ].map((item, i) => (
                            <div key={i} className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
                                <div className="text-[#f2cb00] text-4xl font-bold mb-3">{item.duration}</div>
                                <p className="text-white text-lg font-semibold">{item.phase}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </PageSection>

            {/* FAQs */}
            <PageSection backgroundColor="bg-gray-50">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#16205e] text-3xl lg:text-5xl mb-6">
                            Frequently Asked Questions
                        </h2>
                    </div>

                    <div className="space-y-6">
                        {faqs.map((faq, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-xl p-8 shadow-lg border border-gray-100"
                            >
                                <h3 className="[font-family:'Poppins',Helvetica] font-bold text-[#16205e] text-xl mb-4">
                                    {faq.question}
                                </h3>
                                <p className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-base leading-relaxed">
                                    {faq.answer}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </PageSection>

            {/* CTA */}
            <PageSection backgroundColor="bg-gradient-to-r from-[#ff9900] to-[#f2cb00]">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="[font-family:'Poppins',Helvetica] font-bold text-white text-3xl lg:text-5xl mb-6">
                        Ready to Get Started?
                    </h2>
                    <p className="[font-family:'Poppins',Helvetica] font-normal text-white/90 text-lg lg:text-xl mb-10">
                        Take the first step towards transforming your business with technology
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button className="rounded-xl bg-white hover:bg-white/95 text-[#16205e] [font-family:'Poppins',Helvetica] font-bold text-lg px-12 py-6 shadow-2xl hover:scale-105 transition-all">
                            Schedule Free Consultation
                            <ArrowRightIcon className="ml-2 w-6 h-6" />
                        </Button>
                        <Button className="rounded-xl border-2 border-white bg-transparent hover:bg-white text-white hover:text-[#16205e] [font-family:'Poppins',Helvetica] font-bold text-lg px-12 py-6 transition-all hover:scale-105">
                            View Our Work
                        </Button>
                    </div>
                </div>
            </PageSection>
        </main>
    );
};
