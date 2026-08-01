import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FskaiLogo } from './FskaiLogo';

interface LoadingScreenProps {
  onLoadingComplete?: () => void;
  duration?: number;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({
  onLoadingComplete,
  duration = 1800,
}) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      if (onLoadingComplete) {
        onLoadingComplete();
      }
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onLoadingComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 bg-[#050505] flex flex-col items-center justify-center p-6 text-center select-none overflow-hidden"
        >
          {/* Subtle Ambient Red Background Aura */}
          <div className="absolute w-[350px] h-[350px] sm:w-[500px] sm:h-[500px] bg-[#E50914]/15 rounded-full blur-[100px] pointer-events-none animate-pulse" />

          <div className="relative z-10 flex flex-col items-center max-w-lg mx-auto">
            {/* Logo Container with Scale & Soft Red Glow & Gentle Pulse */}
            <motion.div
              initial={{ opacity: 0, scale: 0.75 }}
              animate={{ opacity: 1, scale: [0.92, 1, 0.95, 1] }}
              transition={{
                opacity: { duration: 0.6, ease: 'easeOut' },
                scale: {
                  duration: 2.2,
                  repeat: Infinity,
                  repeatType: 'reverse',
                  ease: 'easeInOut',
                },
              }}
              className="relative p-2"
            >
              <FskaiLogo size="xl" showGlow={true} />
            </motion.div>

            {/* Subtitle & Full Name */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6, ease: 'easeOut' }}
              className="mt-8 space-y-2"
            >
              <h1 className="font-display-sports font-black text-lg sm:text-2xl md:text-3xl text-white tracking-[0.22em] uppercase leading-snug drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                Funakoshi Shotokan
              </h1>
              <p className="text-xs sm:text-sm font-sans font-semibold text-[#E50914] tracking-[0.3em] uppercase opacity-90">
                Karate Association International
              </p>
            </motion.div>

            {/* Minimal Progress Line Accent */}
            <motion.div className="mt-8 w-32 h-[2px] bg-white/10 rounded-full overflow-hidden">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{
                  repeat: Infinity,
                  duration: 1.2,
                  ease: 'easeInOut',
                }}
                className="w-full h-full bg-gradient-to-r from-transparent via-[#E50914] to-transparent"
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
