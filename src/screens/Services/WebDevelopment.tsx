import { Button } from "../../components/ui/button";
import { ArrowRightIcon, Play, Monitor, ShoppingCart, Globe, Phone, Tablet, Laptop, Tv, Search } from "lucide-react";
import { motion } from "motion/react";

export const WebDevelopment = () => {
    return (
        <main className="overflow-x-hidden">
            {/* Hero Section - Home 4 Style */}
            <section className="relative min-h-[700px] flex flex-col lg:flex-row bg-white">
                {/* Left Content - Blue Gradient */}
                <div className="w-full lg:w-1/2 bg-[#00d4ff] relative overflow-hidden flex items-center justify-center lg:justify-end px-8 py-20 lg:pr-20">
                     {/* Map Pattern Overlay */}
                     <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/shattered-island.png')] opacity-10 mix-blend-multiply" />
                     
                     <div className="relative z-10 max-w-lg text-right text-white">
                         <motion.div
                             initial={{ opacity: 0, x: -30 }}
                             animate={{ opacity: 1, x: 0 }}
                             transition={{ duration: 0.6 }}
                         >
                            <span className="block font-bold tracking-[0.2em] uppercase mb-4 text-sm opacity-90">
                                // End-to-end Application Services
                            </span>
                            <h1 className="[font-family:'Poppins',Helvetica] font-bold text-5xl lg:text-7xl mb-8 leading-tight">
                                Custom App <br/> Development
                            </h1>
                            <Button className="bg-[#1a1f3a] hover:bg-white hover:text-[#1a1f3a] text-white px-10 py-7 rounded-sm font-bold text-sm tracking-widest uppercase transition-all duration-300">
                                Learn More
                            </Button>
                         </motion.div>
                     </div>
                </div>

                {/* Right Image */}
                <div className="w-full lg:w-1/2 h-[500px] lg:h-auto relative bg-gray-900">
                    <img 
                        src="/hero_images/work.png" 
                        alt="Team Working" 
                        className="w-full h-full object-cover opacity-60 grayscale" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#00d4ff]/20 to-transparent mix-blend-overlay" />
                </div>
            </section>

            {/* Industry Services Grid (Upper) */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        {/* Card 1 */}
                        <motion.div 
                            whileHover={{ y: -10 }}
                            className="bg-white rounded-lg shadow-[0_10px_40px_rgba(0,0,0,0.08)] p-12 relative overflow-hidden group border border-gray-100"
                        >
                            <div className="absolute top-0 right-0 w-16 h-16 bg-[#00d4ff] opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-x-8 -translate-y-8 rotate-45" />
                            <div className="absolute top-[-20px] left-[-20px] text-[200px] font-bold text-gray-50 opacity-[0.03] select-none leading-none pointer-events-none">
                                I
                            </div>
                            <div className="relative z-10">
                                <h3 className="[font-family:'Poppins',Helvetica] font-bold text-[#1a1f3a] text-3xl mb-6">
                                    Information <br/> Technology
                                </h3>
                                <p className="text-gray-500 mb-8 leading-relaxed">
                                    We provide comprehensive IT strategies that align with your business goals. 
                                    Our experts help you navigate the digital landscape.
                                </p>
                                <a href="#" className="inline-flex items-center gap-2 font-bold text-[#1a1f3a] uppercase tracking-wider text-sm hover:text-[#00d4ff] transition-colors">
                                    <span className="w-8 h-8 rounded-full border-2 border-[#eee] flex items-center justify-center text-xs group-hover:bg-[#00d4ff] group-hover:border-[#00d4ff] group-hover:text-white transition-all">
                                        <ArrowRightIcon className="w-3 h-3" />
                                    </span>
                                    Get Details
                                </a>
                            </div>
                        </motion.div>

                        {/* Card 2 */}
                        <motion.div 
                            whileHover={{ y: -10 }}
                            className="bg-white rounded-lg shadow-[0_10px_40px_rgba(0,0,0,0.08)] p-12 relative overflow-hidden group border border-gray-100"
                        >
                            <div className="absolute top-0 right-0 w-16 h-16 bg-[#00d4ff] opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-x-8 -translate-y-8 rotate-45" />
                             <div className="absolute top-[-20px] left-[-20px] text-[200px] font-bold text-gray-50 opacity-[0.03] select-none leading-none pointer-events-none">
                                R
                            </div>
                            <div className="relative z-10">
                                <h3 className="[font-family:'Poppins',Helvetica] font-bold text-[#1a1f3a] text-3xl mb-6">
                                    Retail & <br/> Distribution
                                </h3>
                                <p className="text-gray-500 mb-8 leading-relaxed">
                                    Transform your retail business with our digital solutions. 
                                    From e-commerce to supply chain management.
                                </p>
                                <a href="#" className="inline-flex items-center gap-2 font-bold text-[#1a1f3a] uppercase tracking-wider text-sm hover:text-[#00d4ff] transition-colors">
                                    <span className="w-8 h-8 rounded-full border-2 border-[#eee] flex items-center justify-center text-xs group-hover:bg-[#00d4ff] group-hover:border-[#00d4ff] group-hover:text-white transition-all">
                                        <ArrowRightIcon className="w-3 h-3" />
                                    </span>
                                    Get Details
                                </a>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

             {/* Innovation Section */}
            <section className="py-24 bg-white overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                     <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                         {/* Product Image */}
                         <div className="relative">
                              <div className="absolute -inset-10 bg-blue-50 rounded-full blur-3xl opacity-50 z-0" />
                              <img src="/phone-3.png" alt="Innovation" className="relative z-10 w-full max-w-md mx-auto drop-shadow-2xl hover:scale-105 transition-transform duration-500" />
                         </div>

                         {/* Content */}
                         <div className="space-y-8">
                             <div>
                                 <span className="text-[#1ab3e4] font-bold tracking-widest uppercase text-sm mb-2 block">
                                     // Why Choose Us
                                 </span>
                                 <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#0e1b36] text-4xl lg:text-5xl leading-tight mb-6">
                                     Your Partner for <br/>
                                     Software Innovation
                                 </h2>
                                 <p className="text-gray-500 text-lg leading-relaxed">
                                     Engitech is the partner of choice for many of the world’s leading enterprises, SMEs and technology challengers. We help businesses elevate their value through custom software development, product design, QA and consultancy services.
                                 </p>
                             </div>
                             
                             <div className="flex items-center gap-8">
                                 <div className="w-20 h-20 rounded-full bg-[#1ab3e4] flex items-center justify-center shadow-lg shadow-blue-200 cursor-pointer hover:scale-110 transition-transform group">
                                     <Play className="w-6 h-6 text-white ml-1 fill-current group-hover:scale-125 transition-transform" />
                                 </div>
                                 <div className="font-bold text-[#0e1b36]">
                                     <span className="block text-xl">Video Showcase</span>
                                     <span className="text-gray-400 text-sm font-normal">Watch how we work</span>
                                 </div>
                             </div>
                         </div>
                     </div>
                </div>
            </section>

            {/* Dark IT Services */}
            <section className="py-32 bg-[#1a1f3a] relative overflow-hidden bg-[url('/bg-video-2.jpg')] bg-cover bg-center bg-fixed bg-no-repeat">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <span className="text-[#00d4ff] font-bold tracking-widest uppercase text-sm mb-2 block">
                            // Our Services
                        </span>
                        <h2 className="[font-family:'Poppins',Helvetica] font-bold text-white text-4xl lg:text-5xl">
                            We Offer a Wide <br/> Variety of IT Services
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
                         {[
                             { title: "Ecommerce Solutions", icon: ShoppingCart },
                             { title: "Web Application", icon: Monitor },
                             { title: "Mobile Development", icon: Tablet }
                         ].map((service, i) => (
                             <motion.div
                                 key={i}
                                 whileHover={{ y: -10 }}
                                 className="bg-[#122342] p-10 rounded-lg group hover:bg-[#00d4ff] transition-colors duration-300 cursor-pointer"
                             >
                                 <service.icon className="w-12 h-12 text-[#00d4ff] mb-6 group-hover:text-white transition-colors" />
                                 <h3 className="text-white font-bold text-2xl mb-4">{service.title}</h3>
                                 <p className="text-gray-400 mb-6 group-hover:text-white/80 transition-colors">
                                     We build accessible, responsive, and secure web applications.
                                 </p>
                                 <ArrowRightIcon className="w-6 h-6 text-[#00d4ff] group-hover:text-white transition-colors" />
                             </motion.div>
                         ))}
                    </div>

                    {/* Logo Strip Overlay */}
                    <div className="border-t border-white/10 pt-10">
                        <div className="flex flex-wrap justify-between items-center gap-8 opacity-40">
                             {["Envato", "ThemeForest", "CodeCanyon", "GraphicRiver", "AudioJungle"].map((brand, i) => (
                                 <span key={i} className="text-xl font-bold text-white hover:text-[#00d4ff] hover:opacity-100 cursor-pointer transition-all">{brand}</span>
                             ))}
                        </div>
                    </div>
                </div>
            </section>

             {/* Stats Bar */}
            <section className="py-20 bg-gradient-to-r from-[#00d4ff] to-[#6a5acd] text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center divide-x divide-white/20">
                        {[
                            { num: "330", label: "Active Clients" },
                            { num: "850", label: "Projects Done" },
                            { num: "25", label: "Team Advisors" },
                            { num: "10", label: "Glorious Years" }
                        ].map((stat, i) => (
                             <div key={i} className="px-4">
                                 <div className="text-5xl lg:text-6xl font-bold mb-2">{stat.num}+</div>
                                 <div className="text-white/80 font-medium uppercase tracking-wider text-sm">{stat.label}</div>
                             </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Portfolio */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                        <div>
                             <span className="text-[#00d4ff] font-bold tracking-widest uppercase text-sm mb-2 block">
                                 // Latest Cases
                             </span>
                             <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#1a1f3a] text-4xl lg:text-5xl">
                                 Introduce Our Projects
                             </h2>
                        </div>
                        <div className="flex gap-6 text-[#1a1f3a] font-bold text-sm uppercase tracking-wide mt-6 md:mt-0">
                             <a href="#" className="text-[#00d4ff]">All</a>
                             <a href="#" className="hover:text-[#00d4ff] transition-colors">Design</a>
                             <a href="#" className="hover:text-[#00d4ff] transition-colors">Development</a>
                             <a href="#" className="hover:text-[#00d4ff] transition-colors">Technology</a>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                         {[
                             { img: "/modern-city-with-skyscrapers.jpg", title: "Smart City Dashboard", tag: "Development" },
                             { img: "/bg-cta-home2.jpg", title: "Modern E-Shop", tag: "Design" },
                             { img: "/hero_images/global.png", title: "Finance App", tag: "Technology" }
                         ].map((item, i) => (
                             <div key={i} className="group relative overflow-hidden rounded-md aspect-[4/3] cursor-pointer">
                                  <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: `url(${item.img})` }} />
                                  <div className="absolute inset-0 bg-[#1a1f3a]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-8 text-center">
                                       <span className="text-[#00d4ff] uppercase tracking-widest text-xs font-bold mb-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">{item.tag}</span>
                                       <h3 className="text-white font-bold text-2xl translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">{item.title}</h3>
                                  </div>
                             </div>
                         ))}
                    </div>
                </div>
            </section>

             {/* Tech Index */}
             <section className="py-24 bg-[#1a1f3a] text-white relative">
                 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                     <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                         <div>
                             <h3 className="text-3xl font-bold mb-8">We excel in technologies</h3>
                             <div className="grid grid-cols-2 gap-y-4 gap-x-8">
                                 {["Web Development", "Mobile App", "IOT", "Wearables", "TV Apps", "Enterprise"].map((item, i) => (
                                     <div key={i} className="flex items-center gap-3">
                                         <span className="text-[#00d4ff] text-xl">✓</span>
                                         <span className="text-gray-300 font-medium">{item}</span>
                                     </div>
                                 ))}
                             </div>
                         </div>
                         <div className="grid grid-cols-3 gap-6">
                              {[
                                  { icon: Globe, label: "WEB" },
                                  { icon: Phone, label: "ANDROID" },
                                  { icon: Laptop, label: "APPLE" },
                                  { icon: Tv, label: "TV" },
                                  { icon: Search, label: "IOT" },
                                  { icon: Monitor, label: "WEAR" }
                              ].map((tech, i) => (
                                  <div key={i} className="border border-white/10 rounded-lg p-6 flex flex-col items-center justify-center hover:border-[#00d4ff] transition-colors cursor-pointer group">
                                      <tech.icon className="w-8 h-8 text-gray-400 mb-4 group-hover:text-[#00d4ff] transition-colors" />
                                      <span className="text-sm font-bold tracking-wider text-gray-500 group-hover:text-white transition-colors">{tech.label}</span>
                                  </div>
                              ))}
                         </div>
                     </div>
                 </div>
             </section>

             {/* Blog/News Section */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                         <span className="text-[#00d4ff] font-bold tracking-widest uppercase text-sm mb-2 block">
                             // Our News
                         </span>
                         <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#1a1f3a] text-4xl lg:text-5xl">
                             Latest News & Blog
                         </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                         {[1, 2, 3].map((_, i) => (
                             <div key={i} className="group">
                                  <div className="aspect-video bg-gray-100 rounded-md overflow-hidden mb-6 relative">
                                      <div className="absolute top-4 left-4 bg-[#00d4ff] text-white text-xs font-bold px-3 py-1 uppercase rounded-sm z-10">
                                          Technology
                                      </div>
                                      <img src={`/bg-art-${i % 2 === 0 ? 5 : 6}.png`} alt="Blog" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                  </div>
                                  <div className="flex items-center gap-4 text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">
                                      <span>By Admin</span>
                                      <span>August 14, 2026</span>
                                  </div>
                                  <h3 className="font-bold text-[#1a1f3a] text-xl mb-4 group-hover:text-[#00d4ff] transition-colors">
                                      Is it time to think differently about developing?
                                  </h3>
                                  <a href="#" className="inline-flex items-center gap-2 text-sm font-bold text-[#1a1f3a] uppercase hover:text-[#00d4ff] transition-colors">
                                      Read More <ArrowRightIcon className="w-4 h-4" />
                                  </a>
                             </div>
                         ))}
                    </div>
                </div>
            </section>
        </main>
    );
};
