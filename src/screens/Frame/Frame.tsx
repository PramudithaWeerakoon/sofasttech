import { ArrowRightIcon, ChevronRightIcon } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Checkbox } from "../../components/ui/checkbox";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Textarea } from "../../components/ui/textarea";
import { 
  Footer, 
  EnhancedHero, 
  TechTrendsSection,
  ServicesSection,
  WhatWeDoSection,
  SecuritySection,
  TestimonialsSection,
  NewsSection,
  StatsCardsSection,
  TechLogosSection,
  LoadingScreen,
  WhyChooseUsSection,
  ProcessSection,
  CTASection
} from "../../components";
import { Navbar } from "../../components/Navbar";
import { useState } from "react";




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
  const [showLoading, setShowLoading] = useState(true);

  return (
    <>
      {showLoading && <LoadingScreen onLoadingComplete={() => setShowLoading(false)} />}
      
      <div className="w-full relative bg-white">
        <Navbar />

      <main>
        {/* Hero Section */}
        <EnhancedHero />

        {/* Technology Logos Section */}
        <TechLogosSection />

        {/* Why Choose Us Section */}
        <WhyChooseUsSection />

        {/* Stats Cards Section */}
        <StatsCardsSection />

        {/* Services Section */}
        <ServicesSection />

        {/* Process Section */}
        <ProcessSection />

        {/* Tech Trends Section */}
        <TechTrendsSection />

        {/* Security Section */}
        <SecuritySection />

        {/* Testimonials Section */}
        <TestimonialsSection />

        {/* What We Do Section */}
        <WhatWeDoSection />

        {/* News Section */}
        <NewsSection />

        {/* CTA Section */}
        <CTASection />
      </main>

      <Footer />
    </div>
    </>
  );
};
