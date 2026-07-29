import React from 'react';
import { motion } from 'motion/react';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';
import { Card } from '../common/Card';
import { Shield, Sparkles, CheckCircle2, Flame, Award, HeartHandshake } from 'lucide-react';

export const ValuesSection: React.FC = () => {
  const values = [
    {
      name: 'Respect',
      code: 'REI',
      desc: 'Bowing to tradition, seniors, opponents, and oneself. Every training session begins and ends with mutual respect and humility.',
      icon: HeartHandshake,
    },
    {
      name: 'Discipline',
      code: 'SHIN',
      desc: 'Unwavering commitment to daily training, physical repetition, and punctuality. Discipline turns potential into championship mastery.',
      icon: Flame,
    },
    {
      name: 'Integrity',
      code: 'GI',
      desc: 'Honesty in competition, fair play, and ethical conduct. FSKAI martial artists hold themselves to the highest moral standards.',
      icon: Shield,
    },
    {
      name: 'Leadership',
      code: 'SENSEI',
      desc: 'Leading by personal example, mentoring junior belts, and uplifting community spirit through accountable action.',
      icon: Award,
    },
    {
      name: 'Confidence',
      code: 'KIME',
      desc: 'Developing fearless self-belief, poise under pressure, and mental stillness in conflict situations.',
      icon: Sparkles,
    },
    {
      name: 'Perseverance',
      code: 'NINTAI',
      desc: 'Pushing past physical fatigue, setbacks, and injury with indomitable resilience until victory is achieved.',
      icon: CheckCircle2,
    },
  ];

  return (
    <Section variant="secondary" id="values" hasGrid>
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          eyebrow="The Code of Conduct"
          title="OUR VALUES"
          subtitle="The core martial pillars that govern every athlete, instructor, and dojo under Funakoshi Shotokan Karate Association International."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {values.map((v, idx) => {
            const IconComp = v.icon;
            return (
              <motion.div
                key={v.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <Card
                  variant="glass"
                  hoverEffect
                  className="h-full p-8 relative overflow-hidden group border border-[#2A2A2A] hover:border-[#E50914] transition-all"
                >
                  {/* Glowing subtle top accent */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#E50914] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-lg bg-[#E50914]/15 border border-[#E50914]/40 flex items-center justify-center text-[#E50914] group-hover:scale-110 transition-transform duration-300">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono font-extrabold text-[#E50914] uppercase tracking-widest bg-[#181818] px-3 py-1 rounded border border-[#2A2A2A]">
                      {v.code}
                    </span>
                  </div>

                  <h3 className="text-2xl font-display-sports font-black text-white uppercase mb-3 tracking-wide group-hover:text-[#E50914] transition-colors">
                    {v.name}
                  </h3>

                  <p className="text-sm text-[#B3B3B3] leading-relaxed">
                    {v.desc}
                  </p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
};
