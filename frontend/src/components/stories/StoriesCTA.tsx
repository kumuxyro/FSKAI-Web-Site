import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles, Trophy, ShieldCheck, Heart } from 'lucide-react';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';

interface StoriesCTAProps {
  onJoinClick: () => void;
  onSubmitClick: () => void;
}

export const StoriesCTA: React.FC<StoriesCTAProps> = ({ onJoinClick, onSubmitClick }) => {
  return (
    <section className="py-24 bg-[#050505] relative overflow-hidden border-t border-neutral-800">
      {/* Background Graphic */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=2000"
          alt="Dojo Action"
          className="w-full h-full object-cover filter brightness-[0.2] contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]" />
        <div className="absolute inset-0 bg-red-950/20 backdrop-blur-[2px]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Badge variant="red" className="text-xs uppercase font-bold tracking-widest px-4 py-1.5 mb-6">
            <Sparkles className="w-3.5 h-3.5 text-white" />
            START YOUR SUCCESS STORY TODAY
          </Badge>

          <h2 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight font-display mb-6">
            YOUR CHAMPIONSHIP JOURNEY <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-[#E50914] via-red-500 to-amber-500 bg-clip-text text-transparent">
              BEGINS WITH THE FIRST BOW.
            </span>
          </h2>

          <p className="text-neutral-300 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
            Whether you want your child to develop ironclad focus, build confidence, or train for international competitive titles, FSKAI is where champions are made.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              onClick={onJoinClick}
              variant="primary"
              size="lg"
              className="w-full sm:w-auto px-8 py-4 text-base font-bold uppercase tracking-wider group"
            >
              Apply For FSKAI Membership
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>

            <Button
              onClick={onSubmitClick}
              variant="outline"
              size="lg"
              className="w-full sm:w-auto px-8 py-4 text-base font-bold uppercase tracking-wider border-neutral-700 hover:border-red-600 bg-black/60 backdrop-blur-md"
            >
              Submit Student Story
            </Button>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-xs text-neutral-400 font-mono">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#E50914]" />
              Official SKIF & WKF Standards
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <Trophy className="w-4 h-4 text-amber-500" />
              1,200+ Black Belts Graduated
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <Heart className="w-4 h-4 text-red-500" />
              Family-Centric Dojo Culture
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default StoriesCTA;
