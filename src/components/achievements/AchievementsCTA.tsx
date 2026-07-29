import React from 'react';
import { motion } from 'motion/react';
import { Button } from '../common/Button';
import { ArrowRight, Phone, Trophy, Sparkles, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useNavigation } from '../../contexts/NavigationContext';

export const AchievementsCTA: React.FC = () => {
  const { openTrialModal } = useNavigation();

  return (
    <section className="relative py-28 overflow-hidden bg-[#050505]" id="achievements-cta">
      {/* Background Image Placeholder */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=2000"
          alt="Become the Next Champion at FSKAI"
          className="w-full h-full object-cover filter contrast-125 brightness-25 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/80 to-[#050505]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-[#050505]" />
        
        {/* Glow Flare */}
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
            <Trophy className="w-3.5 h-3.5 text-[#E50914]" />
            <span>START YOUR CHAMPIONSHIP JOURNEY</span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-display-sports font-black text-white uppercase tracking-tight leading-none mb-6">
            BECOME THE NEXT <br />
            <span className="text-[#E50914] red-gradient-text">CHAMPION</span>
          </h2>

          <div className="space-y-2 mb-10 max-w-xl mx-auto">
            <p className="text-lg sm:text-2xl text-white font-display-sports font-extrabold uppercase tracking-wide">
              Train with Discipline.
            </p>
            <p className="text-lg sm:text-2xl text-[#E50914] font-display-sports font-extrabold uppercase tracking-wide">
              Compete with Confidence.
            </p>
            <p className="text-lg sm:text-2xl text-white font-display-sports font-extrabold uppercase tracking-wide">
              Lead with Character.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <Button
              variant="primary"
              size="xl"
              iconRight={<ArrowRight className="w-5 h-5" />}
              onClick={() => openTrialModal()}
              className="w-full sm:w-auto"
            >
              Join FSKAI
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
