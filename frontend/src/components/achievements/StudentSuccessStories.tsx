import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Quote, ChevronLeft, ChevronRight, Trophy, Star, Sparkles, UserCheck } from 'lucide-react';

export const StudentSuccessStories: React.FC = () => {
  const stories = [
    {
      id: 's1',
      name: 'Aditya Rao',
      rank: '3rd Dan Black Belt • Senior Kumite Champion',
      journey: 'Joined FSKAI as an 8-year-old beginner struggling with focus and stamina. Through 10 years of disciplined training under Sensei Sunil Gavaskar, Aditya became a 3-time National Gold Medalist and Asian Open finalist.',
      highlight: '3x National Gold Medalist & WKF Referee Candidate',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800',
      quote: 'FSKAI did not just teach me how to punch; it gave me the iron discipline that helped me succeed in engineering exams and international sports arenas.',
    },
    {
      id: 's2',
      name: 'Saniya Merchant',
      rank: '2nd Dan Black Belt • Senior Kata Master',
      journey: 'Started martial arts for personal safety and confidence. She progressed through FSKAI high-performance kata clinics, mastering classical Shotokan kata Bunkai to win international titles in Dubai and Bangkok.',
      highlight: 'Asian Shotokan Kata Gold Medalist',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800',
      quote: 'The dojo atmosphere at FSKAI fosters incredible resilience. You learn that setbacks are just stepping stones to podium finishes.',
    },
    {
      id: 's3',
      name: 'Dr. Harshvardhan Patel',
      rank: '1st Dan Black Belt • Executive Practitioner',
      journey: 'Enrolled in FSKAI Executive Adult Fitness & Self Defense program at age 42. Within 4 years, achieved his Shodan Black Belt while balancing a demanding medical career.',
      highlight: 'Certified Black Belt & Masters Category Champion',
      image: 'https://images.unsplash.com/photo-1509563882259-39533f417084?auto=format&fit=crop&q=80&w=800',
      quote: 'Karate with FSKAI restored my physical flexibility, mental composure in surgery, and introduced me to a lifelong global martial arts family.',
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextStory = () => {
    setCurrentIndex((prev) => (prev + 1) % stories.length);
  };

  const prevStory = () => {
    setCurrentIndex((prev) => (prev - 1 + stories.length) % stories.length);
  };

  const current = stories[currentIndex];

  return (
    <Section variant="primary" id="success-stories" className="py-24">
      <div className="max-w-6xl mx-auto">
        <SectionTitle
          eyebrow="Transformation Stories"
          title="STUDENT SUCCESS STORIES"
          subtitle="Real journeys of youth, executives, and elite athletes transformed by Shotokan discipline under FSKAI."
        />

        {/* Carousel View Container */}
        <div className="mt-12 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.5 }}
            >
              <Card
                variant="surface"
                redAccentBorder
                hoverEffect
                className="p-8 sm:p-12 border border-[#2A2A2A] relative overflow-hidden"
              >
                {/* Red Watermark Quote Icon */}
                <Quote className="w-32 h-32 text-[#E50914]/10 absolute -top-4 -right-4 pointer-events-none" />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  {/* Left Column: Photo & Rank */}
                  <div className="lg:col-span-5 relative">
                    <div className="aspect-square rounded-2xl overflow-hidden border border-[#2A2A2A] shadow-2xl relative group">
                      <img
                        src={current.image}
                        alt={current.name}
                        className="w-full h-full object-cover filter contrast-125 brightness-90 group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-80" />

                      <div className="absolute bottom-4 left-4 right-4 p-4 bg-[#111111]/90 backdrop-blur-md border border-[#2A2A2A] rounded-xl">
                        <Badge variant="red" className="mb-1">PODIUM ATHLETE</Badge>
                        <h4 className="text-xl font-display-sports font-black text-white uppercase">
                          {current.name}
                        </h4>
                        <p className="text-[10px] font-mono text-[#E50914] uppercase tracking-wider">
                          {current.rank}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Quote & Journey */}
                  <div className="lg:col-span-7 space-y-6">
                    <div className="flex items-center gap-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#E50914] text-[#E50914]" />
                      ))}
                      <span className="text-xs font-mono text-[#B3B3B3] uppercase ml-2">FSKAI VERIFIED STORY</span>
                    </div>

                    <p className="text-xl sm:text-2xl text-white font-sans font-medium leading-relaxed italic">
                      &ldquo;{current.quote}&rdquo;
                    </p>

                    <div className="space-y-2 border-t border-[#2A2A2A] pt-4">
                      <span className="text-xs font-mono text-[#E50914] font-extrabold uppercase tracking-widest block">
                        THE JOURNEY
                      </span>
                      <p className="text-sm text-[#B3B3B3] leading-relaxed">
                        {current.journey}
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-[#181818] border border-[#2A2A2A] flex items-center justify-between">
                      <span className="text-xs font-mono text-[#B3B3B3] uppercase">KEY HIGHLIGHT</span>
                      <span className="text-xs font-mono font-extrabold text-[#E50914] uppercase">
                        🏆 {current.highlight}
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          </AnimatePresence>

          {/* Carousel Navigation Buttons */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prevStory}
              className="w-12 h-12 rounded-full bg-[#111111] border border-[#2A2A2A] hover:border-[#E50914] hover:bg-[#181818] text-white flex items-center justify-center transition-all cursor-pointer shadow-lg group"
              aria-label="Previous story"
            >
              <ChevronLeft className="w-6 h-6 group-hover:text-[#E50914] transition-colors" />
            </button>

            <div className="flex items-center gap-2">
              {stories.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`w-3 h-3 rounded-full transition-all cursor-pointer ${
                    currentIndex === i ? 'bg-[#E50914] w-8' : 'bg-[#2A2A2A] hover:bg-white'
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextStory}
              className="w-12 h-12 rounded-full bg-[#111111] border border-[#2A2A2A] hover:border-[#E50914] hover:bg-[#181818] text-white flex items-center justify-center transition-all cursor-pointer shadow-lg group"
              aria-label="Next story"
            >
              <ChevronRight className="w-6 h-6 group-hover:text-[#E50914] transition-colors" />
            </button>
          </div>
        </div>
      </div>
    </Section>
  );
};
