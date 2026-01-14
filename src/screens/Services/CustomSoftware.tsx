
import { Button } from "../../components/ui/button";
import { ArrowRightIcon, Play, Check, ArrowRight } from "lucide-react";
import { motion } from "motion/react";

export const CustomSoftware = () => {
    return (
        <main className="pt-[96px] lg:pt-0 overflow-x-hidden">
            {/* Hero Section */}
            <section className="relative min-h-[800px] flex items-center bg-[#1a1f3a] overflow-hidden">
                {/* Background Shapes */}
                <div className="absolute inset-0 pointer-events-none">
                     <div className="absolute top-0 right-0 w-1/2 h-full bg-[#162033] -z-10 clip-path-hero-slant" style={{ clipPath: 'polygon(20% 0%, 100% 0, 100% 100%, 0% 100%)' }} />
                     <div className="absolute top-[10%] right-[5%] w-64 h-64 border-[30px] border-[#2d3561] rounded-full opacity-60 animate-spin-slow" />
                     <div className="absolute bottom-[20%] left-[5%] w-20 h-20 bg-[#00d4ff]/10 rounded-full blur-xl" />
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            className="space-y-8"
                        >
                            <span className="block text-[#00d4ff] font-bold tracking-wider uppercase">
                                // Tech Management
                            </span>
                            <h1 className="[font-family:'Poppins',Helvetica] font-bold text-white text-5xl lg:text-7xl leading-tight">
                                We help business <br/>
                                to grow their <br/>
                                <span className="text-[#00d4ff]">potential product</span>
                            </h1>
                            <p className="text-white/70 text-lg lg:text-xl max-w-lg leading-relaxed">
                                We are a creative company that focuses on establishing long-term relationships with customers.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <Button className="bg-[#6a5acd] hover:bg-[#5a4abd] text-white px-10 py-7 rounded-md font-semibold text-lg flex items-center gap-2 transition-transform hover:-translate-y-1">
                                    Get Details <ArrowRightIcon className="w-5 h-5" />
                                </Button>
                            </div>
                        </motion.div>
                         {/* Right Image/Mockup area could go here, or just keep the clean shape look from reference */}
                         <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="relative hidden lg:block h-[600px]"
                        >
                            {/* Abstract Tech Composition */}
                            <img src="/team-leader-2.png" alt="Tech Professional" className="w-full h-full object-contain relative z-10" />
                            {/* Decorative dots grid */}
                            <div className="absolute top-10 -right-10 w-40 h-40 bg-[url('https://www.transparenttextures.com/patterns/black-dots.png')] opacity-20" />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Trusted Logos */}
            <section className="py-12 border-b border-gray-100 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                     <p className="text-center text-gray-400 text-sm font-semibold tracking-widest uppercase mb-8">
                        Trusted by 1000+ Global Brands
                     </p>
                     <div className="flex flex-wrap justify-between items-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                         {["Envato", "ThemeForest", "CodeCanyon", "GraphicRiver", "AudioJungle"].map((brand, i) => (
                             <span key={i} className="text-2xl font-bold text-gray-300 hover:text-indigo-600 cursor-pointer">{brand}</span>
                         ))}
                     </div>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <span className="text-[#00d4ff] font-bold uppercase tracking-wider text-sm mb-2 block">Our Services</span>
                        <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#1a1f3a] text-4xl lg:text-5xl">
                            We Provide The Best <br/> Service For You
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { title: "Product Design", desc: "Our product design service lets you prototype, test and validate your ideas.", icon: "🎨" },
                            { title: "Web Development", desc: "Our web development service is the first step in the process of building.", icon: "💻" },
                            { title: "Data Security", desc: "We provide the best data security to protect your business from cyber attacks.", icon: "🛡️" },
                            { title: "UI/UX Design", desc: "We create user-friendly interfaces that are easy to use and visually appealing.", icon: "✨" },
                            { title: "Cloud Services", desc: "We provide cloud services to help you manage your business data efficiently.", icon: "☁️" },
                            { title: "Marketing Strategy", desc: "We help you create a marketing strategy that will help you reach your target audience.", icon: "📈" }
                        ].map((service, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -10 }}
                                className="group p-10 bg-white rounded-lg border border-gray-100 shadow-[0_10px_40px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_60px_rgba(0,0,0,0.08)] transition-all duration-300 relative overflow-hidden"
                            >
                                <div className="w-20 h-20 bg-[#00d4ff]/10 rounded-full flex items-center justify-center text-3xl mb-8 group-hover:bg-[#6a5acd] group-hover:text-white transition-colors duration-300">
                                    {service.icon}
                                </div>
                                <h3 className="text-2xl font-bold text-[#1a1f3a] mb-4 group-hover:text-[#6a5acd] transition-colors">{service.title}</h3>
                                <p className="text-gray-500 leading-relaxed mb-8 border-b border-gray-100 pb-8">
                                    {service.desc}
                                </p>
                                <a href="#" className="flex items-center gap-2 text-[#1a1f3a] font-bold group-hover:text-[#6a5acd] transition-colors">
                                    View More <ArrowRight className="w-4 h-4" />
                                </a>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

             {/* Experience Section */}
            <section className="py-24 bg-[#f8f9fc] relative">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                     <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                         <div className="relative">
                             <div className="grid grid-cols-2 gap-4">
                                 <img src="/hero_images/office.png" alt="Office" className="rounded-lg shadow-xl translate-y-12" />
                                 <img src="/hero_images/team.png" alt="Team" className="rounded-lg shadow-xl" />
                             </div>
                              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#00d4ff] text-white p-8 rounded-full w-48 h-48 flex flex-col items-center justify-center text-center shadow-2xl">
                                 <span className="text-4xl font-bold block mb-1">25+</span>
                                 <span className="text-sm font-medium uppercase tracking-wider">Years Exp</span>
                             </div>
                         </div>
                         <div>
                             <span className="text-[#00d4ff] font-bold uppercase tracking-wider text-sm mb-2 block">About Company</span>
                             <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#1a1f3a] text-4xl lg:text-5xl mb-6">
                                 We have 25+ years of experience in this field
                             </h2>
                             <p className="text-gray-500 text-lg mb-8 leading-relaxed">
                                 We are a creative company that focuses on establishing long-term relationships with customers. We help you to grow your business.
                             </p>
                             <ul className="space-y-4 mb-10">
                                 {["Cost-Effective Solutions", "Expert Team Members", "24/7 Technical Support", "100% Satisfaction Guarantee"].map((item, i) => (
                                     <li key={i} className="flex items-center gap-4">
                                         <div className="w-6 h-6 rounded-full bg-[#00d4ff]/10 flex items-center justify-center text-[#00d4ff]">
                                             <Check className="w-4 h-4" />
                                         </div>
                                         <span className="text-[#1a1f3a] font-medium text-lg">{item}</span>
                                     </li>
                                 ))}
                             </ul>
                             <Button className="bg-[#0e1b36] hover:bg-[#1a2b4d] text-white px-10 py-7 rounded-md font-semibold text-lg">
                                 More About Us
                             </Button>
                         </div>
                     </div>
                </div>
            </section>

            {/* IT Solutions Banner (Video) */}
            <section className="py-32 bg-[#1a1f3a] relative overflow-hidden bg-[url('https://wpdemo.archiwp.com/engitech/wp-content/uploads/sites/4/2020/03/bg-video-2.jpg')] bg-cover bg-center bg-fixed bg-no-repeat">
                <div className="absolute inset-0 bg-[#1a1f3a]/80" />
                <div className="max-w-4xl mx-auto text-center relative z-10">
                     <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-full mb-8 cursor-pointer hover:scale-110 transition-transform shadow-lg group">
                         <Play className="w-8 h-8 text-[#00d4ff] ml-1 fill-current" />
                         <div className="absolute inset-0 rounded-full border-2 border-white opacity-40 animate-ping" />
                     </div>
                     <h2 className="[font-family:'Poppins',Helvetica] font-bold text-white text-4xl lg:text-6xl mb-6 leading-tight">
                         Preparing For Success Provide Best IT Solutions.
                     </h2>
                     <p className="text-white/70 text-lg max-w-2xl mx-auto">
                         We provide the best IT solutions for your business. We help you to grow your business.
                     </p>
                </div>
            </section>

             {/* Projects Showcase */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                             <span className="text-indigo-600 font-bold uppercase tracking-wider text-sm mb-2 block">Latest Projects</span>
                             <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#0e1b36] text-4xl lg:text-5xl">
                                 Introduce Our Projects
                             </h2>
                        </div>
                        <a href="#" className="hidden md:flex items-center gap-2 text-[#0e1b36] font-bold hover:text-[#4353ff] transition-colors">
                            View All Projects <ArrowRight className="w-4 h-4" />
                        </a>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                         {[
                             { title: "Mobile Coin View App", cat: "App Design", img: "/mobile_phones_hero.png" },
                             { title: "Analysis of Security", cat: "Cyber Security", img: "/shield-1.png" }, // Using generic shield for security
                             { title: "Digital Marketing", cat: "Marketing", img: "/analysis-2.png" } // Using analysis image
                         ].map((project, i) => (
                             <motion.div
                                 key={i}
                                 whileHover={{ y: -5 }}
                                 className="group relative overflow-hidden rounded-lg cursor-pointer"
                             >
                                 <div className="aspect-[4/3] bg-gray-100">
                                      {/* Placeholder for real images */}
                                      <div className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110" style={{ backgroundImage: `url(${project.img})` }} />
                                 </div>
                                 <div className="absolute inset-0 bg-gradient-to-t from-[#0e1b36] via-transparent to-transparent opacity-0 group-hover:opacity-90 transition-opacity duration-300" />
                                 <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                     <span className="text-[#4353ff] font-medium text-sm mb-2 block">{project.cat}</span>
                                     <h3 className="text-white font-bold text-2xl">{project.title}</h3>
                                 </div>
                             </motion.div>
                         ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
             <section className="py-24 bg-[#f8f9fc]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                         <span className="text-indigo-600 font-bold uppercase tracking-wider text-sm mb-2 block">Testimonials</span>
                         <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#0e1b36] text-4xl lg:text-5xl">
                             What Our Clients Say
                         </h2>
                    </div>
                    {/* Simplified Testimonial Layout for brevity */}
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                         {[1, 2].map((_, i) => (
                             <div key={i} className="bg-white p-10 rounded-lg shadow-sm border border-gray-100">
                                 <div className="flex gap-1 mb-6">
                                     {[1,2,3,4,5].map(s => <span key={s} className="text-yellow-400 text-xl">★</span>)}
                                 </div>
                                 <p className="text-gray-500 text-lg leading-relaxed mb-6 italic">
                                     "Engitech has been a great partner for us. They have helped us to grow our business and reach our goals. I highly recommend them."
                                 </p>
                                 <div className="flex items-center gap-4">
                                     <div className="w-14 h-14 bg-gray-200 rounded-full overflow-hidden">
                                         <img src={`/team-leader-2.png`} alt="Client" className="w-full h-full object-cover" />
                                     </div>
                                     <div>
                                         <h4 className="font-bold text-[#0e1b36] text-lg">John Doe</h4>
                                         <span className="text-gray-400 text-sm">CEO of Tech Corp</span>
                                     </div>
                                 </div>
                             </div>
                         ))}
                     </div>
                </div>
             </section>
        </main>
    );
};
