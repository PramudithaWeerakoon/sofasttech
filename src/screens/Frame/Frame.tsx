import {
  ArrowRightIcon,
  ChevronRightIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "lucide-react";
import React from "react";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Checkbox } from "../../components/ui/checkbox";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Textarea } from "../../components/ui/textarea";

const navigationItems = [
  { label: "How to start", href: "#" },
  { label: "Services", href: "#" },
  { label: "Technologies", href: "#" },
  { label: "Careers", href: "#" },
];

const featureCards = [
  {
    icon: "/cube-1.png",
    title: "Architect your Solution",
    description:
      "Our team in on your operational, technological, and strategic challenges through an in-depth understanding of your business. We design a strategic roadmap to guide your result-oriented goals.",
  },
  {
    icon: "/software-application-1.png",
    title: "Engineer your Solution",
    description:
      "We promptly put together your nearshore engineering dream team to fulfill your specific requirements. We create the most elegant solution for your difficulties by combining our deep tech expertise, Top 1% Tech Talent, and industry-specific experience.",
  },
  {
    icon: "/technical-support-1.png",
    title: "ReEngineer your Business Process",
    description:
      "Bolster by our team, your digital transformation swiftly gains speed and evolves into a digital acceleration. This process places the foundation for a more efficient and strong business that can meet demands at scale.",
  },
];

const processSteps = [
  { number: "01", title: "YOU ASK", icon: "/group-1.png" },
  { number: "02", title: "WE PROCEED", icon: "/group.png" },
  { number: "03", title: "Negotiate", icon: "/handshake-3.png" },
  { number: "04", title: "YOU GET", icon: "/medal-3.png" },
];

const serviceCards = [
  {
    icon: "/link-1.png",
    title: "Dedicated Teams",
    description: "Find your next team member",
    bgColor: "bg-yellow-light",
  },
  {
    icon: "/management-1.png",
    title: "Staff Augmentation",
    description: "Build a distributed development team",
    bgColor: "bg-yellow-light",
  },
  {
    icon: "/outsourcing-1.png",
    title: "Software Outsourcing",
    description: "End-to-End Software Development Outsourcing Solutions",
    bgColor: "bg-yellow-light",
  },
  {
    icon: "/shield-1.png",
    title: "Remote Office",
    description:
      "Open your own remote development center and grow your business",
    bgColor: "bg-yellow",
  },
];

const staffRoles = [
  { icon: "/frontend-2.png", title: "Frontend Engineers" },
  { icon: "/angular-solidblack.png", title: "Angular Developers" },
  {
    icon: "/chip-2.png",
    title: "AI and ML Engineers\nDeep Lerning/Machine Vision/NLP",
  },
  { icon: "/security-2.png", title: "Application Security Engineers" },
  { icon: "/software-application-1.png", title: "Fullstack Engineers" },
  { icon: "/technical-support-1.png", title: "DevOps + DevSecOps Engineers" },
  { icon: "/data-science-2.png", title: "Data Scientist / Data Engineers" },
  { icon: "/phone-3.png", title: "IOS and Android Developers" },
  { icon: "/uiux-2.png", title: "UI/UX Engineers" },
  { icon: "/php.png", title: "PHP Developers" },
  { icon: "/scrum-2.png", title: "Project Managers" },
  { icon: "/networking-2.png", title: "Solution Architects" },
  { icon: "/quality-2.png", title: "QA Engineers" },
  { icon: "/wordpress-logo.png", title: "Wordpress CMS Developers" },
  { icon: "/analysis-2.png", title: "Business Analyst" },
  { icon: "/team-leader-2.png", title: "Tech Leads / Team Leads" },
  { icon: "/phone-3.png", title: "Mobile App Developers" },
  { icon: "/padlock-1.png", title: "Information Scurity\nEngineers" },
  { icon: "/go-logo-black-1.png", title: "Golang Dev" },
  { icon: "/idea-1.png", title: "Product Designer" },
  { icon: "/database-1.png", title: "Database admin" },
];

const technologies = [
  { src: "/react-logo-wordmark-1.png", alt: "React" },
  { src: "/angular-logo-icon-png-svg-1.png", alt: "Angular" },
  { src: "/image-3.png", alt: "Technology" },
  { src: "/image-4.png", alt: "Technology" },
];

const clientLogos = [
  { text: "Logo" },
  { text: "Logo" },
  { text: "Logo" },
  { text: "Logo" },
];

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

export const Frame = (): JSX.Element => {
  return (
    <div className="bg-white overflow-hidden w-full relative">
      <header className="fixed top-0 left-0 right-0 bg-white z-50 border-b border-gray-200">
        <div className="flex items-center justify-between px-8 lg:px-16 xl:px-24 2xl:px-32 py-4">
          <img
            className="w-[197px] h-[83px] object-cover"
            alt="Logo"
            src="/logo-2.png"
          />

          <nav className="flex items-center gap-[52px]">
            {navigationItems.map((item, index) => (
              <a
                key={index}
                href={item.href}
                className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e] text-lg tracking-[0] leading-[normal] hover:text-[#ff9900] transition-colors"
              >
                {item.label}
                {(item.label === "Services" ||
                  item.label === "Technologies") && (
                  <img
                    className="inline-block ml-2 w-6 h-6"
                    alt="Dropdown"
                    src="/keyboard-arrow-down.svg"
                  />
                )}
              </a>
            ))}
            <a
              href="#"
              className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e] text-lg tracking-[0] leading-[normal] hover:text-[#ff9900] transition-colors"
            >
              Contact us
            </a>
          </nav>

          <Button className="rounded-lg border-2 border-solid border-[#16205f] shadow-[0px_4px_22px_#0000001f] bg-transparent hover:bg-[#16205f] text-dark hover:text-white [font-family:'Poppins',Helvetica] font-semibold text-lg px-6 py-3">
            BUILD A TEAM
            <ArrowRightIcon className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </header>

      <main className="pt-[92px]">
        <section className="relative flex flex-col lg:flex-row items-center justify-between px-8 lg:px-16 xl:px-24 2xl:px-32 py-16 lg:py-24 gap-8">
          <div className="w-full lg:w-[650px] xl:w-[730px] bg-white rounded-[0px_100px_0px_0px] py-[51px]">
            <h1 className="[font-family:'Poppins',Helvetica] font-semibold text-[#16205e] text-4xl lg:text-5xl xl:text-[64px] tracking-[0] leading-tight lg:leading-[78px] mb-8">
              Building dev team, <br />
              Quickly and Affordably
            </h1>

            <p className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e] text-2xl tracking-[0] leading-[normal] mb-[73px] max-w-[615px]">
              We specialize in helping you build a team of expert developers,
              testers, and leaders. We are setup to deliver long term solutions,
              or scale to different needs quickly.
            </p>

            <Button className="rounded-lg shadow-[0px_4px_22px_#0000001f] bg-[linear-gradient(90deg,rgba(255,153,0,1)_0%,rgba(242,203,0,1)_100%)] hover:opacity-90 [font-family:'Poppins',Helvetica] font-semibold text-white text-base px-6 py-4">
              Build a team
              <ArrowRightIcon className="ml-2 w-5 h-5" />
            </Button>
          </div>

          <img
            className="w-full lg:w-[550px] xl:w-[700px] 2xl:w-[800px] h-auto"
            alt="Team collaboration"
            src="/rectangle-26.png"
          />
        </section>

        <section className="px-8 lg:px-16 xl:px-24 2xl:px-32 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-[58px]">
            {featureCards.map((card, index) => (
              <div key={index} className="flex flex-col">
                <div className="w-20 h-20 bg-yellow-light rounded-xl mb-12 relative">
                  <img
                    className="w-[70px] h-[70px] object-cover absolute top-1 left-1"
                    alt={card.title}
                    src={card.icon}
                  />
                </div>

                <h3 className="[font-family:'Poppins',Helvetica] font-semibold text-[#16205e] text-[28px] tracking-[0] leading-9 mb-12">
                  {card.title}
                </h3>

                <p className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e] text-lg tracking-[0] leading-[normal]">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="shadow-shadow bg-[linear-gradient(90deg,rgba(255,153,0,1)_0%,rgba(242,203,0,1)_100%)] py-[76px]">
          <div className="text-center mb-[56px]">
            <p className="[font-family:'Poppins',Helvetica] font-semibold text-white text-[22px] tracking-[0] leading-[normal] mb-4">
              How to Start
            </p>
            <h2 className="[font-family:'Poppins',Helvetica] font-semibold text-[#16205f] text-[46px] text-center tracking-[0] leading-[58px] mb-6">
              Easy Process
            </h2>
            <p className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e] text-lg text-center tracking-[0] leading-[normal] max-w-[453px] mx-auto">
              We specialize in helping you build a team of expert developers,
              testers, and leaders.
            </p>
          </div>

          <div className="flex flex-wrap items-start justify-center gap-8 lg:gap-[54px] px-8 lg:px-16 xl:px-24 2xl:px-32">
            {processSteps.map((step, index) => (
              <div key={index} className="flex flex-col items-center">
                <img
                  className="w-[125px] h-[123px] mb-6"
                  alt={step.title}
                  src={step.icon}
                />
                <p className="[font-family:'Poppins',Helvetica] font-semibold text-[#16205f] text-[46px] tracking-[0] leading-[58px] mb-2">
                  {step.number}
                </p>
                <p className="[font-family:'Poppins',Helvetica] font-semibold text-[#16205f] text-[28px] tracking-[0] leading-9 whitespace-nowrap">
                  {step.title}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="px-8 lg:px-16 xl:px-24 2xl:px-32 py-16 lg:py-24">
          <div className="mb-[59px]">
            <p className="[font-family:'Poppins',Helvetica] font-semibold text-[#16205e] text-[22px] tracking-[0] leading-[normal] mb-4">
              Expertise
            </p>
            <h2 className="[font-family:'Poppins',Helvetica] font-semibold text-[#16205e] text-3xl lg:text-[46px] tracking-[0] leading-tight lg:leading-[58px] mb-8">
              Hire Permanent and Remote Developers
            </h2>
            <p className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e] text-lg tracking-[0] leading-[normal] max-w-[486px]">
              From full-time remote engineering teams to hourly contractors,
              work with remote devs as needed
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[26px]">
            {serviceCards.map((card, index) => (
              <div key={index} className="flex flex-col">
                <div
                  className={`w-[84px] h-[84px] ${card.bgColor} rounded-xl mb-[23px] relative`}
                >
                  <img
                    className="w-[74px] h-[74px] object-cover absolute top-1 left-1"
                    alt={card.title}
                    src={card.icon}
                  />
                </div>

                <h3 className="[font-family:'Poppins',Helvetica] font-semibold text-[#16205e] text-[28px] tracking-[0] leading-9 mb-12">
                  {card.title}
                </h3>

                <p className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e] text-lg tracking-[0] leading-[normal]">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-[#f8f8f8] py-16 lg:py-24">
          <div className="px-8 lg:px-16 xl:px-24 2xl:px-32">
            <div className="mb-[59px]">
              <p className="[font-family:'Poppins',Helvetica] font-semibold text-[#001c83] text-[22px] tracking-[0] leading-[normal] mb-4">
                Specialized
              </p>
              <h2 className="[font-family:'Poppins',Helvetica] font-semibold text-[#001c83] text-3xl lg:text-[46px] tracking-[0] leading-tight lg:leading-[58px]">
                Specialized Staff We Provide
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-[26px]">
              {staffRoles.map((role, index) => (
                <Card
                  key={index}
                  className="bg-white rounded-xl shadow-shadow border-0 overflow-hidden"
                >
                  <CardContent className="p-0 flex items-center h-[93px]">
                    <div className="w-[13px] h-full bg-yellow-light rounded-[12px_0px_0px_12px]" />
                    <img
                      className="w-[58px] h-[58px] object-cover mx-4"
                      alt={role.title}
                      src={role.icon}
                    />
                    <p className="[font-family:'Poppins',Helvetica] font-semibold text-[#16205e] text-lg tracking-[0] leading-[normal] pr-4 whitespace-pre-line">
                      {role.title}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-24">
          <div className="text-center mb-16">
            <p className="[font-family:'Poppins',Helvetica] font-semibold text-[#16205e] text-[22px] tracking-[0] leading-[normal] mb-4">
              Specialized
            </p>
            <h2 className="[font-family:'Poppins',Helvetica] font-semibold text-[#16205e] text-3xl lg:text-[46px] text-center tracking-[0] leading-tight lg:leading-[58px]">
              Technologies
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-16 px-8 lg:px-16 xl:px-24 2xl:px-32">
            {technologies.map((tech, index) => (
              <img
                key={index}
                className="h-[81px] object-cover"
                alt={tech.alt}
                src={tech.src}
              />
            ))}
            <Button variant="ghost" size="icon" className="w-[70px] h-[70px]">
              <ChevronRightIcon className="w-[70px] h-[70px]" />
            </Button>
          </div>
        </section>

        <section className="bg-[#f7f7f7] py-16 lg:py-24">
          <div className="text-center mb-16">
            <p className="[font-family:'Poppins',Helvetica] font-semibold text-[#16205e] text-[22px] tracking-[0] leading-[normal] mb-4">
              Clients
            </p>
            <h2 className="[font-family:'Poppins',Helvetica] font-semibold text-[#16205e] text-3xl lg:text-[46px] text-center tracking-[0] leading-tight lg:leading-[58px]">
              Amazing clients who trust us
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-16 px-8 lg:px-16 xl:px-24 2xl:px-32">
            {clientLogos.map((logo, index) => (
              <div key={index} className="relative">
                <div className="w-[35px] h-[66px] bg-[#c4c4c4]" />
                <div className="absolute top-[36px] left-[42px] w-[35px] h-[30px] bg-[#c4c4c4]" />
                <p className="absolute top-[18px] left-0 w-[77px] [font-family:'Lobster',Helvetica] font-normal text-[#8a8a8a] text-[34px] text-center tracking-[0] leading-[58px] whitespace-nowrap">
                  {logo.text}
                </p>
              </div>
            ))}
            <Button variant="ghost" size="icon" className="w-[70px] h-[70px]">
              <ChevronRightIcon className="w-[70px] h-[70px]" />
            </Button>
          </div>
        </section>

        <section className="py-16 lg:py-24">
          <div className="px-8 lg:px-16 xl:px-24 2xl:px-32">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center max-w-7xl mx-auto">
              <div className="order-2 lg:order-1">
                <img
                  className="w-full h-auto rounded-[0px_100px_0px_0px]"
                  alt="Background"
                  src="/rectangle-34.png"
                />
              </div>

              <div className="order-1 lg:order-2 bg-white rounded-[100px_0px_0px_0px] p-8 lg:p-12 shadow-lg">
                <h2 className="[font-family:'Poppins',Helvetica] font-semibold text-[#16205e] text-3xl lg:text-4xl xl:text-[46px] tracking-[0] leading-tight lg:leading-[58px] mb-12">
                  Connect With Your Next Great Hire Today!
                </h2>

                <form className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label className="[font-family:'Poppins',Helvetica] font-semibold text-black text-base tracking-[0] leading-[normal] mb-2 block">
                        Company
                      </Label>
                      <Input
                        placeholder="Placeholder"
                        className="bg-whitedefault rounded-lg border border-solid border-[#c4dfff] [font-family:'Poppins',Helvetica] font-normal text-blacklight text-sm"
                      />
                    </div>

                    <div>
                      <Label className="[font-family:'Poppins',Helvetica] font-semibold text-black text-base tracking-[0] leading-[normal] mb-2 block">
                        Your Name
                      </Label>
                      <Input
                        placeholder="Placeholder"
                        className="bg-whitedefault rounded-lg border border-solid border-[#c4dfff] [font-family:'Poppins',Helvetica] font-normal text-blacklight text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label className="[font-family:'Poppins',Helvetica] font-semibold text-black text-base tracking-[0] leading-[normal] mb-2 block">
                        Phone Number
                      </Label>
                      <Input
                        placeholder="Placeholder"
                        className="bg-whitedefault rounded-lg border border-solid border-[#c4dfff] [font-family:'Poppins',Helvetica] font-normal text-blacklight text-sm"
                      />
                    </div>

                    <div>
                      <Label className="[font-family:'Poppins',Helvetica] font-semibold text-black text-base tracking-[0] leading-[normal] mb-2 block">
                        Email
                      </Label>
                      <Input
                        placeholder="Placeholder"
                        className="bg-whitedefault rounded-lg border border-solid border-[#c4dfff] [font-family:'Poppins',Helvetica] font-normal text-blacklight text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <Label className="[font-family:'Poppins',Helvetica] font-semibold text-black text-base tracking-[0] leading-[normal] mb-2 block">
                      Project Detail
                    </Label>
                    <Textarea
                      placeholder="Placeholder"
                      className="bg-whitedefault rounded-lg border border-solid border-[#c4dfff] [font-family:'Poppins',Helvetica] font-normal text-blacklight text-sm min-h-[77px]"
                    />
                  </div>

                  <div className="flex items-start gap-3">
                    <Checkbox id="privacy" className="mt-1" />
                    <Label
                      htmlFor="privacy"
                      className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e] text-base tracking-[0] leading-4"
                    >
                      By sending this form I confirm that I have read and accept the{" "}
                      <span className="font-semibold">Privacy Policy</span>
                    </Label>
                  </div>

                  <Button className="rounded-lg shadow-[0px_4px_22px_#0000001f] bg-[linear-gradient(90deg,rgba(237,121,1,1)_0%,rgba(252,184,31,1)_100%)] hover:opacity-90 [font-family:'Poppins',Helvetica] font-semibold text-white text-base px-6 py-4 w-full md:w-[310px]">
                    GET CONSULTATION
                    <ArrowRightIcon className="ml-2 w-5 h-5" />
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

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
    </div>
  );
};
