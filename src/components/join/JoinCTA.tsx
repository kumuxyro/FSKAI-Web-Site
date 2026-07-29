import React from 'react';
import { motion } from 'motion/react';
import { Section } from '../../layouts/Section';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { Send, Phone, Trophy, Sparkles, Award } from 'lucide-react';

export const JoinCTA: React.FC = () => {
  const scrollToForm = () => {
    const elem = document.getElementById('online-admission-form');
    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToInfo = () => {
    const elem = document.getElementById('academy-info-section');
    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Section variant="dark" id="join-cta" className="py-24 relative overflow-hidden bg-[#050505]">
      {/* Background Image Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=2000"
          alt="FSKAI Champions Training"
          className="w-full h-full object-cover filter contrast-125 brightness-25 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/80 to-[#050505]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#E50914]/15 rounded-full blur-[160px] pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#181818]/90 border border-[#E50914] text-[#E50914] text-xs font-mono font-extrabold uppercase tracking-widest shadow-2xl backdrop-blur-md"
        >
          <Trophy className="w-4 h-4" />
          <span>START YOUR MARTIAL LEGACY TODAY</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-display-sports font-black text-white uppercase tracking-tight leading-none"
        >
          YOUR MARTIAL ARTS JOURNEY <br />
          <span className="text-[#E50914] red-gradient-text">BEGINS HERE</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-base sm:text-xl text-[#B3B3B3] font-sans max-w-2xl mx-auto leading-relaxed"
        >
          Join thousands of students building discipline, confidence and excellence through FSKAI International.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-5 pt-4"
        >
          <Button
            variant="primary"
            size="xl"
            iconRight={<Send className="w-5 h-5" />}
            onClick={scrollToForm}
            className="w-full sm:w-auto shadow-[0_0_35px_rgba(229,9,20,0.6)]"
          >
            Apply Today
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
      </div>
    </Section>
  );
};
