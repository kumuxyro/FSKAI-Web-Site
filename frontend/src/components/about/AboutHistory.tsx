import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Flag, Award, Globe, Shield, Trophy } from 'lucide-react';

export const AboutHistory: React.FC = () => {
  const historyMilestones = [
    {
      year: '1995',
      title: 'Foundation of FSKAI',
      badge: 'ORIGIN',
      description:
        'Sensei Sunil Gavaskar established Funakoshi Shotokan Karate Association International to unify high-performance WKF kumite tactics with classical Shotokan kata bunkai.',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800',
    },
    {
      year: '2002',
      title: 'National Federation Recognition',
      badge: 'NATIONAL AFFILIATION',
      description:
        'FSKAI was formally registered with national sports bodies, standardizing referee certifications, state championship draws, and Dan belt testing procedures.',
      image: 'https://images.unsplash.com/photo-1509563882259-39533f417084?auto=format&fit=crop&q=80&w=800',
    },
    {
      year: '2010',
      title: 'International Branch Expansion',
      badge: 'GLOBAL REACH',
      description:
        'Inaugurated FSKAI international branches across Asia, the Middle East, and Europe. Initiated annual international training clinics with Japanese master guest senseis.',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800',
    },
    {
      year: '2017',
      title: 'WKF Championship Podium Sweep',
      badge: 'CHAMPIONSHIP PODIUM',
      description:
        'FSKAI elite cadet and senior squads earned 14 Gold medals at continental open championships, establishing FSKAI as a premier tournament training powerhouse.',
      image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=800',
    },
    {
      year: '2022',
      title: 'High Performance Center Launch',
      badge: 'STATE-OF-THE-ART',
      description:
        'Unveiled the flagship FSKAI High Performance Center featuring Olympic tatami mats, biomechanics tracking, video review labs, and sports recovery facilities.',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800',
    },
    {
      year: '2025+',
      title: 'The Next Generation & Digital Dojo',
      badge: 'FUTURE HORIZON',
      description:
        'Launching global digital referee e-learning, high-performance sports science research, and expanding dojo hubs to over 25,000 active martial artists globally.',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800',
    },
  ];

  const [activeYear, setActiveYear] = useState<string | null>(null);

  return (
    <Section variant="primary" id="history">
      <div className="max-w-6xl mx-auto">
        <SectionTitle
          eyebrow="Organization Timeline"
          title="HISTORY OF FSKAI"
          subtitle="Three decades of continuous growth, international accreditation, championship victories, and martial arts leadership."
        />

        {/* Quick Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-10 mb-16">
          <button
            onClick={() => setActiveYear(null)}
            className={`px-4 py-2 rounded-full text-xs font-mono font-extrabold uppercase tracking-widest transition-all cursor-pointer border ${
              activeYear === null
                ? 'bg-[#E50914] text-white border-[#E50914] shadow-[0_0_15px_rgba(229,9,20,0.4)]'
                : 'bg-[#111111] text-[#B3B3B3] border-[#2A2A2A] hover:border-[#E50914]'
            }`}
          >
            All Milestones ({historyMilestones.length})
          </button>
          {historyMilestones.map((m) => (
            <button
              key={m.year}
              onClick={() => setActiveYear(m.year)}
              className={`px-4 py-2 rounded-full text-xs font-mono font-extrabold uppercase tracking-widest transition-all cursor-pointer border ${
                activeYear === m.year
                  ? 'bg-[#E50914] text-white border-[#E50914] shadow-[0_0_15px_rgba(229,9,20,0.4)]'
                  : 'bg-[#111111] text-[#B3B3B3] border-[#2A2A2A] hover:border-[#E50914]'
              }`}
            >
              {m.year}
            </button>
          ))}
        </div>

        {/* Vertical Timeline */}
        <div className="relative border-l-2 border-[#2A2A2A] ml-4 sm:ml-32 space-y-12">
          {historyMilestones
            .filter((m) => activeYear === null || m.year === activeYear)
            .map((item, idx) => (
              <motion.div
                key={item.year + item.title}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="relative pl-8 sm:pl-12 group"
              >
                {/* Node Point */}
                <div className="absolute -left-[17px] top-1.5 w-8 h-8 rounded-full bg-[#111111] border-2 border-[#E50914] flex items-center justify-center group-hover:scale-125 transition-transform shadow-[0_0_15px_rgba(229,9,20,0.5)]">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#E50914]" />
                </div>

                {/* Left Year Badge for Desktop */}
                <div className="hidden sm:block absolute -left-36 top-1 text-right w-24">
                  <span className="text-2xl font-display-sports font-black text-[#E50914] block">
                    {item.year}
                  </span>
                  <span className="text-[10px] font-mono text-[#B3B3B3] uppercase tracking-wider block">
                    {item.badge}
                  </span>
                </div>

                {/* Card Container */}
                <Card
                  variant="surface"
                  redAccentBorder
                  hoverEffect
                  className="p-6 sm:p-8"
                >
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                    <div className="md:col-span-8 space-y-3">
                      <div className="sm:hidden flex items-center gap-2 mb-2">
                        <Badge variant="red">{item.year}</Badge>
                        <Badge variant="outline">{item.badge}</Badge>
                      </div>

                      <h3 className="text-2xl font-display-sports font-black text-white uppercase group-hover:text-[#E50914] transition-colors">
                        {item.title}
                      </h3>

                      <p className="text-sm text-[#B3B3B3] leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="md:col-span-4">
                      <div className="relative rounded-lg overflow-hidden border border-[#2A2A2A] aspect-video">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover filter contrast-125 group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-60" />
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
        </div>
      </div>
    </Section>
  );
};
