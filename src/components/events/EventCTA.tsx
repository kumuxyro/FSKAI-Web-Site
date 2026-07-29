import React from 'react';
import { motion } from 'motion/react';
import { Section } from '../../layouts/Section';
import { Button } from '../common/Button';
import { Calendar, UserPlus, Trophy, Sparkles, Flame } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const EventCTA: React.FC<{
  onViewEventsClick?: () => void;
}> = ({ onViewEventsClick }) => {
  const navigate = useNavigate();

  const handleScrollToEvents = () => {
    if (onViewEventsClick) {
      onViewEventsClick();
      return;
    }
    const element = document.getElementById('upcoming-events-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Section variant="dark" id="event-cta-section" className="py-24 relative overflow-hidden border-t border-[#2A2A2A]">
      {/* Background Image Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=2000"
          alt="FSKAI Competition CTA"
          className="w-full h-full object-cover filter contrast-125 brightness-25 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/90 to-[#050505]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]" />

        {/* Center Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#E50914]/20 rounded-full blur-[180px] pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E50914]/20 border border-[#E50914] text-[#E50914] text-xs font-mono font-black uppercase tracking-widest"
        >
          <Flame className="w-4 h-4 fill-current" />
          <span>JOIN THE NEXT ARENA</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl sm:text-7xl lg:text-8xl font-display-sports font-black text-white uppercase tracking-tight leading-none"
        >
          TRAIN. COMPETE. <span className="text-[#E50914] red-gradient-text">GROW.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg sm:text-2xl text-[#B3B3B3] font-sans font-normal max-w-2xl mx-auto"
        >
          Become part of the next FSKAI event. Test your discipline, learn from world-class instructors, and earn your place in Shotokan history.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-5 pt-4"
        >
          <Button
            variant="primary"
            size="xl"
            iconLeft={<UserPlus className="w-5 h-5" />}
            onClick={() => navigate('/contact')}
            className="w-full sm:w-auto shadow-[0_0_35px_rgba(229,9,20,0.6)]"
          >
            Join FSKAI
          </Button>

          <Button
            variant="dark"
            size="xl"
            iconRight={<Calendar className="w-5 h-5 text-[#E50914]" />}
            onClick={handleScrollToEvents}
            className="w-full sm:w-auto"
          >
            View Upcoming Events
          </Button>
        </motion.div>
      </div>
    </Section>
  );
};
