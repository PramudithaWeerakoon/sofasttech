
import {
  Footer,
  EnhancedHero,
  TechTrendsSection,
  ServicesSection,
  WhatWeDoSection,
  SecuritySection,
  NewsSection,
  StatsCardsSection,
  // WhyChooseUsSection,
  ClientLogosSection,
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

          {/* Why Choose Us Section - Removed to reduce space */}
          {/* <WhyChooseUsSection /> */}

          {/* Client Logos Section */}
          <ClientLogosSection />

          {/* Services Section */}
          <ServicesSection />

          {/* What We Do Section */}
          <WhatWeDoSection />

          {/* Stats Cards Section */}
          <StatsCardsSection />


          {/* Process Section */}
          <ProcessSection />

          {/* Tech Trends Section */}
          <TechTrendsSection />

          {/* Security Section */}
          <SecuritySection />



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
