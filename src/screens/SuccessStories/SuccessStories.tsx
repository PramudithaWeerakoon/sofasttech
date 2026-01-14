import { PageSection } from "../../components/shared/PageSection";
import { Button } from "../../components/ui/button";
import { motion } from "motion/react";
import { ArrowRightIcon, CheckCircle, Users, Star, Award, Rocket } from "lucide-react";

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
        <main className="bg-gradient-to-br from-[#1a1f3a] via-[#252b4a] to-[#1a1f3a] overflow-x-hidden">
            {/* Hero Section */}
            <section className="relative pt-[96px] lg:pt-6 pb-12 lg:pb-16 flex items-center justify-center overflow-hidden">
                {/* Animated background elements */}
                <div className="absolute inset-0 overflow-hidden z-0">
                    <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" />
                    <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-700" />
                </div>

                <div className="relative z-20 text-center px-8 max-w-5xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="inline-block mb-6"
                    >
                        <div className="px-6 py-2 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-full border border-cyan-500/30">
                            <span className="[font-family:'Poppins',Helvetica] text-cyan-400 font-semibold text-sm">📊 Success Stories</span>
                        </div>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="[font-family:'Poppins',Helvetica] font-bold text-white text-5xl lg:text-6xl mb-6 leading-tight"
                    >
                        Real Results for
                        <span className="block mt-2 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                            Real Businesses
                        </span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="[font-family:'Poppins',Helvetica] font-normal text-white/80 text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed"
                    >
                        Discover how we've helped companies across industries achieve their goals with innovative technology solutions and digital transformation.
                    </motion.p>
                </div>
            </section>

            {/* Stats Overview */}
            <PageSection backgroundColor="bg-gradient-to-br from-[#1a1f3a] via-[#252b4a] to-[#1a1f3a]">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
                    {[
                        { icon: Award, number: "150+", label: "Successful Projects" },
                        { icon: Users, number: "50+", label: "Happy Clients" },
                        { icon: Star, number: "95%", label: "Client Satisfaction" },
                        { icon: Rocket, number: "98%", label: "On-Time Delivery" }
                    ].map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.5 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, type: "spring" }}
                            className="group text-center bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/20"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
                            <div className="relative z-10">
                                <stat.icon className="w-12 h-12 text-cyan-400 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
                                <div className="[font-family:'Poppins',Helvetica] text-5xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                                    {stat.number}
                                </div>
                                <p className="[font-family:'Poppins',Helvetica] font-normal text-white/70 text-sm lg:text-base">
                                    {stat.label}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </PageSection>

            {/* Case Studies */}
            <PageSection backgroundColor="bg-white">
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-block mb-4"
                    >
                        <span className="text-cyan-500 font-semibold text-sm uppercase tracking-wider">Case Studies</span>
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="[font-family:'Poppins',Helvetica] font-bold text-4xl lg:text-5xl mb-4"
                    >
                        <span className="bg-gradient-to-r from-cyan-500 to-purple-600 bg-clip-text text-transparent">
                            Featured Projects
                        </span>
                    </motion.h2>
                </div>

                <div className="space-y-20 max-w-7xl mx-auto">
                    {caseStudies.map((study, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center ${index % 2 === 0 ? "" : "lg:flex-row-reverse"
                                }`}
                        >
                            {/* Image */}
                            <div className={`${index % 2 === 0 ? "" : "lg:order-2"}`}>
                                <div className="relative rounded-3xl overflow-hidden shadow-2xl group hover:shadow-cyan-500/20 transition-all duration-300">
                                    <div className={`absolute inset-0 bg-gradient-to-br ${study.color} opacity-90 group-hover:opacity-100 transition-opacity`} />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="text-center text-white p-8 group-hover:scale-105 transition-transform duration-300">
                                            <h3 className="[font-family:'Poppins',Helvetica] text-3xl lg:text-4xl font-bold mb-4">{study.client}</h3>
                                            <p className="[font-family:'Poppins',Helvetica] text-xl opacity-90">{study.industry}</p>
                                        </div>
                                    </div>
                                    <div className="aspect-video" />
                                </div>
                            </div>

                            {/* Content */}
                            <div className={index % 2 === 0 ? "" : "lg:order-1"}>
                                <div className="inline-block px-5 py-2 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-full mb-4 border border-cyan-500/20">
                                    <span className="[font-family:'Poppins',Helvetica] font-semibold text-cyan-600 text-sm">
                                        {study.industry}
                                    </span>
                                </div>

                                <h3 className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-2xl lg:text-3xl mb-6">
                                    {study.title}
                                </h3>

                                <div className="space-y-5 mb-6">
                                    <div>
                                        <h4 className="[font-family:'Poppins',Helvetica] font-semibold text-gray-900 text-lg mb-2 flex items-center gap-2">
                                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
                                            Challenge
                                        </h4>
                                        <p className="[font-family:'Poppins',Helvetica] font-normal text-gray-600 text-base leading-relaxed">
                                            {study.challenge}
                                        </p>
                                    </div>

                                    <div>
                                        <h4 className="[font-family:'Poppins',Helvetica] font-semibold text-gray-900 text-lg mb-2 flex items-center gap-2">
                                            <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                                            Solution
                                        </h4>
                                        <p className="[font-family:'Poppins',Helvetica] font-normal text-gray-600 text-base leading-relaxed">
                                            {study.solution}
                                        </p>
                                    </div>
                                </div>

                                <div className="mb-6">
                                    <h4 className="[font-family:'Poppins',Helvetica] font-semibold text-gray-900 text-lg mb-4">
                                        Key Results
                                    </h4>
                                    <div className="grid grid-cols-1 gap-3">
                                        {study.results.map((result, idx) => (
                                            <div key={idx} className="flex items-start gap-3 group">
                                                <CheckCircle className="w-5 h-5 text-cyan-500 mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                                                <span className="[font-family:'Poppins',Helvetica] font-medium text-gray-700 text-base">
                                                    {result}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <h4 className="[font-family:'Poppins',Helvetica] font-semibold text-gray-900 text-sm mb-3">
                                        Technologies Used
                                    </h4>
                                    <div className="flex flex-wrap gap-2">
                                        {study.technologies.map((tech, idx) => (
                                            <span
                                                key={idx}
                                                className="px-4 py-1.5 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/20 rounded-lg [font-family:'Poppins',Helvetica] font-medium text-gray-700 text-sm hover:border-cyan-500 hover:scale-105 transition-all cursor-pointer"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </PageSection>

            {/* Testimonials */}
            <PageSection backgroundColor="bg-gradient-to-b from-gray-50 to-white">
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-block mb-4"
                    >
                        <span className="text-purple-500 font-semibold text-sm uppercase tracking-wider">Testimonials</span>
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="[font-family:'Poppins',Helvetica] font-bold text-4xl lg:text-5xl mb-4"
                    >
                        <span className="bg-gradient-to-r from-cyan-500 to-purple-600 bg-clip-text text-transparent">
                            What Our Clients Say
                        </span>
                    </motion.h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative bg-gradient-to-br from-[#1a1f3a] via-[#252b4a] to-[#1a1f3a] rounded-3xl p-8 text-white shadow-2xl hover:shadow-cyan-500/20 transition-all duration-300 border border-white/10 hover:border-cyan-500/50"
                        >
                            {/* Gradient overlay on hover */}
                            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl" />
                            
                            <div className="relative z-10">
                                <div className="flex gap-1 mb-6">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <Star
                                            key={i}
                                            className="w-5 h-5 text-cyan-400 fill-cyan-400"
                                        />
                                    ))}
                                </div>

                                <p className="[font-family:'Poppins',Helvetica] font-normal text-white/90 text-lg mb-6 italic leading-relaxed">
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
                        </motion.div>
                    ))}
                </div>
            </PageSection>

            {/* CTA */}
            <PageSection backgroundColor="bg-gradient-to-br from-[#1a1f3a] via-[#252b4a] to-[#1a1f3a]">
                <div className="relative max-w-4xl mx-auto text-center">
                    {/* Animated background elements */}
                    <div className="absolute inset-0 overflow-hidden">
                        <div className="absolute top-10 left-10 w-64 h-64 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" />
                        <div className="absolute bottom-10 right-10 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-700" />
                    </div>

                    <div className="relative z-10">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center shadow-2xl"
                        >
                            <Rocket className="w-10 h-10 text-white" />
                        </motion.div>

                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="[font-family:'Poppins',Helvetica] font-bold text-white text-4xl lg:text-5xl mb-6"
                        >
                            Ready to Create Your Success Story?
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="[font-family:'Poppins',Helvetica] font-normal text-white/80 text-lg lg:text-xl mb-10 leading-relaxed"
                        >
                            Let's work together to achieve exceptional results for your business with cutting-edge technology solutions.
                        </motion.p>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                        >
                            <Button className="rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white [font-family:'Poppins',Helvetica] font-bold text-base lg:text-lg px-10 py-6 shadow-2xl hover:shadow-cyan-500/30 hover:scale-105 transition-all duration-300 border-0">
                                Start Your Project
                                <ArrowRightIcon className="ml-2 w-5 h-5" />
                            </Button>
                        </motion.div>
                    </div>
                </div>
            </PageSection>
        </main>
    );
};
