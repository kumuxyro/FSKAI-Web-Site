import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';
import { Card } from '../common/Card';
import { ChevronDown, HelpCircle, Search, Sparkles } from 'lucide-react';

export interface JoinFAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'Enrollment' | 'Training' | 'Uniforms & Fees' | 'Grading';
}

export const JoinFAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState('');

  const faqs: JoinFAQItem[] = [
    {
      id: 'faq-1',
      question: 'How can I join FSKAI International?',
      category: 'Enrollment',
      answer:
        'You can join by filling out our Online Admission Form on this portal, or by booking a complimentary Trial Class pass. Once submitted, our admissions desk will issue your student reference ID and invite you for an in-person orientation and bow-in at headquarters.',
    },
    {
      id: 'faq-2',
      question: 'Do beginners need prior martial arts experience?',
      category: 'Training',
      answer:
        'No prior martial arts experience is required! Over 70% of our new enrollees begin as absolute white belt beginners. Our structured Cadet, Youth, and Executive division curricula start from fundamental stance mechanics, breathing, and basic blocks.',
    },
    {
      id: 'faq-3',
      question: 'What is the minimum age requirement for enrollment?',
      category: 'Enrollment',
      answer:
        'The minimum age for the Cadet Foundation program is 5 years old. We also offer specialized Junior programs (ages 11-16), Adult Executive programs (ages 17+), and senior master divisions with no upper age limit.',
    },
    {
      id: 'faq-4',
      question: 'What are the training fees and membership plans?',
      category: 'Uniforms & Fees',
      answer:
        'FSKAI offers monthly, quarterly, and annual membership packages with no hidden charges. Quarterly fees include official association registration, insurance coverage during training, and access to all scheduled dojo batches. Detailed fee prospectus will be handed during your trial class.',
    },
    {
      id: 'faq-5',
      question: 'What are the karate gi (uniform) requirements?',
      category: 'Uniforms & Fees',
      answer:
        'For your trial class, comfortable sportswear (t-shirt and track pants) is recommended. Upon formal admission, students receive or purchase the official FSKAI Shotokan Karate Gi featuring embroidered association chest badges and white belt.',
    },
    {
      id: 'faq-6',
      question: 'Are free trial classes available before joining?',
      category: 'Training',
      answer:
        'Yes! We provide a 100% free, non-obligation 60-minute trial pass for all new applicants. You can select your preferred date and time slot using the Trial Class Booking tool on this page.',
    },
    {
      id: 'faq-7',
      question: 'Is FSKAI Dan certification recognized internationally?',
      category: 'Grading',
      answer:
        'Yes. FSKAI Dan diplomas and belt gradings are recognized across World Karate Federation (WKF) affiliated national bodies and international Shotokan organizations worldwide, signed personally by Chief Instructor Sensei Sunil Gavaskar.',
    },
    {
      id: 'faq-8',
      question: 'Can working adults with no athletic background join?',
      category: 'Training',
      answer:
        'Absolutely. Our Adult Executive division is specifically tailored for working professionals seeking functional cardiovascular health, flexibility, stress relief, and practical real-world self-defense without risk of injury.',
    },
  ];

  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleFAQ = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <Section variant="primary" id="join-faq" className="py-20">
      <div className="max-w-4xl mx-auto">
        <SectionTitle
          eyebrow="Clear Guidance"
          title="FREQUENTLY ASKED QUESTIONS"
          subtitle="Everything you need to know about joining FSKAI, trial passes, belt gradings, and dojo requirements."
        />

        {/* Search Input */}
        <div className="relative mb-10 max-w-lg mx-auto">
          <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-[#B3B3B3]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search questions (e.g. fees, age limit, uniform)..."
            className="w-full bg-[#111111] border border-[#2A2A2A] focus:border-[#E50914] text-white text-xs rounded-xl pl-11 pr-4 py-3 outline-none transition-all placeholder-[#B3B3B3]/50 shadow-xl"
          />
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {filteredFaqs.length === 0 ? (
            <div className="p-8 text-center bg-[#111111] border border-[#2A2A2A] rounded-2xl text-[#B3B3B3] text-xs font-mono">
              No matching questions found for &quot;{searchQuery}&quot;. Please contact academy desk directly.
            </div>
          ) : (
            filteredFaqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <Card
                  key={faq.id}
                  variant="surface"
                  redAccentBorder={isOpen}
                  className="overflow-hidden border border-[#2A2A2A] transition-all"
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#181818] transition-colors"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-center gap-3">
                      <HelpCircle
                        className={`w-5 h-5 shrink-0 ${
                          isOpen ? 'text-[#E50914]' : 'text-[#B3B3B3]'
                        }`}
                      />
                      <span className="text-base sm:text-lg font-display-sports font-black text-white uppercase leading-snug">
                        {faq.question}
                      </span>
                    </div>

                    <div
                      className={`w-8 h-8 rounded-full bg-[#111111] border border-[#2A2A2A] flex items-center justify-center shrink-0 text-white transition-transform duration-300 ${
                        isOpen ? 'rotate-180 border-[#E50914] text-[#E50914]' : ''
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pt-2 border-t border-[#2A2A2A]/60 bg-[#111111]">
                          <p className="text-xs sm:text-sm text-[#B3B3B3] leading-relaxed font-sans">
                            {faq.answer}
                          </p>
                          <div className="mt-3 pt-3 border-t border-[#2A2A2A]/40 flex items-center justify-between text-[10px] font-mono text-[#E50914] font-extrabold uppercase">
                            <span>CATEGORY: {faq.category}</span>
                            <Sparkles className="w-3 h-3" />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Card>
              );
            })
          )}
        </div>
      </div>
    </Section>
  );
};
