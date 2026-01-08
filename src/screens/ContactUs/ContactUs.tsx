import { Hero } from "../../components/shared/Hero";
import { PageSection } from "../../components/shared/PageSection";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Textarea } from "../../components/ui/textarea";
import { Checkbox } from "../../components/ui/checkbox";
import { ArrowRightIcon, Mail, Phone, MapPin, Clock, Send } from "lucide-react";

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
        <main className="pt-[92px]">
            <Hero
                subtitle="Get In Touch"
                title="Let's Start a Conversation"
                description="Have a project in mind? We'd love to hear from you. Send us a message and we'll respond as soon as possible."
            />

            {/* Contact Info Cards */}
            <PageSection backgroundColor="bg-white">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto mb-16">
                    {contactInfo.map((info, index) => (
                        <div
                            key={index}
                            className="group relative bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
                        >
                            <div className="absolute -inset-1 bg-gradient-to-r from-[#ff9900] to-[#f2cb00] rounded-2xl opacity-0 group-hover:opacity-20 blur transition-all duration-500" />

                            <div className="relative">
                                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${info.color} flex items-center justify-center mb-4`}>
                                    <info.icon className="w-7 h-7 text-white" />
                                </div>

                                <h3 className="[font-family:'Poppins',Helvetica] font-bold text-[#16205e] text-xl mb-3">
                                    {info.title}
                                </h3>

                                <div className="space-y-1">
                                    {info.details.map((detail, idx) => (
                                        <p key={idx} className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-sm">
                                            {detail}
                                        </p>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Contact Form */}
                <div className="max-w-4xl mx-auto">
                    <div className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 lg:p-12 shadow-xl border border-gray-100">
                        <div className="text-center mb-10">
                            <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#16205e] text-3xl lg:text-4xl mb-4">
                                Send Us a Message
                            </h2>
                            <p className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-lg">
                                Fill out the form below and we'll get back to you within 24 hours
                            </p>
                        </div>

                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <Label className="[font-family:'Poppins',Helvetica] font-semibold text-[#16205e] text-base mb-2 block">
                                        First Name *
                                    </Label>
                                    <Input
                                        placeholder="John"
                                        className="bg-white rounded-lg border border-gray-300 [font-family:'Poppins',Helvetica] font-normal text-[#16205e] text-base py-6 focus:border-[#ff9900] focus:ring-[#ff9900]"
                                    />
                                </div>

                                <div>
                                    <Label className="[font-family:'Poppins',Helvetica] font-semibold text-[#16205e] text-base mb-2 block">
                                        Last Name *
                                    </Label>
                                    <Input
                                        placeholder="Doe"
                                        className="bg-white rounded-lg border border-gray-300 [font-family:'Poppins',Helvetica] font-normal text-[#16205e] text-base py-6 focus:border-[#ff9900] focus:ring-[#ff9900]"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <Label className="[font-family:'Poppins',Helvetica] font-semibold text-[#16205e] text-base mb-2 block">
                                        Email *
                                    </Label>
                                    <Input
                                        type="email"
                                        placeholder="john@example.com"
                                        className="bg-white rounded-lg border border-gray-300 [font-family:'Poppins',Helvetica] font-normal text-[#16205e] text-base py-6 focus:border-[#ff9900] focus:ring-[#ff9900]"
                                    />
                                </div>

                                <div>
                                    <Label className="[font-family:'Poppins',Helvetica] font-semibold text-[#16205e] text-base mb-2 block">
                                        Phone Number
                                    </Label>
                                    <Input
                                        placeholder="+1 (555) 123-4567"
                                        className="bg-white rounded-lg border border-gray-300 [font-family:'Poppins',Helvetica] font-normal text-[#16205e] text-base py-6 focus:border-[#ff9900] focus:ring-[#ff9900]"
                                    />
                                </div>
                            </div>

                            <div>
                                <Label className="[font-family:'Poppins',Helvetica] font-semibold text-[#16205e] text-base mb-2 block">
                                    Company
                                </Label>
                                <Input
                                    placeholder="Your Company Name"
                                    className="bg-white rounded-lg border border-gray-300 [font-family:'Poppins',Helvetica] font-normal text-[#16205e] text-base py-6 focus:border-[#ff9900] focus:ring-[#ff9900]"
                                />
                            </div>

                            <div>
                                <Label className="[font-family:'Poppins',Helvetica] font-semibold text-[#16205e] text-base mb-2 block">
                                    How can we help you? *
                                </Label>
                                <Textarea
                                    placeholder="Tell us about your project requirements..."
                                    className="bg-white rounded-lg border border-gray-300 [font-family:'Poppins',Helvetica] font-normal text-[#16205e] text-base min-h-[150px] focus:border-[#ff9900] focus:ring-[#ff9900]"
                                />
                            </div>

                            <div className="flex items-start gap-3">
                                <Checkbox id="privacy" className="mt-1" />
                                <Label
                                    htmlFor="privacy"
                                    className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-sm leading-relaxed"
                                >
                                    By submitting this form, I confirm that I have read and accept the{" "}
                                    <span className="font-semibold text-[#ff9900] cursor-pointer hover:underline">Privacy Policy</span>
                                </Label>
                            </div>

                            <Button className="w-full rounded-xl shadow-[0px_8px_30px_rgba(255,153,0,0.3)] bg-gradient-to-r from-[#ff9900] to-[#f2cb00] hover:from-[#f2cb00] hover:to-[#ff9900] [font-family:'Poppins',Helvetica] font-bold text-white text-lg px-8 py-6 transition-all hover:scale-105">
                                Send Message
                                <Send className="ml-2 w-5 h-5" />
                            </Button>
                        </form>
                    </div>
                </div>
            </PageSection>

            {/* Office Locations */}
            <PageSection backgroundColor="bg-gradient-to-br from-[#16205e] to-[#001c83]">
                <div className="text-center mb-16">
                    <p className="[font-family:'Poppins',Helvetica] font-semibold text-[#f2cb00] text-xl tracking-wide mb-4 uppercase">
                        Our Locations
                    </p>
                    <h2 className="[font-family:'Poppins',Helvetica] font-bold text-white text-3xl lg:text-5xl mb-6">
                        Global Presence
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
                    {offices.map((office, index) => (
                        <div
                            key={index}
                            className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300"
                        >
                            <div className="mb-6">
                                <h3 className="[font-family:'Poppins',Helvetica] font-bold text-white text-2xl mb-1">
                                    {office.city}
                                </h3>
                                <p className="[font-family:'Poppins',Helvetica] font-normal text-[#f2cb00] text-lg">
                                    {office.country}
                                </p>
                            </div>

                            <div className="space-y-3 text-white/80">
                                <div className="flex items-start gap-3">
                                    <MapPin className="w-5 h-5 mt-1 flex-shrink-0" />
                                    <p className="[font-family:'Poppins',Helvetica] font-normal text-sm">
                                        {office.address}
                                    </p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Phone className="w-5 h-5 flex-shrink-0" />
                                    <p className="[font-family:'Poppins',Helvetica] font-normal text-sm">
                                        {office.phone}
                                    </p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Mail className="w-5 h-5 flex-shrink-0" />
                                    <p className="[font-family:'Poppins',Helvetica] font-normal text-sm">
                                        {office.email}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </PageSection>
        </main>
    );
};
