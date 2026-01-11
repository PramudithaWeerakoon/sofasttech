"use client";
import { useState } from "react";
import { Menu, X, ChevronDown, Search, ShoppingCart, Phone, Mail, Clock, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";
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
    const [openDropdown, setOpenDropdown] = useState<string | null>(null);

    return (
        <>
            {/* Top Bar */}
            <div className="hidden lg:block bg-[#1a1f3a] text-white py-2">
                <div className="px-8 lg:px-16 xl:px-24 2xl:px-32 flex items-center justify-between">
                    {/* Left - Contact Info */}
                    <div className="flex items-center gap-6 text-sm">
                        <div className="flex items-center gap-2">
                            <Mail className="w-4 h-4" />
                            <span>info@sofasttech.com</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4" />
                            <span>Mon - Sat: 8.00 am - 7.00 pm</span>
                        </div>
                    </div>
                    
                    {/* Right - Social & CTA */}
                    <div className="flex items-center gap-4">
                        <span className="text-sm">We are creative, ambitious and ready for challenges!</span>
                        <a href="#" className="text-[#00d4ff] hover:text-white transition-colors text-sm font-semibold">
                            Hire Us
                        </a>
                        <div className="flex items-center gap-3 ml-4 border-l border-white/20 pl-4">
                            <a href="#" className="hover:text-[#00d4ff] transition-colors">
                                <Facebook className="w-4 h-4" />
                            </a>
                            <a href="#" className="hover:text-[#00d4ff] transition-colors">
                                <Twitter className="w-4 h-4" />
                            </a>
                            <a href="#" className="hover:text-[#00d4ff] transition-colors">
                                <Linkedin className="w-4 h-4" />
                            </a>
                            <a href="#" className="hover:text-[#00d4ff] transition-colors">
                                <Instagram className="w-4 h-4" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Header */}
            <header className="fixed top-0 left-0 right-0 z-[100] bg-[#1a1f3a] lg:relative lg:z-[100]">
                <div className="px-8 lg:px-16 xl:px-24 2xl:px-32 h-[92px] lg:h-[80px] flex items-center justify-between">
                    {/* Logo */}
                    <Link to="/" className="flex-shrink-0 cursor-pointer flex items-center gap-2">
                        <div className="flex items-center gap-2">
                            <div className="w-10 h-10 bg-gradient-to-br from-[#00b4d8] to-[#00d4ff] rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-xl">e</span>
                            </div>
                            <span className="text-2xl font-bold font-['Poppins'] text-white">
                                SoFast Tech
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-6 lg:gap-8">
                        <Link to="/" className="text-white hover:text-[#00d4ff] font-medium transition-colors relative group">
                            Home
                            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#00d4ff] group-hover:w-full transition-all duration-300"></span>
                        </Link>
                        
                        <div className="relative group">
                            <button className="text-white hover:text-[#00d4ff] font-medium transition-colors flex items-center gap-1">
                                Company <ChevronDown className="w-4 h-4" />
                            </button>
                            <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-[9999]">  
                                <div className="py-2">
                                    {companyLinks.map((link) => (
                                        <Link
                                            key={link.label}
                                            to={link.href}
                                            className="block px-6 py-3 text-[#1a1f3a] hover:bg-[#00d4ff]/10 hover:text-[#00d4ff] transition-colors"
                                        >
                                            {link.label}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="relative group">
                            <button className="text-white hover:text-[#00d4ff] font-medium transition-colors flex items-center gap-1">
                                Services <ChevronDown className="w-4 h-4" />
                            </button>
                            <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-[9999]">
                                <div className="py-2">
                                    {servicesLinks.map((link) => (
                                        <Link
                                            key={link.label}
                                            to={link.href}
                                            className="block px-6 py-3 text-[#1a1f3a] hover:bg-[#00d4ff]/10 hover:text-[#00d4ff] transition-colors"
                                        >
                                            {link.label}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <Link to="/projects" className="text-white hover:text-[#00d4ff] font-medium transition-colors relative group">
                            Projects
                            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#00d4ff] group-hover:w-full transition-all duration-300"></span>
                        </Link>

                        <Link to="/blog" className="text-white hover:text-[#00d4ff] font-medium transition-colors relative group">
                            Blog
                            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#00d4ff] group-hover:w-full transition-all duration-300"></span>
                        </Link>

                        <Link to="/contact" className="text-white hover:text-[#00d4ff] font-medium transition-colors relative group">
                            Contacts
                            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#00d4ff] group-hover:w-full transition-all duration-300"></span>
                        </Link>
                    </nav>

                    {/* Right Side - Cart, Search, Phone, CTA */}
                    <div className="hidden md:flex items-center gap-4 lg:gap-6">
                        <button className="relative text-white hover:text-[#00d4ff] transition-colors">
                            <ShoppingCart className="w-5 h-5" />
                            <span className="absolute -top-2 -right-2 w-5 h-5 bg-[#00d4ff] rounded-full flex items-center justify-center text-xs font-bold">
                                0
                            </span>
                        </button>
                        
                        <button className="text-white hover:text-[#00d4ff] transition-colors">
                            <Search className="w-5 h-5" />
                        </button>

                        <div className="h-8 w-px bg-white/20"></div>

                        <div className="flex flex-col">
                            <span className="text-white/60 text-xs">Have Any Questions?</span>
                            <a href="tel:+18004564923" className="text-white font-semibold hover:text-[#00d4ff] transition-colors">
                                +1-800-456-4923
                            </a>
                        </div>

                        <button className="bg-[#00d4ff] hover:bg-[#00b4d8] text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl">
                            FREE QUOTE
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#00d4ff] text-white hover:bg-[#00b4d8] transition-all duration-300 shadow-lg relative z-[250]"
                    >
                        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        <span className="font-semibold">MENU</span>
                    </button>
                </div>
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
                            className="fixed inset-0 bg-black/50 z-[150] top-[92px]"
                        />

                        {/* Dropdown Menu */}
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            className="fixed top-[92px] left-0 right-0 z-[200] bg-white border-b border-gray-200 shadow-2xl max-h-[calc(100vh-92px)] overflow-y-auto"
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
