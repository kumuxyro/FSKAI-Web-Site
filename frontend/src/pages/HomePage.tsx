import React, { useEffect } from 'react';
import { MasterHero } from '../components/master/MasterHero';
import { HeroSection } from '../components/home/HeroSection';
import { MasterSection } from '../components/home/MasterSection';
import { WhyFSKAISection } from '../components/home/WhyFSKAISection';
import { ProgramsSection } from '../components/home/ProgramsSection';
import { ValuesSection } from '../components/home/ValuesSection';
import { AchievementsSection } from '../components/home/AchievementsSection';
import { GalleryPreviewSection } from '../components/home/GalleryPreviewSection';
import { TestimonialsSection } from '../components/home/TestimonialsSection';
import { JoinCTASection } from '../components/home/JoinCTASection';
import { TributeSection } from '../components/home/TributeSection';
import { ACADEMY_INFO } from '../constants/academy';

export const HomePage: React.FC = () => {
  useEffect(() => {
    document.title = `${ACADEMY_INFO.shortName} | Funakoshi Shotokan Karate Association International`;
  }, []);

  return (
    <main className="min-h-screen bg-[#050505] text-[#FFFFFF] overflow-x-hidden">
      {/* SCREEN 1: SENSEI SUNIL GAVASKAR HERO */}
      <MasterHero scrollTargetId="hero" scrollLabel="Scroll" />

      {/* SCREEN 2: DISCIPLINE. HONOUR. EXCELLENCE. HERO */}
      <HeroSection isSecondScreen />

      {/* SECTION 3: MEET OUR MASTER */}
      <MasterSection />

      {/* SECTION 4: WHY FSKAI */}
      <WhyFSKAISection />

      {/* SECTION 5: TRAINING PROGRAMS */}
      <ProgramsSection />

      {/* SECTION 6: OUR VALUES */}
      <ValuesSection />

      {/* SECTION 7: ACHIEVEMENTS */}
      <AchievementsSection />

      {/* SECTION 8: MEDIA GALLERY PREVIEW */}
      <GalleryPreviewSection />

      {/* SECTION 9: STUDENT TESTIMONIALS */}
      <TestimonialsSection />

      {/* SECTION 10: JOIN FSKAI */}
      <JoinCTASection />

      {/* SECTION 11: TRIBUTE */}
      <TributeSection />
    </main>
  );
};
