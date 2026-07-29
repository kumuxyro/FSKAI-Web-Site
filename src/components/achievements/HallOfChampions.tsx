import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { Trophy, Medal, ChevronLeft, ChevronRight, X, Sparkles, Award, User, MapPin, Calendar, Flame } from 'lucide-react';

export interface Champion {
  id: string;
  name: string;
  category: string;
  tournament: string;
  year: string;
  achievement: string;
  division: string;
  photo: string;
  bio: string;
  quote: string;
  stats: {
    goldCount: number;
    boutsWon: string;
    speciality: string;
  };
}

export const HallOfChampions: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [selectedChampion, setSelectedChampion] = useState<Champion | null>(null);

  const championsList: Champion[] = [
    {
      id: 'c1',
      name: 'Rohan Deshmukh',
      category: 'Senior Male Kumite',
      tournament: 'WKF Asian Open Karate Championship',
      year: '2024',
      achievement: 'Gold Medalist (-75kg Division)',
      division: 'Senior Male Kumite -75kg',
      photo: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800',
      bio: 'Trained under Sensei Sunil Gavaskar for 12 years. Known for lightning-fast Gyaku-Tsuki counter punches and tactical ring management.',
      quote: 'FSKAI taught me that speed comes from mental clarity, not just physical muscle.',
      stats: {
        goldCount: 14,
        boutsWon: '92%',
        speciality: 'Gyaku-Tsuki & Mawashi-Geri',
      },
    },
    {
      id: 'c2',
      name: 'Ananya Sharma',
      category: 'Senior Female Kata',
      tournament: 'FSKAI International Shotokan Cup',
      year: '2023',
      achievement: 'Grand Champion (Unanimous 5-0 Unsu)',
      division: 'Senior Female Individual Kata',
      photo: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800',
      bio: 'Represented national cadet squad before capturing senior international titles. Master of classical Kata Unsu and Kanku-Sho.',
      quote: 'Kata is not a performance for others; it is an uncompromising dialogue with your true self.',
      stats: {
        goldCount: 18,
        boutsWon: '96%',
        speciality: 'Kata Unsu & Chatanyara Kushanku',
      },
    },
    {
      id: 'c3',
      name: 'Vikramaditya Verma',
      category: 'Cadet Boy Kumite',
      tournament: 'National Junior Sports Karate Meet',
      year: '2024',
      achievement: 'Gold Medalist & Best Athlete Trophy',
      division: 'Cadet Male Kumite -63kg',
      photo: 'https://images.unsplash.com/photo-1509563882259-39533f417084?auto=format&fit=crop&q=80&w=800',
      bio: 'Rising prodigy from the FSKAI Junior High-Performance Camp. Undefeated in 22 state and national tournament bouts.',
      quote: 'Every sweat drop on the tatami compounds into confidence on the competition mat.',
      stats: {
        goldCount: 9,
        boutsWon: '95%',
        speciality: 'Ura-Mawashi & Sweeps',
      },
    },
    {
      id: 'c4',
      name: 'Priya Nambiar',
      category: 'Under-21 Female Kumite',
      tournament: 'Asian Shotokan Federation Games',
      year: '2023',
      achievement: 'Gold Medalist (-55kg Division)',
      division: 'U-21 Female Kumite -55kg',
      photo: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=800',
      bio: 'National team member known for explosive distance-closing footwork and clean score execution in closing match seconds.',
      quote: 'When your body aches, your character takes the lead.',
      stats: {
        goldCount: 11,
        boutsWon: '88%',
        speciality: 'Kizami-Tsuki Blitz',
      },
    },
    {
      id: 'c5',
      name: 'Karan Mehta',
      category: 'Senior Male Team Kata',
      tournament: 'South Asian Karate Championship',
      year: '2022',
      achievement: 'Team Gold Medalist (Synchronized Gojushiho-Sho)',
      division: 'Male Team Kata & Bunkai',
      photo: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800',
      bio: 'Captain of the FSKAI Senior Kata Squad. Led the synchronized kata team to 5 consecutive international titles.',
      quote: 'True synchronization in team kata happens when three minds beat with a single rhythm.',
      stats: {
        goldCount: 16,
        boutsWon: '94%',
        speciality: 'Team Bunkai Applications',
      },
    },
    {
      id: 'c6',
      name: 'Meera Kulkarni',
      category: 'Junior Female Kumite',
      tournament: 'International Youth Karate Grand Prix',
      year: '2024',
      achievement: 'Gold Medalist (-48kg Division)',
      division: 'Junior Female Kumite',
      photo: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800',
      bio: 'Junior champion trained through FSKAI grassroots development pipeline. High technical accuracy and discipline.',
      quote: 'FSKAI dojo values gave me focus in school exams and courage in international competitions.',
      stats: {
        goldCount: 8,
        boutsWon: '91%',
        speciality: 'Ashi-Barai Takedowns',
      },
    },
  ];

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -400 : 400;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <Section variant="primary" id="hall-of-champions" className="py-24">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6">
          <SectionTitle
            eyebrow="Podium Elite"
            title="HALL OF CHAMPIONS"
            subtitle="Honoring FSKAI athletes who stood atop international podiums through relentless dedication and Shotokan mastery."
            className="mb-0 text-left"
          />

          {/* Horizontal Scroll Arrows */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => scroll('left')}
              className="w-12 h-12 rounded-full bg-[#111111] border border-[#2A2A2A] hover:border-[#E50914] hover:bg-[#181818] text-white flex items-center justify-center transition-all cursor-pointer shadow-lg group"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-6 h-6 group-hover:text-[#E50914] transition-colors" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-12 h-12 rounded-full bg-[#111111] border border-[#2A2A2A] hover:border-[#E50914] hover:bg-[#181818] text-white flex items-center justify-center transition-all cursor-pointer shadow-lg group"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-6 h-6 group-hover:text-[#E50914] transition-colors" />
            </button>
          </div>
        </div>

        {/* Netflix-style Horizontal Scroll Rail */}
        <div
          ref={scrollContainerRef}
          className="flex items-stretch gap-6 overflow-x-auto scrollbar-none pb-8 pt-2 px-1 snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {championsList.map((champion) => (
            <motion.div
              key={champion.id}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="w-[290px] sm:w-[340px] shrink-0 snap-start cursor-pointer group"
              onClick={() => setSelectedChampion(champion)}
            >
              <Card
                variant="surface"
                redAccentBorder
                hoverEffect
                className="h-full flex flex-col justify-between overflow-hidden border border-[#2A2A2A] relative"
              >
                {/* Photo Header */}
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img
                    src={champion.photo}
                    alt={champion.name}
                    className="w-full h-full object-cover filter contrast-125 brightness-90 group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/30 to-transparent" />

                  <div className="absolute top-4 left-4 flex gap-2">
                    <Badge variant="red">{champion.year}</Badge>
                  </div>

                  <div className="absolute top-4 right-4">
                    <div className="w-9 h-9 rounded-full bg-[#111111]/80 backdrop-blur-md border border-[#E50914] flex items-center justify-center text-[#E50914] shadow-xl">
                      <Trophy className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="text-[10px] font-mono font-extrabold text-[#E50914] uppercase tracking-widest block mb-0.5">
                      {champion.category}
                    </span>
                    <h3 className="text-2xl font-display-sports font-black text-white uppercase leading-tight group-hover:text-[#E50914] transition-colors">
                      {champion.name}
                    </h3>
                  </div>
                </div>

                {/* Content Footer */}
                <div className="p-6 bg-[#111111] space-y-3 flex-1 flex flex-col justify-between border-t border-[#2A2A2A]">
                  <div>
                    <p className="text-xs font-sans text-white font-bold mb-1">
                      {champion.tournament}
                    </p>
                    <p className="text-xs text-[#E50914] font-mono font-extrabold uppercase tracking-wide">
                      {champion.achievement}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#2A2A2A] flex items-center justify-between text-xs font-mono text-[#B3B3B3] group-hover:text-white transition-colors">
                    <span>Expand Details</span>
                    <span className="text-[#E50914] font-bold">→</span>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Champion Detail Modal */}
      <AnimatePresence>
        {selectedChampion && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#050505]/90 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3 }}
              className="bg-[#111111] border border-[#E50914] rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl relative"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedChampion(null)}
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#181818] border border-[#2A2A2A] hover:border-[#E50914] hover:bg-[#E50914] text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close details"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-0">
                {/* Left Photo Column */}
                <div className="sm:col-span-5 relative aspect-square sm:aspect-auto">
                  <img
                    src={selectedChampion.photo}
                    alt={selectedChampion.name}
                    className="w-full h-full object-cover filter contrast-125 brightness-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-[#111111] via-transparent to-transparent opacity-90 sm:opacity-50" />
                </div>

                {/* Right Details Column */}
                <div className="sm:col-span-7 p-6 sm:p-8 space-y-6">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="red">{selectedChampion.year}</Badge>
                      <Badge variant="outline">{selectedChampion.category}</Badge>
                    </div>
                    <h3 className="text-3xl font-display-sports font-black text-white uppercase leading-none">
                      {selectedChampion.name}
                    </h3>
                    <p className="text-sm font-mono text-[#E50914] uppercase font-extrabold mt-1">
                      {selectedChampion.achievement}
                    </p>
                  </div>

                  <div className="space-y-3 bg-[#181818] p-4 rounded-xl border border-[#2A2A2A]">
                    <div className="flex items-center gap-2 text-xs text-[#B3B3B3]">
                      <Trophy className="w-4 h-4 text-[#E50914]" />
                      <span className="font-bold text-white">{selectedChampion.tournament}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-[#B3B3B3]">
                      <Award className="w-4 h-4 text-[#E50914]" />
                      <span>{selectedChampion.division}</span>
                    </div>
                  </div>

                  <p className="text-xs text-[#B3B3B3] leading-relaxed italic">
                    &ldquo;{selectedChampion.quote}&rdquo;
                  </p>

                  <p className="text-xs text-[#B3B3B3] leading-relaxed">
                    {selectedChampion.bio}
                  </p>

                  <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#2A2A2A]">
                    <div className="text-center p-2 rounded bg-[#181818] border border-[#2A2A2A]">
                      <div className="text-lg font-display-sports font-black text-[#E50914]">
                        {selectedChampion.stats.goldCount}
                      </div>
                      <div className="text-[9px] font-mono text-[#B3B3B3] uppercase">Gold Medals</div>
                    </div>
                    <div className="text-center p-2 rounded bg-[#181818] border border-[#2A2A2A]">
                      <div className="text-lg font-display-sports font-black text-white">
                        {selectedChampion.stats.boutsWon}
                      </div>
                      <div className="text-[9px] font-mono text-[#B3B3B3] uppercase">Win Ratio</div>
                    </div>
                    <div className="text-center p-2 rounded bg-[#181818] border border-[#2A2A2A]">
                      <div className="text-lg font-display-sports font-black text-[#E50914]">
                        FSKAI
                      </div>
                      <div className="text-[9px] font-mono text-[#B3B3B3] uppercase">Elite Athlete</div>
                    </div>
                  </div>

                  <Button
                    variant="primary"
                    size="sm"
                    className="w-full"
                    onClick={() => setSelectedChampion(null)}
                  >
                    Close Champion Record
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </Section>
  );
};
