import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, ChevronRight, ChevronLeft, Award, Sparkles, Quote, MapPin, Calendar, CheckCircle2 } from 'lucide-react';
import { FEATURED_STUDENT_JOURNEY } from '../../constants/stories';
import { Badge } from '../common/Badge';

export const FeaturedStudentJourney: React.FC = () => {
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const journey = FEATURED_STUDENT_JOURNEY;
  const currentStage = journey.stages[activeStageIndex];

  const handleNext = () => {
    setActiveStageIndex((prev) => (prev + 1) % journey.stages.length);
  };

  const handlePrev = () => {
    setActiveStageIndex((prev) => (prev - 1 + journey.stages.length) % journey.stages.length);
  };

  return (
    <section className="py-20 bg-[#0A0A0A] relative overflow-hidden border-t border-b border-neutral-800/80">
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#E50914]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Badge variant="red" className="text-xs uppercase font-bold tracking-widest px-3 py-1">
                FEATURED STUDENT JOURNEY
              </Badge>
              <span className="text-neutral-500 text-xs uppercase font-mono tracking-wider">Documentary Focus</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display">
              FROM WHITE BELT NOVICE TO <span className="text-[#E50914]">NATIONAL GOLD</span>
            </h2>
            <p className="text-neutral-400 max-w-2xl text-base sm:text-lg mt-2">
              Trace the real transformation of an FSKAI student across years of relentless dojo training, belt gradings, and competitive victories.
            </p>
          </div>

          <div className="mt-6 md:mt-0 flex items-center gap-3">
            <button
              onClick={handlePrev}
              className="w-12 h-12 rounded-full bg-neutral-900 border border-neutral-700 hover:border-red-600 flex items-center justify-center text-white transition-all hover:scale-105 active:scale-95"
              aria-label="Previous Stage"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <span className="text-neutral-400 font-mono text-sm">
              Stage <span className="text-white font-bold">{activeStageIndex + 1}</span> / {journey.stages.length}
            </span>
            <button
              onClick={handleNext}
              className="w-12 h-12 rounded-full bg-[#E50914] hover:bg-red-700 flex items-center justify-center text-white transition-all hover:scale-105 active:scale-95 shadow-lg shadow-red-900/40"
              aria-label="Next Stage"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Main Journey Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Student Bio & Photo */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl bg-neutral-900/80 border border-neutral-800 p-6 sm:p-8 relative overflow-hidden backdrop-blur-md">
            <div className="relative z-10">
              <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden mb-6 group border border-neutral-700/60">
                <img
                  src={journey.image}
                  alt={journey.name}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <Badge variant="red" size="md" className="font-bold tracking-wide">
                    {journey.currentRank}
                  </Badge>
                  <span className="text-xs font-mono text-neutral-300 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded">
                    {journey.yearsTraining}
                  </span>
                </div>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
                {journey.name}
              </h3>
              <p className="text-[#E50914] font-semibold text-sm mt-1">{journey.title}</p>
              
              <div className="flex items-center gap-2 text-xs text-neutral-400 mt-2">
                <MapPin className="w-3.5 h-3.5 text-neutral-500" />
                {journey.dojo}
              </div>

              <div className="mt-6 p-4 rounded-xl bg-black/50 border border-neutral-800/80 relative">
                <Quote className="w-6 h-6 text-[#E50914]/40 absolute top-2 right-2" />
                <p className="text-neutral-300 text-sm italic relative z-10">
                  "{journey.quote}"
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Stage Showcase & Interactive Timeline */}
          <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl bg-neutral-900/40 border border-neutral-800/80 p-6 sm:p-8 backdrop-blur-md">
            {/* Timeline Stage Indicators */}
            <div className="mb-8 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-neutral-700">
              <div className="flex items-center gap-3 min-w-[550px]">
                {journey.stages.map((stg, idx) => {
                  const isActive = idx === activeStageIndex;
                  return (
                    <button
                      key={stg.year + idx}
                      onClick={() => setActiveStageIndex(idx)}
                      className={`flex-1 p-3 rounded-xl border text-left transition-all ${
                        isActive
                          ? 'bg-[#E50914] border-red-500 text-white shadow-lg shadow-red-900/30'
                          : 'bg-neutral-900/90 border-neutral-800 text-neutral-400 hover:border-neutral-700 hover:text-white'
                      }`}
                    >
                      <div className="text-xs font-mono font-bold opacity-80">{stg.year}</div>
                      <div className="text-xs font-bold truncate mt-0.5">{stg.stageTitle}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Stage Content Card with Motion */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStageIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="flex-1 flex flex-col justify-between bg-black/60 rounded-xl p-6 border border-neutral-800"
              >
                <div>
                  <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                    <span className="text-3xl sm:text-4xl font-extrabold text-[#E50914] font-mono">
                      {currentStage.year}
                    </span>
                    <Badge variant="outline" className="border-red-600/50 text-red-400 bg-red-950/20 px-3 py-1 text-xs">
                      {currentStage.highlightBadge}
                    </Badge>
                  </div>

                  <h4 className="text-2xl font-bold text-white mb-1 font-display">
                    {currentStage.stageTitle}: <span className="text-neutral-300 font-normal">{currentStage.subtitle}</span>
                  </h4>

                  <p className="text-neutral-300 text-base leading-relaxed mt-4">
                    {currentStage.description}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-neutral-800/80 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-neutral-400 font-mono">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    Verified FSKAI Dojo Record
                  </div>
                  
                  <div className="text-xs text-neutral-500 font-mono">
                    Phase {activeStageIndex + 1} of {journey.stages.length}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedStudentJourney;
