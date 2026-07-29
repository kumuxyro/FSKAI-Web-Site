import React from 'react';
import { motion } from 'motion/react';
import { Button } from '../common/Button';
import { ArrowRight, Phone, Sparkles, Shield, Camera } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useNavigation } from '../../contexts/NavigationContext';

export const MediaCTA: React.FC = () => {
  const { openTrialModal } = useNavigation();

  return (
    <section className="relative py-28 overflow-hidden bg-[#050505]" id="media-cta">
      {/* Background Image Placeholder */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=2000"
          alt="Be Part of the Next Chapter at FSKAI"
          className="w-full h-full object-cover filter contrast-125 brightness-25 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/80 to-[#050505]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-[#050505]" />

        {/* Ambient Red Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#E50914]/20 rounded-full blur-[120px] pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-[#111111]/90 backdrop-blur-xl border border-[#2A2A2A] rounded-2xl p-10 sm:p-16 shadow-2xl relative overflow-hidden"
        >
          {/* Top Red Bar */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#E50914]" />

          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#181818] border border-[#2A2A2A] text-white text-xs font-sans font-extrabold tracking-widest uppercase mb-6 shadow-xl">
            <Camera className="w-3.5 h-3.5 text-[#E50914]" />
            <span>WRITE YOUR MARTIAL ARTS LEGACY</span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-display-sports font-black text-white uppercase tracking-tight leading-none mb-6">
            BE PART OF THE <br />
            <span className="text-[#E50914] red-gradient-text">NEXT CHAPTER</span>
          </h2>

          <p className="text-lg sm:text-2xl text-[#B3B3B3] font-sans font-normal max-w-xl mx-auto mb-10 leading-relaxed">
            Join FSKAI and create unforgettable memories of discipline, camaraderie, and championship victory.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <Button
              variant="primary"
              size="xl"
              iconRight={<ArrowRight className="w-5 h-5" />}
              onClick={() => openTrialModal()}
              className="w-full sm:w-auto"
            >
              Join Now
            </Button>

            <Link to="/contact" className="w-full sm:w-auto">
              <Button
                variant="dark"
                size="xl"
                iconLeft={<Phone className="w-5 h-5 text-[#E50914]" />}
                className="w-full sm:w-auto"
              >
                Contact Academy
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
