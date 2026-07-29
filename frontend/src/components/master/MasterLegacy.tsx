import React from 'react';
import { motion } from 'motion/react';
import { Section } from '../../layouts/Section';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Flame, Award, Globe, Shield, Users, Heart } from 'lucide-react';

export const MasterLegacy: React.FC = () => {
  const pillars = [
    {
      title: 'Generations of Black Belts',
      desc: 'Over 1,000 black belts trained and graded under Sensei Sunil Gavaskar now lead dojos, referee panels, and national martial arts commissions across multiple countries.',
      icon: Award,
    },
    {
      title: 'WKF Competitive Standard',
      desc: 'Integrating scientific biomechanics, physical conditioning, and video analysis into Shotokan Kumite to ensure FSKAI athletes consistently reach championship podiums.',
      icon: Flame,
    },
    {
      title: 'Community & Character',
      desc: 'Beyond physical medals, Sensei’s enduring legacy lies in building respectful citizens, academically focused youth, and resilient leaders in every community.',
      icon: Users,
    },
  ];

  return (
    <Section variant="primary" id="master-legacy" className="py-24 bg-[#050505] border-y border-[#2A2A2A]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111111] border border-[#2A2A2A] text-white text-xs font-sans font-extrabold tracking-widest uppercase mb-4 shadow-xl">
            <Flame className="w-3.5 h-3.5 text-[#E50914] fill-current animate-pulse" />
            <span>Generational Impact</span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-display-sports font-black text-white uppercase tracking-tight leading-none">
            A LIVING <span className="text-[#E50914]">LEGACY</span>
          </h2>
          <p className="text-base text-[#B3B3B3] max-w-3xl mx-auto mt-4 font-sans font-normal leading-relaxed">
            How Sensei Sunil Gavaskar inspired thousands of athletes, elevated Shotokan Karate standards, and built a global movement.
          </p>
        </motion.div>

        {/* Cinematic Storytelling Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Main Story Hero Feature */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-[#2A2A2A] shadow-2xl group min-h-[480px] flex flex-col justify-end p-8 sm:p-10"
          >
            <img
              src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=1200"
              alt="Sensei Sunil Gavaskar Legacy"
              className="absolute inset-0 w-full h-full object-cover filter contrast-125 brightness-50 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-transparent" />

            <div className="relative z-10 space-y-3">
              <Badge variant="red">30+ YEARS OF DEDICATION</Badge>
              <h3 className="text-3xl sm:text-4xl font-display-sports font-black text-white uppercase leading-tight">
                An Unbroken Torch of Shotokan Honor
              </h3>
              <p className="text-sm text-[#B3B3B3] leading-relaxed">
                Sensei Sunil Gavaskar’s vision transcends local coaching. By establishing FSKAI International, Sensei created an enduring sanctuary where young cadets transform into confident, disciplined national champions and moral leaders.
              </p>
            </div>
          </motion.div>

          {/* Three Pillar Cards */}
          <div className="lg:col-span-6 space-y-6">
            {pillars.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                >
                  <Card
                    variant="surface"
                    redAccentBorder
                    hoverEffect
                    className="p-6 sm:p-8 flex items-start gap-5"
                  >
                    <div className="w-12 h-12 rounded-lg bg-[#181818] border border-[#2A2A2A] flex items-center justify-center text-[#E50914] shrink-0 shadow-[0_0_15px_rgba(229,9,20,0.3)]">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-xl font-display-sports font-black text-white uppercase mb-2">
                        {item.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#B3B3B3] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </Section>
  );
};
