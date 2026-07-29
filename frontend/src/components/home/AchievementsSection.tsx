import React from 'react';
import { motion } from 'motion/react';
import { Section } from '../../layouts/Section';
import { Trophy, Award, ShieldCheck, Calendar, Flame } from 'lucide-react';

export const AchievementsSection: React.FC = () => {
  const achievements = [
    {
      value: '1000+',
      label: 'Active Students',
      subtext: 'Across international training centers & hubs',
      icon: Trophy,
    },
    {
      value: '500+',
      label: 'Black Belts Certified',
      subtext: 'Graduated under international FSKAI Dan standards',
      icon: ShieldCheck,
    },
    {
      value: '100+',
      label: 'Championships Won',
      subtext: 'National, state & continental WKF titles',
      icon: Award,
    },
    {
      value: '20+',
      label: 'Years of Excellence',
      subtext: 'Continuous master instruction & leadership',
      icon: Calendar,
    },
  ];

  return (
    <Section variant="primary" id="achievements" className="py-24 bg-[#050505] border-y border-[#2A2A2A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 text-center">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111111] border border-[#2A2A2A] text-white text-xs font-sans font-extrabold tracking-widest uppercase mb-4 shadow-xl">
            <Flame className="w-3.5 h-3.5 text-[#E50914] fill-current animate-pulse" />
            <span>Proven Global Impact</span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-display-sports font-black text-white uppercase tracking-tight leading-none">
            LEGACY OF <span className="text-[#E50914]">VICTORY</span>
          </h2>
          <p className="text-base text-[#B3B3B3] max-w-2xl mx-auto mt-4 font-sans font-normal">
            Numbers that reflect three decades of unyielding dedication, master coaching, and international sports achievement.
          </p>
        </motion.div>

        {/* Counter Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {achievements.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="bg-[#111111] border border-[#2A2A2A] rounded-xl p-8 relative overflow-hidden group hover:border-[#E50914] transition-all duration-300 shadow-2xl"
              >
                {/* Red Corner Glow */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#E50914]/10 rounded-bl-full pointer-events-none group-hover:bg-[#E50914]/20 transition-colors" />

                <div className="w-12 h-12 rounded-lg bg-[#181818] border border-[#2A2A2A] flex items-center justify-center text-[#E50914] mx-auto mb-6 group-hover:bg-[#E50914] group-hover:text-white transition-all duration-300 shadow-[0_0_20px_rgba(229,9,20,0.3)]">
                  <IconComp className="w-6 h-6" />
                </div>

                <div className="text-4xl sm:text-5xl font-display-sports font-black text-white group-hover:text-[#E50914] transition-colors mb-2 tracking-tight">
                  {item.value}
                </div>

                <div className="text-lg font-display-sports font-extrabold text-white uppercase tracking-wide mb-2">
                  {item.label}
                </div>

                <p className="text-xs text-[#B3B3B3] font-sans font-normal leading-relaxed">
                  {item.subtext}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
};
