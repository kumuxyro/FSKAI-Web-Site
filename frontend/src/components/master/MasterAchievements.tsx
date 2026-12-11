import React from 'react';
import { motion } from 'motion/react';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Trophy, ShieldCheck, Users, Calendar, Award, Star, Flame } from 'lucide-react';

export const MasterAchievements: React.FC = () => {
  const achievements = [
    {
      title: 'National Championships',
      count: '40+ Titles',
      desc: 'Coached and managed state and national teams to consecutive WKF Kumite & Kata team titles.',
      icon: Trophy,
      badge: 'GOLD MEDALS',
    },
    {
      title: 'International Certifications',
      count: '5th Dan Black Belt',
      desc: 'Formally accredited by international Dan grading boards and World Karate Federation referee panels.',
      icon: ShieldCheck,
      badge: 'MASTER RANK',
    },
    {
      title: 'Students Trained',
      count: '15,000+',
      desc: 'Educated cadets, high-school athletes, executive adults, and professional martial artists across 3 decades.',
      icon: Users,
      badge: 'GLOBAL ALUMNI',
    },
    {
      title: 'Seminars & Master Clinics',
      count: '120+ Clinics',
      desc: 'Hosted international technical seminars on biomechanics, kata bunkai, and point sparring speed.',
      icon: Calendar,
      badge: '15 COUNTRIES',
    },
    {
      title: 'Awards & Honors',
      count: 'Lifetime Award',
      desc: 'Honored with Lifetime Contribution to Martial Arts Leadership awards by continental sports councils.',
      icon: Award,
      badge: 'HONORARY',
    },
    {
      title: 'Global Recognition',
      count: 'FSKAI Network',
      desc: 'Recognized by international dojo associations, referee commissions, and sports federations globally.',
      icon: Star,
      badge: 'WKF AFFILIATED',
    },
  ];

  return (
    <Section variant="secondary" id="achievements" hasGrid>
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          eyebrow="Trophies & Credentials"
          title="MASTER ACHIEVEMENTS"
          subtitle="Honors, certifications, and global recognitions earned across Sensei Sunil Gavaskar's distinguished career."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {achievements.map((item, idx) => {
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

                    <div className="text-3xl font-display-sports font-black text-[#E50914] mb-2 tracking-tight">
                      {item.count}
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
