"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";

const companyLinks = [
    { label: "About Us", href: "/about" },
    { label: "Success Stories", href: "/success-stories" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Contact Us", href: "/contact" },
];

const servicesLinks = [
    { label: "Web Development", href: "/services/web-development" },
    { label: "Mobile App Development", href: "/services/mobile-app-development" },
    { label: "Cloud Solutions", href: "/services/cloud-solutions" },
    { label: "Custom Software Development", href: "/services/custom-software" },
];

const howToStartLinks = [
    { label: "You Asked", href: "/how-to-start#you-asked" },
    { label: "We Proceed", href: "/how-to-start#we-proceed" },
    { label: "Negotiate", href: "/how-to-start#negotiate" },
    { label: "You Get", href: "/how-to-start#you-get" },
];

export const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <header className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-8 lg:px-16 xl:px-24 2xl:px-32 h-[92px] bg-white/95 backdrop-blur-md border-b border-gray-200">
                <Link to="/" className="flex-shrink-0 cursor-pointer flex items-center gap-2">
                    <span className="text-2xl lg:text-3xl font-bold font-['Poppins'] text-[#16205e]">
                        Sofast<span className="text-[#ff9900]">Tech</span>
                    </span>
                </Link>

                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg border-2 border-[#16205e] text-[#16205e] hover:bg-[#16205e] hover:text-white transition-colors"
                >
                    {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    <span className="font-semibold">Menu</span>
                </button>
            </header>

            {/* Full Width Dropdown */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                            className="fixed inset-0 bg-black/50 z-40 top-[92px]"
                        />

                        {/* Dropdown Menu */}
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            className="fixed top-[92px] left-0 right-0 z-50 bg-white border-b border-gray-200 shadow-2xl max-h-[calc(100vh-92px)] overflow-y-auto"
                        >
                            <div className="container mx-auto px-8 lg:px-16 xl:px-24 2xl:px-32 py-12">
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                                    {/* Company Section */}
                                    <div>
                                        <h3 className="text-2xl font-bold text-[#16205e] mb-6 uppercase border-b-4 border-[#ff9900] pb-2 inline-block">
                                            Company
                                        </h3>
                                        <ul className="space-y-4 mt-6">
                                            {companyLinks.map((link) => (
                                                <li key={link.label}>
                                                    <Link
                                                        to={link.href}
                                                        onClick={() => setIsOpen(false)}
                                                        className="group relative flex items-center gap-2 text-lg font-semibold text-[#16205e] hover:text-[#ff9900] transition-colors py-2"
                                                    >
                                                        <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-[#ff9900] group-hover:w-full transition-all duration-300"></span>
                                                        {link.label}
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    {/* Services Section */}
                                    <div>
                                        <h3 className="text-2xl font-bold text-[#16205e] mb-6 uppercase border-b-4 border-[#ff9900] pb-2 inline-block">
                                            Services
                                        </h3>
                                        <ul className="space-y-4 mt-6">
                                            {servicesLinks.map((link) => (
                                                <li key={link.label}>
                                                    <Link
                                                        to={link.href}
                                                        onClick={() => setIsOpen(false)}
                                                        className="group relative flex items-center gap-2 text-lg font-semibold text-[#16205e] hover:text-[#ff9900] transition-colors py-2"
                                                    >
                                                        <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-[#ff9900] group-hover:w-full transition-all duration-300"></span>
                                                        {link.label}
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    {/* How to Start Section */}
                                    <div>
                                        <h3 className="text-2xl font-bold text-[#16205e] mb-6 uppercase border-b-4 border-[#ff9900] pb-2 inline-block">
                                            How to Start
                                        </h3>
                                        <ul className="space-y-4 mt-6">
                                            {howToStartLinks.map((link) => (
                                                <li key={link.label}>
                                                    <Link
                                                        to={link.href}
                                                        onClick={() => setIsOpen(false)}
                                                        className="group relative flex items-center gap-2 text-lg font-semibold text-[#16205e] hover:text-[#ff9900] transition-colors py-2"
                                                    >
                                                        <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-[#ff9900] group-hover:w-full transition-all duration-300"></span>
                                                        {link.label}
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
};
