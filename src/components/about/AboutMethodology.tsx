import React from 'react';
import { motion } from 'motion/react';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Flame, ArrowRight, CheckCircle2 } from 'lucide-react';

export const AboutMethodology: React.FC = () => {
  const processSteps = [
    {
      step: '01',
      title: 'Beginner',
      stage: 'White / Yellow Belt',
      desc: 'Introduction to basic stances (Zenkutsu-dachi), fundamental punches (Tsuki), and dojo etiquette.',
    },
    {
      step: '02',
      title: 'Foundation',
      stage: 'Orange / Green Belt',
      desc: 'Mastering hip rotation power, kick mechanics (Mae-geri, Yoko-geri), and basic Kata Heian series.',
    },
    {
      step: '03',
      title: 'Technique',
      stage: 'Blue / Purple Belt',
      desc: 'Controlled point sparring (Gohon & Ippon Kumite), advanced Kata, and explosive reaction speed.',
    },
    {
      step: '04',
      title: 'Discipline',
      stage: 'Brown Belt 3rd-1st Kyu',
      desc: 'High-intensity endurance conditioning, tactical distance control (Ma-ai), and self-defense bunkai.',
    },
    {
      step: '05',
      title: 'Competition',
      stage: 'Elite Squad Prep',
      desc: 'WKF tournament simulation, electronic point scoring strategies, and national squad selection.',
    },
    {
      step: '06',
      title: 'Black Belt Journey',
      stage: '1st Dan Shodan+',
      desc: 'Mastery of mind, body, and teaching leadership. Conferred official FSKAI International Dan certification.',
    },
  ];

  return (
    <Section variant="secondary" id="methodology" hasGrid>
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          eyebrow="Pedagogical Pathway"
          title="TRAINING METHODOLOGY"
          subtitle="A structured 6-stage developmental timeline transforming novices into certified international black belt athletes."
        />

        {/* Horizontal Process Stepper for Desktop & Stacked Grid for Mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 mt-12 relative">
          {processSteps.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative flex flex-col h-full"
            >
              <Card
                variant="surface"
                redAccentBorder
                hoverEffect
                className="h-full p-6 flex flex-col justify-between group border border-[#2A2A2A] relative"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl font-display-sports font-black text-[#E50914] group-hover:scale-110 transition-transform">
                      {item.step}
                    </span>
                    <Badge variant="outline" className="text-[10px]">{item.stage}</Badge>
                  </div>

                  <h3 className="text-xl font-display-sports font-black text-white uppercase mb-2 group-hover:text-[#E50914] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-xs text-[#B3B3B3] leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#2A2A2A] flex items-center justify-between text-[10px] font-mono text-[#E50914] font-extrabold uppercase">
                  <span>STAGE {idx + 1}</span>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
              </Card>

              {/* Connecting Arrow for Desktop (except last item) */}
              {idx < processSteps.length - 1 && (
                <div className="hidden lg:block absolute -right-3 top-12 z-20 text-[#E50914]">
                  <ArrowRight className="w-5 h-5 drop-shadow-[0_0_8px_rgba(229,9,20,0.8)]" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
};
