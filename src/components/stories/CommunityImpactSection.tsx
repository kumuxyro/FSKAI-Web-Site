import React from 'react';
import { motion } from 'motion/react';
import { Users, Award, Trophy, Globe, Calendar, Sparkles, Shield, HeartHandshake } from 'lucide-react';
import { COMMUNITY_IMPACT_STATS } from '../../constants/stories';
import { Badge } from '../common/Badge';

export const CommunityImpactSection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Users':
        return <Users className="w-6 h-6 text-[#E50914]" />;
      case 'Award':
        return <Award className="w-6 h-6 text-amber-500" />;
      case 'Trophy':
        return <Trophy className="w-6 h-6 text-[#E50914]" />;
      case 'Globe':
        return <Globe className="w-6 h-6 text-sky-400" />;
      case 'Calendar':
        return <Calendar className="w-6 h-6 text-emerald-400" />;
      default:
        return <Sparkles className="w-6 h-6 text-amber-400" />;
    }
  };

  return (
    <section className="py-20 bg-[#0A0A0A] relative border-t border-b border-neutral-800">
      {/* Glow Orbs */}
      <div className="absolute top-1/2 right-10 w-[450px] h-[450px] bg-[#E50914]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="red" className="text-xs uppercase font-bold tracking-widest px-3 py-1 mb-3">
            BEYOND THE TATAMI
          </Badge>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display">
            COMMUNITY IMPACT & <span className="text-[#E50914]">30-YEAR NUMBERS</span>
          </h2>
          <p className="text-neutral-400 text-base sm:text-lg mt-3">
            FSKAI is more than an athletic association—it is a community movement dedicated to youth safety, character building, and social empowerment.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {COMMUNITY_IMPACT_STATS.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="bg-neutral-900/60 rounded-2xl border border-neutral-800 p-6 hover:border-red-600/60 transition-all duration-300 backdrop-blur-md"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-xl bg-black border border-neutral-800">
                  {getIcon(stat.iconName)}
                </div>
                <span className="text-xs font-mono font-bold text-neutral-500 uppercase">
                  FSKAI Benchmark
                </span>
              </div>

              <div className="text-3xl sm:text-4xl font-extrabold text-white font-mono tracking-tight mb-1">
                {stat.value.toLocaleString()}{stat.suffix}
              </div>

              <h3 className="text-base font-bold text-neutral-200 font-display mb-2">
                {stat.label}
              </h3>

              <p className="text-xs text-neutral-400 leading-relaxed">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Community Outreach Callout Card */}
        <div className="bg-gradient-to-r from-neutral-900 via-neutral-900/90 to-black border border-neutral-800 rounded-2xl p-8 lg:p-10 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-2xl">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-3">
              <Shield className="w-5 h-5 text-[#E50914]" />
              <span className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                Free Community Self-Defense & Anti-Bullying Initiative
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
              Empowering 100,000+ Young Women & School Cadets
            </h3>
            <p className="text-neutral-300 text-sm sm:text-base leading-relaxed mt-2">
              Sensei Sunil Gavaskar and FSKAI faculty regularly conduct non-profit safety seminars across schools, colleges, and municipal centers, teaching situational awareness, de-escalation, and practical escapes.
            </p>
          </div>

          <div className="shrink-0 w-full lg:w-auto">
            <a
              href="/contact"
              className="inline-flex items-center justify-center w-full lg:w-auto px-8 py-4 bg-[#E50914] hover:bg-red-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg shadow-red-950/50"
            >
              Request A Community Workshop
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommunityImpactSection;
