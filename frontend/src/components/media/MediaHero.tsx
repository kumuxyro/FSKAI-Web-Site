import React from 'react';
import { motion } from 'motion/react';
import { ChevronDown, Play, Sparkles, Image as ImageIcon, Video, Trophy, Shield } from 'lucide-react';
import { Badge } from '../common/Badge';
import { useSiteMedia } from '../../contexts/SiteMediaContext';

export const MediaHero: React.FC = () => {
  const { getSlotImage } = useSiteMedia();
  const heroMedia = getSlotImage(
    'gallery_hero_banner',
    'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=2000',
    'FSKAI Media Center Cinematic Background'
  );
  const scrollToContent = () => {
    const filterElem = document.getElementById('media-filter-bar');
    if (filterElem) {
      filterElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-[85vh] sm:min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#050505]">
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroMedia.url}
          alt={heroMedia.alt}
          loading="eager"
          className="w-full h-full object-cover filter contrast-125 brightness-40 scale-105 transform hover:scale-110 transition-transform duration-1000"
        />
        {/* Layered Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-[#050505]/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-[#050505]" />
        
        {/* Subtle Ambient Red Glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#E50914]/15 rounded-full blur-[140px] pointer-events-none" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20 pb-16">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#181818]/90 border border-[#2A2A2A] text-white text-xs font-mono font-extrabold tracking-widest uppercase mb-6 shadow-2xl backdrop-blur-md"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#E50914]" />
          <span>OFFICIAL DIGITAL ARCHIVE</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl sm:text-7xl lg:text-8xl font-display-sports font-black text-white uppercase tracking-tight leading-none mb-6"
        >
          MEDIA <span className="text-[#E50914] red-gradient-text">CENTER</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-lg sm:text-2xl text-[#B3B3B3] font-sans font-normal max-w-3xl mx-auto leading-relaxed mb-10"
        >
          Explore the journey of FSKAI through moments of discipline, achievement and excellence.
        </motion.p>

        {/* Action / Badges Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-[#B3B3B3] uppercase tracking-wider"
        >
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#111111]/80 border border-[#2A2A2A] backdrop-blur-md">
            <ImageIcon className="w-4 h-4 text-[#E50914]" />
            <span>10,000+ High-Res Photos</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#111111]/80 border border-[#2A2A2A] backdrop-blur-md">
            <Video className="w-4 h-4 text-[#E50914]" />
            <span>500+ HD Bouts & Seminars</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#111111]/80 border border-[#2A2A2A] backdrop-blur-md">
            <Trophy className="w-4 h-4 text-[#E50914]" />
            <span>45+ Sanctioned Meets</span>
          </div>
        </motion.div>
      </div>

      {/* Animated Scroll Indicator */}
      <motion.button
        onClick={scrollToContent}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { duration: 0.5, delay: 0.8 },
          y: { repeat: Infinity, duration: 1.8, ease: 'easeInOut' },
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 text-[#B3B3B3] hover:text-[#E50914] transition-colors cursor-pointer group"
        aria-label="Scroll down to media filter"
      >
        <span className="text-[10px] font-mono tracking-widest uppercase font-extrabold">EXPLORE ARCHIVES</span>
        <ChevronDown className="w-5 h-5 group-hover:text-[#E50914]" />
      </motion.button>
    </section>
  );
};
