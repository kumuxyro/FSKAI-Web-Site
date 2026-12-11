import React from 'react';
import { motion } from 'motion/react';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { ShieldCheck, UserCheck, Globe2, Award, Trophy, HeartHandshake } from 'lucide-react';

export const AboutDifferentiators: React.FC = () => {
  const differentiators = [
    {
      title: 'Certified Training',
      badge: 'OFFICIAL ACCREDITATION',
      desc: 'All curriculums and Dan diplomas are certified directly under official FSKAI international registers and signed by Sensei Sunil Gavaskar.',
      icon: ShieldCheck,
    },
    {
      title: 'Professional Instructors',
      badge: 'MASTER PANELS',
      desc: 'Coached by 3rd Dan to 5th Dan black belt instructors with international referee licenses and proven competitive track records.',
      icon: UserCheck,
    },
    {
      title: 'International Standards',
      badge: 'WKF COMPLIANT',
      desc: 'Adhering to World Karate Federation guidelines, electronic point scoring systems, and standardized safety gear.',
      icon: Globe2,
    },
    {
      title: 'Structured Belt Progression',
      badge: 'TRANSPARENT PATHWAY',
      desc: 'Rigorous exam criteria evaluating physical execution, kata bunkai knowledge, sparring speed, and written dojo etiquette.',
      icon: Award,
    },
    {
      title: 'Tournament Preparation',
      badge: 'ELITE SQUAD',
      desc: 'Dedicated high-intensity competition camps for state, national, and international Open Karate Championships.',
      icon: Trophy,
    },
    {
      title: 'Character Development',
      badge: 'HOLISTIC GROWTH',
      desc: 'Focusing on youth focus, emotional resilience, executive stress reset, and academic/professional leadership.',
      icon: HeartHandshake,
    },
  ];

  return (
    <Section variant="primary" id="differentiators">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          eyebrow="Institution Advantages"
          title="WHAT MAKES FSKAI DIFFERENT"
          subtitle="Why thousands of athletes, parents, and international instructors choose Funakoshi Shotokan Karate Association International."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {differentiators.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <Card
                  variant="surface"
                  redAccentBorder
                  hoverEffect
                  className="h-full p-8 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-lg bg-[#181818] border border-[#2A2A2A] group-hover:bg-[#E50914] group-hover:text-white flex items-center justify-center text-[#E50914] transition-all duration-300 shadow-[0_0_15px_rgba(229,9,20,0.3)]">
                        <IconComp className="w-6 h-6" />
                      </div>
                      <Badge variant="outline">{item.badge}</Badge>
                    </div>

                    <h3 className="text-2xl font-display-sports font-black text-white uppercase mb-3 tracking-wide group-hover:text-[#E50914] transition-colors">
                      {item.title}
                    </h3>

                    <p className="text-sm text-[#B3B3B3] leading-relaxed">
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
