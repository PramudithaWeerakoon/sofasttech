import { MailIcon, MapPinIcon, PhoneIcon } from "lucide-react";
import { Link } from "react-router-dom";

const footerCompany = [
    { label: "About Us", href: "/about" },
    { label: "Success Stories", href: "/success-stories" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Contact Us", href: "/contact" },
];

const footerServices = [
    { label: "Web Development", href: "/services/web-development" },
    { label: "Mobile App Development", href: "/services/mobile-app-development" },
    { label: "Cloud Solutions", href: "/services/cloud-solutions" },
    { label: "Custom Software Development", href: "/services/custom-software" },
];

const footerHowToStart = [
    { label: "You Asked", href: "/how-to-start#you-asked" },
    { label: "We Proceed", href: "/how-to-start#we-proceed" },
    { label: "Negotiate", href: "/how-to-start#negotiate" },
    { label: "You Get", href: "/how-to-start#you-get" },
];

const socialIcons = [
    { src: "/linkedin.svg", alt: "LinkedIn" },
    { src: "/facebook.svg", alt: "Facebook" },
    { src: "/instagram.svg", alt: "Instagram" },
    { src: "/twitter.svg", alt: "Twitter" },
    { src: "/youtube.svg", alt: "YouTube" },
];

export const Footer = (): JSX.Element => {
    return (
        <footer className="border-t border-gray-200 py-12">
            <div className="px-8 lg:px-16 xl:px-24 2xl:px-32">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-16 mb-12">
                    <div>
                        <img
                            className="w-[197px] h-[83px] object-cover mb-8"
                            alt="Logo"
                            src="/logo-2.png"
                        />

                        <p className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e] text-lg tracking-[0] leading-[normal] mb-8">
                            Expertly trained, battle-tested, elite software developers on
                            demand
                        </p>

                        <div className="space-y-4 mb-8">
                            <div className="flex items-center gap-3">
                                <PhoneIcon className="w-6 h-6 text-[#16205e]" />
                                <p className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e] text-lg tracking-[0] leading-[normal]">
                                    +94 713249222
                                </p>
                            </div>

                            <div className="flex items-center gap-3">
                                <MailIcon className="w-6 h-6 text-[#16205e]" />
                                <p className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e] text-lg tracking-[0] leading-[normal]">
                                    hello@sofasttech.com
                                </p>
                            </div>

                            <div className="flex items-start gap-3">
                                <MapPinIcon className="w-6 h-6 text-[#16205e] mt-1" />
                                <p className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e] text-lg tracking-[0] leading-[normal]">
                                    Sofast Tech Solutions
                                    <br />
                                    Level 35
                                    <br />
                                    World Trade Center
                                    <br />
                                    Colombo 01
                                </p>
                            </div>
                        </div>

                        <div>
                            <p className="[font-family:'Poppins',Helvetica] font-semibold text-[#16205e] text-lg tracking-[0] leading-[normal] mb-4">
                                Follow us
                            </p>
                            <div className="flex items-center gap-4">
                                {socialIcons.map((icon, index) => (
                                    <a
                                        key={index}
                                        href="#"
                                        className="hover:opacity-70 transition-opacity"
                                    >
                                        <img
                                            className="w-[30px] h-[30px]"
                                            alt={icon.alt}
                                            src={icon.src}
                                        />
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div>
                        <h3 className="[font-family:'Poppins',Helvetica] font-semibold text-default text-[22px] tracking-[0] leading-[normal] mb-6">
                            Company
                        </h3>
                        <nav className="space-y-4">
                            {footerCompany.map((link, index) => (
                                <Link
                                    key={index}
                                    to={link.href}
                                    className="block [font-family:'Poppins',Helvetica] font-normal text-[#16205e] text-lg tracking-[0] leading-[normal] hover:text-[#ff9900] transition-colors"
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </nav>
                    </div>

                    <div>
                        <h3 className="[font-family:'Poppins',Helvetica] font-semibold text-[#16205e] text-[22px] tracking-[0] leading-[normal] mb-6">
                            Services
                        </h3>
                        <nav className="space-y-4">
                            {footerServices.map((link, index) => (
                                <Link
                                    key={index}
                                    to={link.href}
                                    className="block [font-family:'Poppins',Helvetica] font-normal text-[#16205e] text-lg tracking-[0] leading-[normal] hover:text-[#ff9900] transition-colors"
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </nav>
                    </div>

                    <div>
                        <h3 className="[font-family:'Poppins',Helvetica] font-semibold text-[#16205e] text-[22px] tracking-[0] leading-[normal] mb-6">
                            How to Start
                        </h3>
                        <nav className="space-y-4">
                            {footerHowToStart.map((link, index) => (
                                <Link
                                    key={index}
                                    to={link.href}
                                    className="block [font-family:'Poppins',Helvetica] font-normal text-[#16205e] text-lg tracking-[0] leading-[normal] hover:text-[#ff9900] transition-colors"
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </nav>
                    </div>
                </div>

                <div className="border-t border-gray-200 pt-6">
                    <p className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e] text-lg tracking-[0] leading-[normal]">
                        © 2024 Sofast Tech
                    </p>
                </div>
            </div>
        </footer>
    );
};
