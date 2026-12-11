import React from 'react';
import { motion } from 'motion/react';
import { Award, Shield, CheckCircle2, Sparkles, BookOpen, HeartHandshake } from 'lucide-react';
import { INSTRUCTOR_SPOTLIGHT } from '../../constants/stories';
import { Badge } from '../common/Badge';
import { useSiteMedia } from '../../contexts/SiteMediaContext';

export const InstructorSpotlight: React.FC = () => {
  const { getSlotImage, getSlotCollection } = useSiteMedia();
  const managedInstructorPhotos = getSlotCollection('instructors_gallery');
  const senseiPortrait = getSlotImage('sensei_profile_portrait', INSTRUCTOR_SPOTLIGHT[0]?.image || '');
  return (
    <section className="py-20 bg-[#0A0A0A] relative border-t border-b border-neutral-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="red" className="text-xs uppercase font-bold tracking-widest px-3 py-1 mb-3">
            ARCHITECTS OF CHAMPIONS
          </Badge>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display">
            MEET THE SENIOR <span className="text-[#E50914]">SENSEIS</span>
          </h2>
          <p className="text-neutral-400 text-base sm:text-lg mt-3">
            Behind every black belt diploma, national medal, and life transformation stands FSKAI’s world-class faculty led by Founder Sensei Sunil Gavaskar.
          </p>
        </div>

        {/* Instructor Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {INSTRUCTOR_SPOTLIGHT.map((inst, index) => (
            <motion.div
              key={inst.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-neutral-900/60 rounded-2xl border border-neutral-800 p-6 sm:p-8 flex flex-col justify-between hover:border-red-600/60 transition-all duration-300"
            >
              <div>
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 mb-6">
                  <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden shrink-0 border-2 border-red-600/80 shadow-xl">
                    <img
                      src={
                        /sunil\s+gavaskar/i.test(inst.name) && senseiPortrait.mediaId
                          ? senseiPortrait.url
                          : managedInstructorPhotos[index]?.optimizedUrl ||
                            managedInstructorPhotos[index]?.url ||
                            inst.image
                      }
                      alt={inst.name}
                      loading="lazy"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>

                  <div>
                    <Badge variant="red" size="sm" className="mb-1 font-bold text-[10px] uppercase tracking-wider">
                      {inst.danRank}
                    </Badge>
                    <h3 className="text-2xl font-extrabold text-white font-display">
                      {inst.name}
                    </h3>
                    <p className="text-neutral-400 text-xs sm:text-sm font-medium mt-0.5">
                      {inst.role}
                    </p>
                    <p className="text-[#E50914] text-xs font-mono font-bold mt-1">
                      {inst.experienceYears}+ Years International Coaching
                    </p>
                  </div>
                </div>

                {/* Philosophy */}
                <div className="p-4 rounded-xl bg-black/60 border border-neutral-800 mb-6">
                  <span className="text-xs font-bold text-neutral-400 uppercase tracking-wider font-mono block mb-1">
                    Teaching Philosophy
                  </span>
                  <p className="text-neutral-300 text-sm italic leading-relaxed">
                    "{inst.teachingPhilosophy}"
                  </p>
                </div>

                {/* Key Achievements List */}
                <div className="space-y-2 mb-6">
                  <span className="text-xs font-bold text-neutral-400 uppercase tracking-wider font-mono block mb-2">
                    Faculty Milestones
                  </span>
                  {inst.achievements.map((ach, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-neutral-300">
                      <CheckCircle2 className="w-4 h-4 text-[#E50914] shrink-0 mt-0.5" />
                      <span>{ach}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Specialty Tag */}
              <div className="pt-4 border-t border-neutral-800 flex items-center justify-between">
                <span className="text-xs text-neutral-400 font-mono">Specialty:</span>
                <span className="text-xs font-bold text-amber-400 font-mono bg-amber-950/20 border border-amber-900/40 px-3 py-1 rounded-lg">
                  {inst.specialty}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InstructorSpotlight;
