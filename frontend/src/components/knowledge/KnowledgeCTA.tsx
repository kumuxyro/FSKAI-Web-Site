import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Zap, ArrowRight } from 'lucide-react';
import { Button } from '../common/Button';
import { useNavigate } from 'react-router-dom';
import { useNavigation } from '../../contexts/NavigationContext';

export const KnowledgeCTA: React.FC = () => {
  const navigate = useNavigate();
  const { openTrialModal } = useNavigation();

  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-12 bg-[#050505] overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="bg-gradient-to-r from-[#141416] via-[#1A1A22] to-[#141416] border border-[#E50914]/40 rounded-3xl p-8 sm:p-12 md:p-16 text-center space-y-8 shadow-[0_0_50px_rgba(229,9,20,0.2)]">
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1F1F28] border border-[#E50914]/40 text-[#E50914] text-xs font-sans font-extrabold uppercase tracking-widest">
            <ShieldCheck className="w-4 h-4" />
            <span>JOIN THE FSKAI INTERNATIONAL LEGACY</span>
          </div>

          {/* Heading */}
          <h2 className="font-display-sports font-black text-3xl sm:text-5xl md:text-6xl text-[#FFFFFF] uppercase tracking-wider leading-none">
            CONTINUE YOUR <span className="text-[#E50914]">KARATE</span> JOURNEY
          </h2>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-[#E5E5E5] font-sans font-medium italic max-w-2xl mx-auto">
            "Learn with discipline. Train with purpose. Grow with FSKAI."
          </p>

          <p className="text-xs sm:text-sm text-[#B3B3B3] font-sans max-w-xl mx-auto leading-relaxed">
            Take the first step toward martial excellence under Sensei Sunil Gavaskar. Apply for an introductory trial assessment or explore our structured belt progression programs today.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button
              variant="primary"
              size="lg"
              iconLeft={<Zap className="w-5 h-5 fill-current" />}
              onClick={openTrialModal}
              className="w-full sm:w-auto px-8 py-4 text-sm font-black tracking-widest uppercase shadow-[0_0_25px_rgba(229,9,20,0.5)]"
            >
              Apply For Membership
            </Button>

            <Button
              variant="secondary"
              size="lg"
              iconRight={<ArrowRight className="w-5 h-5" />}
              onClick={() => navigate('/programs')}
              className="w-full sm:w-auto px-8 py-4 text-sm font-black tracking-widest uppercase border-[#2A2A2A] hover:border-[#E50914]"
            >
              Explore Training Programs
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
