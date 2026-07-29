import React from 'react';
import { motion } from 'motion/react';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Globe, Users, ShieldCheck, Award, Building2, Trophy, Flame } from 'lucide-react';

export const AboutGlobalCommunity: React.FC = () => {
  const stats = [
    { label: 'Member Nations', value: '18+', icon: Globe, sub: 'Asia, Middle East, Europe' },
    { label: 'Active Athletes', value: '25,000+', icon: Users, sub: 'Cadets to Senior Competitors' },
    { label: 'Certified Instructors', value: '350+', icon: ShieldCheck, sub: 'Licensed Black Belt Senseis' },
    { label: 'Dan Black Belts Conferred', value: '1,200+', icon: Award, sub: 'Certified International Ranks' },
    { label: 'Affiliated Dojos', value: '85+', icon: Building2, sub: 'High-Performance Centers' },
    { label: 'Annual Championships & Seminars', value: '40+', icon: Trophy, sub: 'Global Calendar Events' },
  ];

  return (
    <Section variant="secondary" id="global-community" hasGrid className="py-24">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          eyebrow="Global Footprint"
          title="GLOBAL FSKAI COMMUNITY"
          subtitle="Connecting thousands of martial artists, instructors, referee panels, and championship venues across the world."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {stats.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <Card
                  variant="surface"
                  redAccentBorder
                  hoverEffect
                  className="p-8 h-full flex flex-col justify-between group"
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-lg bg-[#181818] border border-[#2A2A2A] group-hover:bg-[#E50914] group-hover:text-white flex items-center justify-center text-[#E50914] transition-all duration-300 shadow-[0_0_15px_rgba(229,9,20,0.3)]">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <Badge variant="red">FSKAI METRIC</Badge>
                  </div>

                  <div>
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
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
};
