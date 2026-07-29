import React from 'react';
import { motion } from 'motion/react';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { HeartHandshake, ShieldCheck, Flame, Award, Sparkles, Heart, Compass, CheckCircle2 } from 'lucide-react';

export const AboutCoreValues: React.FC = () => {
  const coreValues = [
    {
      title: 'Respect',
      tag: 'REI',
      desc: 'Bowing to teachers, teammates, opponents, and rules. Respect forms the bedrock of true martial virtue.',
      icon: HeartHandshake,
    },
    {
      title: 'Discipline',
      tag: 'SHINJIN',
      desc: 'Punctuality, consistency, and absolute focus during training. Mastering self-control under fatigue.',
      icon: ShieldCheck,
    },
    {
      title: 'Courage',
      tag: 'YŪKI',
      desc: 'Facing fear, competition anxiety, and life challenges with an indomitable mindset and calm posture.',
      icon: Flame,
    },
    {
      title: 'Leadership',
      tag: 'SENSEI-DO',
      desc: 'Guiding junior belts, serving as role models, and standing up for ethical principles in society.',
      icon: Award,
    },
    {
      title: 'Confidence',
      tag: 'KIME',
      desc: 'Belief born of rigorous preparation and muscle memory. Knowing your physical capabilities allows peace.',
      icon: Sparkles,
    },
    {
      title: 'Humility',
      tag: 'ZANSHIN',
      desc: 'Remaining egoless regardless of championship gold medals. Continuous learning is the hallmark of a master.',
      icon: Heart,
    },
    {
      title: 'Perseverance',
      tag: 'NINTAI',
      desc: 'Pushing through exhaustion, injury rehab, and defeat. Seven times down, eight times up.',
      icon: Compass,
    },
    {
      title: 'Responsibility',
      tag: 'SEKININ',
      desc: 'Accountability for actions, words, and community safety. FSKAI members protect those in need.',
      icon: CheckCircle2,
    },
  ];

  return (
    <Section variant="primary" id="core-values">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          eyebrow="Ethical Creed"
          title="OUR CORE VALUES"
          subtitle="The moral compass that shapes every member of Funakoshi Shotokan Karate Association International."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {coreValues.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
              >
                <Card
                  variant="glass"
                  hoverEffect
                  className="h-full p-6 relative overflow-hidden group border border-[#2A2A2A] hover:border-[#E50914] transition-all flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-lg bg-[#E50914]/15 border border-[#E50914]/30 flex items-center justify-center text-[#E50914] group-hover:scale-110 transition-transform duration-300 shadow-[0_0_15px_rgba(229,9,20,0.3)]">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <Badge variant="red">{item.tag}</Badge>
                  </div>

                  <div>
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
