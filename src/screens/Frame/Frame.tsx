import { ArrowRightIcon, ChevronRightIcon } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Checkbox } from "../../components/ui/checkbox";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Textarea } from "../../components/ui/textarea";
import { Footer, CodeBlockDemo, WorldMapDemo, GeminiEffectDemo } from "../../components";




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

        <GeminiEffectDemo />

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

        <section className="px-8 lg:px-16 xl:px-24 2xl:px-32 py-16 lg:py-24">
          <div className="text-center mb-12">
            <p className="[font-family:'Poppins',Helvetica] font-semibold text-[#16205e] text-[22px] tracking-[0] leading-[normal] mb-4">
              Code Quality
            </p>
            <h2 className="[font-family:'Poppins',Helvetica] font-semibold text-[#16205e] text-3xl lg:text-[46px] tracking-[0] leading-tight lg:leading-[58px] mb-8">
              Clean Code Examples
            </h2>
            <p className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e] text-lg tracking-[0] leading-[normal] max-w-[600px] mx-auto mb-12">
              Our developers write clean, maintainable code following industry best practices
            </p>
          </div>

          <CodeBlockDemo />
        </section>

        <WorldMapDemo />

        <section className="relative py-20 lg:py-28 bg-gradient-to-br from-[#001c83] via-[#16205e] to-[#001c83] overflow-hidden">
          {/* Animated background elements */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-10 left-10 w-72 h-72 bg-[#ff9900] rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#f2cb00] rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-r from-[#ff9900]/30 to-[#f2cb00]/30 rounded-full blur-3xl" />
          </div>

          {/* Decorative grid pattern */}
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '50px 50px' }} />

          <div className="relative z-10 px-8 lg:px-16 xl:px-24 2xl:px-32">
            {/* Section Header */}
            <div className="text-center mb-20">
              <div className="inline-flex items-center gap-3 mb-6 px-8 py-3 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
                <div className="w-2 h-2 rounded-full bg-[#f2cb00] animate-ping" />
                <p className="[font-family:'Poppins',Helvetica] font-bold text-[#f2cb00] text-[20px] tracking-widest uppercase">
                  How to Start
                </p>
                <div className="w-2 h-2 rounded-full bg-[#f2cb00] animate-ping" style={{ animationDelay: '0.5s' }} />
              </div>
              <h2 className="[font-family:'Poppins',Helvetica] font-bold text-white text-5xl lg:text-[56px] tracking-tight leading-tight mb-6">
                Easy Process
              </h2>
              <p className="[font-family:'Poppins',Helvetica] font-normal text-white/80 text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed">
                We specialize in helping you build a team of expert developers, testers, and leaders through our streamlined 4-step process.
              </p>
            </div>

            {/* Process Steps - Timeline Style */}
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 relative">
                {/* Connection line for desktop */}
                <div className="hidden lg:block absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/30 to-transparent" style={{ top: '80px' }} />

                {processSteps.map((step, index) => (
                  <div
                    key={index}
                    className="group relative"
                  >
                    {/* Connector arrow (desktop only) */}
                    {index < processSteps.length - 1 && (
                      <div className="hidden lg:block absolute top-[80px] -right-3 z-10">
                        <ChevronRightIcon className="w-6 h-6 text-[#f2cb00] animate-pulse" />
                      </div>
                    )}

                    {/* Step Card */}
                    <div className="relative bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 transition-all duration-500 hover:bg-white/20 hover:border-[#f2cb00]/50 hover:scale-105 hover:-translate-y-2 shadow-xl hover:shadow-2xl">
                      {/* Step number badge */}
                      <div className="absolute -top-5 -right-5 w-14 h-14 bg-gradient-to-br from-[#ff9900] to-[#f2cb00] rounded-2xl flex items-center justify-center shadow-lg rotate-12 group-hover:rotate-0 transition-transform duration-300">
                        <span className="[font-family:'Poppins',Helvetica] font-bold text-white text-2xl">
                          {step.number}
                        </span>
                      </div>

                      {/* Icon container */}
                      <div className="relative mb-6">
                        <div className="w-32 h-32 mx-auto rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center transition-all duration-300 group-hover:bg-white/30 group-hover:scale-110 group-hover:rotate-6 border border-white/30">
                          <div className="absolute inset-0 bg-gradient-to-br from-[#ff9900]/20 to-[#f2cb00]/20 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                          <img
                            className="w-20 h-20 object-cover relative z-10 transition-transform duration-300 group-hover:scale-110"
                            alt={step.title}
                            src={step.icon}
                          />
                        </div>
                      </div>

                      {/* Step title */}
                      <h3 className="[font-family:'Poppins',Helvetica] font-bold text-white text-2xl text-center tracking-tight mb-3 group-hover:text-[#f2cb00] transition-colors duration-300">
                        {step.title}
                      </h3>

                      {/* Decorative line */}
                      <div className="h-1 w-16 bg-gradient-to-r from-[#ff9900] to-[#f2cb00] rounded-full mx-auto opacity-0 group-hover:opacity-100 group-hover:w-24 transition-all duration-500" />

                      {/* Glow effect on hover */}
                      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#ff9900]/0 via-[#f2cb00]/0 to-[#ff9900]/0 group-hover:from-[#ff9900]/20 group-hover:via-[#f2cb00]/20 group-hover:to-[#ff9900]/20 transition-all duration-500 -z-10 blur-xl" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="text-center mt-16">
              <Button className="group relative overflow-hidden rounded-xl shadow-[0px_10px_40px_rgba(242,203,0,0.4)] bg-white hover:bg-white/95 transition-all duration-300 [font-family:'Poppins',Helvetica] font-bold text-[#16205e] text-lg px-12 py-5 border-0 hover:scale-105">
                <span className="relative z-10 flex items-center gap-2">
                  Get Started Now
                  <ArrowRightIcon className="w-6 h-6 transition-transform duration-300 group-hover:translate-x-2" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-[#f2cb00]/20 via-[#ff9900]/20 to-[#f2cb00]/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
              </Button>
            </div>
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

        <section className="relative py-16 lg:py-24 bg-gradient-to-br from-[#f9fafb] via-white to-[#f3f4f6] overflow-hidden">
          {/* Animated background patterns */}
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-0 left-1/4 w-64 h-64 bg-gradient-to-br from-[#ff9900]/20 to-[#f2cb00]/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-tl from-[#16205e]/10 to-[#001c83]/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          </div>

          <div className="px-8 lg:px-16 xl:px-24 2xl:px-32 relative z-10">
            {/* Section Header */}
            <div className="mb-16 text-center">
              <div className="inline-flex items-center gap-2 mb-6 px-6 py-2 bg-gradient-to-r from-[#ff9900]/10 via-[#f2cb00]/10 to-[#ff9900]/10 rounded-full">
                <div className="w-2 h-2 rounded-full bg-[#ff9900] animate-pulse" />
                <p className="[font-family:'Poppins',Helvetica] font-semibold text-[#ff9900] text-[20px] tracking-wide">
                  SPECIALIZED TALENT
                </p>
                <div className="w-2 h-2 rounded-full bg-[#ff9900] animate-pulse" />
              </div>
              <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#001c83] text-4xl lg:text-[52px] tracking-tight leading-tight mb-4">
                Specialized Staff We Provide
              </h2>
              <p className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-lg max-w-2xl mx-auto">
                Top-tier professionals ready to transform your vision into reality
              </p>
            </div>

            {/* Staff Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 lg:gap-6">
              {staffRoles.map((role, index) => (
                <div
                  key={index}
                  className="group relative"
                >
                  {/* Hover glow effect */}
                  <div className="absolute -inset-1 bg-gradient-to-r from-[#ff9900] via-[#f2cb00] to-[#ff9900] rounded-2xl opacity-0 group-hover:opacity-20 blur transition-all duration-500" />

                  {/* Main content */}
                  <div className="relative bg-white rounded-xl p-5 transition-all duration-300 group-hover:scale-105 group-hover:shadow-2xl shadow-lg border border-gray-100 group-hover:border-[#ff9900]/30">
                    {/* Icon badge */}
                    <div className="relative mb-4">
                      <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-[#fff8e7] to-[#ffe5b4] flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:rotate-6">
                        <div className="absolute inset-0 bg-gradient-to-br from-[#ff9900]/20 to-[#f2cb00]/20 rounded-2xl blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <img
                          className="w-10 h-10 object-cover relative z-10 transition-transform duration-300 group-hover:scale-110"
                          alt={role.title}
                          src={role.icon}
                        />
                      </div>
                      {/* Floating badge number */}
                      <div className="absolute -top-2 -right-2 w-7 h-7 bg-gradient-to-br from-[#ff9900] to-[#f2cb00] rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:scale-100 scale-0">
                        <span className="text-white text-xs font-bold">{index + 1}</span>
                      </div>
                    </div>

                    {/* Title */}
                    <p className="[font-family:'Poppins',Helvetica] font-semibold text-[#16205e] text-center text-sm lg:text-base leading-snug min-h-[40px] flex items-center justify-center transition-colors duration-300 group-hover:text-[#ff9900] whitespace-pre-line">
                      {role.title}
                    </p>

                    {/* Bottom accent line */}
                    <div className="mt-4 h-1 w-0 group-hover:w-full bg-gradient-to-r from-[#ff9900] to-[#f2cb00] rounded-full transition-all duration-500 mx-auto" />
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom CTA */}
            <div className="mt-16 text-center">
              <div className="inline-flex flex-col sm:flex-row items-center gap-4">
                <Button className="group relative overflow-hidden rounded-xl shadow-[0px_8px_30px_rgba(255,153,0,0.3)] bg-gradient-to-r from-[#ff9900] via-[#f2cb00] to-[#ff9900] bg-[length:200%_100%] hover:bg-[position:100%_0] transition-all duration-500 [font-family:'Poppins',Helvetica] font-bold text-white text-base px-10 py-4 border-0">
                  <span className="relative z-10 flex items-center gap-2">
                    Explore All Roles
                    <ArrowRightIcon className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-[#ff9900]/0 via-white/20 to-[#ff9900]/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                </Button>
                <p className="[font-family:'Poppins',Helvetica] font-medium text-[#16205e]/60 text-sm">
                  Can't find what you need? <span className="text-[#ff9900] underline cursor-pointer hover:text-[#f2cb00]">Contact us</span>
                </p>
              </div>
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

      <Footer />
    </div>
  );
};
