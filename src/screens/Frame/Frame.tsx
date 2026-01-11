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

          {/* Testimonials Section */}
          <TestimonialsSection />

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
