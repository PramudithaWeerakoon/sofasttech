import { MailIcon, MapPinIcon, PhoneIcon } from "lucide-react";

const footerCompany = [
    { label: "About Us", href: "#" },
    { label: "Success Stories", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Terms & Conditions", href: "#" },
    { label: "Contact Us", href: "#" },
];

const footerServices = [
    { label: "Hire Permanent Staff", href: "#" },
    { label: "Staff Augmentation", href: "#" },
    { label: "Software Outsourcing", href: "#" },
    { label: "Build Remote Office", href: "#" },
];

const footerHowToStart = [
    { label: "You Asked", href: "#" },
    { label: "We Proceed", href: "#" },
    { label: "Negotiate", href: "#" },
    { label: "You Get", href: "#" },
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
                                    hello@courtney.lk
                                </p>
                            </div>

                            <div className="flex items-start gap-3">
                                <MapPinIcon className="w-6 h-6 text-[#16205e] mt-1" />
                                <p className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e] text-lg tracking-[0] leading-[normal]">
                                    Courtney Lanka (Private) Limited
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
                                <a
                                    key={index}
                                    href={link.href}
                                    className="block [font-family:'Poppins',Helvetica] font-normal text-[#16205e] text-lg tracking-[0] leading-[normal] hover:text-[#ff9900] transition-colors"
                                >
                                    {link.label}
                                </a>
                            ))}
                        </nav>
                    </div>

                    <div>
                        <h3 className="[font-family:'Poppins',Helvetica] font-semibold text-[#16205e] text-[22px] tracking-[0] leading-[normal] mb-6">
                            Services
                        </h3>
                        <nav className="space-y-4">
                            {footerServices.map((link, index) => (
                                <a
                                    key={index}
                                    href={link.href}
                                    className="block [font-family:'Poppins',Helvetica] font-normal text-[#16205e] text-lg tracking-[0] leading-[normal] hover:text-[#ff9900] transition-colors"
                                >
                                    {link.label}
                                </a>
                            ))}
                        </nav>
                    </div>

                    <div>
                        <h3 className="[font-family:'Poppins',Helvetica] font-semibold text-[#16205e] text-[22px] tracking-[0] leading-[normal] mb-6">
                            How to Start
                        </h3>
                        <nav className="space-y-4">
                            {footerHowToStart.map((link, index) => (
                                <a
                                    key={index}
                                    href={link.href}
                                    className="block [font-family:'Poppins',Helvetica] font-normal text-[#16205e] text-lg tracking-[0] leading-[normal] hover:text-[#ff9900] transition-colors"
                                >
                                    {link.label}
                                </a>
                            ))}
                        </nav>
                    </div>
                </div>

                <div className="border-t border-gray-200 pt-6">
                    <p className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e] text-lg tracking-[0] leading-[normal]">
                        © 2022 courtney
                    </p>
                </div>
            </div>
        </footer>
    );
};
