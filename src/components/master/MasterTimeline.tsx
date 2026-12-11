import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Calendar, Award, Trophy, Flag, ShieldCheck, Flame } from 'lucide-react';

export const MasterTimeline: React.FC = () => {
  const milestones = [
    {
      year: '1990',
      title: 'First Step on the Tatami',
      category: 'BEGINNINGS',
      description: 'Initiated training in classical Shotokan Karate under Japanese senior senseis. Developed unwavering fundamental kime and stance conditioning.',
      image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=800',
    },
    {
      year: '1998',
      title: 'National Championship Victory',
      category: 'COMPETITION',
      description: 'Secured first individual Kumite Gold Medal at the National Senior Championships. Recognized as a top lightweight tactical athlete.',
      image: 'https://images.unsplash.com/photo-1509563882259-39533f417084?auto=format&fit=crop&q=80&w=800',
    },
    {
      year: '2005',
      title: 'Founding of FSKAI International',
      category: 'ORGANIZATION',
      description: 'Formally established the Funakoshi Shotokan Karate Association International to provide standardized Dan testing, referee courses, and elite squad coaching.',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800',
    },
    {
      year: '2012',
      title: 'WKF International Referee Licensing',
      category: 'ACCREDITATION',
      description: 'Passed international World Karate Federation referee exams with high distinction. Appointed to officiate Asian Continental Championships.',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800',
    },
    {
      year: '2018',
      title: '5th Dan Black Belt Elevation',
      category: 'DAN RANK',
      description: 'Conferred 5th Dan Black Belt rank by international master boards in recognition of 30+ years of technical research, kata bunkai, and association leadership.',
      image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=800',
    },
    {
      year: '2024+',
      title: '15,000+ Athletes Trained & Global Expansion',
      category: 'LEGACY',
      description: 'Expanding FSKAI dojo networks across continental hubs, launching high-performance sports science camps, and mentoring the next generation of WKF referees.',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800',
    },
  ];

  const [activeYear, setActiveYear] = useState<string | null>(null);

  return (
    <Section variant="primary" id="timeline">
      <div className="max-w-6xl mx-auto">
        <SectionTitle
          eyebrow="Interactive History"
          title="THE JOURNEY TIMELINE"
          subtitle="Three decades of milestones, competitive titles, master gradings, and global association expansion."
        />

        {/* Milestone Quick Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-10 mb-16">
          <button
            onClick={() => setActiveYear(null)}
            className={`px-4 py-2 rounded-full text-xs font-mono font-extrabold uppercase tracking-widest transition-all cursor-pointer border ${
              activeYear === null
                ? 'bg-[#E50914] text-white border-[#E50914] shadow-[0_0_15px_rgba(229,9,20,0.4)]'
                : 'bg-[#111111] text-[#B3B3B3] border-[#2A2A2A] hover:border-[#E50914]'
            }`}
          >
            All Milestones ({milestones.length})
          </button>
          {milestones.map((m) => (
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

        {/* Interactive Vertical Timeline */}
        <div className="relative border-l-2 border-[#2A2A2A] ml-4 sm:ml-32 space-y-12">
          {milestones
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
                {/* Timeline Node Point */}
                <div className="absolute -left-[17px] top-1.5 w-8 h-8 rounded-full bg-[#111111] border-2 border-[#E50914] flex items-center justify-center group-hover:scale-125 transition-transform shadow-[0_0_15px_rgba(229,9,20,0.5)]">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#E50914]" />
                </div>

                {/* Year Label (Absolute on left for large screens) */}
                <div className="hidden sm:block absolute -left-36 top-1 text-right w-24">
                  <span className="text-2xl font-display-sports font-black text-[#E50914] block">
                    {item.year}
                  </span>
                  <span className="text-[10px] font-mono text-[#B3B3B3] uppercase tracking-wider block">
                    {item.category}
                  </span>
                </div>

                {/* Content Card */}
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
                        <Badge variant="outline">{item.category}</Badge>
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
