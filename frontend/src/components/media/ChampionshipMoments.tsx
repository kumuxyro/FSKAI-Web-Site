import React, { useRef } from 'react';
import { motion } from 'motion/react';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { ChevronLeft, ChevronRight, Trophy, Sparkles, Medal, Award } from 'lucide-react';

export interface ChampionshipMoment {
  id: string;
  championName: string;
  tournament: string;
  year: string;
  division: string;
  image: string;
  highlightText: string;
}

interface ChampionshipMomentsProps {
  onSelectMoment: (moment: ChampionshipMoment) => void;
}

export const ChampionshipMoments: React.FC<ChampionshipMomentsProps> = ({ onSelectMoment }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const moments: ChampionshipMoment[] = [
    {
      id: 'cm1',
      championName: 'Rohan Deshmukh',
      tournament: 'WKF Asian Karate Championship',
      year: '2024',
      division: 'Senior Male Kumite -75kg',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=1000',
      highlightText: 'Winning Gold with a decisive Gyaku-Tsuki in final 3 seconds.',
    },
    {
      id: 'cm2',
      championName: 'Ananya Sharma',
      tournament: 'International Shotokan Cup',
      year: '2023',
      division: 'Senior Female Individual Kata',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=1000',
      highlightText: 'Unanimous 5-0 judge decision executing Kata Unsu.',
    },
    {
      id: 'cm3',
      championName: 'Vikramaditya Verma',
      tournament: 'National Junior Sports Karate Meet',
      year: '2024',
      division: 'Cadet Male Kumite -63kg',
      image: 'https://images.unsplash.com/photo-1509563882259-39533f417084?auto=format&fit=crop&q=80&w=1000',
      highlightText: 'Awarded Best Athlete Trophy after 6 undefeated tournament bouts.',
    },
    {
      id: 'cm4',
      championName: 'Priya Nambiar',
      tournament: 'Asian Shotokan Games',
      year: '2023',
      division: 'U-21 Female Kumite -55kg',
      image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=1000',
      highlightText: 'Gold medal finish closing distance with lightning Kizami-Tsuki.',
    },
    {
      id: 'cm5',
      championName: 'FSKAI Senior Kata Trio',
      tournament: 'South Asian Karate Championship',
      year: '2022',
      division: 'Male Team Kata & Bunkai',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=1000',
      highlightText: 'Perfect synchronization performing Gojushiho-Sho.',
    },
  ];

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const amount = direction === 'left' ? -380 : 380;
      scrollRef.current.scrollBy({ left: amount, behavior: 'smooth' });
    }
  };

  return (
    <Section variant="primary" id="championship-moments" className="py-20">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6">
          <SectionTitle
            eyebrow="Podium History"
            title="CHAMPIONSHIP MOMENTS"
            subtitle="Iconic victories and instant replay moments celebrating FSKAI athletes standing on international podiums."
            className="mb-0 text-left"
          />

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

        {/* Horizontal Rail */}
        <div
          ref={scrollRef}
          className="flex items-stretch gap-6 overflow-x-auto scrollbar-none pb-8 pt-2 px-1 snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {moments.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ duration: 0.3 }}
              onClick={() => onSelectMoment(item)}
              className="w-[300px] sm:w-[360px] shrink-0 snap-start cursor-pointer group"
            >
              <Card
                variant="surface"
                redAccentBorder
                hoverEffect
                className="h-full flex flex-col justify-between overflow-hidden border border-[#2A2A2A] relative"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-[#050505]">
                  <img
                    src={item.image}
                    alt={item.championName}
                    className="w-full h-full object-cover filter contrast-125 brightness-85 group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent" />

                  <div className="absolute top-4 left-4">
                    <Badge variant="red">{item.year}</Badge>
                  </div>

                  <div className="absolute top-4 right-4">
                    <div className="w-9 h-9 rounded-full bg-[#111111]/80 backdrop-blur-md border border-[#E50914] flex items-center justify-center text-[#E50914] shadow-xl">
                      <Trophy className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="text-[10px] font-mono font-extrabold text-[#E50914] uppercase tracking-widest block mb-0.5">
                      {item.division}
                    </span>
                    <h3 className="text-2xl font-display-sports font-black text-white uppercase group-hover:text-[#E50914] transition-colors leading-tight">
                      {item.championName}
                    </h3>
                  </div>
                </div>

                <div className="p-6 bg-[#111111] space-y-2 border-t border-[#2A2A2A]">
                  <p className="text-xs font-sans text-white font-bold">
                    {item.tournament}
                  </p>
                  <p className="text-xs text-[#B3B3B3] line-clamp-2 leading-relaxed">
                    {item.highlightText}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
};
