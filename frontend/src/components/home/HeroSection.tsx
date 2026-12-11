import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Button } from '../common/Button';
import { Link } from 'react-router-dom';
import { FskaiLogo } from '../common/FskaiLogo';
import { useAdminCMS } from '../../contexts/AdminCMSContext';
import { useSiteMedia } from '../../contexts/SiteMediaContext';

interface HeroSectionProps {
  isSecondScreen?: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ isSecondScreen = false }) => {
  const { heroBanners } = useAdminCMS();
  const { getSlotImage } = useSiteMedia();
  const activeBanner =
    heroBanners.find((b) => b.status === 'published') ||
    heroBanners.find((b) => b.status !== 'draft' && b.status !== 'archived') ||
    heroBanners[0];
  const fallbackBg =
    activeBanner?.bgImage ||
    'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=2000';
  const slotMedia = getSlotImage(
    'home_discipline_hero',
    fallbackBg,
    'Cinematic Martial Arts Background'
  );
  const heroBgImage = slotMedia.url;
  const heroSubtitle =
    activeBanner?.subtitle ||
    "Join India's premier authentic Shotokan Karate association under Hanshi Sunil Gavaskar.";
  const heroCtaText = activeBanner?.ctaPrimaryText || 'Claim Free Trial Session';
  const heroCtaLink =
    activeBanner?.ctaPrimaryLink && !activeBanner.ctaPrimaryLink.toLowerCase().startsWith('/admin')
      ? activeBanner.ctaPrimaryLink
      : '/contact';

  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  // Scroll indicator state based on localStorage (only when HeroSection is first screen)
  const [showScrollIndicator, setShowScrollIndicator] = useState<boolean>(() => {
    if (isSecondScreen) return false;
    try {
      return !localStorage.getItem('heroScrollIndicatorSeen');
    } catch {
      return true;
    }
  });

  const dismissScrollIndicator = () => {
    try {
      localStorage.setItem('heroScrollIndicatorSeen', 'true');
    } catch {
      // localStorage may fail in restricted environments
    }
    setShowScrollIndicator(false);
  };

  // Automatically dismiss indicator when user scrolls
  useEffect(() => {
    if (!showScrollIndicator) return;

    const handleScroll = () => {
      if (window.scrollY > 20) {
        dismissScrollIndicator();
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [showScrollIndicator]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  const scrollToContent = () => {
    dismissScrollIndicator();
    const el = document.getElementById('master');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const HeadingTag = isSecondScreen ? 'h2' : 'h1';

  return (
    <section
      onMouseMove={handleMouseMove}
      className={`relative w-full min-h-[100dvh] ${
        isSecondScreen ? 'border-t border-white/5' : '-mt-16'
      } flex flex-col justify-center items-center overflow-hidden bg-[#050505] select-none`}
      id="hero"
    >
      {/* Background Image with Dark Gradient & Vignette Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBgImage}
          alt={slotMedia.alt}
          loading={isSecondScreen ? 'lazy' : 'eager'}
          className="w-full h-full object-cover filter contrast-125 brightness-40 saturate-50 scale-105 transform transition-transform duration-1000"
        />
        {/* Dark Vignette & Mesh Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-[#050505]/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-[#050505]" />
        {/* Red Ambient Radial Gradient */}
        <div
          className="absolute inset-0 pointer-events-none transition-all duration-300 opacity-60"
          style={{
            background: `radial-gradient(800px circle at ${mousePos.x}% ${mousePos.y}%, rgba(229, 9, 20, 0.18), transparent 80%)`,
          }}
        />
      </div>

      {/* Grid Overlay Effect */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 z-0 pointer-events-none" />

      {/* Main Content Container - Perfectly vertically centered */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 text-center flex flex-col items-center justify-center w-full min-h-[100dvh] py-16 sm:py-20 lg:py-20">
        
        {/* 1. FSKAI Official Logo Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="inline-flex items-center gap-2.5 sm:gap-3 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-[#111111]/90 border border-[#2A2A2A] text-white text-[11px] sm:text-xs font-sans font-extrabold tracking-[0.2em] uppercase mb-4 sm:mb-6 shadow-2xl backdrop-blur-md"
        >
          <FskaiLogo size="xs" />
          <span>FSKAI INTERNATIONAL HEADQUARTERS</span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#E50914] animate-ping" />
        </motion.div>

        {/* 2. Main Hero Heading */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, delay: 0.15, ease: 'easeOut' }}
          className="mb-4 sm:mb-5 max-w-5xl"
        >
          <HeadingTag className="font-display-sports font-black text-4xl sm:text-7xl md:text-8xl lg:text-9xl text-[#FFFFFF] uppercase tracking-tight leading-[0.88] text-balance">
            DISCIPLINE. <br />
            <span className="text-[#E50914] red-gradient-text drop-shadow-[0_0_35px_rgba(229,9,20,0.4)]">
              HONOUR.
            </span> <br />
            EXCELLENCE.
          </HeadingTag>
        </motion.div>

        {/* 3. Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
          className="text-[#B3B3B3] text-sm sm:text-lg md:text-xl lg:text-2xl font-sans font-normal max-w-2xl sm:max-w-3xl mx-auto mb-6 sm:mb-8 lg:mb-10 leading-relaxed"
        >
          &ldquo;{heroSubtitle}&rdquo;
        </motion.p>

        {/* 4. Action Button: Single Prominent CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.45, ease: 'easeOut' }}
          className="flex justify-center items-center w-full"
        >
          <Link to={heroCtaLink} className="w-full sm:w-auto">
            <Button
              variant="primary"
              size="xl"
              iconRight={<ArrowRight className="w-5 h-5 ml-1" />}
              className="w-full sm:w-80 justify-center shadow-[0_0_25px_rgba(229,9,20,0.5)] hover:shadow-[0_0_40px_rgba(229,9,20,0.8)] py-3.5 sm:py-4.5 text-base sm:text-lg tracking-widest font-black uppercase transition-all duration-300"
            >
              {heroCtaText}
            </Button>
          </Link>
        </motion.div>
      </div>

      {/* Animated Scroll Indicator - Only shown when first screen */}
      <AnimatePresence>
        {showScrollIndicator && (
          <motion.button
            onClick={scrollToContent}
            initial={{ opacity: 0, y: 10 }}
            animate={{
              opacity: 1,
              y: [0, 8, 0],
            }}
            exit={{ opacity: 0, y: 15, transition: { duration: 0.4, ease: 'easeOut' } }}
            transition={{
              opacity: { delay: 0.8, duration: 0.6 },
              y: { repeat: Infinity, duration: 2, ease: 'easeInOut' },
            }}
            className="absolute bottom-4 sm:bottom-6 lg:bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5 sm:gap-2 text-[#B3B3B3] hover:text-[#E50914] transition-colors cursor-pointer group"
            aria-label="Scroll down to content"
          >
            <span className="text-[10px] font-sans font-extrabold uppercase tracking-[0.25em] drop-shadow-[0_0_8px_rgba(229,9,20,0.6)]">
              Scroll
            </span>
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#111111]/90 border border-[#2A2A2A] group-hover:border-[#E50914] flex items-center justify-center transition-all duration-300 shadow-[0_0_15px_rgba(229,9,20,0.3)] group-hover:shadow-[0_0_25px_rgba(229,9,20,0.7)] backdrop-blur-sm">
              <ChevronDown className="w-4 h-4 text-[#E50914]" />
            </div>
          </motion.button>
        )}
      </AnimatePresence>
    </section>
  );
};
