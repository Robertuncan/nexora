/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { ServiceModal } from './components/ServiceModal';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import {
  CONCEPT_PROJECTS,
  type ConceptProject,
  type ServiceId,
  type ServiceItem,
} from './data/agencyData';

export default function App() {
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);
  const [activeProject, setActiveProject] = useState<ConceptProject | null>(null);
  const [preselectedService, setPreselectedService] = useState<ServiceId | 'general'>(
    'web-development'
  );

  // Sync URL hash for direct concept project detail linking
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#project/')) {
        const slug = hash.replace('#project/', '');
        const found = CONCEPT_PROJECTS.find((p) => p.slug === slug) || null;
        setActiveProject(found);
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenProject = (project: ConceptProject) => {
    setActiveProject(project);
    window.history.replaceState(null, '', `#project/${project.slug}`);
  };

  const handleCloseProject = () => {
    setActiveProject(null);
    if (window.location.hash.startsWith('#project/')) {
      window.history.replaceState(null, '', '#portfolio');
    }
  };

  const handleInquireFromService = (serviceId: ServiceId) => {
    setPreselectedService(serviceId);
    setActiveService(null);
    setTimeout(() => scrollToSection('contact'), 80);
  };

  const handleInquireFromProject = (serviceId: ServiceId) => {
    setPreselectedService(serviceId);
    handleCloseProject();
    setTimeout(() => scrollToSection('contact'), 80);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-electric-600 focus:text-white focus:rounded-lg focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <Header onNavigateContact={() => scrollToSection('contact')} />

      <main id="main-content" className="flex-1">
        <HeroSection
          onExploreWork={() => scrollToSection('portfolio')}
          onGetInTouch={() => scrollToSection('contact')}
        />

        <AboutSection />

        <ServicesSection onSelectService={setActiveService} />

        <PortfolioSection onSelectProject={handleOpenProject} />

        <WhyChooseUsSection />

        <TestimonialsSection />

        <ContactSection preselectedService={preselectedService} />
      </main>

      <Footer onSelectService={setActiveService} />

      <ServiceModal
        service={activeService}
        onClose={() => setActiveService(null)}
        onInquireService={handleInquireFromService}
      />

      <ProjectDetailModal
        project={activeProject}
        onClose={handleCloseProject}
        onRequestSimilarBuild={handleInquireFromProject}
      />
    </div>
  );
}
