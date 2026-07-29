import React from 'react';
import { motion } from 'motion/react';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { ShieldCheck, Flame, HeartHandshake, Award, Sparkles, Heart, Compass, Scale } from 'lucide-react';

export const AboutPhilosophy: React.FC = () => {
  const philosophyPillars = [
    {
      title: 'Shotokan Karate',
      kanji: '松濤館',
      sub: 'AUTHENTIC LINEAGE',
      desc: 'Grounding every kick, block, and punch in the authentic Japanese lineage of Sensei Gichin Funakoshi. Focus on maximum kime power and kinetic alignment.',
      icon: Flame,
    },
    {
      title: 'Discipline',
      kanji: '自律',
      sub: 'UNCOMPROMISING RIGOR',
      desc: 'Self-control on and off the tatami. Punctuality, physical effort, and mental endurance forge an invincible spirit that thrives under pressure.',
      icon: ShieldCheck,
    },
    {
      title: 'Respect',
      kanji: '礼儀',
      sub: 'REI & COURTESY',
      desc: 'Martial arts begins and ends with respect. Honoring instructors, senior ranks, parents, and opponents creates genuine athletic maturity.',
      icon: HeartHandshake,
    },
    {
      title: 'Integrity',
      kanji: '誠実',
      sub: 'MORAL INTEGRITY',
      desc: 'Standing firm for moral truth, fair competition, and honesty. FSKAI black belts carry an unblemished record of sportsmanship worldwide.',
      icon: Scale,
    },
    {
      title: 'Leadership',
      kanji: '統率',
      sub: 'COMMUNITY IMPACT',
      desc: 'Elevating students into mentors who serve their communities, lead youth teams, and inspire others through selfless dedication.',
      icon: Award,
    },
    {
      title: 'Self Improvement',
      kanji: 'Kaizen / 改善',
      sub: 'KAIZEN MINDSET',
      desc: 'Relentless daily 1% improvement. Constant refining of kata stances, kumite timing, flexibility, and emotional poise.',
      icon: Sparkles,
    },
    {
      title: 'Humility',
      kanji: '謙虚',
      sub: 'EGOLESSNESS',
      desc: 'The higher the rank, the deeper the bow. Humility opens the mind to lifelong learning and shields the athlete from hubris.',
      icon: Heart,
    },
    {
      title: 'Character Building',
      kanji: '人格',
      sub: 'DOJO KUN',
      desc: 'The ultimate aim of Karate lies not in victory or defeat, but in the perfection of the character of its participants.',
      icon: Compass,
    },
  ];

  return (
    <Section variant="secondary" id="philosophy" hasGrid>
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          eyebrow="Foundation & Principles"
          title="OUR PHILOSOPHY"
          subtitle="Eight sacred pillars guiding every training session, Dan grading, and international competition squad under FSKAI."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {philosophyPillars.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
              >
                <Card
                  variant="glass"
                  hoverEffect
                  className="h-full p-6 relative overflow-hidden group border border-[#2A2A2A] hover:border-[#E50914] transition-all flex flex-col justify-between"
                >
                  {/* Subtle Red Top Accent */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-[#E50914] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-11 h-11 rounded-lg bg-[#E50914]/15 border border-[#E50914]/30 flex items-center justify-center text-[#E50914] group-hover:scale-110 transition-transform duration-300 shadow-[0_0_15px_rgba(229,9,20,0.3)]">
                        <IconComp className="w-5 h-5" />
                      </div>

                      <span className="text-xs font-display-sports font-black text-[#E50914] bg-[#181818] px-2.5 py-1 rounded border border-[#2A2A2A]">
                        {item.kanji}
                      </span>
                    </div>

                    <div className="text-[10px] font-mono text-[#E50914] font-extrabold uppercase tracking-widest mb-1">
                      {item.sub}
                    </div>

                    <h3 className="text-xl font-display-sports font-black text-white uppercase mb-2 group-hover:text-[#E50914] transition-colors">
                      {item.title}
                    </h3>

                    <p className="text-xs text-[#B3B3B3] leading-relaxed">
                      {item.desc}
                    </p>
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
