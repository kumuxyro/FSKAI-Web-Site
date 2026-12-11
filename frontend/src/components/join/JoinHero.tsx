import React from 'react';
import { motion } from 'motion/react';
import { ChevronDown, Sparkles, Send, Shield, Award, Phone } from 'lucide-react';
import { Button } from '../common/Button';
import { useSiteMedia } from '../../contexts/SiteMediaContext';

export const JoinHero: React.FC = () => {
  const { getSlotImage } = useSiteMedia();
  const heroMedia = getSlotImage(
    'join_hero_banner',
    'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=2000',
    'JOIN FSKAI International Karate Association'
  );
  const scrollToAdmission = () => {
    const formElem = document.getElementById('online-admission-form');
    if (formElem) {
      formElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToInfo = () => {
    const infoElem = document.getElementById('academy-info-section');
    if (infoElem) {
      infoElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative py-12 sm:py-16 lg:py-20 flex items-center justify-center overflow-hidden bg-[#050505]" id="join-hero">
      {/* Background Cinematic Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroMedia.url}
          alt={heroMedia.alt}
          loading="eager"
          className="w-full h-full object-cover filter contrast-125 brightness-35 scale-105 transform hover:scale-110 transition-transform duration-1000"
        />
        {/* Layered Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-[#050505]/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-[#050505]" />

        {/* Ambient Red Glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-[#E50914]/15 rounded-full blur-[150px] pointer-events-none" />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-6 sm:py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#181818]/90 border border-[#2A2A2A] text-white text-xs font-mono font-extrabold tracking-widest uppercase mb-6 shadow-2xl backdrop-blur-md"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#E50914]" />
          <span>OFFICIAL INTERNATIONAL MEMBERSHIP PORTAL</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl sm:text-7xl lg:text-8xl font-display-sports font-black text-white uppercase tracking-tight leading-none mb-6"
        >
          JOIN <span className="text-[#E50914] red-gradient-text">FSKAI</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-lg sm:text-2xl text-[#B3B3B3] font-sans font-normal max-w-3xl mx-auto leading-relaxed mb-10"
        >
          Begin your journey of discipline, confidence and excellence. Join an international Shotokan tradition recognized worldwide.
        </motion.p>

        {/* Hero Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-12"
        >
          <Button
            variant="primary"
            size="xl"
            iconRight={<Send className="w-5 h-5" />}
            onClick={scrollToAdmission}
            className="w-full sm:w-auto shadow-[0_0_35px_rgba(229,9,20,0.5)]"
          >
            Apply Now
          </Button>

          <Button
            variant="dark"
            size="xl"
            iconLeft={<Phone className="w-5 h-5 text-[#E50914]" />}
            onClick={scrollToInfo}
            className="w-full sm:w-auto"
          >
            Contact Academy
          </Button>
        </motion.div>

        {/* Key Association Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-[#B3B3B3] uppercase tracking-wider"
        >
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#111111]/80 border border-[#2A2A2A] backdrop-blur-md">
            <Award className="w-4 h-4 text-[#E50914]" />
            <span>WKF & SKIF Recognized</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#111111]/80 border border-[#2A2A2A] backdrop-blur-md">
            <Shield className="w-4 h-4 text-[#E50914]" />
            <span>International Dan Certification</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#111111]/80 border border-[#2A2A2A] backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-[#E50914]" />
            <span>25,000+ Alumni Worldwide</span>
          </div>
        </motion.div>
      </div>

      {/* Animated Scroll Down Indicator */}
      <motion.button
        onClick={scrollToAdmission}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { duration: 0.5, delay: 0.8 },
          y: { repeat: Infinity, duration: 1.8, ease: 'easeInOut' },
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 text-[#B3B3B3] hover:text-[#E50914] transition-colors cursor-pointer group"
        aria-label="Scroll down to membership choices"
      >
        <span className="text-[10px] font-mono tracking-widest uppercase font-extrabold">EXPLORE PROGRAMS</span>
        <ChevronDown className="w-5 h-5 group-hover:text-[#E50914]" />
      </motion.button>
    </section>
  );
};
