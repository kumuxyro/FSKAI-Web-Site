import React from 'react';
import { motion } from 'motion/react';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Flag, TrendingUp, Award, Globe, Sparkles, CheckCircle2 } from 'lucide-react';

export const MilestonesTimeline: React.FC = () => {
  const milestonePhases = [
    {
      phase: '01',
      title: 'Foundation',
      period: '1995 - 2000',
      badge: 'ORIGIN ERA',
      icon: Flag,
      headline: 'Birth of FSKAI International',
      description:
        'Sensei Sunil Gavaskar founded Funakoshi Shotokan Karate Association International with a vision to combine traditional Shotokan discipline with high-performance sports science.',
      keyMilestone: 'First flagship dojo established with 150 dedicated students.',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800',
    },
    {
      phase: '02',
      title: 'Growth',
      period: '2001 - 2010',
      badge: 'EXPANSION ERA',
      icon: TrendingUp,
      headline: 'State & National Branch Expansion',
      description:
        'Standardized Dan belt grading syllabus across 12 states, establishing accredited instructor certification panels and referee training courses.',
      keyMilestone: 'Reached 5,000 active students and 50 certified black belt instructors.',
      image: 'https://images.unsplash.com/photo-1509563882259-39533f417084?auto=format&fit=crop&q=80&w=800',
    },
    {
      phase: '03',
      title: 'National Recognition',
      period: '2011 - 2018',
      badge: 'NATIONAL DOMINANCE',
      icon: Award,
      headline: 'Government & Federation Affiliations',
      description:
        'FSKAI was formally recognized by sports councils, winning overall national championship team trophies for 7 consecutive years.',
      keyMilestone: 'Over 100 gold medals won at National Games & All-India meets.',
      image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=800',
    },
    {
      phase: '04',
      title: 'International Recognition',
      period: '2019 - 2024',
      badge: 'GLOBAL FOOTPRINT',
      icon: Globe,
      headline: 'WKF & Continental Podium Victories',
      description:
        'Inaugurated FSKAI international dojo hubs in 18+ member nations across Asia, the Middle East, and Europe with official WKF referee panel participation.',
      keyMilestone: 'Earning 28 international podium finishes at Asian & World Open events.',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800',
    },
    {
      phase: '05',
      title: 'Future Vision',
      period: '2025 & Beyond',
      badge: 'NEXT HORIZON',
      icon: Sparkles,
      headline: 'Digital Dojo & Olympic Pathway',
      description:
        'Launching high-altitude sports science labs, global e-learning referee modules, and training youth candidates for Olympic & World Karate Championship pathways.',
      keyMilestone: 'Targeting 50,000 active martial artists across 30 member nations.',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800',
    },
  ];

  return (
    <Section variant="primary" id="milestones" className="py-24">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          eyebrow="Chronological Progression"
          title="ORGANIZATIONAL MILESTONES"
          subtitle="From humble beginnings to an internationally venerated martial arts institution."
        />

        {/* Storytelling Timeline Flow */}
        <div className="space-y-12 mt-12">
          {milestonePhases.map((item, idx) => {
            const IconComp = item.icon;
            const isEven = idx % 2 === 0;

            return (
              <motion.div
                key={item.phase}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
              >
                <Card
                  variant="surface"
                  redAccentBorder
                  hoverEffect
                  className="p-8 sm:p-12 border border-[#2A2A2A] relative overflow-hidden group"
                >
                  <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${isEven ? '' : 'lg:flex-row-reverse'}`}>
                    {/* Visual Image Side */}
                    <div className={`lg:col-span-5 relative ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                      <div className="aspect-video lg:aspect-square rounded-2xl overflow-hidden border border-[#2A2A2A] relative">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover filter contrast-125 brightness-90 group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-80" />

                        <div className="absolute top-4 left-4 flex gap-2">
                          <Badge variant="red">{item.period}</Badge>
                          <Badge variant="outline">{item.badge}</Badge>
                        </div>

                        <div className="absolute bottom-4 left-4 text-5xl font-display-sports font-black text-white/30">
                          {item.phase}
                        </div>
                      </div>
                    </div>

                    {/* Story Details Side */}
                    <div className={`lg:col-span-7 space-y-4 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-[#E50914]/20 border border-[#E50914]/40 flex items-center justify-center text-[#E50914]">
                          <IconComp className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="text-xs font-mono text-[#E50914] uppercase tracking-widest font-extrabold block">
                            PHASE {item.phase} • {item.title}
                          </span>
                          <h3 className="text-2xl sm:text-3xl font-display-sports font-black text-white uppercase group-hover:text-[#E50914] transition-colors leading-tight">
                            {item.headline}
                          </h3>
                        </div>
                      </div>

                      <p className="text-sm text-[#B3B3B3] leading-relaxed">
                        {item.description}
                      </p>

                      <div className="p-4 rounded-xl bg-[#181818] border border-[#2A2A2A] flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-[#E50914] shrink-0" />
                        <span className="text-xs font-mono text-white font-bold">
                          {item.keyMilestone}
                        </span>
                      </div>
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
