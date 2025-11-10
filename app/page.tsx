import CalInitializer from "@/src/components/CalInitializer";
import Header from "@/src/components/layout/Header";
import SiteFooter from "@/src/components/layout/SiteFooter";
import FaqSection from "@/src/components/sections/FaqSection";
import HeroSection from "@/src/components/sections/HeroSection";
import HowItWorksSection from "@/src/components/sections/HowItWorksSection";
import OurWorkSection from "@/src/components/sections/OurWorkSection";
import WhyUsSection from "@/src/components/sections/WhyUsSection";
import ServiceGrid from "@/src/components/services/ServiceGrid";
import { services } from "@/src/data/services";
import { getHomePageMetadata } from "@/src/utils/seo";

import type { Metadata } from "next";

export function generateMetadata(): Metadata {
  return getHomePageMetadata();
}

export default function Page() {
  return (
    <div className="App" id="top">
      <Header />
      <main className="main-content">
        <CalInitializer />
        <section id="services" className="services-section">
          <HeroSection />
          <ServiceGrid services={services} />
        </section>
        <WhyUsSection />
        <HowItWorksSection />
        <OurWorkSection />
        <FaqSection />
      </main>
      <SiteFooter />
    </div>
  );
}
