import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { Calendar, MapPin, Users, Trophy, ExternalLink, Image as ImageIcon, Sparkles, Check } from 'lucide-react';
import { PAST_EVENTS, PastEvent } from '../../constants/events';
import { useNavigate } from 'react-router-dom';

export const PastEventsArchive: React.FC = () => {
  const [activeYear, setActiveYear] = useState<number>(2025);
  const navigate = useNavigate();

  const years = [2025, 2024, 2023, 2022];

  const activeEvent = PAST_EVENTS.find((evt) => evt.year === activeYear) || PAST_EVENTS[0];

  return (
    <Section variant="dark" id="past-events-section" className="py-20 border-t border-[#2A2A2A]">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          eyebrow="Hall of Legacy & Results Archive"
          title="PAST EVENTS ARCHIVE"
          subtitle="Explore historic tournament medal tallies, record athlete turnouts, and golden moments from previous FSKAI seasons."
        />

        {/* Timeline Year Marker Buttons */}
        <div className="flex justify-center items-center gap-4 mt-8 mb-12">
          {years.map((y) => (
            <button
              key={y}
              onClick={() => setActiveYear(y)}
              className={`relative px-6 py-3 rounded-2xl text-sm font-mono font-black transition-all cursor-pointer ${
                activeYear === y
                  ? 'bg-[#E50914] text-white shadow-[0_0_25px_rgba(229,9,20,0.6)] scale-110'
                  : 'bg-[#111111] border border-[#2A2A2A] text-[#B3B3B3] hover:text-white hover:border-[#E50914]'
              }`}
            >
              <span>{y}</span>
              {activeYear === y && (
                <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#E50914] rotate-45" />
              )}
            </button>
          ))}
        </div>

        {/* Timeline Spotlight Display */}
        <motion.div
          key={activeEvent.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-[#111111] border border-[#2A2A2A] rounded-3xl p-6 sm:p-10 shadow-2xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Image & Stats Overlay */}
            <div className="lg:col-span-6 relative rounded-2xl overflow-hidden aspect-[16/10] bg-[#050505]">
              <img
                src={activeEvent.image}
                alt={activeEvent.title}
                className="w-full h-full object-cover filter contrast-125 brightness-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />

              {/* Year Stamp */}
              <div className="absolute top-4 left-4">
                <Badge variant="red" size="md">
                  {activeEvent.year} ARCHIVE
                </Badge>
              </div>

              {/* Bottom Quick Stats */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between p-3 rounded-xl bg-[#050505]/90 backdrop-blur-md border border-[#2A2A2A] text-xs font-mono">
                <div className="flex items-center gap-2 text-white">
                  <Users className="w-4 h-4 text-[#E50914]" />
                  <span>{activeEvent.participants}+ Athletes</span>
                </div>
                <div className="flex items-center gap-2 text-[#E50914] font-bold">
                  <Trophy className="w-4 h-4" />
                  <span>{activeEvent.medalsTotal}</span>
                </div>
              </div>
            </div>

            {/* Right Details Block */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <div className="flex items-center gap-3 text-xs font-mono text-[#E50914] font-bold mb-2">
                  <Calendar className="w-4 h-4" />
                  <span>{activeEvent.date}</span>
                  <span className="text-[#2A2A2A]">•</span>
                  <MapPin className="w-4 h-4 text-[#B3B3B3]" />
                  <span className="text-[#B3B3B3]">{activeEvent.location}</span>
                </div>

                <h3 className="text-3xl sm:text-4xl font-display-sports font-black text-white uppercase leading-tight mb-4">
                  {activeEvent.title}
                </h3>

                <p className="text-sm text-[#B3B3B3] leading-relaxed mb-6">
                  {activeEvent.summary}
                </p>

                {/* Key Highlights */}
                <div className="space-y-2.5 mb-8">
                  <h4 className="text-xs font-mono text-white font-bold uppercase tracking-wider">
                    CHAMPIONSHIP HIGHLIGHTS:
                  </h4>
                  {activeEvent.highlights.map((hl, index) => (
                    <div key={index} className="flex items-center gap-2 text-xs text-[#B3B3B3]">
                      <div className="w-4 h-4 rounded-full bg-[#E50914]/20 border border-[#E50914]/50 flex items-center justify-center shrink-0">
                        <Check className="w-2.5 h-2.5 text-[#E50914]" />
                      </div>
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* View Media Gallery Button */}
              <div className="pt-4 border-t border-[#2A2A2A]">
                <Button
                  variant="outline"
                  size="lg"
                  iconLeft={<ImageIcon className="w-4 h-4 text-[#E50914]" />}
                  iconRight={<ExternalLink className="w-4 h-4" />}
                  onClick={() => navigate('/gallery')}
                  className="w-full sm:w-auto"
                >
                  View Photo & Video Gallery
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
};
