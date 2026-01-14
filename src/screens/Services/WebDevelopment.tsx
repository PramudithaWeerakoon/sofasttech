import { Button } from "../../components/ui/button";
import { ArrowRightIcon } from "lucide-react";
import { motion } from "motion/react";

export const WebDevelopment = () => {
    return (
        <main className="overflow-x-hidden">
            {/* Hero Section - Slanted Design */}
            <section className="relative h-[600px] lg:h-[750px] flex items-center overflow-hidden bg-gray-900">
                {/* Background Image (Right Side) */}
                <div className="absolute inset-0">
                    <img
                        src="/slide3-home4.jpg"
                        alt="Team Working"
                        className="w-full h-full object-cover object-[50%_35%] md:object-right"
                    />
                    <div className="absolute inset-0 bg-black/40" />
                </div>

                {/* Content */}
                <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-8 w-full h-full flex flex-col justify-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-2xl"
                    >
                        <span className="inline-block text-white/90 font-semibold tracking-[0.15em] uppercase mb-4 text-sm border-l-4 border-[#00d4ff] pl-3">
                            // End-to-end Application Services
                        </span>
                        <h1 className="[font-family:'Poppins',Helvetica] font-extrabold text-white text-4xl md:text-6xl lg:text-7xl mb-6 leading-[1.1] uppercase drop-shadow-lg">
                            Custom App <br /> Development
                        </h1>
                        <p className="text-white/90 text-lg lg:text-xl leading-relaxed mb-10 max-w-lg font-medium drop-shadow-md">
                            The full set of services around development and maintenance of complex business-critical applications.
                        </p>
                        <Button className="bg-[#00d4ff] hover:bg-[#00b4d8] text-white px-10 py-6 rounded-none font-bold text-sm tracking-widest uppercase shadow-xl hover:shadow-2xl transition-all duration-300">
                            Learn More
                        </Button>
                    </motion.div>
                </div>
            </section>



            {/* Innovation Section */}
            <section className="py-24 bg-white overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        {/* Product Image */}
                        <div className="relative">
                            <img src="/image1-home4.png" alt="Innovation" className="relative z-10 w-full max-w-2xl mx-auto  hover:scale-105 transition-transform duration-500" />
                        </div>

                        {/* Content */}
                        <div className="space-y-8">
                            <div>
                                <span className="text-[#1ab3e4] font-bold tracking-widest uppercase text-sm mb-2 block">
                                     // Why Choose Us
                                </span>
                                <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#0e1b36] text-4xl lg:text-5xl leading-tight mb-6">
                                    Your Partner for <br />
                                    Software Innovation
                                </h2>
                                <p className="text-gray-500 text-lg leading-relaxed">
                                    Sofast Tech is the partner of choice for many of the world’s leading enterprises, SMEs and technology challengers. We help businesses elevate their value through custom software development, product design, QA and consultancy services.
                                </p>
                                <p className="mt-4 text-[#0e1b36] text-lg font-bold italic leading-relaxed">
                                    We can help to maintain and modernize your IT infrastructure and solve various infrastructure-specific issues a business may face.
                                </p>
                            </div>


                        </div>
                    </div>
                </div>
            </section>

            {/* Service Details Section */}
            <section className="py-18 bg-white overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row-reverse gap-16 items-center">
                        {/* Left Image with Decoration */}
                        <div className="w-full lg:w-1/2 relative">
                            {/* Blue Chevron/Shape Background */}
                            <div className="absolute top-[-20%] left-[-20%] w-[80%] h-[120%] bg-[#00d4ff]/10 -z-10 skew-x-12 rounded-3xl" />
                            <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[80%] bg-[#6a5acd]/10 -z-10 -skew-x-12 rounded-3xl" />

                            <div className="relative z-10 rounded-lg overflow-hidden">
                                <img
                                    src="/home16-image1.png"
                                    alt="Web Development Team"
                                    className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
                                />
                            </div>
                        </div>

                        {/* Right Content */}
                        <div className="w-full lg:w-1/2">
                            <span className="text-[#6a5acd] font-bold tracking-widest uppercase text-sm mb-2 block">
                                // ABOUT SERVICE
                            </span>
                            <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#1a1f3a] text-4xl lg:text-5xl mb-12">
                                We Provide Best <br /> Web Development
                            </h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
                                {/* Item 1 */}
                                <div>
                                    <span className="text-[#6a5acd] font-bold text-lg mb-2 block">01.</span>
                                    <h3 className="text-xl font-bold text-[#1a1f3a] mb-4">Java Development</h3>
                                    <p className="text-gray-500 leading-relaxed text-sm">
                                        We're committed to building sustainable and high-quality Java solutions.
                                    </p>
                                </div>

                                {/* Item 2 */}
                                <div>
                                    <span className="text-[#6a5acd] font-bold text-lg mb-2 block">02.</span>
                                    <h3 className="text-xl font-bold text-[#1a1f3a] mb-4">PHP Development</h3>
                                    <p className="text-gray-500 leading-relaxed text-sm">
                                        We're committed to building sustainable and high-quality PHP solutions.
                                    </p>
                                </div>

                                {/* Item 3 */}
                                <div>
                                    <span className="text-[#6a5acd] font-bold text-lg mb-2 block">03.</span>
                                    <h3 className="text-xl font-bold text-[#1a1f3a] mb-4">C++ Development</h3>
                                    <p className="text-gray-500 leading-relaxed text-sm">
                                        We're committed to building sustainable and high-quality C++ solutions.
                                    </p>
                                </div>

                                {/* Item 4 */}
                                <div>
                                    <span className="text-[#6a5acd] font-bold text-lg mb-2 block">04.</span>
                                    <h3 className="text-xl font-bold text-[#1a1f3a] mb-4">.NET Development</h3>
                                    <p className="text-gray-500 leading-relaxed text-sm">
                                        We're committed to building sustainable and high-quality .NET solutions.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>



            {/* Tech Capabilities Cards */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Card 1 */}
                        <div className="bg-white border border-gray-100 p-8 flex items-center gap-6 relative overflow-hidden group hover:shadow-lg transition-shadow rounded-lg">
                            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#6a5acd] flex items-center justify-center text-white">
                                <span className="text-xl font-bold">✓</span>
                            </div>
                            <div className="relative z-10">
                                <h3 className="font-bold text-[#1a1f3a] text-xl mb-1">Machine Learning</h3>
                                <p className="text-gray-400 text-sm">Support and Evolution</p>
                            </div>
                            <span className="absolute -bottom-4 right-4 text-8xl font-bold text-gray-50 opacity-50 font-['Poppins'] group-hover:opacity-100 group-hover:text-gray-100 transition-all">01</span>
                        </div>

                        {/* Card 2 */}
                        <div className="bg-white border border-gray-100 p-8 flex items-center gap-6 relative overflow-hidden group hover:shadow-lg transition-shadow rounded-lg">
                            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#00d4ff] flex items-center justify-center text-white">
                                <span className="text-xl font-bold">✓</span>
                            </div>
                            <div className="relative z-10">
                                <h3 className="font-bold text-[#1a1f3a] text-xl mb-1">Artificial Intelligence</h3>
                                <p className="text-gray-400 text-sm">Support and Evolution</p>
                            </div>
                            <span className="absolute -bottom-4 right-4 text-8xl font-bold text-gray-50 opacity-50 font-['Poppins'] group-hover:opacity-100 group-hover:text-gray-100 transition-all">02</span>
                        </div>

                        {/* Card 3 */}
                        <div className="bg-white border border-gray-100 p-8 flex items-center gap-6 relative overflow-hidden group hover:shadow-lg transition-shadow rounded-lg">
                            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#1a1f3a] flex items-center justify-center text-white">
                                <span className="text-xl font-bold">✓</span>
                            </div>
                            <div className="relative z-10">
                                <h3 className="font-bold text-[#1a1f3a] text-xl mb-1">Augmented Reality</h3>
                                <p className="text-gray-400 text-sm">Support and Evolution</p>
                            </div>
                            <span className="absolute -bottom-4 right-4 text-8xl font-bold text-gray-50 opacity-50 font-['Poppins'] group-hover:opacity-100 group-hover:text-gray-100 transition-all">03</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Production Process Section */}
            <section className="flex flex-col lg:flex-row">
                {/* Left Content - Dark */}
                <div className="w-full lg:w-1/2 bg-[#1a1f3a] p-16 lg:p-24 flex flex-col justify-center text-white">
                    <span className="text-[#6a5acd] font-bold tracking-widest uppercase text-sm mb-2 block">
                        // TECHNOLOGY INDEX
                    </span>
                    <h2 className="[font-family:'Poppins',Helvetica] font-bold text-4xl lg:text-5xl mb-10 leading-tight">
                        We Organize Our <br /> Production Process
                    </h2>

                    <div className="flex flex-wrap gap-4 mb-8">
                        <button className="bg-[#00d4ff] text-white px-8 py-3 font-bold text-sm tracking-wide uppercase hover:bg-white hover:text-[#1a1f3a] transition-colors">
                            Analysis
                        </button>
                        <button className="bg-white text-[#1a1f3a] px-8 py-3 font-bold text-sm tracking-wide uppercase hover:bg-[#00d4ff] hover:text-white transition-colors">
                            Design
                        </button>
                        <button className="bg-white text-[#1a1f3a] px-8 py-3 font-bold text-sm tracking-wide uppercase hover:bg-[#00d4ff] hover:text-white transition-colors">
                            Testing
                        </button>
                    </div>

                    <p className="text-gray-400 text-lg leading-relaxed mb-10">
                        Engitech is the partner of choice for many of the world’s leading enterprises, SMEs and technology challengers. We help businesses elevate their value through custom software development, product design, QA and consultancy services. Our product design service lets you prototype, test and validate your ideas.
                    </p>

                    <a href="#" className="inline-flex items-center gap-2 font-bold text-[#00d4ff] uppercase tracking-wider text-sm hover:text-white transition-colors">
                        <ArrowRightIcon className="w-4 h-4" /> Learn More
                    </a>
                </div>

                {/* Right Image */}
                <div className="w-full lg:w-1/2 relative min-h-[500px]">
                    <img
                        src="/bg1-service1.jpg"
                        alt="Production Process"
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                </div>
            </section>

            {/* Tech Index */}
            <section className="py-24 bg-white text-[#1a1f3a] relative">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="space-y-8">
                            <div>
                                <span className="text-[#00d4ff] font-bold tracking-widest uppercase text-sm mb-2 block">
                                    // TECHNOLOGY
                                </span>
                                <h2 className="[font-family:'Poppins',Helvetica] font-bold text-4xl lg:text-5xl mb-6 leading-tight text-[#1a1f3a]">
                                    We Excel In <br /> Technologies
                                </h2>
                                <p className="text-gray-500 text-lg leading-relaxed">
                                    Our team of experts is proficient in the latest technologies and frameworks to deliver high-quality, scalable, and secure solutions.
                                </p>
                            </div>

                            <div className="grid grid-cols-2 gap-y-4 gap-x-8">
                                {["Web Development", "Mobile App", "IOT", "Wearables", "TV Apps", "Enterprise"].map((item, i) => (
                                    <div key={i} className="flex items-center gap-3 group">
                                        <div className="w-6 h-6 rounded-full bg-[#e6f7ff] flex items-center justify-center group-hover:bg-[#00d4ff] transition-colors">
                                            <span className="text-[#00d4ff] text-sm font-bold group-hover:text-white transition-colors">✓</span>
                                        </div>
                                        <span className="text-gray-600 font-medium group-hover:text-[#00d4ff] transition-colors">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                            {[
                                { img: "/angular-logo-icon-png-svg-1.png", label: "Angular" },
                                { img: "/react-logo-wordmark-1.png", label: "React" },
                                { img: "/php.png", label: "PHP" },
                                { img: "/go-logo-black-1.png", label: "GoLang" },
                                { img: "/wordpress-logo.png", label: "WordPress" },
                                { img: "/database-1.png", label: "Database" }
                            ].map((tech, i) => (
                                <div key={i} className="bg-white border border-gray-100 rounded-lg p-8 flex flex-col items-center justify-center hover:border-[#00d4ff] transition-all duration-300 cursor-pointer group hover:-translate-y-2 shadow-sm hover:shadow-xl">
                                    <div className="h-16 flex items-center justify-center mb-4">
                                        <img
                                            src={tech.img}
                                            alt={tech.label}
                                            className="max-h-full max-w-full object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
                                        />
                                    </div>
                                    <span className="text-sm font-bold tracking-wider text-gray-400 group-hover:text-[#1a1f3a] transition-colors">{tech.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </main >
    );
};
