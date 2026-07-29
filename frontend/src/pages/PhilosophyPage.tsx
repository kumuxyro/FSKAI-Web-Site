import React, { useEffect } from 'react';
import { AboutHero } from '../components/about/AboutHero';
import { AboutWhoWeAre } from '../components/about/AboutWhoWeAre';
import { AboutHistory } from '../components/about/AboutHistory';
import { AboutPhilosophy } from '../components/about/AboutPhilosophy';
import { AboutDifferentiators } from '../components/about/AboutDifferentiators';
import { AboutMethodology } from '../components/about/AboutMethodology';
import { AboutCoreValues } from '../components/about/AboutCoreValues';
import { AboutGlobalCommunity } from '../components/about/AboutGlobalCommunity';
import { AboutEvents } from '../components/about/AboutEvents';
import { AboutWhyChoose } from '../components/about/AboutWhyChoose';
import { AboutCTA } from '../components/about/AboutCTA';
import { ACADEMY_INFO } from '../constants/academy';

export const PhilosophyPage: React.FC = () => {
  useEffect(() => {
    document.title = `About FSKAI | ${ACADEMY_INFO.shortName} International Martial Arts Organization`;
  }, []);

  return (
    <main className="min-h-screen bg-[#050505] text-[#FFFFFF] overflow-x-hidden">
      {/* SECTION 1: FULL SCREEN HERO */}
      <AboutHero />

      {/* SECTION 2: WHO WE ARE */}
      <AboutWhoWeAre />

      {/* SECTION 3: HISTORY OF FSKAI */}
      <AboutHistory />

      {/* SECTION 4: OUR PHILOSOPHY */}
      <AboutPhilosophy />

      {/* SECTION 5: WHAT MAKES FSKAI DIFFERENT */}
      <AboutDifferentiators />

      {/* SECTION 6: TRAINING METHODOLOGY */}
      <AboutMethodology />

      {/* SECTION 7: OUR CORE VALUES */}
      <AboutCoreValues />

      {/* SECTION 8: GLOBAL COMMUNITY */}
      <AboutGlobalCommunity />

      {/* SECTION 9: EVENTS & CHAMPIONSHIPS */}
      <AboutEvents />

      {/* SECTION 10: WHY CHOOSE FSKAI */}
      <AboutWhyChoose />

      {/* SECTION 11: CALL TO ACTION */}
      <AboutCTA />
    </main>
  );
};
