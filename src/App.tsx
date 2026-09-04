/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SimulatorSection } from './components/SimulatorSection';
import { ProjectsShowcase } from './components/ProjectsShowcase';
import { TechStackSection } from './components/TechStackSection';
import { ExperienceEducation } from './components/ExperienceEducation';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { MetroTerminal } from './components/MetroTerminal';
import { QrModal } from './components/QrModal';
import { AppId } from './types';

export default function App() {
  const [selectedApp, setSelectedApp] = useState<AppId>('aurapulse');
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isMetroOpen, setIsMetroOpen] = useState(false);
  const [isQrOpen, setIsQrOpen] = useState(false);

  const handleSelectAppAndScroll = (appId: AppId) => {
    setSelectedApp(appId);
    const simulatorElem = document.getElementById('simulator');
    if (simulatorElem) {
      simulatorElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleJumpToSimulator = () => {
    const simulatorElem = document.getElementById('simulator');
    if (simulatorElem) {
      simulatorElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-indigo-500 selection:text-white font-sans antialiased">
      {/* Top Navbar */}
      <Navbar
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenMetro={() => setIsMetroOpen(true)}
        onOpenQr={() => setIsQrOpen(true)}
      />

      {/* Main Content Sections */}
      <main>
        <HeroSection
          onOpenResume={() => setIsResumeOpen(true)}
          onJumpToSimulator={handleJumpToSimulator}
          onOpenQr={() => setIsQrOpen(true)}
        />

        <SimulatorSection
          selectedApp={selectedApp}
          onSelectApp={setSelectedApp}
          onOpenMetro={() => setIsMetroOpen(true)}
          onOpenQr={() => setIsQrOpen(true)}
        />

        <ProjectsShowcase
          onSelectAppAndScroll={handleSelectAppAndScroll}
          onOpenQr={(appId) => {
            if (appId) setSelectedApp(appId);
            setIsQrOpen(true);
          }}
        />

        <TechStackSection />

        <ExperienceEducation />

        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Global Modals & Drawers */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

      <MetroTerminal
        isOpen={isMetroOpen}
        onClose={() => setIsMetroOpen(false)}
      />

      <QrModal
        isOpen={isQrOpen}
        onClose={() => setIsQrOpen(false)}
        initialAppId={selectedApp}
      />
    </div>
  );
}
