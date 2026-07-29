import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Trophy, Calendar, MapPin, Award, Medal, Flag, Search } from 'lucide-react';

export const TournamentHistory: React.FC = () => {
  const [filter, setFilter] = useState<'ALL' | 'INTERNATIONAL' | 'NATIONAL' | 'STATE'>('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  const tournaments = [
    {
      id: 't1',
      year: '2024',
      name: '30th FSKAI International Open Karate Championship',
      category: 'INTERNATIONAL',
      venue: 'Andheri Sports Complex, Mumbai',
      achievement: '18 Gold, 12 Silver, 15 Bronze - Overall Team Trophy Winners',
      description: 'Over 1,200 international competitors from 14 countries competed under official WKF electronic point scoring rules.',
      image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=800',
    },
    {
      id: 't2',
      year: '2023',
      name: 'Asian Shotokan Karate Federation Cup',
      category: 'INTERNATIONAL',
      venue: 'National Stadium Arena, Bangkok, Thailand',
      achievement: '7 Gold Medals in Senior & Cadet Male Kumite',
      description: 'FSKAI elite delegation dominated the Kumite podium, defeating top continental national teams.',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800',
    },
    {
      id: 't3',
      year: '2022',
      name: 'National All-India Sports Karate League',
      category: 'NATIONAL',
      venue: 'Indira Gandhi Indoor Stadium, New Delhi',
      achievement: 'Overall National Champions (24 Gold Medals)',
      description: 'Swept all 6 Senior Male & Female Team Kata divisions with unanimous 5-0 judge verdicts.',
      image: 'https://images.unsplash.com/photo-1509563882259-39533f417084?auto=format&fit=crop&q=80&w=800',
    },
    {
      id: 't4',
      year: '2021',
      name: 'West Zone State Karate Championship',
      category: 'STATE',
      venue: 'Balewadi Sports Complex, Pune',
      achievement: '42 Medal Sweep across Cadet, Junior & Senior Divisions',
      description: 'First major post-pandemic regional meet featuring electronic biometric scoring system testing.',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800',
    },
    {
      id: 't5',
      year: '2019',
      name: 'World Karate Federation (WKF) Youth Cup',
      category: 'INTERNATIONAL',
      venue: 'Umag Sports Center, Croatia',
      achievement: 'Historic Bronze Medal in Cadet Male Kumite -68kg',
      description: 'FSKAI cadet team marked first official European WKF Youth Cup podium placement.',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800',
    },
    {
      id: 't6',
      year: '2017',
      name: '22nd FSKAI National Championship & Belt Grading',
      category: 'NATIONAL',
      venue: 'Sardar Patel Stadium, Ahmedabad',
      achievement: 'Conferred 120 Dan Black Belt Certifications',
      description: 'Combined national championship with high-level master referee license examinations.',
      image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=800',
    },
  ];

  const filteredTournaments = tournaments.filter((t) => {
    const matchesFilter = filter === 'ALL' || t.category === filter;
    const matchesSearch =
      t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.venue.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.achievement.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.year.includes(searchTerm);
    return matchesFilter && matchesSearch;
  });

  return (
    <Section variant="secondary" id="tournament-history" hasGrid className="py-24">
      <div className="max-w-6xl mx-auto">
        <SectionTitle
          eyebrow="Historical Archives"
          title="TOURNAMENT HISTORY"
          subtitle="Explore three decades of sanctioned state, national, and international tournament victories."
        />

        {/* Filter Bar & Search Input */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-10 mb-12 bg-[#111111] p-4 rounded-2xl border border-[#2A2A2A]">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            {(['ALL', 'INTERNATIONAL', 'NATIONAL', 'STATE'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-mono font-extrabold uppercase tracking-wider transition-all cursor-pointer ${
                  filter === cat
                    ? 'bg-[#E50914] text-white shadow-[0_0_15px_rgba(229,9,20,0.4)]'
                    : 'bg-[#181818] text-[#B3B3B3] hover:text-white border border-[#2A2A2A]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#B3B3B3]" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search tournaments or venues..."
              className="w-full bg-[#181818] border border-[#2A2A2A] focus:border-[#E50914] text-white text-xs rounded-xl pl-9 pr-4 py-2.5 outline-none transition-colors"
            />
          </div>
        </div>

        {/* Vertical Interactive Timeline */}
        <div className="relative border-l-2 border-[#2A2A2A] ml-4 sm:ml-32 space-y-10">
          {filteredTournaments.length === 0 ? (
            <div className="p-8 text-center text-[#B3B3B3] text-sm">
              No tournament records match your search criteria. Try adjusting filters.
            </div>
          ) : (
            filteredTournaments.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="relative pl-8 sm:pl-12 group"
              >
                {/* Node Point */}
                <div className="absolute -left-[17px] top-2 w-8 h-8 rounded-full bg-[#111111] border-2 border-[#E50914] flex items-center justify-center group-hover:scale-125 transition-transform shadow-[0_0_15px_rgba(229,9,20,0.5)]">
                  <Trophy className="w-3.5 h-3.5 text-[#E50914]" />
                </div>

                {/* Left Year Badge for Desktop */}
                <div className="hidden sm:block absolute -left-36 top-1 text-right w-24">
                  <span className="text-3xl font-display-sports font-black text-[#E50914] block">
                    {item.year}
                  </span>
                  <span className="text-[10px] font-mono text-[#B3B3B3] uppercase tracking-wider block">
                    {item.category}
                  </span>
                </div>

                {/* Card Content */}
                <Card
                  variant="surface"
                  redAccentBorder
                  hoverEffect
                  className="p-6 sm:p-8"
                >
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                    <div className="md:col-span-7 space-y-3">
                      <div className="sm:hidden flex items-center gap-2 mb-2">
                        <Badge variant="red">{item.year}</Badge>
                        <Badge variant="outline">{item.category}</Badge>
                      </div>

                      <h3 className="text-2xl font-display-sports font-black text-white uppercase group-hover:text-[#E50914] transition-colors leading-tight">
                        {item.name}
                      </h3>

                      <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#E50914] font-extrabold uppercase">
                        <span className="flex items-center gap-1.5 text-[#B3B3B3]">
                          <MapPin className="w-3.5 h-3.5 text-[#E50914]" />
                          {item.venue}
                        </span>
                      </div>

                      <div className="p-3 bg-[#181818] rounded-lg border border-[#2A2A2A] text-xs font-mono text-[#E50914] font-bold">
                        🏆 {item.achievement}
                      </div>

                      <p className="text-xs text-[#B3B3B3] leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="md:col-span-5">
                      <div className="relative rounded-xl overflow-hidden border border-[#2A2A2A] aspect-video">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover filter contrast-125 group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-60" />
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </Section>
  );
};
