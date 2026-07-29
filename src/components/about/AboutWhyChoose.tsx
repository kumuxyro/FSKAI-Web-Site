import React from 'react';
import { motion } from 'motion/react';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { CheckCircle2, Building2, BookOpen, Layers, Trophy, Award, Compass, XCircle } from 'lucide-react';

export const AboutWhyChoose: React.FC = () => {
  const comparisons = [
    {
      feature: 'Professional Environment',
      fskai: 'Olympic-grade impact mats, electronic scoring, video analysis, safety padding & sports recovery.',
      unaccredited: 'Sub-standard flooring, non-sanctioned sparring pads, lacking emergency medical protocols.',
      icon: Building2,
    },
    {
      feature: 'International Curriculum',
      fskai: 'WKF compliant Shotokan syllabus, internationally registered Dan ranks signed by Sensei Sunil Gavaskar.',
      unaccredited: 'Locally made certificates with no continental or international federation recognition.',
      icon: BookOpen,
    },
    {
      feature: 'Structured Learning',
      fskai: 'Clear Kyu-to-Dan belt progression syllabus detailing stances, bunkai mechanics, and written ethics.',
      unaccredited: 'Unstructured, irregular belt promotions based on subjective attendance rather than technique.',
      icon: Layers,
    },
    {
      feature: 'Competition Opportunities',
      fskai: 'Pathway to District, State, National, and WKF Asian & World Championships with official coaching.',
      unaccredited: 'Isolated internal tournaments with non-standard refereeing and lack of official sports points.',
      icon: Trophy,
    },
    {
      feature: 'Leadership Development',
      fskai: 'Junior referee mentorship, instructor assistant tracks, and youth public speaking confidence.',
      unaccredited: 'Purely mechanical physical workouts without character building or leadership roles.',
      icon: Award,
    },
    {
      feature: 'Character Education',
      fskai: 'Dojo Kun ethics embedded in every class: anti-bullying posture, respect for parents, and focus.',
      unaccredited: 'Aggressive sparring focus without emotional self-regulation or moral discipline.',
      icon: Compass,
    },
  ];

  return (
    <Section variant="secondary" id="why-choose" hasGrid>
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          eyebrow="Institutional Rigor"
          title="WHY CHOOSE FSKAI"
          subtitle="How Funakoshi Shotokan Karate Association International compares to local unaccredited training centers."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12">
          {comparisons.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <motion.div
                key={item.feature}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <Card
                  variant="surface"
                  redAccentBorder
                  hoverEffect
                  className="p-8 h-full space-y-6 group"
                >
                  <div className="flex items-center gap-3 border-b border-[#2A2A2A] pb-4">
                    <div className="w-10 h-10 rounded-lg bg-[#E50914]/15 border border-[#E50914]/30 flex items-center justify-center text-[#E50914]">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <h3 className="text-2xl font-display-sports font-black text-white uppercase group-hover:text-[#E50914] transition-colors">
                      {item.feature}
                    </h3>
                  </div>

                  <div className="space-y-4">
                    {/* FSKAI Advantage */}
                    <div className="p-4 rounded-lg bg-[#E50914]/10 border border-[#E50914]/30 space-y-1">
                      <div className="flex items-center gap-2 text-xs font-mono font-extrabold text-[#E50914] uppercase tracking-wider">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>FSKAI INTERNATIONAL STANDARD</span>
                      </div>
                      <p className="text-sm text-white leading-relaxed">
                        {item.fskai}
                      </p>
                    </div>

                    {/* Unaccredited Center Contrast */}
                    <div className="p-4 rounded-lg bg-[#181818] border border-[#2A2A2A] space-y-1 opacity-70">
                      <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#B3B3B3] uppercase tracking-wider">
                        <XCircle className="w-4 h-4 text-red-900" />
                        <span>UNACCREDITED LOCAL CENTER</span>
                      </div>
                      <p className="text-xs text-[#B3B3B3] leading-relaxed">
                        {item.unaccredited}
                      </p>
                    </div>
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
