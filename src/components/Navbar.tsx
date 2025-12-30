"use client";
import React, { useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "./ui/button";

const navLinks = [
    { label: "How to start", href: "#" },
    { label: "Services", href: "#", hasDropdown: true },
    { label: "Technologies", href: "#", hasDropdown: true },
    { label: "Careers", href: "#" },
    { label: "Contact us", href: "#" },
];

export const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200">
            <div className="flex h-[92px] items-center justify-between px-8 lg:px-16 xl:px-24 2xl:px-32">
                {/* Logo */}
                <div className="flex-shrink-0 cursor-pointer flex items-center gap-2">
                    <span className="text-2xl lg:text-3xl font-bold font-['Poppins'] text-[#16205e]">
                        Sofast<span className="text-[#ff9900]">Tech</span>
                    </span>
                </div>

                {/* Desktop Nav */}
                <div className="hidden xl:flex items-center gap-[40px]">
                    {navLinks.map(link => (
                        <a key={link.label} href={link.href} className="flex items-center gap-1 font-['Poppins'] text-[#16205e] font-normal text-lg hover:text-[#ff9900] transition-colors">
                            {link.label}
                            {link.hasDropdown && (
                                <img src="/keyboard-arrow-down.svg" alt="v" className="w-4 h-4 ml-1" />
                            )}
                        </a>
                    ))}
                </div>

                {/* CTA Button */}
                <div className="hidden xl:block">
                    <Button className="rounded-lg border-2 border-[#16205f] bg-transparent hover:bg-[#16205f] text-[#16205f] hover:text-white font-['Poppins'] font-semibold text-lg px-6 py-3 shadow-[0px_4px_22px_#0000001f] transition-all flex items-center">
                        BUILD A TEAM
                        <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                </div>

                {/* Mobile Toggle */}
                <button className="xl:hidden p-2 text-[#16205e]" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X size={32} /> : <Menu size={32} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="xl:hidden bg-white border-b border-gray-200 overflow-hidden absolute top-[92px] left-0 right-0 shadow-xl"
                    >
                        <div className="flex flex-col p-8 gap-6">
                            {navLinks.map(link => (
                                <a key={link.label} href={link.href} className="text-[#16205e] font-medium text-xl border-b border-gray-50 pb-4 flex justify-between items-center transition-colors hover:text-[#ff9900]">
                                    {link.label}
                                    {link.hasDropdown && <img src="/keyboard-arrow-down.svg" alt="v" className="w-4 h-4 -rotate-90 opacity-50" />}
                                </a>
                            ))}
                            <Button className="w-full mt-4 rounded-lg bg-[#16205f] text-white py-4 font-semibold text-lg flex justify-center items-center shadow-lg">
                                BUILD A TEAM
                                <ArrowRight className="ml-2 w-5 h-5" />
                            </Button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};
