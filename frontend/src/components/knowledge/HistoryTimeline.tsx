import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, MapPin, Users, Award, ChevronRight, History } from 'lucide-react';
import { TIMELINE_MILESTONES } from '../../data/knowledgeData';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';

export const HistoryTimeline: React.FC = () => {
  const [selectedMilestoneId, setSelectedMilestoneId] = useState<string>(TIMELINE_MILESTONES[0].id);

  const activeMilestone = TIMELINE_MILESTONES.find((m) => m.id === selectedMilestoneId) || TIMELINE_MILESTONES[0];

  return (
    <Section id="history" variant="secondary">
      <SectionTitle
        eyebrow="Historical Journey"
        title="Chronology of Shotokan & FSKAI"
        subtitle="From secret Okinawan beach training grounds to global championship arenas under Sensei Sunil Gavaskar."
        badge="Timeline & Heritage"
      />

      <div className="mt-12 max-w-6xl mx-auto">
        {/* Timeline Horizontal Navigation Track */}
        <div className="relative mb-12">
          {/* Connector Bar */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 -translate-y-1/2 h-1 bg-[#2A2A2A] z-0" />

          {/* Node Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 relative z-10">
            {TIMELINE_MILESTONES.map((item, index) => {
              const isSelected = item.id === selectedMilestoneId;

              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedMilestoneId(item.id)}
                  className={`p-3 sm:p-4 rounded-xl border text-left transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? 'bg-[#E50914] border-[#E50914] text-[#FFFFFF] shadow-[0_0_20px_rgba(229,9,20,0.5)] scale-105'
                      : 'bg-[#141416] border-[#2A2A2A] text-[#B3B3B3] hover:text-[#FFFFFF] hover:border-[#E50914]/50'
                  }`}
                >
                  <div className={`text-[10px] font-sans font-extrabold tracking-widest uppercase mb-1 ${
                    isSelected ? 'text-[#FFFFFF]' : 'text-[#E50914]'
                  }`}>
                    {item.period}
                  </div>
                  <div className="font-display-sports font-bold text-xs sm:text-sm uppercase tracking-wide truncate">
                    {item.title.split(' ')[0]} {item.title.split(' ')[1]}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Milestone Detail Card Display */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeMilestone.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="bg-[#141416] border border-[#2A2A2A] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-2xl"
          >
            {/* Image Column */}
            <div className="lg:col-span-5 relative min-h-[280px] lg:min-h-full overflow-hidden">
              <img
                src={activeMilestone.image}
                alt={activeMilestone.title}
                className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141416] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#141416]" />
              
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2 z-10">
                {activeMilestone.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-md bg-[#050505]/80 backdrop-blur-md border border-[#2A2A2A] text-[10px] text-[#E50914] font-sans font-extrabold uppercase tracking-widest"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Content Column */}
            <div className="lg:col-span-7 p-6 sm:p-8 space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                {/* Header info */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2A2A2A] pb-4">
                  <div className="flex items-center gap-2 text-[#E50914] font-sans text-xs font-black uppercase tracking-widest">
                    <Clock className="w-4 h-4" />
                    <span>{activeMilestone.period}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-[#B3B3B3] font-sans font-semibold">
                    <MapPin className="w-3.5 h-3.5 text-[#E50914]" />
                    <span>{activeMilestone.location}</span>
                  </div>
                </div>

                {/* Title & Subtitle */}
                <div>
                  <h3 className="font-display-sports font-black text-2xl sm:text-3xl text-[#FFFFFF] uppercase tracking-wide">
                    {activeMilestone.title}
                  </h3>
                  <p className="text-sm font-sans text-[#E50914] font-semibold mt-1">
                    {activeMilestone.subtitle}
                  </p>
                </div>

                {/* Main Historical Paragraph */}
                <p className="text-sm text-[#CCCCCC] font-sans leading-relaxed">
                  {activeMilestone.description}
                </p>

                {/* Key Figures */}
                <div className="bg-[#0D0D0E] p-4 rounded-xl border border-[#2A2A2E] space-y-2">
                  <div className="text-xs font-sans font-extrabold uppercase tracking-wider text-[#FFFFFF] flex items-center gap-2">
                    <Users className="w-4 h-4 text-[#E50914]" />
                    Key Historical Figures
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeMilestone.keyFigures.map((figure, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 rounded-lg bg-[#1F1F24] border border-[#2A2A2A] text-xs text-[#E5E5E5] font-sans font-semibold"
                      >
                        {figure}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Historical Impact */}
                <div className="bg-[#0D0D0E] p-4 rounded-xl border border-[#2A2A2E] space-y-1">
                  <div className="text-xs font-sans font-extrabold uppercase tracking-wider text-[#E50914] flex items-center gap-2">
                    <Award className="w-4 h-4" />
                    Historical & Technical Legacy
                  </div>
                  <p className="text-xs text-[#B3B3B3] font-sans leading-relaxed">
                    {activeMilestone.historicalImpact}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </Section>
  );
};
