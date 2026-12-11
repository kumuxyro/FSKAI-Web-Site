import React from 'react';
import { motion } from 'motion/react';
import { ChevronDown, Calendar, Trophy, Sparkles, Send, MapPin } from 'lucide-react';
import { Button } from '../common/Button';
import { useSiteMedia } from '../../contexts/SiteMediaContext';

interface EventsHeroProps {
  onViewEventsClick?: () => void;
  onRegisterInterestClick?: () => void;
}

export const EventsHero: React.FC<EventsHeroProps> = ({
  onViewEventsClick,
  onRegisterInterestClick,
}) => {
  const { getSlotImage } = useSiteMedia();
  const heroMedia = getSlotImage(
    'events_hero_banner',
    'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=2000',
    'FSKAI International Tournaments & Seminars Arena'
  );
  const scrollToFilter = () => {
    if (onViewEventsClick) {
      onViewEventsClick();
      return;
    }
    const element = document.getElementById('sticky-event-filter');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToRegister = () => {
    if (onRegisterInterestClick) {
      onRegisterInterestClick();
      return;
    }
    const element = document.getElementById('featured-seminar-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-[#050505]" id="events-hero">
      {/* Background Cinematic Image with Overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroMedia.url}
          alt={heroMedia.alt}
          loading="eager"
          className="w-full h-full object-cover filter contrast-125 brightness-35 scale-105 transform hover:scale-110 transition-transform duration-1000"
        />
        {/* Layered Gradient Grids & Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-[#050505]/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-[#050505]" />

        {/* Ambient Red Glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#E50914]/15 rounded-full blur-[160px] pointer-events-none" />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-28 pb-20">
        {/* Eyebrow Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#181818]/90 border border-[#2A2A2A] text-white text-xs font-mono font-extrabold tracking-widest uppercase mb-6 shadow-2xl backdrop-blur-md"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#E50914]" />
          <span>OFFICIAL FSKAI INTERNATIONAL CALENDAR 2026</span>
        </motion.div>

        {/* Hero Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl sm:text-7xl lg:text-8xl font-display-sports font-black text-white uppercase tracking-tight leading-none mb-6"
        >
          EVENTS & <span className="text-[#E50914] red-gradient-text">TOURNAMENTS</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-lg sm:text-2xl text-[#B3B3B3] font-sans font-normal max-w-3xl mx-auto leading-relaxed mb-10 italic"
        >
          &ldquo;Every event is an opportunity to learn, compete and grow.&rdquo;
        </motion.p>

        {/* Hero Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-14"
        >
          <Button
            variant="primary"
            size="xl"
            iconRight={<Calendar className="w-5 h-5" />}
            onClick={scrollToFilter}
            className="w-full sm:w-auto shadow-[0_0_35px_rgba(229,9,20,0.5)]"
          >
            View Events
          </Button>

          <Button
            variant="dark"
            size="xl"
            iconLeft={<Send className="w-5 h-5 text-[#E50914]" />}
            onClick={scrollToRegister}
            className="w-full sm:w-auto"
          >
            Register Interest
          </Button>
        </motion.div>

        {/* Quick Stats Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-[#B3B3B3] uppercase tracking-wider"
        >
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#111111]/80 border border-[#2A2A2A] backdrop-blur-md">
            <Trophy className="w-4 h-4 text-[#E50914]" />
            <span>31st National Championship</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#111111]/80 border border-[#2A2A2A] backdrop-blur-md">
            <MapPin className="w-4 h-4 text-[#E50914]" />
            <span>WKF & SKIF Sanctioned</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#111111]/80 border border-[#2A2A2A] backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-[#E50914]" />
            <span>2,500+ Athletes Expected</span>
          </div>
        </motion.div>
      </div>

      {/* Animated Scroll Down Indicator */}
      <motion.button
        onClick={scrollToFilter}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { duration: 0.5, delay: 0.8 },
          y: { repeat: Infinity, duration: 1.8, ease: 'easeInOut' },
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 text-[#B3B3B3] hover:text-[#E50914] transition-colors cursor-pointer group"
        aria-label="Scroll down to event listings"
      >
        <span className="text-[10px] font-mono tracking-widest uppercase font-extrabold">EXPLORE EVENTS</span>
        <ChevronDown className="w-5 h-5 group-hover:text-[#E50914]" />
      </motion.button>
    </section>
  );
};
