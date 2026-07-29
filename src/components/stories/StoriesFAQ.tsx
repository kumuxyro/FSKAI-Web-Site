import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, HelpCircle, Sparkles } from 'lucide-react';
import { STORIES_FAQS } from '../../constants/stories';
import { Badge } from '../common/Badge';

export const StoriesFAQ: React.FC = () => {
  const [openFaqId, setOpenFaqId] = useState<string | null>(STORIES_FAQS[0].id);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="py-20 bg-[#050505] relative border-t border-neutral-800">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <Badge variant="red" className="text-xs uppercase font-bold tracking-widest px-3 py-1 mb-3">
            QUESTIONS & RECOGNITION
          </Badge>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display">
            FREQUENTLY ASKED <span className="text-[#E50914]">QUESTIONS</span>
          </h2>
          <p className="text-neutral-400 text-base sm:text-lg mt-3">
            Everything you need to know about student progression, awards, sports quotas, and alumni connections.
          </p>
        </div>

        {/* Accordion Container */}
        <div className="space-y-4">
          {STORIES_FAQS.map((faq) => {
            const isOpen = openFaqId === faq.id;

            return (
              <div
                key={faq.id}
                className="bg-neutral-900/60 border border-neutral-800 rounded-2xl overflow-hidden transition-colors hover:border-neutral-700"
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full text-left p-6 flex items-center justify-between gap-4 font-display font-bold text-lg text-white hover:text-red-500 transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <span className="text-[#E50914] text-xs font-mono font-bold bg-red-950/40 border border-red-900/50 px-2.5 py-1 rounded">
                      {faq.category}
                    </span>
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-neutral-400 transition-transform duration-300 shrink-0 ${
                      isOpen ? 'rotate-180 text-[#E50914]' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-2 text-neutral-300 text-sm sm:text-base leading-relaxed border-t border-neutral-800/60">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StoriesFAQ;
