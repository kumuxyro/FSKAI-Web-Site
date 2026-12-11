import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Compass, ChevronDown, Award, Shield, Sparkles } from 'lucide-react';
import { Button } from '../common/Button';
import { useSiteMedia } from '../../contexts/SiteMediaContext';

interface KnowledgeHeroProps {
  onStartLearning: () => void;
  onExploreTopics: () => void;
}

export const KnowledgeHero: React.FC<KnowledgeHeroProps> = ({
  onStartLearning,
  onExploreTopics
}) => {
  const { getSlotImage } = useSiteMedia();
  const heroMedia = getSlotImage(
    'belt_progression_banner',
    'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=2000',
    'Shotokan Karate Dojo'
  );
  return (
    <section className="relative min-h-[100dvh] -mt-16 flex flex-col items-center justify-center py-16 px-4 sm:px-6 lg:px-12 overflow-hidden bg-[#050505] text-[#FFFFFF]">
      {/* Background Image with Cinematic Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroMedia.url}
          alt={heroMedia.alt}
          loading="eager"
          className="w-full h-full object-cover object-center opacity-30 scale-105 transition-transform duration-1000"
        />
        {/* Multi-stage Dark Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-[#050505]/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-[#050505]" />
        
        {/* Animated Radial Red Accent Glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#E50914]/15 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-1/2 right-10 w-[350px] h-[350px] bg-[#E50914]/10 rounded-full blur-[100px] pointer-events-none" />
      </div>

      {/* Hero Main Content */}
      <div className="relative z-10 max-w-5xl mx-auto text-center space-y-6 pt-16">
        {/* Eyebrow Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#141416] border border-[#E50914]/30 text-[#E50914] text-xs font-sans font-extrabold uppercase tracking-[0.2em] shadow-[0_0_20px_rgba(229,9,20,0.2)]"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>FSKAI DIGITAL ACADEMIC LIBRARY</span>
        </motion.div>

        {/* Main Title */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="space-y-4"
        >
          <h1 className="font-display-sports font-black text-4xl sm:text-6xl md:text-7xl xl:text-8xl tracking-wider text-[#FFFFFF] uppercase leading-[0.95]">
            KARATE <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E50914] via-[#FF3B47] to-[#E50914]">KNOWLEDGE</span> HUB
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-[#E5E5E5] font-sans font-medium italic max-w-3xl mx-auto leading-relaxed">
            "Explore the philosophy, traditions and timeless principles of Shotokan Karate."
          </p>
        </motion.div>

        {/* Descriptive Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-sm sm:text-base text-[#B3B3B3] font-sans max-w-2xl mx-auto leading-relaxed"
        >
          A comprehensive digital archive curated under the technical leadership of <strong className="text-[#FFFFFF]">Sensei Sunil Gavaskar</strong>. Discover the rich Okinawan heritage, master 26 Katas, study the 20 Precepts of Master Gichin Funakoshi, and search our authentic Japanese dojo terminology glossary.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
        >
          <Button
            variant="primary"
            size="lg"
            iconLeft={<BookOpen className="w-5 h-5" />}
            onClick={onStartLearning}
            className="w-full sm:w-auto px-8 py-4 text-sm font-black tracking-widest uppercase shadow-[0_0_25px_rgba(229,9,20,0.4)]"
          >
            Start Learning
          </Button>

          <Button
            variant="secondary"
            size="lg"
            iconLeft={<Compass className="w-5 h-5 text-[#E50914]" />}
            onClick={onExploreTopics}
            className="w-full sm:w-auto px-8 py-4 text-sm font-black tracking-widest uppercase border-[#2A2A2A] hover:border-[#E50914] hover:bg-[#141416]"
          >
            Explore Topics
          </Button>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 pt-12 border-t border-[#2A2A2A]/60 max-w-4xl mx-auto"
        >
          <div className="bg-[#141416]/80 backdrop-blur-md p-4 rounded-xl border border-[#2A2A2A] hover:border-[#E50914]/50 transition-colors">
            <div className="font-display-sports font-black text-2xl sm:text-3xl text-[#E50914]">26</div>
            <div className="text-xs font-sans text-[#B3B3B3] uppercase tracking-wider font-semibold mt-1">Official Katas</div>
          </div>

          <div className="bg-[#141416]/80 backdrop-blur-md p-4 rounded-xl border border-[#2A2A2A] hover:border-[#E50914]/50 transition-colors">
            <div className="font-display-sports font-black text-2xl sm:text-3xl text-[#E50914]">20</div>
            <div className="text-xs font-sans text-[#B3B3B3] uppercase tracking-wider font-semibold mt-1">Niju Kun Precepts</div>
          </div>

          <div className="bg-[#141416]/80 backdrop-blur-md p-4 rounded-xl border border-[#2A2A2A] hover:border-[#E50914]/50 transition-colors">
            <div className="font-display-sports font-black text-2xl sm:text-3xl text-[#E50914]">500+</div>
            <div className="text-xs font-sans text-[#B3B3B3] uppercase tracking-wider font-semibold mt-1">Years Heritage</div>
          </div>

          <div className="bg-[#141416]/80 backdrop-blur-md p-4 rounded-xl border border-[#2A2A2A] hover:border-[#E50914]/50 transition-colors">
            <div className="font-display-sports font-black text-2xl sm:text-3xl text-[#E50914]">30+</div>
            <div className="text-xs font-sans text-[#B3B3B3] uppercase tracking-wider font-semibold mt-1">Yrs FSKAI Standard</div>
          </div>
        </motion.div>
      </div>

      {/* Animated Scroll Down Indicator */}
      <motion.button
        onClick={onStartLearning}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-[#B3B3B3] hover:text-[#E50914] transition-colors cursor-pointer group"
        aria-label="Scroll to content"
      >
        <span className="text-[10px] tracking-[0.2em] font-sans uppercase font-bold text-[#808080] group-hover:text-[#E50914]">
          Scroll To Discover
        </span>
        <div className="w-8 h-12 rounded-full border-2 border-[#2A2A2A] group-hover:border-[#E50914] flex items-start justify-center p-2 transition-colors">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
            className="w-1.5 h-1.5 rounded-full bg-[#E50914]"
          />
        </div>
      </motion.button>
    </section>
  );
};
