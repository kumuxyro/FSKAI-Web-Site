import React from 'react';
import { motion } from 'motion/react';
import { Trophy, Award, Users, ArrowRight, Sparkles, Star } from 'lucide-react';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { useSiteMedia } from '../../contexts/SiteMediaContext';

interface StoriesHeroProps {
  onExploreClick: () => void;
  onSubmitStoryClick: () => void;
}

export const StoriesHero: React.FC<StoriesHeroProps> = ({
  onExploreClick,
  onSubmitStoryClick,
}) => {
  const { getSlotImage } = useSiteMedia();
  const heroMedia = getSlotImage(
    'stories_hero_banner',
    'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=2000',
    'FSKAI Champions'
  );
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center pt-24 pb-16 overflow-hidden bg-[#050505]">
      {/* Background Hero Image with Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroMedia.url}
          alt={heroMedia.alt}
          loading="eager"
          className="w-full h-full object-cover object-center opacity-25 scale-105 filter brightness-75 blur-[1px]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-[#050505]" />
        
        {/* Red Glow Orbs */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#E50914]/15 rounded-full blur-[120px] pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Top Tag */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 mb-6"
        >
          <Badge variant="red" size="lg" className="px-4 py-1.5 uppercase tracking-widest text-xs font-bold border border-[#E50914]/40">
            <Sparkles className="w-3.5 h-3.5 text-[#E50914]" />
            FSKAI Hall of Champions & Stories
          </Badge>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-none mb-6 font-display"
        >
          FORGED IN DISCIPLINE. <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-[#E50914] via-red-500 to-amber-500 bg-clip-text text-transparent">
            DEFINED BY EXCELLENCE.
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto text-lg sm:text-xl text-neutral-300 font-normal leading-relaxed mb-10"
        >
          Discover how 15,000+ students, military officers, surgeons, and international athletes transformed from beginner white belts into confident leaders through the high-performance Shotokan standards of Sensei Sunil Gavaskar.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <Button
            onClick={onExploreClick}
            variant="primary"
            size="lg"
            className="w-full sm:w-auto px-8 py-4 text-base font-bold uppercase tracking-wider group"
          >
            Explore Success Stories
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>

          <Button
            onClick={onSubmitStoryClick}
            variant="outline"
            size="lg"
            className="w-full sm:w-auto px-8 py-4 text-base font-bold uppercase tracking-wider border-neutral-700 hover:border-red-600 bg-black/40 backdrop-blur-md"
          >
            Submit Your Story
          </Button>
        </motion.div>

        {/* Quick Ticker Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 rounded-2xl bg-neutral-900/60 backdrop-blur-md border border-neutral-800/80 shadow-2xl"
        >
          <div className="flex flex-col items-center justify-center p-2 border-r border-neutral-800/60 last:border-r-0">
            <div className="flex items-center gap-2 text-2xl sm:text-3xl font-extrabold text-white">
              <Users className="w-5 h-5 text-[#E50914]" />
              15,000+
            </div>
            <p className="text-xs text-neutral-400 mt-1 font-medium">Students Trained</p>
          </div>

          <div className="flex flex-col items-center justify-center p-2 border-r border-neutral-800/60 last:border-r-0">
            <div className="flex items-center gap-2 text-2xl sm:text-3xl font-extrabold text-white">
              <Award className="w-5 h-5 text-amber-500" />
              1,200+
            </div>
            <p className="text-xs text-neutral-400 mt-1 font-medium">Black Belts Awarded</p>
          </div>

          <div className="flex flex-col items-center justify-center p-2 border-r border-neutral-800/60 last:border-r-0">
            <div className="flex items-center gap-2 text-2xl sm:text-3xl font-extrabold text-white">
              <Trophy className="w-5 h-5 text-[#E50914]" />
              3,500+
            </div>
            <p className="text-xs text-neutral-400 mt-1 font-medium">National Medalists</p>
          </div>

          <div className="flex flex-col items-center justify-center p-2">
            <div className="flex items-center gap-2 text-2xl sm:text-3xl font-extrabold text-white">
              <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
              30+ Yrs
            </div>
            <p className="text-xs text-neutral-400 mt-1 font-medium">Unbroken Athletic Legacy</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default StoriesHero;
