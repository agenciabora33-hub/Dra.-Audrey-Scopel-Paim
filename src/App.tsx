import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { EeatCredentials } from './components/EeatCredentials';
import { ServicesGrid } from './components/ServicesGrid';
import { HighFitnessHighlight } from './components/HighFitnessHighlight';
import { SymptomTriageCalculator } from './components/SymptomTriageCalculator';
import { LocalGeoCoverage } from './components/LocalGeoCoverage';
import { GoogleReviewsSection } from './components/GoogleReviewsSection';
import { GeoFaqSection } from './components/GeoFaqSection';
import { Footer } from './components/Footer';
import { LeadCaptureModal } from './components/LeadCaptureModal';
import { GeoSchemaViewer } from './components/GeoSchemaViewer';
import { StickyBottomBar } from './components/StickyBottomBar';
import { generateStructuredDataSchema } from './data/clinicData';

export default function App() {
  const [isLeadModalOpen, setIsLeadModalOpen] = useState<boolean>(false);
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [isSchemaModalOpen, setIsSchemaModalOpen] = useState<boolean>(false);

  // Inject Schema.org JSON-LD dynamically into head for Google & AI search crawlers
  useEffect(() => {
    const schemaData = generateStructuredDataSchema();
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'json-ld-geo-schema';
    script.text = JSON.stringify(schemaData);
    document.head.appendChild(script);

    return () => {
      const existingScript = document.getElementById('json-ld-geo-schema');
      if (existingScript) {
        document.head.removeChild(existingScript);
      }
    };
  }, []);

  const handleOpenLeadModal = (serviceName?: string) => {
    setPreselectedService(serviceName);
    setIsLeadModalOpen(true);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased selection:bg-emerald-200 selection:text-emerald-900">
      
      {/* Top Fixed Header with NAP Bar */}
      <Header
        onOpenLeadModal={handleOpenLeadModal}
        onOpenSchemaModal={() => setIsSchemaModalOpen(true)}
      />

      {/* Main Content Sections */}
      <main>
        {/* Local Hero Section */}
        <Hero
          onOpenLeadModal={handleOpenLeadModal}
          onScrollToSection={scrollToSection}
        />

        {/* EEAT Credentials & Qualifications */}
        <EeatCredentials />

        {/* 8 Core Services Grid & Modals */}
        <ServicesGrid onOpenLeadModal={handleOpenLeadModal} />

        {/* Exclusive Method High Fitness Showcase */}
        <HighFitnessHighlight />

        {/* Interactive Symptom Triage & Lead Magnet */}
        <SymptomTriageCalculator />

        {/* Local GEO & Neighborhoods Coverage Hub */}
        <LocalGeoCoverage />

        {/* Google Business Profile Reviews & Ratings */}
        <GoogleReviewsSection />

        {/* Generative Engine Optimization (GEO) Structured FAQ */}
        <GeoFaqSection onOpenSchemaModal={() => setIsSchemaModalOpen(true)} />
      </main>

      {/* Local SEO Footer */}
      <Footer onOpenSchemaModal={() => setIsSchemaModalOpen(true)} />

      {/* Mobile Sticky Floating Action Bar */}
      <StickyBottomBar onOpenLeadModal={() => handleOpenLeadModal()} />

      {/* Lead Capture Modal */}
      <LeadCaptureModal
        isOpen={isLeadModalOpen}
        onClose={() => setIsLeadModalOpen(false)}
        preselectedService={preselectedService}
      />

      {/* GEO Schema & SEO Inspector Drawer */}
      <GeoSchemaViewer
        isOpen={isSchemaModalOpen}
        onClose={() => setIsSchemaModalOpen(false)}
      />

    </div>
  );
}
