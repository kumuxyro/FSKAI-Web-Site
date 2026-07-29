import React from 'react';
import { motion } from 'motion/react';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Globe, Award, ShieldCheck, Heart, Trophy, Users, Sparkles } from 'lucide-react';

export const WhyJoinFSKAI: React.FC = () => {
  const reasons = [
    {
      title: 'INTERNATIONAL STANDARDS',
      subtitle: 'World Karate Federation (WKF) & SKIF Syllabi',
      description:
        'Grading certifications, technical belt progressions, and kata standards strictly aligned with global Shotokan governing bodies.',
      icon: Globe,
      badge: 'GLOBAL RECOGNITION',
    },
    {
      title: 'CERTIFIED TRAINING',
      subtitle: 'Black Belt Instructors Under Sensei Gavaskar',
      description:
        'All head instructors hold accredited Dan ranks with decades of competitive and pedagogical instruction experience.',
      icon: Award,
      badge: 'ACCREDITED FACULTY',
    },
    {
      title: 'PROFESSIONAL GUIDANCE',
      subtitle: 'Biomechanical Technique & Reaction Analytics',
      description:
        'Individual performance tracking, posture evaluation, reaction speed metrics, and personalized stance corrections.',
      icon: ShieldCheck,
      badge: 'HIGH PERFORMANCE',
    },
    {
      title: 'CHARACTER DEVELOPMENT',
      subtitle: 'Traditional Dojo Kun Values & Self-Discipline',
      description:
        'Inculcating humbleness, mental focus under pressure, emotional resilience, integrity, and lifelong respect.',
      icon: Heart,
      badge: 'DOJO ETHICS',
    },
    {
      title: 'COMPETITION OPPORTUNITIES',
      subtitle: 'Pathway to State, National & Asian Championship Meets',
      description:
        'Direct access to sanctioned WKF tournaments, electronic point Kumite sparring leagues, and international Open cups.',
      icon: Trophy,
      badge: 'MEDAL PATHWAY',
    },
    {
      title: 'LEADERSHIP SKILLS',
      subtitle: 'Junior Mentorship & Cadet Assistant Roles',
      description:
        'Empowering students with public confidence, team communication, emergency self-defense instinct, and youth leadership.',
      icon: Users,
      badge: 'FUTURE LEADERS',
    },
  ];

  return (
    <Section variant="secondary" id="why-join-fskai" hasGrid className="py-20">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          eyebrow="The FSKAI Distinction"
          title="WHY JOIN FSKAI"
          subtitle="Discover why over 25,000 athletes choose Funakoshi Shotokan Karate Association International for their martial arts growth."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {reasons.map((item, idx) => {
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
                  variant="surface"
                  redAccentBorder
                  hoverEffect
                  className="p-8 h-full flex flex-col justify-between border border-[#2A2A2A] relative group overflow-hidden"
                >
                  {/* Hover Subtle Red Flare */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#E50914]/10 rounded-full blur-2xl group-hover:bg-[#E50914]/25 transition-colors duration-500 pointer-events-none" />

                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-xl bg-[#181818] border border-[#2A2A2A] group-hover:bg-[#E50914] group-hover:text-white flex items-center justify-center text-[#E50914] transition-all duration-300 shadow-[0_0_20px_rgba(229,9,20,0.3)]">
                        <IconComp className="w-6 h-6" />
                      </div>
                      <Badge variant="red">{item.badge}</Badge>
                    </div>

                    <h3 className="text-2xl font-display-sports font-black text-white uppercase group-hover:text-[#E50914] transition-colors leading-tight mb-2">
                      {item.title}
                    </h3>

                    <p className="text-xs font-mono text-[#E50914] font-extrabold uppercase mb-3">
                      {item.subtitle}
                    </p>

                    <p className="text-xs text-[#B3B3B3] leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-[#2A2A2A] flex items-center justify-between text-[10px] font-mono text-[#B3B3B3]">
                    <span>FSKAI INTERNATIONAL PILLAR</span>
                    <Sparkles className="w-3.5 h-3.5 text-[#E50914]" />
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
