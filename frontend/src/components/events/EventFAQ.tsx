import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';
import { ChevronDown, HelpCircle, Sparkles } from 'lucide-react';
import { EVENT_FAQS, EventFAQItem } from '../../constants/events';

export const EventFAQ: React.FC = () => {
  const [openFaqId, setOpenFaqId] = useState<string>(EVENT_FAQS[0].id);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? '' : id));
  };

  return (
    <Section variant="primary" id="event-faq-section" className="py-20 border-t border-[#2A2A2A]">
      <div className="max-w-4xl mx-auto">
        <SectionTitle
          eyebrow="Common Inquiries"
          title="EVENT FREQUENTLY ASKED QUESTIONS"
          subtitle="Everything you need to know about athlete registration, eligibility, WKF rules, and certificates."
        />

        <div className="space-y-4 mt-12">
          {EVENT_FAQS.map((faq) => {
            const isOpen = openFaqId === faq.id;

            return (
              <div
                key={faq.id}
                className="bg-[#111111] border border-[#2A2A2A] rounded-2xl overflow-hidden transition-all duration-300"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#181818] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-[#E50914] shrink-0" />
                    <span className="text-base sm:text-lg font-display-sports font-black text-white uppercase tracking-tight">
                      {faq.question}
                    </span>
                  </div>

                  <div
                    className={`w-8 h-8 rounded-full bg-[#181818] border border-[#2A2A2A] flex items-center justify-center shrink-0 text-[#B3B3B3] transition-transform duration-300 ${
                      isOpen ? 'rotate-180 bg-[#E50914] text-white border-[#E50914]' : ''
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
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
                      <div className="px-6 pb-6 pt-2 text-xs sm:text-sm text-[#B3B3B3] leading-relaxed border-t border-[#2A2A2A]/50 space-y-3 font-sans">
                        <p>{faq.answer}</p>
                        <div className="inline-block px-3 py-1 rounded-md bg-[#181818] border border-[#2A2A2A] text-[#E50914] font-mono text-[10px] font-bold uppercase">
                          Topic: {faq.category}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
};
