import React from 'react';
import { motion } from 'motion/react';
import { Heart, Shield } from 'lucide-react';
import { TRIBUTE_COPY } from '../../constants/academy';

export const TributeSection: React.FC = () => {
  return (
    <section className="py-24 bg-[#050505] text-[#FFFFFF] border-t border-[#2A2A2A] relative overflow-hidden" id="tribute">
      {/* Background Subtle Noise & Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-[#E50914]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          {/* Top Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111111] border border-[#2A2A2A] text-[10px] font-sans font-extrabold uppercase tracking-[0.25em] text-[#E50914]">
            <Heart className="w-3 h-3 fill-current text-[#E50914]" />
            <span>Gratitude & Respect</span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-5xl font-display-sports font-black text-white uppercase tracking-wider">
            A Tribute
          </h2>

          {/* Body Text */}
          <div className="space-y-4 text-sm sm:text-base text-[#B3B3B3] font-sans font-normal leading-relaxed max-w-2xl mx-auto">
            <p>
              This website was crafted with deep respect, gratitude and admiration as a tribute to{' '}
              <span className="text-white font-bold tracking-wide uppercase">Sensei Sunil Gavaskar</span>.
            </p>
            <p>
              Every section reflects the discipline, dedication and values that Sensei has inspired in countless students.
            </p>
            <p className="text-white font-medium italic pt-2">
              Thank you for being more than a teacher. <br />
              For being a mentor. <br />
              A guide. <br />
              An inspiration.
            </p>
          </div>

          {/* Developer Credit */}
          <div className="pt-8 border-t border-[#2A2A2A]/60">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#B3B3B3]">
              {TRIBUTE_COPY.developerCredit}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
