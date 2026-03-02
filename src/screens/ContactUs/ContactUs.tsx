import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Textarea } from "../../components/ui/textarea";
import { Checkbox } from "../../components/ui/checkbox";
import { Mail, Phone, MapPin, Send, Globe } from "lucide-react";
import { motion } from "motion/react";



export const ContactUs = () => {
    return (
        <main className="overflow-x-hidden">
            {/* Header Section */}
            <section className="relative h-[300px] flex items-center overflow-hidden bg-slate-900">
                {/* Background Pattern */}
                <div className="absolute inset-0 overflow-hidden flex items-center justify-center">
                    <div className="w-[800px] h-[800px] bg-gradient-to-tr from-indigo-500/20 to-cyan-500/20 blur-[100px] rounded-full absolute" />
                </div>

                <div className="relative z-10 w-full px-8 lg:px-16 xl:px-24 2xl:px-32 flex flex-col md:flex-row justify-between items-center h-full">
                    <motion.h1
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="[font-family:'Poppins',Helvetica] text-white text-4xl md:text-5xl font-bold tracking-wide"
                    >
                        Contact Us
                    </motion.h1>
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex items-center gap-2 text-sm font-semibold tracking-wider mt-4 md:mt-0"
                    >
                        <a href="/" className="[font-family:'Poppins',Helvetica] text-white hover:text-[#00d4ff] cursor-pointer uppercase transition-colors">Home</a>
                        <span className="text-[#00d4ff]">▶</span>
                        <span className="[font-family:'Poppins',Helvetica] text-white uppercase">Contact Us</span>
                    </motion.div>
                </div>
            </section>



            {/* Contact Form Section */}
            <section className="py-24 bg-gray-50 overflow-hidden">
                <div className="px-8 lg:px-16 xl:px-24 2xl:px-32">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start max-w-7xl mx-auto">
                        {/* Left: Info */}
                        <div>
                            <span className="text-indigo-600 font-bold tracking-widest uppercase text-sm mb-3 block [font-family:'Poppins',Helvetica]">
                                     // Let's Connect
                            </span>
                            <h2 className="[font-family:'Poppins',Helvetica] font-black text-slate-900 text-4xl lg:text-6xl tracking-tighter leading-tight mb-6">
                                Let's Start a <br /> Conversation
                            </h2>
                            <p className="text-slate-500 text-lg leading-relaxed mb-8 [font-family:'Poppins',Helvetica] font-medium max-w-lg">
                                Sofast Tech is the partner of choice for many of the world’s leading enterprises, SMEs and technology challengers. We help businesses elevate their value.
                            </p>

                            <div className="space-y-8 mt-12">
                                <div className="flex items-start gap-6 group p-6 rounded-3xl border border-slate-100 bg-white shadow-sm hover:shadow-md hover:border-indigo-100 transition-all">
                                    <div className="flex-shrink-0 w-14 h-14 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center text-slate-700 group-hover:bg-indigo-500 group-hover:text-white group-hover:border-indigo-500 transition-colors shadow-sm">
                                        <Phone className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-[#1a1f3a] text-lg mb-1 [font-family:'Poppins',Helvetica]">Call Us</h4>
                                        <p className="text-gray-500 [font-family:'Poppins',Helvetica]">+64 9 123 4567</p>
                                        <p className="text-gray-500 [font-family:'Poppins',Helvetica]">+94 713249222</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-6 group p-6 rounded-3xl border border-slate-100 bg-white shadow-sm hover:shadow-md hover:border-indigo-100 transition-all">
                                    <div className="flex-shrink-0 w-14 h-14 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center text-slate-700 group-hover:bg-indigo-500 group-hover:text-white group-hover:border-indigo-500 transition-colors shadow-sm">
                                        <Mail className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-[#1a1f3a] text-lg mb-1 [font-family:'Poppins',Helvetica]">Email Us</h4>
                                        <p className="text-gray-500 [font-family:'Poppins',Helvetica]">hello@sofasttech.com</p>
                                        <p className="text-gray-500 [font-family:'Poppins',Helvetica]">support@sofasttech.com</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-6 group p-6 rounded-3xl border border-slate-100 bg-white shadow-sm hover:shadow-md hover:border-indigo-100 transition-all">
                                    <div className="flex-shrink-0 w-14 h-14 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center text-slate-700 group-hover:bg-indigo-500 group-hover:text-white group-hover:border-indigo-500 transition-colors shadow-sm">
                                        <MapPin className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-[#1a1f3a] text-lg mb-1 [font-family:'Poppins',Helvetica]">Visit Us</h4>
                                        <p className="text-gray-500 [font-family:'Poppins',Helvetica]">Level 12, 123 Queen Street, Auckland CBD</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right: Form */}
                        <div className="bg-white p-10 lg:p-12 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.1)] rounded-[2rem] border border-slate-100 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 blur-3xl rounded-full" />
                            <form className="relative z-10 space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <Label className="text-gray-700 font-semibold uppercase text-xs tracking-wider [font-family:'Poppins',Helvetica]">First Name *</Label>
                                        <Input placeholder="John" className="bg-slate-50 border-slate-200 focus:ring-indigo-500 focus:border-indigo-500 rounded-xl h-12 [font-family:'Poppins',Helvetica]" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label className="text-gray-700 font-semibold uppercase text-xs tracking-wider [font-family:'Poppins',Helvetica]">Last Name *</Label>
                                        <Input placeholder="Doe" className="bg-slate-50 border-slate-200 focus:ring-indigo-500 focus:border-indigo-500 rounded-xl h-12 [font-family:'Poppins',Helvetica]" />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <Label className="text-gray-700 font-semibold uppercase text-xs tracking-wider [font-family:'Poppins',Helvetica]">Email *</Label>
                                        <Input type="email" placeholder="john@example.com" className="bg-slate-50 border-slate-200 focus:ring-indigo-500 focus:border-indigo-500 rounded-xl h-12 [font-family:'Poppins',Helvetica]" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label className="text-gray-700 font-semibold uppercase text-xs tracking-wider [font-family:'Poppins',Helvetica]">Phone</Label>
                                        <Input placeholder="+1 (555) 123-4567" className="bg-slate-50 border-slate-200 focus:ring-indigo-500 focus:border-indigo-500 rounded-xl h-12 [font-family:'Poppins',Helvetica]" />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label className="text-gray-700 font-semibold uppercase text-xs tracking-wider [font-family:'Poppins',Helvetica]">Message *</Label>
                                    <Textarea placeholder="Tell us about your project..." className="bg-slate-50 border-slate-200 focus:ring-indigo-500 focus:border-indigo-500 rounded-xl min-h-[150px] [font-family:'Poppins',Helvetica] resize-none" />
                                </div>

                                <div className="flex items-start gap-3">
                                    <Checkbox id="privacy" className="mt-1 data-[state=checked]:bg-[#00d4ff] border-gray-300" />
                                    <Label htmlFor="privacy" className="text-gray-500 text-sm leading-relaxed font-normal [font-family:'Poppins',Helvetica]">
                                        I accept the <span className="text-[#00d4ff] cursor-pointer hover:underline">Privacy Policy</span>.
                                    </Label>
                                </div>

                                <Button className="w-full bg-slate-900 hover:bg-slate-800 text-white py-6 text-sm font-bold uppercase tracking-widest rounded-full shadow-lg hover:shadow-xl transition-all [font-family:'Poppins',Helvetica]">
                                    Send Message <Send className="ml-2 w-4 h-4" />
                                </Button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* Map Section */}
            <section className="h-[500px] w-full relative">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d204383.69678149806!2d174.6063628352697!3d-36.862143169733036!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6d0d47fb5a9ce6fb%3A0x500ef6143a29917!2sAuckland%2C%20New%20Zealand!5e0!3m2!1sen!2sus!4v1705295058032!5m2!1sen!2sus"
                    width="100%"
                    height="100%"
                    style={{ border: 0, filter: "grayscale(100%) contrast(1.2) opacity(0.8)" }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Auckland Location"
                    className="absolute inset-0"
                ></iframe>
                {/* Pointer Events overlay if needed, but lets leave it interactive */}
            </section>
        </main>
    );
};
