"use client";
import dynamic from "next/dynamic";

// Komponenty, ktoré môžu používať useEffect/window/document:
const CalInitializer = dynamic(() => import("@/src/components/CalInitializer"), { ssr: false });
const Header        = dynamic(() => import("@/src/components/layout/Header"), { ssr: false });
const SiteFooter    = dynamic(() => import("@/src/components/layout/SiteFooter"), { ssr: false });
const FaqSection    = dynamic(() => import("@/src/components/sections/FaqSection"), { ssr: false });
const HeroSection   = dynamic(() => import("@/src/components/sections/HeroSection"), { ssr: false });
const HowItWorksSection = dynamic(() => import("@/src/components/sections/HowItWorksSection"), { ssr: false });
const OurWorkSection    = dynamic(() => import("@/src/components/sections/OurWorkSection"), { ssr: false });
const WhyUsSection      = dynamic(() => import("@/src/components/sections/WhyUsSection"), { ssr: false });
const ServiceGrid   = dynamic(() => import("@/src/components/services/ServiceGrid"), { ssr: false });

import { services } from "@/src/data/services";

export default function MarketingClient() {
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
