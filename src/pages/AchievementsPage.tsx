import React, { useEffect } from 'react';
import { AchievementsHero } from '../components/achievements/AchievementsHero';
import { AchievementHighlights } from '../components/achievements/AchievementHighlights';
import { HallOfChampions } from '../components/achievements/HallOfChampions';
import { TournamentHistory } from '../components/achievements/TournamentHistory';
import { AwardsRecognition } from '../components/achievements/AwardsRecognition';
import { MedalGallery } from '../components/achievements/MedalGallery';
import { StudentSuccessStories } from '../components/achievements/StudentSuccessStories';
import { EventHighlights } from '../components/achievements/EventHighlights';
import { MilestonesTimeline } from '../components/achievements/MilestonesTimeline';
import { AchievementsCTA } from '../components/achievements/AchievementsCTA';
import { ACADEMY_INFO } from '../constants/academy';

export const AchievementsPage: React.FC = () => {
  useEffect(() => {
    document.title = `Championships & Achievements | ${ACADEMY_INFO.shortName} International`;
  }, []);

  return (
    <main className="min-h-screen bg-[#050505] text-[#FFFFFF] overflow-x-hidden">
      {/* SECTION 1: HERO SECTION */}
      <AchievementsHero />

      {/* SECTION 2: ACHIEVEMENT HIGHLIGHTS (STATS & COUNTERS) */}
      <AchievementHighlights />

      {/* SECTION 3: HALL OF CHAMPIONS (HORIZONTAL RAIL & MODAL) */}
      <HallOfChampions />

      {/* SECTION 4: TOURNAMENT HISTORY (INTERACTIVE TIMELINE & SEARCH) */}
      <TournamentHistory />

      {/* SECTION 5: AWARDS & RECOGNITION (GLASS CARDS) */}
      <AwardsRecognition />

      {/* SECTION 6: MEDAL GALLERY (FILTERABLE MASONRY & LIGHTBOX) */}
      <MedalGallery />

      {/* SECTION 7: STUDENT SUCCESS STORIES (CAROUSEL & TESTIMONIALS) */}
      <StudentSuccessStories />

      {/* SECTION 8: EVENT HIGHLIGHTS */}
      <EventHighlights />

      {/* SECTION 9: MILESTONES (FOUNDATION TO FUTURE VISION) */}
      <MilestonesTimeline />

      {/* SECTION 10: CALL TO ACTION */}
      <AchievementsCTA />
    </main>
  );
};
