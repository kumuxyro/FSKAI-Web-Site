import React from 'react';
import { motion } from 'motion/react';
import { Section } from '../../layouts/Section';
import { Quote, Flame, Award } from 'lucide-react';
import { Badge } from '../common/Badge';
import { ACADEMY_INFO } from '../../constants/academy';

export const MasterMessage: React.FC = () => {
  return (
    <Section variant="secondary" id="master-message" hasGrid className="py-24">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-[#111111] border border-[#2A2A2A] rounded-2xl p-8 sm:p-14 relative overflow-hidden shadow-2xl"
        >
          {/* Top Red Bar */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#E50914]" />

          {/* Large Background Quote Symbol */}
          <Quote className="absolute top-8 right-8 w-28 h-28 text-[#E50914]/10 pointer-events-none" />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">
            {/* Master Photo Placeholder */}
            <div className="md:col-span-4 flex flex-col items-center text-center">
              <div className="relative w-40 h-40 sm:w-48 sm:h-48 rounded-full overflow-hidden border-4 border-[#E50914] shadow-[0_0_30px_rgba(229,9,20,0.4)] mb-4">
                <img
                  src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=600"
                  alt="Sensei Sunil Gavaskar"
                  className="w-full h-full object-cover filter contrast-125"
                />
              </div>
              <Badge variant="red" className="mb-1">PRESIDENTIAL ADDRESS</Badge>
              <h3 className="text-xl font-display-sports font-black text-white uppercase">
                {ACADEMY_INFO.masterName}
              </h3>
              <p className="text-xs font-mono text-[#E50914] uppercase tracking-wider font-bold">
                International President, FSKAI
              </p>
            </div>

            {/* Message Body */}
            <div className="md:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#E50914] uppercase tracking-widest font-extrabold">
                <Flame className="w-4 h-4 fill-current animate-pulse" />
                <span>DIRECT WORDS FROM SENSEI</span>
              </div>

              <blockquote className="text-lg sm:text-2xl font-sans text-white leading-relaxed italic font-medium">
                &ldquo;Martial arts is not merely about physical conflict or winning trophies; it is a sacred pathway to self-mastery. When you step onto the tatami, you leave ego behind and embrace the pursuit of absolute perfection in every technique, every breath, and every decision.&rdquo;
              </blockquote>

              <p className="text-sm text-[#B3B3B3] leading-relaxed pt-2">
                &ldquo;At FSKAI, our mission is to ensure every student — whether a 5-year-old child or a seasoned adult — discovers their hidden inner strength, respects their fellow human beings, and carries the torch of Shotokan excellence with dignity.&rdquo;
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
};
