import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/app/components/HeroSection';
import AboutSection from '@/app/components/AboutSection';
import SystemOverviewSection from '@/app/components/SystemOverviewSection';
import HowItWorksSection from '@/app/components/HowItWorksSection';
import ComponentsSection from '@/app/components/ComponentsSection';
import LiveSimulationSection from '@/app/components/LiveSimulationSection';
import CodeSection from '@/app/components/CodeSection';
import WorkingModesSection from '@/app/components/WorkingModesSection';
import ResultsSection from '@/app/components/ResultsSection';
import AdvantagesSection from '@/app/components/AdvantagesSection';
import FutureScopeSection from '@/app/components/FutureScopeSection';
import TeamSection from '@/app/components/TeamSection';
import ScrollRevealInit from '@/app/components/ScrollRevealInit';

export default function HomePage() {
  return (
    <main className="relative bg-background text-foreground overflow-x-hidden">
      <ScrollRevealInit />
      <Header />
      <HeroSection />
      <AboutSection />
      <SystemOverviewSection />
      <HowItWorksSection />
      <ComponentsSection />
      <LiveSimulationSection />
      <CodeSection />
      <WorkingModesSection />
      <ResultsSection />
      <AdvantagesSection />
      <FutureScopeSection />
      <TeamSection />
      <Footer />
    </main>
  );
}