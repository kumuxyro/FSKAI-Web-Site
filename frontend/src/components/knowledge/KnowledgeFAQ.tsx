import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, ChevronDown, Sparkles } from 'lucide-react';
import { KNOWLEDGE_FAQS } from '../../data/knowledgeData';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';

export const KnowledgeFAQ: React.FC = () => {
  const [openFaqId, setOpenFaqId] = useState<string | null>(KNOWLEDGE_FAQS[0].id);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <Section id="faq" variant="primary">
      <SectionTitle
        eyebrow="Academic Inquiry"
        title="Knowledge Base FAQ"
        subtitle="Clear answers to common questions regarding Shotokan history, dojo terminology, kata applications, and belt progression."
        badge="FAQ & Answers"
      />

      <div className="mt-12 max-w-4xl mx-auto space-y-4">
        {KNOWLEDGE_FAQS.map((faq, idx) => {
          const isOpen = openFaqId === faq.id;

          return (
            <motion.div
              key={faq.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className={`border rounded-2xl transition-all duration-300 overflow-hidden ${
                isOpen
                  ? 'bg-[#19191D] border-[#E50914] shadow-[0_0_20px_rgba(229,9,20,0.2)]'
                  : 'bg-[#141416] border-[#2A2A2A] hover:border-[#E50914]/50'
              }`}
            >
              {/* Question Trigger Header */}
              <button
                onClick={() => toggleFaq(faq.id)}
                className="w-full p-6 text-left flex items-start justify-between gap-4 cursor-pointer focus:outline-none"
              >
                <div className="flex items-start gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                    isOpen ? 'bg-[#E50914] text-white' : 'bg-[#1F1F24] text-[#E50914]'
                  }`}>
                    <HelpCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-sans font-extrabold uppercase tracking-widest text-[#E50914] mb-1 block">
                      {faq.category}
                    </span>
                    <h3 className="font-display-sports font-bold text-lg text-[#FFFFFF] uppercase tracking-wide">
                      {faq.question}
                    </h3>
                  </div>
                </div>

                <div className={`w-8 h-8 rounded-full bg-[#1F1F24] flex items-center justify-center shrink-0 transition-transform duration-300 ${
                  isOpen ? 'rotate-180 bg-[#E50914] text-white' : 'text-[#B3B3B3]'
                }`}>
                  <ChevronDown className="w-4 h-4" />
                </div>
              </button>

              {/* Answer Content */}
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="px-6 pb-6 pt-0 border-t border-[#2A2A2E]/60 text-sm font-sans text-[#B3B3B3] leading-relaxed"
                  >
                    <div className="pt-4 pl-11">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
};
