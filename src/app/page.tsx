"use client";

import { useState } from "react";
import { CtaBanner } from "@/components/CtaBanner";
import { DemoModal } from "@/components/DemoModal";
import { DemosSection } from "@/components/DemosSection";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { HomeFaq } from "@/components/HomeFaq";
import { Navbar } from "@/components/Navbar";
import { PortfolioSection } from "@/components/PortfolioSection";
import { ServicesSection } from "@/components/ServicesSection";
import { TrustComparison } from "@/components/TrustComparison";

export default function HomePage() {
  const [demoModalOpen, setDemoModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onOpenDemo={() => setDemoModalOpen(true)} />
      <main className="flex-1">
        <Hero onOpenDemo={() => setDemoModalOpen(true)} />
        <TrustComparison />
        <ServicesSection />
        <DemosSection onOpenDemo={() => setDemoModalOpen(true)} />
        <PortfolioSection onOpenDemo={() => setDemoModalOpen(true)} />
        <HomeFaq />
        <CtaBanner onOpenDemo={() => setDemoModalOpen(true)} />
      </main>
      <Footer />
      <DemoModal open={demoModalOpen} onClose={() => setDemoModalOpen(false)} />
    </div>
  );
}
