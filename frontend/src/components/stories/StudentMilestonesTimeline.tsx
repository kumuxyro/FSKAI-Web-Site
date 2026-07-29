import React from 'react';
import { motion } from 'motion/react';
import { Award, CheckCircle2, Clock, Sparkles, BookOpen } from 'lucide-react';
import { STUDENT_MILESTONES } from '../../constants/stories';
import { Badge } from '../common/Badge';

export const StudentMilestonesTimeline: React.FC = () => {
  return (
    <section className="py-20 bg-[#050505] relative border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="red" className="text-xs uppercase font-bold tracking-widest px-3 py-1 mb-3">
            THE SHOTOKAN ROADMAP
          </Badge>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display">
            STUDENT MILESTONES & <span className="text-[#E50914]">BELT PROGRESSION</span>
          </h2>
          <p className="text-neutral-400 text-base sm:text-lg mt-3">
            Every champion’s journey at FSKAI follows a structured high-performance curriculum built on discipline, technical mastery, and athletic growth.
          </p>
        </div>

        {/* Timeline Items */}
        <div className="relative">
          {/* Vertical Connecting Line for Desktop */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#E50914] via-neutral-700 to-[#E50914] -translate-x-1/2" />

          <div className="space-y-12 relative">
            {STUDENT_MILESTONES.map((step, index) => {
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={step.stepNumber}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`flex flex-col lg:flex-row items-center gap-8 ${
                    isEven ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  {/* Content Card */}
                  <div className="w-full lg:w-1/2">
                    <div className="bg-neutral-900/70 border border-neutral-800 rounded-2xl p-6 sm:p-8 hover:border-red-600/60 transition-colors backdrop-blur-md">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <span
                            className="w-4 h-4 rounded-full border border-neutral-500 shadow-sm inline-block"
                            style={{ backgroundColor: step.beltColorHex }}
                          />
                          <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                            {step.beltBadge}
                          </span>
                        </div>

                        <span className="text-xs font-mono text-neutral-400 flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-[#E50914]" />
                          {step.duration}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-extrabold text-white font-display mb-2">
                        Stage {step.stepNumber}: {step.title}
                      </h3>

                      <p className="text-neutral-300 text-sm leading-relaxed mb-4">
                        {step.summary}
                      </p>

                      <div className="space-y-2 pt-3 border-t border-neutral-800/80">
                        <span className="text-xs font-bold text-neutral-400 font-mono uppercase tracking-wider block">
                          Key Curriculum Focus:
                        </span>
                        {step.keyLearnings.map((item, i) => (
                          <div key={i} className="flex items-start gap-2 text-xs text-neutral-300">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#E50914] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Center Node Badge */}
                  <div className="relative z-10 flex items-center justify-center shrink-0">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#E50914] text-white font-extrabold font-mono text-lg flex items-center justify-center shadow-xl shadow-red-950/60 border-4 border-[#050505]">
                      0{step.stepNumber}
                    </div>
                  </div>

                  {/* Empty Spacer Column for Desktop Grid Symmetry */}
                  <div className="hidden lg:block w-1/2" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StudentMilestonesTimeline;
