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
  WhyChooseUsSection,
  ProcessSection,
  CTASection,
  LoadingScreen
} from "../../components";

import { Navbar } from "../../components/Navbar";
import { useState } from "react";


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
