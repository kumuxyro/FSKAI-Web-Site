import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { PHILOSOPHY_QUOTES } from '../../data/knowledgeData';
import { Section } from '../../layouts/Section';

export const QuoteSpotlight: React.FC = () => {
  const [activeQuoteIdx, setActiveQuoteIdx] = useState<number>(0);

  const currentQuote = PHILOSOPHY_QUOTES[activeQuoteIdx];

  const handleNext = () => {
    setActiveQuoteIdx((prev) => (prev + 1) % PHILOSOPHY_QUOTES.length);
  };

  const handlePrev = () => {
    setActiveQuoteIdx((prev) => (prev - 1 + PHILOSOPHY_QUOTES.length) % PHILOSOPHY_QUOTES.length);
  };

  return (
    <Section id="quote" variant="primary">
      <div className="max-w-5xl mx-auto">
        <div className="relative bg-gradient-to-br from-[#141418] via-[#1A1A22] to-[#0D0D10] border border-[#2A2A35] rounded-3xl p-8 sm:p-12 md:p-16 shadow-[0_20px_50px_rgba(0,0,0,0.8)] overflow-hidden">
          {/* Ambient Glow */}
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#E50914]/15 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#E50914]/10 rounded-full blur-[100px] pointer-events-none" />

          {/* Large Background Decorative Quote Mark */}
          <Quote className="absolute top-6 left-6 w-32 h-32 text-[#E50914]/5 pointer-events-none" />

          {/* Header Badge */}
          <div className="relative z-10 flex items-center justify-between gap-4 mb-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1F1F28] border border-[#E50914]/30 text-[#E50914] text-xs font-sans font-extrabold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              <span>PHILOSOPHY SPOTLIGHT</span>
            </div>

            {/* Pagination Controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                className="p-2 rounded-full bg-[#141416] border border-[#2A2A2A] text-[#B3B3B3] hover:text-[#FFFFFF] hover:border-[#E50914] transition-colors cursor-pointer"
                aria-label="Previous quote"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-sans font-bold text-[#808080]">
                {activeQuoteIdx + 1} / {PHILOSOPHY_QUOTES.length}
              </span>
              <button
                onClick={handleNext}
                className="p-2 rounded-full bg-[#141416] border border-[#2A2A2A] text-[#B3B3B3] hover:text-[#FFFFFF] hover:border-[#E50914] transition-colors cursor-pointer"
                aria-label="Next quote"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quote Content Display */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuote.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="relative z-10 space-y-8"
            >
              <blockquote className="font-display-sports font-extrabold text-2xl sm:text-3xl md:text-4xl text-[#FFFFFF] leading-snug tracking-wide uppercase italic">
                "{currentQuote.quote}"
              </blockquote>

              <div className="pt-6 border-t border-[#2A2A35] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="font-display-sports font-black text-xl text-[#E50914] uppercase tracking-wide">
                    {currentQuote.author}
                  </div>
                  <div className="text-xs font-sans text-[#B3B3B3] font-semibold mt-0.5">
                    {currentQuote.role}
                  </div>
                </div>

                <span className="px-3 py-1 rounded-lg bg-[#141416] border border-[#2A2A35] text-xs font-sans text-[#808080] font-semibold self-start sm:self-auto">
                  {currentQuote.context}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
};
