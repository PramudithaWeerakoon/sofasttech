import { PageSection } from "../../components/shared/PageSection";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Textarea } from "../../components/ui/textarea";
import { Checkbox } from "../../components/ui/checkbox";
import { ArrowRightIcon, Mail, Phone, MapPin, Clock, Send, MessageSquare, Globe } from "lucide-react";
import { motion } from "motion/react";

const contactInfo = [
    {
        icon: Phone,
        title: "Phone",
        details: ["+94 713249222", "+1 (555) 123-4567"],
        color: "from-blue-500 to-blue-600"
    },
    {
        icon: Mail,
        title: "Email",
        details: ["hello@sofasttech.com", "support@sofasttech.com"],
        color: "from-purple-500 to-purple-600"
    },
    {
        icon: MapPin,
        title: "Address",
        details: ["Sofast Tech Solutions", "Level 35, World Trade Center", "Colombo 01, Sri Lanka"],
        color: "from-orange-500 to-orange-600"
    },
    {
        icon: Clock,
        title: "Business Hours",
        details: ["Monday - Friday: 9:00 AM - 6:00 PM", "Saturday: 10:00 AM - 4:00 PM"],
        color: "from-green-500 to-green-600"
    }
];

const offices = [
    {
        city: "Colombo",
        country: "Sri Lanka",
        address: "Level 35, World Trade Center, Colombo 01",
        phone: "+94 713249222",
        email: "colombo@sofasttech.com"
    },
    {
        city: "San Francisco",
        country: "USA",
        address: "123 Tech Street, San Francisco, CA 94102",
        phone: "+1 (555) 123-4567",
        email: "sf@sofasttech.com"
    },
    {
        city: "London",
        country: "UK",
        address: "456 Innovation Road, London EC1A 1BB",
        phone: "+44 20 1234 5678",
        email: "london@sofasttech.com"
    }
];

export const ContactUs = () => {
    return (
        <main className="pt-[96px] lg:pt-0 relative overflow-x-hidden">
            {/* Hero Section */}
            <PageSection backgroundColor="bg-gradient-to-br from-[#1a1f3a] via-[#252b4a] to-[#1a1f3a]">
                <div className="relative z-10">
                    {/* Animated background */}
                    <motion.div
                        animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.15, 0.25, 0.15]
                        }}
                        transition={{ duration: 8, repeat: Infinity }}
                        className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full blur-3xl z-0"
                    />
                    <motion.div
                        animate={{
                            scale: [1.2, 1, 1.2],
                            opacity: [0.1, 0.2, 0.1]
                        }}
                        transition={{ duration: 10, repeat: Infinity, delay: 1 }}
                        className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-br from-purple-500 to-cyan-600 rounded-full blur-3xl z-0"
                    />

                    <div className="max-w-5xl mx-auto text-center relative z-10">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="inline-block mb-6"
                        >
                            <div className="px-6 py-2 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full border border-cyan-500/30">
                                <span className="[font-family:'Poppins',Helvetica] text-cyan-400 font-semibold text-sm flex items-center gap-2">
                                    💬 Get In Touch
                                </span>
                            </div>
                        </motion.div>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="[font-family:'Poppins',Helvetica] font-bold text-white text-4xl lg:text-7xl mb-6"
                        >
                            Let's Start a <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Conversation</span>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            className="[font-family:'Poppins',Helvetica] font-normal text-white/80 text-lg lg:text-xl max-w-3xl mx-auto"
                        >
                            Have a project in mind? We'd love to hear from you. Send us a message and we'll respond within 24 hours
                        </motion.p>
                    </div>
                </div>
            </PageSection>

            {/* Wave Divider - Hero to White Section */}
            <div className="relative w-full h-24 overflow-hidden bg-white">
                <motion.svg
                    className="absolute top-0 w-full h-24"
                    viewBox="0 0 1440 100"
                    xmlns="http://www.w3.org/2000/svg"
                    preserveAspectRatio="none"
                >
                    <motion.path
                        animate={{
                            d: [
                                "M0,0 L0,50 C240,30 480,70 720,50 C960,30 1200,70 1440,50 L1440,0 Z",
                                "M0,0 L0,30 C240,50 480,10 720,30 C960,50 1200,10 1440,30 L1440,0 Z",
                                "M0,0 L0,50 C240,30 480,70 720,50 C960,30 1200,70 1440,50 L1440,0 Z"
                            ]
                        }}
                        transition={{
                            duration: 8,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        fill="url(#wave-gradient-top)"
                    />
                    <defs>
                        <linearGradient id="wave-gradient-top" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#1a1f3a" />
                            <stop offset="50%" stopColor="#252b4a" />
                            <stop offset="100%" stopColor="#1a1f3a" />
                        </linearGradient>
                    </defs>
                </motion.svg>
                <motion.svg
                    className="absolute top-0 w-full h-24 opacity-60"
                    viewBox="0 0 1440 100"
                    xmlns="http://www.w3.org/2000/svg"
                    preserveAspectRatio="none"
                >
                    <motion.path
                        animate={{
                            d: [
                                "M0,0 L0,30 C240,50 480,10 720,30 C960,50 1200,10 1440,30 L1440,0 Z",
                                "M0,0 L0,50 C240,30 480,70 720,50 C960,30 1200,70 1440,50 L1440,0 Z",
                                "M0,0 L0,30 C240,50 480,10 720,30 C960,50 1200,10 1440,30 L1440,0 Z"
                            ]
                        }}
                        transition={{
                            duration: 10,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: 1
                        }}
                        fill="url(#wave-gradient-cyan-top)"
                    />
                    <defs>
                        <linearGradient id="wave-gradient-cyan-top" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#06b6d4" />
                            <stop offset="50%" stopColor="#0ea5e9" />
                            <stop offset="100%" stopColor="#06b6d4" />
                        </linearGradient>
                    </defs>
                </motion.svg>
            </div>

            {/* Contact Info Cards */}
            <PageSection backgroundColor="bg-white">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto mb-16">
                    {contactInfo.map((info, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -10, scale: 1.02 }}
                            className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 border-2 border-gray-100 hover:border-cyan-200 transition-all shadow-lg hover:shadow-2xl"
                        >
                            <motion.div
                                whileHover={{ rotate: 360, scale: 1.2 }}
                                transition={{ duration: 0.6 }}
                                className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${info.color} flex items-center justify-center mb-6`}
                            >
                                <info.icon className="w-8 h-8 text-white" />
                            </motion.div>

                            <h3 className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-xl mb-4">
                                {info.title}
                            </h3>

                            <div className="space-y-2">
                                {info.details.map((detail, idx) => (
                                    <p key={idx} className="[font-family:'Poppins',Helvetica] font-normal text-gray-600 text-sm">
                                        {detail}
                                    </p>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Contact Form */}
                <div className="max-w-4xl mx-auto mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 lg:p-12 shadow-2xl border-2 border-gray-100"
                    >
                        <div className="text-center mb-10">
                            <motion.h2
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-3xl lg:text-4xl mb-4"
                            >
                                Send Us a Message
                            </motion.h2>
                            <motion.p
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                                className="[font-family:'Poppins',Helvetica] font-normal text-gray-600 text-lg"
                            >
                                Fill out the form below and we'll get back to you within 24 hours
                            </motion.p>
                        </div>

                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <Label className="[font-family:'Poppins',Helvetica] font-semibold text-gray-900 text-base mb-2 block">
                                        First Name *
                                    </Label>
                                    <Input
                                        placeholder="John"
                                        className="bg-white rounded-lg border-2 border-gray-200 [font-family:'Poppins',Helvetica] font-normal text-gray-900 text-base py-6 focus:border-cyan-500 focus:ring-cyan-500"
                                    />
                                </div>

                                <div>
                                    <Label className="[font-family:'Poppins',Helvetica] font-semibold text-gray-900 text-base mb-2 block">
                                        Last Name *
                                    </Label>
                                    <Input
                                        placeholder="Doe"
                                        className="bg-white rounded-lg border-2 border-gray-200 [font-family:'Poppins',Helvetica] font-normal text-gray-900 text-base py-6 focus:border-cyan-500 focus:ring-cyan-500"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <Label className="[font-family:'Poppins',Helvetica] font-semibold text-gray-900 text-base mb-2 block">
                                        Email *
                                    </Label>
                                    <Input
                                        type="email"
                                        placeholder="john@example.com"
                                        className="bg-white rounded-lg border-2 border-gray-200 [font-family:'Poppins',Helvetica] font-normal text-gray-900 text-base py-6 focus:border-cyan-500 focus:ring-cyan-500"
                                    />
                                </div>

                                <div>
                                    <Label className="[font-family:'Poppins',Helvetica] font-semibold text-gray-900 text-base mb-2 block">
                                        Phone Number
                                    </Label>
                                    <Input
                                        placeholder="+1 (555) 123-4567"
                                        className="bg-white rounded-lg border-2 border-gray-200 [font-family:'Poppins',Helvetica] font-normal text-gray-900 text-base py-6 focus:border-cyan-500 focus:ring-cyan-500"
                                    />
                                </div>
                            </div>

                            <div>
                                <Label className="[font-family:'Poppins',Helvetica] font-semibold text-gray-900 text-base mb-2 block">
                                    Company
                                </Label>
                                <Input
                                    placeholder="Your Company Name"
                                    className="bg-white rounded-lg border-2 border-gray-200 [font-family:'Poppins',Helvetica] font-normal text-gray-900 text-base py-6 focus:border-cyan-500 focus:ring-cyan-500"
                                />
                            </div>

                            <div>
                                <Label className="[font-family:'Poppins',Helvetica] font-semibold text-gray-900 text-base mb-2 block">
                                    How can we help you? *
                                </Label>
                                <Textarea
                                    placeholder="Tell us about your project requirements..."
                                    className="bg-white rounded-lg border-2 border-gray-200 [font-family:'Poppins',Helvetica] font-normal text-gray-900 text-base min-h-[150px] focus:border-cyan-500 focus:ring-cyan-500"
                                />
                            </div>

                            <div className="flex items-start gap-3">
                                <Checkbox id="privacy" className="mt-1" />
                                <Label
                                    htmlFor="privacy"
                                    className="[font-family:'Poppins',Helvetica] font-normal text-gray-600 text-sm leading-relaxed"
                                >
                                    By submitting this form, I confirm that I have read and accept the{" "}
                                    <span className="font-semibold text-cyan-600 cursor-pointer hover:underline">Privacy Policy</span>
                                </Label>
                            </div>

                            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                                <Button className="w-full rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 [font-family:'Poppins',Helvetica] font-bold text-white text-lg px-8 py-6 shadow-2xl transition-all">
                                    Send Message
                                    <Send className="ml-2 w-5 h-5" />
                                </Button>
                            </motion.div>
                        </form>
                    </motion.div>
                </div>

                {/* Google Map */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-7xl mx-auto"
                >
                    <div className="text-center mb-12">
                        <motion.h2
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            className="[font-family:'Poppins',Helvetica] font-bold text-gray-900 text-3xl lg:text-5xl mb-4"
                        >
                            Find Us on the Map
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="[font-family:'Poppins',Helvetica] font-normal text-gray-600 text-lg"
                        >
                            Visit our headquarters in Colombo, Sri Lanka
                        </motion.p>
                    </div>
                    <div className="rounded-3xl overflow-hidden shadow-2xl border-2 border-gray-100 h-[500px]">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.798467128639!2d79.84325631477347!3d6.917463294999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae25915555555555%3A0x123456789abcdef!2sWorld%20Trade%20Center%2C%20Colombo!5e0!3m2!1sen!2slk!4v1234567890123!5m2!1sen!2slk"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Sofast Tech Location"
                        ></iframe>
                    </div>
                </motion.div>
            </PageSection>
            {/* Wave Divider */}
            <div className="relative w-full h-24 overflow-hidden">
                <motion.svg
                    className="absolute bottom-0 w-full h-24"
                    viewBox="0 0 1440 100"
                    xmlns="http://www.w3.org/2000/svg"
                    preserveAspectRatio="none"
                >
                    <motion.path
                        animate={{
                            d: [
                                "M0,50 C240,70 480,30 720,50 C960,70 1200,30 1440,50 L1440,100 L0,100 Z",
                                "M0,30 C240,50 480,10 720,30 C960,50 1200,10 1440,30 L1440,100 L0,100 Z",
                                "M0,50 C240,70 480,30 720,50 C960,70 1200,30 1440,50 L1440,100 L0,100 Z"
                            ]
                        }}
                        transition={{
                            duration: 8,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        fill="url(#wave-gradient)"
                    />
                    <defs>
                        <linearGradient id="wave-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#1a1f3a" />
                            <stop offset="50%" stopColor="#252b4a" />
                            <stop offset="100%" stopColor="#1a1f3a" />
                        </linearGradient>
                    </defs>
                </motion.svg>
                <motion.svg
                    className="absolute bottom-0 w-full h-24 opacity-50"
                    viewBox="0 0 1440 100"
                    xmlns="http://www.w3.org/2000/svg"
                    preserveAspectRatio="none"
                >
                    <motion.path
                        animate={{
                            d: [
                                "M0,30 C240,10 480,50 720,30 C960,10 1200,50 1440,30 L1440,100 L0,100 Z",
                                "M0,50 C240,30 480,70 720,50 C960,30 1200,70 1440,50 L1440,100 L0,100 Z",
                                "M0,30 C240,10 480,50 720,30 C960,10 1200,50 1440,30 L1440,100 L0,100 Z"
                            ]
                        }}
                        transition={{
                            duration: 10,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: 1
                        }}
                        fill="url(#wave-gradient-2)"
                    />
                    <defs>
                        <linearGradient id="wave-gradient-2" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#0ea5e9" />
                            <stop offset="50%" stopColor="#06b6d4" />
                            <stop offset="100%" stopColor="#0ea5e9" />
                        </linearGradient>
                    </defs>
                </motion.svg>
            </div>
            {/* Office Locations */}
            <PageSection className="bg-gradient-to-br from-[#1a1f3a] via-[#252b4a] to-[#1a1f3a] py-20">
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-block px-6 py-2 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border-2 border-cyan-500/30 rounded-full mb-6"
                    >
                        <p className="[font-family:'Poppins',Helvetica] font-semibold text-cyan-400 text-base tracking-wide uppercase">
                            🌍 Our Locations
                        </p>
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="[font-family:'Poppins',Helvetica] font-bold text-white text-3xl lg:text-5xl mb-6"
                    >
                        Global Presence
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="[font-family:'Poppins',Helvetica] font-normal text-white/90 text-lg max-w-3xl mx-auto"
                    >
                        Visit us at any of our global locations or reach out online
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
                    {offices.map((office, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -10, scale: 1.02 }}
                            className="bg-gradient-to-br from-gray-900/50 to-gray-800/50 backdrop-blur-lg rounded-2xl p-8 border-2 border-cyan-500/30 hover:border-cyan-400/50 transition-all shadow-xl hover:shadow-2xl hover:shadow-cyan-500/20"
                        >
                            <div className="mb-6">
                                <div className="flex items-center gap-3 mb-3">
                                    <motion.div
                                        whileHover={{ rotate: 360, scale: 1.2 }}
                                        transition={{ duration: 0.6 }}
                                        className="p-3 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg"
                                    >
                                        <Globe className="w-6 h-6 text-white" />
                                    </motion.div>
                                    <h3 className="[font-family:'Poppins',Helvetica] font-bold text-white text-2xl">
                                        {office.city}
                                    </h3>
                                </div>
                                <p className="[font-family:'Poppins',Helvetica] font-normal text-cyan-400 text-lg pl-[60px]">
                                    {office.country}
                                </p>
                            </div>

                            <div className="space-y-4 text-white/90">
                                <div className="flex items-start gap-3">
                                    <MapPin className="w-5 h-5 mt-1 flex-shrink-0 text-cyan-400" />
                                    <p className="[font-family:'Poppins',Helvetica] font-normal text-sm">
                                        {office.address}
                                    </p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Phone className="w-5 h-5 flex-shrink-0 text-cyan-400" />
                                    <p className="[font-family:'Poppins',Helvetica] font-normal text-sm">
                                        {office.phone}
                                    </p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Mail className="w-5 h-5 flex-shrink-0 text-cyan-400" />
                                    <p className="[font-family:'Poppins',Helvetica] font-normal text-sm">
                                        {office.email}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </PageSection>

            {/* Wave Divider - Before Footer */}
            <div className="relative w-full h-24 overflow-hidden bg-gradient-to-br from-[#1a1f3a] via-[#252b4a] to-[#1a1f3a]">
                <motion.svg
                    className="absolute bottom-0 w-full h-24"
                    viewBox="0 0 1440 100"
                    xmlns="http://www.w3.org/2000/svg"
                    preserveAspectRatio="none"
                >
                    <motion.path
                        animate={{
                            d: [
                                "M0,50 C240,70 480,30 720,50 C960,70 1200,30 1440,50 L1440,100 L0,100 Z",
                                "M0,30 C240,50 480,10 720,30 C960,50 1200,10 1440,30 L1440,100 L0,100 Z",
                                "M0,50 C240,70 480,30 720,50 C960,70 1200,30 1440,50 L1440,100 L0,100 Z"
                            ]
                        }}
                        transition={{
                            duration: 8,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        fill="#16205e"
                    />
                </motion.svg>
                <motion.svg
                    className="absolute bottom-0 w-full h-24 opacity-50"
                    viewBox="0 0 1440 100"
                    xmlns="http://www.w3.org/2000/svg"
                    preserveAspectRatio="none"
                >
                    <motion.path
                        animate={{
                            d: [
                                "M0,30 C240,10 480,50 720,30 C960,10 1200,50 1440,30 L1440,100 L0,100 Z",
                                "M0,50 C240,30 480,70 720,50 C960,30 1200,70 1440,50 L1440,100 L0,100 Z",
                                "M0,30 C240,10 480,50 720,30 C960,10 1200,50 1440,30 L1440,100 L0,100 Z"
                            ]
                        }}
                        transition={{
                            duration: 10,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: 1
                        }}
                        fill="url(#wave-gradient-footer)"
                    />
                    <defs>
                        <linearGradient id="wave-gradient-footer" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#0ea5e9" />
                            <stop offset="50%" stopColor="#06b6d4" />
                            <stop offset="100%" stopColor="#0ea5e9" />
                        </linearGradient>
                    </defs>
                </motion.svg>
            </div>
        </main>
    );
};
