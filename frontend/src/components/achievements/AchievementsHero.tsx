import React from 'react';
import { motion } from 'motion/react';
import { ChevronDown, Trophy, Medal, Crown, Sparkles, ArrowRight } from 'lucide-react';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { useNavigation } from '../../contexts/NavigationContext';
import { useSiteMedia } from '../../contexts/SiteMediaContext';

export const AchievementsHero: React.FC = () => {
  const { openTrialModal } = useNavigation();
  const { getSlotImage } = useSiteMedia();
  const heroMedia = getSlotImage(
    'championships_hero_banner',
    'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=2000',
    'FSKAI International Championship Arena'
  );

  const scrollToHighlights = () => {
    const el = document.getElementById('achievement-highlights');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative w-full min-h-[100dvh] -mt-16 flex flex-col justify-center items-center overflow-hidden bg-[#050505] select-none" id="achievements-hero">
      {/* Background Image with Dark Vignette & Red Light Flares */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroMedia.url}
          alt={heroMedia.alt}
          loading="eager"
          className="w-full h-full object-cover filter contrast-125 brightness-25 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-[#050505]/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-[#050505]" />
        
        {/* Cinematic Red Glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#E50914]/15 rounded-full blur-[140px] pointer-events-none" />
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20 z-0 pointer-events-none" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 text-center flex flex-col items-center justify-center w-full min-h-[100dvh] pt-20 pb-12 sm:pt-24 sm:pb-16 lg:pt-20 lg:pb-16">
        
        {/* Badge Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-[#111111]/90 border border-[#2A2A2A] text-white text-xs font-sans font-extrabold tracking-[0.25em] uppercase mb-8 shadow-2xl backdrop-blur-md"
        >
          <Trophy className="w-4 h-4 text-[#E50914]" />
          <span>FSKAI HALL OF FAME & VICTORIES</span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#E50914] animate-ping" />
        </motion.div>

        {/* Main Title */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: 'easeOut' }}
          className="mb-6 max-w-5xl"
        >
          <h1 className="font-display-sports font-black text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-[#FFFFFF] uppercase tracking-tight leading-[0.9] text-balance">
            CHAMPIONSHIPS & <br />
            <span className="text-[#E50914] red-gradient-text drop-shadow-[0_0_40px_rgba(229,9,20,0.5)]">
              ACHIEVEMENTS
            </span>
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
          className="text-[#B3B3B3] text-lg sm:text-2xl lg:text-3xl font-sans font-medium max-w-3xl mx-auto mb-10 leading-relaxed tracking-wide"
        >
          &ldquo;Every achievement represents years of discipline, dedication and perseverance.&rdquo;
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full max-w-md sm:max-w-none"
        >
          <Button
            variant="primary"
            size="xl"
            iconRight={<ArrowRight className="w-5 h-5" />}
            onClick={() => openTrialModal()}
            className="w-full sm:w-auto"
          >
            Become The Next Champion
          </Button>

          <button
            onClick={scrollToHighlights}
            className="w-full sm:w-auto px-8 py-4 rounded-md bg-[#111111] border border-[#2A2A2A] hover:border-[#E50914] hover:bg-[#181818] text-white font-display-sports font-extrabold text-sm uppercase tracking-widest transition-all cursor-pointer flex items-center justify-center gap-3 group"
          >
            <span>Explore Victory Records</span>
          </button>
        </motion.div>
      </div>

      {/* Animated Scroll Indicator */}
      <motion.button
        onClick={scrollToHighlights}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { delay: 1, duration: 0.5 },
          y: { repeat: Infinity, duration: 2, ease: 'easeInOut' },
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-[#B3B3B3] hover:text-[#E50914] transition-colors cursor-pointer group"
        aria-label="Scroll to achievement highlights"
      >
        <span className="text-[10px] font-sans font-extrabold uppercase tracking-[0.25em]">Scroll Down</span>
        <div className="w-8 h-8 rounded-full bg-[#111111] border border-[#2A2A2A] group-hover:border-[#E50914] flex items-center justify-center transition-colors">
          <ChevronDown className="w-4 h-4 text-[#E50914]" />
        </div>
      </motion.button>
    </section>
  );
};
