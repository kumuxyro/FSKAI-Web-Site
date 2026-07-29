import React from 'react';
import { motion } from 'motion/react';
import { Flame } from 'lucide-react';

export const MasterQuote: React.FC = () => {
  return (
    <section className="py-28 bg-[#050505] text-white border-y border-[#2A2A2A] relative overflow-hidden select-none" id="master-quote">
      {/* Background Red Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[#E50914]/12 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-12 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#111111] border border-[#2A2A2A] text-xs font-mono font-extrabold uppercase tracking-[0.25em] text-[#E50914]">
            <Flame className="w-4 h-4 fill-current animate-pulse" />
            <span>WORDS OF SHOTOKAN WISDOM</span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-display-sports font-black text-white uppercase tracking-tight leading-[1.1] max-w-4xl mx-auto">
            &ldquo;The true victory in Karate is not over another person, <br className="hidden sm:inline" />
            <span className="text-[#E50914] red-gradient-text drop-shadow-[0_0_35px_rgba(229,9,20,0.5)]">
              but over yourself.&rdquo;
            </span>
          </h2>

          <p className="text-xs sm:text-sm font-mono text-[#B3B3B3] uppercase tracking-[0.3em] font-extrabold pt-4">
            — SENSEI SUNIL GAVASKAR
          </p>
        </motion.div>
      </div>
    </section>
  );
};
