import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { ChevronLeft, ChevronRight, Quote, Star, ShieldCheck } from 'lucide-react';

export const MasterTestimonials: React.FC = () => {
  const testimonials = [
    {
      id: 'mt1',
      name: 'Rohan Deshmukh',
      role: '3rd Dan Black Belt & National Kumite Gold Medalist',
      quote:
        'Sensei Sunil Gavaskar is a master in the truest sense. His technical breakdown of distance, timing, and mental focus turned me from an average practitioner into a national champion.',
      photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
      achievement: 'Trained under Sensei for 12 Years',
    },
    {
      id: 'mt2',
      name: 'Dr. Meera Iyer',
      role: 'FSKAI Senior Referee & Black Belt Athlete',
      quote:
        'Sensei instills an atmosphere of deep respect and high athletic standards. Under his mentorship, I gained not only martial confidence but absolute composure in my medical practice.',
      photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
      achievement: 'WKF Certified Referee',
    },
    {
      id: 'mt3',
      name: 'Captain Vikram Singh',
      role: 'Adult Division & Self-Defense Student',
      quote:
        'Sensei Sunil Gavaskar’s teaching philosophy is rooted in honor and mental fortitude. Every session under his guidance is a masterclass in Shotokan precision and character.',
      photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400',
      achievement: 'FSKAI Executive Member',
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[currentIndex];

  return (
    <Section variant="secondary" id="master-testimonials" hasGrid>
      <div className="max-w-5xl mx-auto">
        <SectionTitle
          eyebrow="Tributes from Students"
          title="STUDENT TESTIMONIALS"
          subtitle="Reflections from black belt champions, referees, and executive students mentored by Sensei Sunil Gavaskar."
        />

        <div className="mt-12 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.5 }}
            >
              <Card
                variant="glass"
                padding="xl"
                redAccentBorder
                className="relative p-8 sm:p-12 border border-[#2A2A2A] shadow-2xl overflow-hidden"
              >
                <Quote className="absolute top-6 right-6 w-16 h-16 text-[#E50914]/15 pointer-events-none" />

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-8">
                  <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-[#E50914] shrink-0 shadow-[0_0_20px_rgba(229,9,20,0.4)]">
                    <img
                      src={current.photo}
                      alt={current.name}
                      className="w-full h-full object-cover filter contrast-110"
                    />
                  </div>

                  <div>
                    <div className="flex items-center gap-1 text-[#E50914] mb-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <h3 className="text-2xl font-display-sports font-black text-white uppercase">
                      {current.name}
                    </h3>
                    <p className="text-xs font-mono text-[#E50914] font-bold uppercase tracking-wider">
                      {current.role}
                    </p>
                  </div>
                </div>

                <p className="text-base sm:text-xl font-sans text-white leading-relaxed italic mb-8">
                  &ldquo;{current.quote}&rdquo;
                </p>

                <div className="flex items-center justify-between pt-6 border-t border-[#2A2A2A]">
                  <div className="flex items-center gap-2 text-xs text-[#B3B3B3]">
                    <ShieldCheck className="w-4 h-4 text-[#E50914]" />
                    <span>{current.achievement}</span>
                  </div>

                  <Badge variant="red">{currentIndex + 1} / {testimonials.length}</Badge>
                </div>
              </Card>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prevTestimonial}
              className="w-12 h-12 rounded-full bg-[#111111] border border-[#2A2A2A] hover:border-[#E50914] hover:bg-[#E50914] text-white flex items-center justify-center transition-all cursor-pointer shadow-lg"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextTestimonial}
              className="w-12 h-12 rounded-full bg-[#111111] border border-[#2A2A2A] hover:border-[#E50914] hover:bg-[#E50914] text-white flex items-center justify-center transition-all cursor-pointer shadow-lg"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </Section>
  );
};
