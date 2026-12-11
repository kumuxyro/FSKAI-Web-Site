import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Award, Flame } from 'lucide-react';
import { Button } from '../common/Button';
import { useNavigation } from '../../contexts/NavigationContext';
import { useSiteMedia } from '../../contexts/SiteMediaContext';

interface MasterHeroProps {
  scrollTargetId?: string;
  scrollLabel?: string;
}

export const MasterHero: React.FC<MasterHeroProps> = ({
  scrollTargetId = 'master-bio',
  scrollLabel = 'Explore Life',
}) => {
  const { openTrialModal } = useNavigation();
  const { getSlotImage } = useSiteMedia();
  const heroMedia = getSlotImage(
    'home_sensei_hero',
    'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=2000',
    'Sensei Sunil Gavaskar Master Portrait'
  );
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  const scrollToContent = () => {
    const el = document.getElementById(scrollTargetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative w-full min-h-[100dvh] -mt-16 flex flex-col justify-center items-center overflow-hidden bg-[#050505] select-none"
      id="master-hero"
    >
      {/* Background Image Placeholder with Dark Vignette & Red Ambient Gradient */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroMedia.url}
          alt={heroMedia.alt}
          loading="eager"
          fetchPriority="high"
          className="w-full h-full object-cover filter contrast-125 brightness-35 saturate-75 scale-105 transform transition-transform duration-1000"
        />
        {/* Dark Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/75 to-[#050505]/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-[#050505]" />
        
        {/* Interactive Red Glow */}
        <div
          className="absolute inset-0 pointer-events-none transition-all duration-300 opacity-60"
          style={{
            background: `radial-gradient(800px circle at ${mousePos.x}% ${mousePos.y}%, rgba(229, 9, 20, 0.22), transparent 85%)`,
          }}
        />
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 z-0 pointer-events-none" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 text-center flex flex-col items-center justify-center w-full min-h-[100dvh] pt-20 pb-12 sm:pt-24 sm:pb-16 lg:pt-20 lg:pb-16">
        
        {/* Badge Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[#111111]/90 border border-[#2A2A2A] text-white text-xs font-sans font-extrabold tracking-[0.25em] uppercase mb-8 shadow-2xl backdrop-blur-md"
        >
          <Award className="w-4 h-4 text-[#E50914]" />
          <span>5TH DAN BLACK BELT • FSKAI INTERNATIONAL PRESIDENT</span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#E50914] animate-ping" />
        </motion.div>

        {/* Large Main Title */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: 'easeOut' }}
          className="mb-6 max-w-5xl"
        >
          <h1 className="font-display-sports font-black text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-[#FFFFFF] uppercase tracking-tight leading-[0.85] text-balance">
            SENSEI SUNIL <br />
            <span className="text-[#E50914] red-gradient-text drop-shadow-[0_0_40px_rgba(229,9,20,0.5)]">
              GAVASKAR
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
          &ldquo;A Lifetime Dedicated to Martial Arts Excellence&rdquo;
        </motion.p>

        {/* Action Button: Single Prominent CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
          className="flex justify-center items-center w-full"
        >
          <Button
            variant="primary"
            size="xl"
            iconRight={<Flame className="w-5 h-5 fill-current" />}
            onClick={() => openTrialModal()}
            className="w-full sm:w-80 justify-center shadow-[0_0_25px_rgba(229,9,20,0.5)] hover:shadow-[0_0_40px_rgba(229,9,20,0.8)] py-4 sm:py-5 text-base sm:text-lg tracking-widest font-black uppercase transition-all duration-300"
          >
            Train Under Sensei
          </Button>
        </motion.div>
      </div>

      {/* Animated Scroll Indicator */}
      <motion.button
        onClick={scrollToContent}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { delay: 1, duration: 0.5 },
          y: { repeat: Infinity, duration: 2, ease: 'easeInOut' },
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-[#B3B3B3] hover:text-[#E50914] transition-colors cursor-pointer group"
        aria-label={`Scroll to ${scrollTargetId === 'master-bio' ? 'biography' : 'next section'}`}
      >
        <span className="text-[10px] font-sans font-extrabold uppercase tracking-[0.25em]">{scrollLabel}</span>
        <div className="w-8 h-8 rounded-full bg-[#111111] border border-[#2A2A2A] group-hover:border-[#E50914] flex items-center justify-center transition-colors">
          <ChevronDown className="w-4 h-4 text-[#E50914]" />
        </div>
      </motion.button>
    </section>
  );
};
