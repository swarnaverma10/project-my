import React, { useCallback, useEffect, useState } from 'react';
import FloatingAtmosphere from './components/FloatingAtmosphere';
import MusicToggle from './components/MusicToggle';
import SectionNav from './components/SectionNav';
import WelcomeSection from './sections/WelcomeSection';
import VirtualWorldSection from './sections/VirtualWorldSection';
import MemoryGallerySection from './sections/MemoryGallerySection';
import DreamDateSection from './sections/DreamDateSection';
import SurpriseSection from './sections/SurpriseSection';
import FinalScreen from './sections/FinalScreen';
import { siteConfig } from './config/siteConfig';

const SECTION_IDS = ['welcome', 'world', 'memories', 'dream-date', 'surprise', 'celebration'];

export default function App() {
  const [names, setNames] = useState(siteConfig.defaultNames);
  const [activeSection, setActiveSection] = useState('welcome');

  const handleChangeName = useCallback((key, value) => {
    setNames((prev) => ({
      ...prev,
      [key]: value,
    }));
  }, []);

  const scrollToSection = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target?.id) {
          setActiveSection(visible.target.id);
        }
      },
      {
        threshold: [0.25, 0.45, 0.65],
      }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="app-shell">
      <FloatingAtmosphere />
      <MusicToggle />
      <SectionNav activeSection={activeSection} onNavigate={scrollToSection} />

      <main>
        <WelcomeSection
          names={names}
          onChangeName={handleChangeName}
          onEnter={() => scrollToSection('world')}
        />

        <VirtualWorldSection names={names} onNavigate={scrollToSection} />

        <MemoryGallerySection onContinue={() => scrollToSection('dream-date')} />

        <DreamDateSection names={names} onContinue={() => scrollToSection('surprise')} />

        <SurpriseSection names={names} onContinue={() => scrollToSection('celebration')} />

        <FinalScreen names={names} onReplay={() => scrollToSection('welcome')} />
      </main>
    </div>
  );
}
