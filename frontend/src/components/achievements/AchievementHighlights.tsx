import React from 'react';
import { motion } from 'motion/react';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Trophy, Award, Medal, Crown, Users, Calendar, Flag, Sparkles } from 'lucide-react';

export const AchievementHighlights: React.FC = () => {
  const highlightStats = [
    {
      label: 'National Championships',
      value: '45+',
      sub: 'Sanctioned Federation Wins',
      icon: Flag,
      badge: 'NATIONAL PODIUM',
      color: 'from-[#E50914] to-red-800',
    },
    {
      label: 'International Championships',
      value: '28+',
      sub: 'Asian & WKF Sanctioned Meets',
      icon: Trophy,
      badge: 'GLOBAL STANDING',
      color: 'from-amber-500 to-amber-700',
    },
    {
      label: 'Gold Medals Won',
      value: '350+',
      sub: 'Individual & Team Kata/Kumite',
      icon: Medal,
      badge: 'GOLD VICTORY',
      color: 'from-yellow-400 to-amber-600',
    },
    {
      label: 'Silver Medals Won',
      value: '280+',
      sub: 'National & State Finals',
      icon: Award,
      badge: 'SILVER STANDING',
      color: 'from-slate-300 to-slate-500',
    },
    {
      label: 'Bronze Medals Won',
      value: '190+',
      sub: 'Continental Championship Podiums',
      icon: Crown,
      badge: 'BRONZE PODIUM',
      color: 'from-amber-700 to-orange-900',
    },
    {
      label: 'Students Certified',
      value: '25,000+',
      sub: 'Across 18+ Member Nations',
      icon: Users,
      badge: 'REGISTERED RANKS',
      color: 'from-red-600 to-red-900',
    },
    {
      label: 'Years of Excellence',
      value: '30+',
      sub: 'Continuous Martial Arts Leadership',
      icon: Calendar,
      badge: 'SINCE 1995',
      color: 'from-red-500 to-amber-500',
    },
  ];

  return (
    <Section variant="secondary" id="achievement-highlights" hasGrid className="py-24">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          eyebrow="Trophy Cabinet & Records"
          title="ACHIEVEMENT HIGHLIGHTS"
          subtitle="Quantifiable excellence forging a legacy of championship victories and world-class athletic certifications."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {highlightStats.map((item, idx) => {
            const IconComp = item.icon;
            const isSpanTwo = idx === 0 || idx === 1; // Make first two cards visually prominent
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={isSpanTwo ? 'sm:col-span-2 lg:col-span-2' : ''}
              >
                <Card
                  variant="surface"
                  redAccentBorder
                  hoverEffect
                  className="p-8 h-full flex flex-col justify-between group relative overflow-hidden border border-[#2A2A2A]"
                >
                  {/* Subtle Red Flare in Card Background */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#E50914]/10 rounded-full blur-2xl group-hover:bg-[#E50914]/25 transition-colors duration-500 pointer-events-none" />

                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-xl bg-[#181818] border border-[#2A2A2A] group-hover:bg-[#E50914] group-hover:text-white flex items-center justify-center text-[#E50914] transition-all duration-300 shadow-[0_0_20px_rgba(229,9,20,0.3)]">
                        <IconComp className="w-6 h-6" />
                      </div>
                      <Badge variant="red">{item.badge}</Badge>
                    </div>

                    <div className="text-4xl sm:text-6xl font-display-sports font-black text-white group-hover:text-[#E50914] transition-colors mb-2 tracking-tight">
                      {item.value}
                    </div>

                    <h3 className="text-xl font-display-sports font-black text-white uppercase mb-1">
                      {item.label}
                    </h3>

                    <p className="text-xs text-[#B3B3B3] font-mono uppercase tracking-wider">
                      {item.sub}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#2A2A2A] flex items-center justify-between text-[10px] font-mono text-[#E50914] font-extrabold uppercase">
                    <span>FSKAI ACCREDITED RECORD</span>
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
};
