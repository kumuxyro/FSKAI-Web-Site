import React from 'react';
import { motion } from 'motion/react';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Image as ImageIcon, Video, Calendar, Trophy, Award, Users, Sparkles } from 'lucide-react';

export const MediaStatistics: React.FC = () => {
  const mediaStats = [
    {
      label: 'Archived Photos',
      value: '10,000+',
      sub: 'High-Res Action & Ceremonies',
      icon: ImageIcon,
      badge: 'DIGITAL VAULT',
    },
    {
      label: 'HD Video Clips',
      value: '500+',
      sub: 'Championship Bouts & Kata',
      icon: Video,
      badge: '4K FOOTAGE',
    },
    {
      label: 'Sanctioned Events',
      value: '120+',
      sub: 'Documented Meets & Trials',
      icon: Calendar,
      badge: 'STATE & NATIONAL',
    },
    {
      label: 'Championships',
      value: '45+',
      sub: 'Podium Finish Galleries',
      icon: Trophy,
      badge: 'WKF ACCREDITED',
    },
    {
      label: 'Technical Seminars',
      value: '200+',
      sub: 'Masterclass Instruction Clips',
      icon: Award,
      badge: 'KATA & KUMITE',
    },
    {
      label: 'Students Featured',
      value: '25,000+',
      sub: 'In Action Across 18 Nations',
      icon: Users,
      badge: 'GLOBAL MEMBERS',
    },
  ];

  return (
    <Section variant="primary" id="media-statistics" className="py-20">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          eyebrow="Quantifiable Footprint"
          title="MEDIA STATISTICS"
          subtitle="Three decades of continuous digital archiving documenting martial arts excellence worldwide."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {mediaStats.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
              >
                <Card
                  variant="surface"
                  redAccentBorder
                  hoverEffect
                  className="p-8 h-full flex flex-col justify-between group border border-[#2A2A2A] relative overflow-hidden"
                >
                  {/* Subtle Red Flare */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#E50914]/10 rounded-full blur-2xl group-hover:bg-[#E50914]/20 transition-colors duration-500 pointer-events-none" />

                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-xl bg-[#181818] border border-[#2A2A2A] group-hover:bg-[#E50914] group-hover:text-white flex items-center justify-center text-[#E50914] transition-all duration-300 shadow-[0_0_20px_rgba(229,9,20,0.3)]">
                        <IconComp className="w-6 h-6" />
                      </div>
                      <Badge variant="red">{item.badge}</Badge>
                    </div>

                    <div className="text-4xl sm:text-5xl font-display-sports font-black text-white group-hover:text-[#E50914] transition-colors mb-2 tracking-tight">
                      {item.value}
                    </div>

                    <h3 className="text-lg font-display-sports font-black text-white uppercase mb-1">
                      {item.label}
                    </h3>

                    <p className="text-xs text-[#B3B3B3] font-mono uppercase tracking-wider">
                      {item.sub}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#2A2A2A] flex items-center justify-between text-[10px] font-mono text-[#E50914] font-extrabold uppercase">
                    <span>FSKAI DIGITAL MEDIA RECORD</span>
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
