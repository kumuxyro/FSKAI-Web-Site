import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ChevronDown, Award, Shield, Flame } from 'lucide-react';
import { Button } from '../common/Button';
import { Link } from 'react-router-dom';
import { useNavigation } from '../../contexts/NavigationContext';

export const HeroSection: React.FC = () => {
  const { openTrialModal } = useNavigation();
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  const scrollToContent = () => {
    const el = document.getElementById('who-we-are');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative w-full h-screen min-h-[700px] flex items-center justify-center overflow-hidden bg-[#050505] select-none"
      id="hero"
    >
      {/* Background Image Placeholder with Dark Gradient & Vignette Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=2000"
          alt="Cinematic Martial Arts Background"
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

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 text-center flex flex-col items-center justify-center h-full pt-16">
        
        {/* FSKAI Logo Badge Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[#111111]/90 border border-[#2A2A2A] text-white text-xs font-sans font-extrabold tracking-[0.2em] uppercase mb-8 shadow-2xl backdrop-blur-md"
        >
          <div className="w-5 h-5 rounded bg-[#E50914] flex items-center justify-center text-white font-display-sports font-black text-[10px]">
            FS
          </div>
          <span>FSKAI INTERNATIONAL HEADQUARTERS</span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#E50914] animate-ping" />
        </motion.div>

        {/* Main Heading */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: 'easeOut' }}
          className="mb-6 max-w-5xl"
        >
          <h1 className="font-display-sports font-black text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-[#FFFFFF] uppercase tracking-tight leading-[0.85] text-balance">
            DISCIPLINE. <br />
            <span className="text-[#E50914] red-gradient-text drop-shadow-[0_0_35px_rgba(229,9,20,0.4)]">
              HONOUR.
            </span> <br />
            EXCELLENCE.
          </h1>
        </motion.div>

        {/* Sub Heading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
          className="text-[#B3B3B3] text-base sm:text-xl lg:text-2xl font-sans font-normal max-w-3xl mx-auto mb-10 leading-relaxed"
        >
          &ldquo;Building character through Shotokan Karate and Martial Arts Excellence.&rdquo;
        </motion.p>

        {/* Action Buttons */}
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
            Explore FSKAI
          </Button>

          <Link to="/master" className="w-full sm:w-auto">
            <Button
              variant="dark"
              size="xl"
              iconLeft={<Award className="w-5 h-5 text-[#E50914]" />}
              className="w-full sm:w-auto"
            >
              Meet Our Master
            </Button>
          </Link>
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
        aria-label="Scroll down to content"
      >
        <span className="text-[10px] font-sans font-extrabold uppercase tracking-[0.25em]">Scroll</span>
        <div className="w-8 h-8 rounded-full bg-[#111111] border border-[#2A2A2A] group-hover:border-[#E50914] flex items-center justify-center transition-colors">
          <ChevronDown className="w-4 h-4 text-[#E50914]" />
        </div>
      </motion.button>
    </section>
  );
};
