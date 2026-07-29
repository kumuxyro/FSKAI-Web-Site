import React from 'react';
import { motion } from 'motion/react';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { HeartHandshake, Flame, Award, ShieldCheck, Sparkles, Heart } from 'lucide-react';

export const MasterPhilosophy: React.FC = () => {
  const principles = [
    {
      title: 'Respect',
      kanji: '礼',
      sub: 'REI & HUMILITY',
      desc: 'True martial art begins and ends with respect — for instructors, opponents, parents, and self. Bowing is not submissiveness; it is absolute composure.',
      icon: HeartHandshake,
    },
    {
      title: 'Discipline',
      kanji: '精',
      sub: 'SHINJIN & FOCUS',
      desc: 'Consistency on the tatami builds unshakeable mental habits. Physical sweat and repetition forge a mind that remains calm during life storms.',
      icon: Flame,
    },
    {
      title: 'Leadership',
      kanji: '師',
      sub: 'SENSEI-DO & MENTORSHIP',
      desc: 'True masters do not create followers; they elevate every student into a leader capable of serving their family, dojo, and nation with honor.',
      icon: Award,
    },
    {
      title: 'Character',
      kanji: '心',
      sub: 'KOKORO & INTEGRITY',
      desc: 'Technique without character is dangerous. FSKAI holds moral integrity as the ultimate black belt requirement before any kick or punch.',
      icon: ShieldCheck,
    },
    {
      title: 'Confidence',
      kanji: '気',
      sub: 'KIME & POISE',
      desc: 'Confidence is born of rigorous preparation. Knowing you can defend yourself allows you to walk with stillness and avoid foolish conflicts.',
      icon: Sparkles,
    },
    {
      title: 'Humility',
      kanji: '忍',
      sub: 'ZANSHIN & EGOLESSNESS',
      desc: 'The higher your Dan rank, the lower your head bows. Humility opens the door to infinite learning and lifelong athletic longevity.',
      icon: Heart,
    },
  ];

  return (
    <Section variant="primary" id="philosophy">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          eyebrow="Pedagogical Pillars"
          title="TEACHING PHILOSOPHY"
          subtitle="The moral foundation that Sensei Sunil Gavaskar instills in every student who steps onto the FSKAI tatami."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {principles.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <motion.div
                key={item.title}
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
                  {/* Subtle Red Top Bar */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-[#E50914] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-lg bg-[#E50914]/15 border border-[#E50914]/40 flex items-center justify-center text-[#E50914] group-hover:scale-110 transition-transform duration-300 shadow-[0_0_15px_rgba(229,9,20,0.3)]">
                      <IconComp className="w-6 h-6" />
                    </div>

                    <span className="text-xl font-display-sports font-black text-[#E50914] bg-[#181818] px-3 py-1 rounded border border-[#2A2A2A]">
                      {item.kanji}
                    </span>
                  </div>

                  <div className="text-xs font-mono text-[#E50914] font-extrabold uppercase tracking-widest mb-1">
                    {item.sub}
                  </div>

                  <h3 className="text-3xl font-display-sports font-black text-white uppercase mb-3 tracking-wide group-hover:text-[#E50914] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-sm text-[#B3B3B3] leading-relaxed">
                    {item.desc}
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
