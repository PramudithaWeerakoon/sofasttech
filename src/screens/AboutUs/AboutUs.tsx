import { PageSection } from "../../components/shared/PageSection";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Textarea } from "../../components/ui/textarea";
import { motion } from "motion/react";
import { Award, Users, TrendingUp, Globe, Target, Zap } from "lucide-react";

const stats = [
    { number: "500+", label: "Projects Completed", icon: Award },
    { number: "200+", label: "Happy Clients", icon: Users },
    { number: "50+", label: "Team Members", icon: TrendingUp },
    { number: "15+", label: "Years Experience", icon: Globe }
];

const milestones = [
    { year: "2009", title: "Company Founded", description: "Started our journey with a vision to transform businesses through technology" },
    { year: "2012", title: "First 100 Clients", description: "Reached milestone of serving 100+ satisfied clients across multiple industries" },
    { year: "2015", title: "Global Expansion", description: "Opened offices in San Francisco and London to serve international markets" },
    { year: "2018", title: "500+ Projects", description: "Successfully delivered over 500 projects with 98% client satisfaction rate" },
    { year: "2020", title: "Remote Team", description: "Adapted to remote-first culture, expanding our talent pool globally" },
    { year: "2024", title: "Industry Leader", description: "Recognized as a leading software development company in the region" }
];

const technologies = [
    "React", "Node.js", "Python", "AWS", "Azure", "GCP",
    "TypeScript", "Next.js", "Vue.js", "Angular", "Flutter", "React Native"
];

const certifications = [
    { name: "ISO 9001:2015", desc: "Quality Management" },
    { name: "ISO 27001", desc: "Information Security" },
    { name: "AWS Partner", desc: "Advanced Tier" },
    { name: "Microsoft Gold", desc: "Cloud Platform" }
];

export const AboutUs = () => {
    return (
        <main className="pt-[92px] bg-white">
            {/* Hero Section with Background Image */}
            <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-[#16205e]/80 z-10" />
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: 'url(/api/placeholder/1920/400)' }}
                />

                <div className="relative z-20 text-center px-8">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="[font-family:'Poppins',Helvetica] font-bold text-white text-4xl lg:text-5xl mb-4"
                    >
                        About Us
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="[font-family:'Poppins',Helvetica] font-normal text-white/90 text-lg max-w-2xl mx-auto"
                    >
                        Who are we? Let's build something great together!
                    </motion.p>
                </div>
            </section>

            {/* Main Content Section */}
            <PageSection backgroundColor="bg-white">
                <div className="max-w-6xl mx-auto">
                    {/* Section Title */}
                    <div className="mb-12">
                        <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#16205e] text-3xl lg:text-4xl mb-4">
                            Our Company Profile
                        </h2>
                        <p className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-base leading-relaxed max-w-3xl mb-4">
                            Founded in 2009, Sofast Tech has been transforming businesses through innovative software solutions. We are a team of dedicated professionals committed to delivering excellence in every project we undertake.
                        </p>
                        <p className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-base leading-relaxed max-w-3xl">
                            Our expertise spans across web development, mobile applications, cloud solutions, and custom software development. We partner with startups, SMEs, and enterprises to turn their digital visions into reality through cutting-edge technology and agile methodologies.
                        </p>
                    </div>

                    {/* 2x2 Grid with Yellow Icons */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="flex gap-6"
                        >
                            <div className="w-16 h-16 rounded-lg bg-[#f2cb00] flex items-center justify-center flex-shrink-0">
                                <Users className="w-8 h-8 text-[#16205e]" />
                            </div>
                            <div>
                                <h3 className="[font-family:'Poppins',Helvetica] font-bold text-[#16205e] text-xl mb-2">
                                    Expert Team
                                </h3>
                                <p className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-sm leading-relaxed">
                                    Our team consists of 50+ highly skilled developers, designers, and consultants with extensive experience in cutting-edge technologies. Each member brings unique expertise, ensuring comprehensive solutions for complex challenges.
                                </p>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="flex gap-6"
                        >
                            <div className="w-16 h-16 rounded-lg bg-[#f2cb00] flex items-center justify-center flex-shrink-0">
                                <Award className="w-8 h-8 text-[#16205e]" />
                            </div>
                            <div>
                                <h3 className="[font-family:'Poppins',Helvetica] font-bold text-[#16205e] text-xl mb-2">
                                    Proven Track Record
                                </h3>
                                <p className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-sm leading-relaxed">
                                    With over 500 successfully delivered projects and 200+ satisfied clients worldwide, we have established ourselves as a trusted partner in digital transformation across healthcare, finance, e-commerce, and more.
                                </p>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="flex gap-6"
                        >
                            <div className="w-16 h-16 rounded-lg bg-[#f2cb00] flex items-center justify-center flex-shrink-0">
                                <Zap className="w-8 h-8 text-[#16205e]" />
                            </div>
                            <div>
                                <h3 className="[font-family:'Poppins',Helvetica] font-bold text-[#16205e] text-xl mb-2">
                                    Agile Methodology
                                </h3>
                                <p className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-sm leading-relaxed">
                                    We utilize agile development practices with 2-week sprints, continuous integration, and automated testing to ensure rapid delivery and flexibility. Our iterative approach allows for quick adaptations to changing requirements.
                                </p>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                            className="flex gap-6"
                        >
                            <div className="w-16 h-16 rounded-lg bg-[#f2cb00] flex items-center justify-center flex-shrink-0">
                                <Globe className="w-8 h-8 text-[#16205e]" />
                            </div>
                            <div>
                                <h3 className="[font-family:'Poppins',Helvetica] font-bold text-[#16205e] text-xl mb-2">
                                    Global Presence
                                </h3>
                                <p className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-sm leading-relaxed">
                                    Operating from offices in Colombo, San Francisco, and London, we serve clients across 30+ countries with round-the-clock support. Our distributed team enables us to provide seamless collaboration across time zones.
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </PageSection>

            {/* Statistics Section */}
            <PageSection backgroundColor="bg-gradient-to-br from-[#16205e] to-[#001c83]">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="[font-family:'Poppins',Helvetica] font-bold text-white text-3xl lg:text-4xl mb-4">
                            Our Achievements
                        </h2>
                        <p className="[font-family:'Poppins',Helvetica] text-white/80 text-lg">
                            Numbers that showcase our commitment to excellence
                        </p>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.5 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="text-center bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
                            >
                                <stat.icon className="w-12 h-12 text-[#f2cb00] mx-auto mb-4" />
                                <div className="text-5xl font-bold text-white mb-2">{stat.number}</div>
                                <p className="[font-family:'Poppins',Helvetica] text-white/80 text-sm">{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </PageSection>

            {/* Company Timeline */}
            <PageSection backgroundColor="bg-white">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#16205e] text-3xl lg:text-4xl mb-4">
                            Our Journey
                        </h2>
                        <p className="[font-family:'Poppins',Helvetica] text-[#16205e]/70 text-lg">
                            Milestones that shaped our success story
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {milestones.map((milestone, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="relative pl-8 border-l-4 border-[#f2cb00]"
                            >
                                <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-[#f2cb00] border-4 border-white shadow-lg" />
                                <div className="text-[#ff9900] font-bold text-xl mb-2">{milestone.year}</div>
                                <h3 className="[font-family:'Poppins',Helvetica] font-bold text-[#16205e] text-lg mb-2">
                                    {milestone.title}
                                </h3>
                                <p className="[font-family:'Poppins',Helvetica] text-[#16205e]/70 text-sm">
                                    {milestone.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </PageSection>

            {/* Technologies & Certifications */}
            <PageSection backgroundColor="bg-gray-50">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Technologies */}
                        <div>
                            <h3 className="[font-family:'Poppins',Helvetica] font-bold text-[#16205e] text-2xl mb-6">
                                Technologies We Master
                            </h3>
                            <div className="flex flex-wrap gap-3">
                                {technologies.map((tech, index) => (
                                    <motion.span
                                        key={index}
                                        initial={{ opacity: 0, scale: 0 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.05 }}
                                        className="px-4 py-2 bg-white border-2 border-gray-200 rounded-lg text-[#16205e] [font-family:'Poppins',Helvetica] font-medium text-sm hover:border-[#ff9900] hover:text-[#ff9900] transition-colors"
                                    >
                                        {tech}
                                    </motion.span>
                                ))}
                            </div>
                        </div>

                        {/* Certifications */}
                        <div>
                            <h3 className="[font-family:'Poppins',Helvetica] font-bold text-[#16205e] text-2xl mb-6">
                                Certifications & Partnerships
                            </h3>
                            <div className="grid grid-cols-2 gap-4">
                                {certifications.map((cert, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.1 }}
                                        className="bg-white p-4 rounded-lg border-2 border-gray-200"
                                    >
                                        <div className="w-10 h-10 rounded-lg bg-[#f2cb00] mb-3" />
                                        <h4 className="[font-family:'Poppins',Helvetica] font-bold text-[#16205e] text-sm mb-1">
                                            {cert.name}
                                        </h4>
                                        <p className="[font-family:'Poppins',Helvetica] text-[#16205e]/60 text-xs">
                                            {cert.desc}
                                        </p>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </PageSection>

            {/* Contact Section */}
            <PageSection backgroundColor="bg-white">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        {/* Left Side - Image */}
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl h-[600px]">
                            <div className="absolute inset-0 bg-[#16205e]/90 z-10" />
                            <div
                                className="absolute inset-0 bg-cover bg-center"
                                style={{ backgroundImage: 'url(/api/placeholder/600/600)' }}
                            />
                            <div className="relative z-20 h-full flex items-center justify-center p-12">
                                <div className="text-white text-center">
                                    <Target className="w-20 h-20 mx-auto mb-6 text-[#f2cb00]" />
                                    <h3 className="[font-family:'Poppins',Helvetica] font-bold text-3xl mb-4">
                                        Let's Work Together
                                    </h3>
                                    <p className="[font-family:'Poppins',Helvetica] text-lg opacity-90 mb-6">
                                        Join 200+ companies that trust us with their digital transformation
                                    </p>
                                    <div className="space-y-2 text-sm">
                                        <p>✓ Free initial consultation</p>
                                        <p>✓ Transparent pricing</p>
                                        <p>✓ Dedicated project manager</p>
                                        <p>✓ 24/7 support</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Side - Form */}
                        <div className="bg-white rounded-2xl p-8 lg:p-10 shadow-lg border border-gray-100">
                            <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#16205e] text-3xl mb-3">
                                Connect With Your
                            </h2>
                            <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#16205e] text-3xl mb-6">
                                Next Great Partner Today!
                            </h2>

                            <form className="space-y-6">
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="[font-family:'Poppins',Helvetica] text-[#16205e] text-sm font-medium mb-2 block">
                                            Company
                                        </label>
                                        <Input
                                            placeholder="Your Company Name"
                                            className="bg-gray-50 border-gray-300 rounded-md h-12 [font-family:'Poppins',Helvetica]"
                                        />
                                    </div>
                                    <div>
                                        <label className="[font-family:'Poppins',Helvetica] text-[#16205e] text-sm font-medium mb-2 block">
                                            Your Name
                                        </label>
                                        <Input
                                            placeholder="Full Name"
                                            className="bg-gray-50 border-gray-300 rounded-md h-12 [font-family:'Poppins',Helvetica]"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="[font-family:'Poppins',Helvetica] text-[#16205e] text-sm font-medium mb-2 block">
                                            Work Number
                                        </label>
                                        <Input
                                            placeholder="+1 (555) 123-4567"
                                            className="bg-gray-50 border-gray-300 rounded-md h-12 [font-family:'Poppins',Helvetica]"
                                        />
                                    </div>
                                    <div>
                                        <label className="[font-family:'Poppins',Helvetica] text-[#16205e] text-sm font-medium mb-2 block">
                                            Email
                                        </label>
                                        <Input
                                            type="email"
                                            placeholder="email@example.com"
                                            className="bg-gray-50 border-gray-300 rounded-md h-12 [font-family:'Poppins',Helvetica]"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="[font-family:'Poppins',Helvetica] text-[#16205e] text-sm font-medium mb-2 block">
                                        Project Detail
                                    </label>
                                    <Textarea
                                        placeholder="Tell us about your project requirements..."
                                        className="bg-gray-50 border-gray-300 rounded-md min-h-[100px] [font-family:'Poppins',Helvetica]"
                                    />
                                </div>

                                <div className="flex items-start gap-2">
                                    <input
                                        type="checkbox"
                                        className="mt-1 w-4 h-4"
                                        id="privacy"
                                    />
                                    <label
                                        htmlFor="privacy"
                                        className="[font-family:'Poppins',Helvetica] text-[#16205e]/70 text-xs leading-relaxed"
                                    >
                                        By submitting this, you confirm that you have read and understand the{" "}
                                        <span className="text-[#ff9900] font-medium cursor-pointer hover:underline">Privacy Policy</span>
                                    </label>
                                </div>

                                <Button className="w-full rounded-md bg-[#ff9900] hover:bg-[#ff9900]/90 text-white font-bold text-sm py-6 shadow-md uppercase tracking-wide">
                                    Get Connected Now
                                </Button>
                            </form>
                        </div>
                    </div>
                </div>
            </PageSection>
        </main>
    );
};
