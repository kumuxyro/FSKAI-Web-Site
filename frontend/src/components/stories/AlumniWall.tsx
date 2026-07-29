import React, { useState } from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Briefcase, MapPin, Award, Quote, Shield, Globe, Sparkles } from 'lucide-react';
import { ALUMNI_WALL, AlumniItem } from '../../constants/stories';
import { Badge } from '../common/Badge';

export const AlumniWall: React.FC = () => {
  const [selectedSector, setSelectedSector] = useState<string>('All');

  const sectors = ['All', 'Military/Govt', 'Tech & Business', 'Medicine & Science', 'Sports & Media'];

  const filteredAlumni = ALUMNI_WALL.filter((alumnus) => {
    if (selectedSector === 'All') return true;
    return alumnus.category === selectedSector;
  });

  return (
    <section className="py-20 bg-[#050505] relative overflow-hidden border-t border-neutral-800">
      {/* Background Orbs */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-red-950/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <Badge variant="red" className="text-xs uppercase font-bold tracking-widest px-3 py-1 mb-3">
            FSKAI ALUMNI NETWORK & GLOBAL LEADERS
          </Badge>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display">
            BLACK BELT <span className="text-[#E50914]">ALUMNI WALL</span>
          </h2>
          <p className="text-neutral-400 text-base sm:text-lg mt-3">
            From Army Special Forces and Google engineering teams to hospital surgical suites, discover where FSKAI Black Belts lead today.
          </p>
        </div>

        {/* Sector Tabs */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none">
          {sectors.map((sec) => {
            const isActive = selectedSector === sec;
            return (
              <button
                key={sec}
                onClick={() => setSelectedSector(sec)}
                className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-[#E50914] text-white shadow-lg shadow-red-900/40'
                    : 'bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800'
                }`}
              >
                {sec}
              </button>
            );
          })}
        </div>

        {/* Alumni Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredAlumni.map((alum) => (
            <motion.div
              key={alum.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="group bg-neutral-900/60 rounded-2xl border border-neutral-800 hover:border-red-600/70 overflow-hidden transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Photo & Dan Rank Overlay */}
                <div className="relative aspect-[4/3] overflow-hidden bg-black">
                  <img
                    src={alum.image}
                    alt={alum.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent to-transparent opacity-90" />

                  <div className="absolute top-3 left-3">
                    <Badge variant="red" size="sm" className="font-bold tracking-wider uppercase text-[10px]">
                      {alum.blackBeltRank}
                    </Badge>
                  </div>

                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-neutral-300 font-mono">
                    <span className="bg-black/70 backdrop-blur-md px-2.5 py-1 rounded border border-neutral-800">
                      Graduated {alum.graduationYear}
                    </span>
                    <span className="text-amber-400 font-bold">
                      FSKAI Alumni
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div className="p-6">
                  <h3 className="text-xl font-extrabold text-white font-display group-hover:text-red-500 transition-colors">
                    {alum.name}
                  </h3>

                  <div className="mt-2 space-y-1.5">
                    <p className="text-sm font-bold text-neutral-200 flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-[#E50914] shrink-0" />
                      <span>{alum.currentProfession}</span>
                    </p>

                    <p className="text-xs text-neutral-400 flex items-center gap-2 font-mono">
                      <MapPin className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
                      <span>{alum.companyLocation}</span>
                    </p>
                  </div>

                  <div className="mt-4 p-3 rounded-xl bg-black/50 border border-neutral-800 text-xs text-neutral-300">
                    <span className="font-bold text-red-400 block font-mono text-[11px] mb-0.5">
                      MARTIAL HIGHLIGHT
                    </span>
                    {alum.karateAchievement}
                  </div>

                  <p className="mt-4 text-xs italic text-neutral-400 border-l-2 border-[#E50914] pl-3 py-1">
                    "{alum.quote}"
                  </p>
                </div>
              </div>

              {/* Card Footer */}
              <div className="p-4 bg-neutral-950/80 border-t border-neutral-800/80 text-[11px] font-mono text-neutral-500 flex justify-between items-center">
                <span>Category: {alum.category}</span>
                <span className="text-emerald-500 font-bold">Active Mentor</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AlumniWall;
