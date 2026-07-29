import React, { useEffect } from 'react';
import { MasterHero } from '../components/master/MasterHero';
import { MasterBio } from '../components/master/MasterBio';
import { MasterTimeline } from '../components/master/MasterTimeline';
import { MasterAchievements } from '../components/master/MasterAchievements';
import { MasterPhilosophy } from '../components/master/MasterPhilosophy';
import { MasterMessage } from '../components/master/MasterMessage';
import { MasterGalleryPreview } from '../components/master/MasterGalleryPreview';
import { MasterTestimonials } from '../components/master/MasterTestimonials';
import { MasterLegacy } from '../components/master/MasterLegacy';
import { MasterQuote } from '../components/master/MasterQuote';
import { MasterCTA } from '../components/master/MasterCTA';
import { ACADEMY_INFO } from '../constants/academy';

export const MasterBioPage: React.FC = () => {
  useEffect(() => {
    document.title = `Sensei Sunil Gavaskar | ${ACADEMY_INFO.shortName} President & Master`;
  }, []);

  return (
    <main className="min-h-screen bg-[#050505] text-[#FFFFFF] overflow-x-hidden">
      {/* SECTION 1: CINEMATIC HERO */}
      <MasterHero />

      {/* SECTION 2: BIOGRAPHY */}
      <MasterBio />

      {/* SECTION 3: JOURNEY TIMELINE */}
      <MasterTimeline />

      {/* SECTION 4: ACHIEVEMENTS */}
      <MasterAchievements />

      {/* SECTION 5: TEACHING PHILOSOPHY */}
      <MasterPhilosophy />

      {/* SECTION 6: MASTER'S MESSAGE */}
      <MasterMessage />

      {/* SECTION 7: GALLERY PREVIEW */}
      <MasterGalleryPreview />

      {/* SECTION 8: STUDENT TESTIMONIALS */}
      <MasterTestimonials />

      {/* SECTION 9: LEGACY */}
      <MasterLegacy />

      {/* SECTION 10: QUOTE */}
      <MasterQuote />

      {/* SECTION 11: CONTACT CTA */}
      <MasterCTA />
    </main>
  );
};
