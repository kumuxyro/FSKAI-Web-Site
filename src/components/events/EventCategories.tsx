import React from 'react';
import { motion } from 'motion/react';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Trophy, Compass, Award, Flame, Users, BookOpen, ArrowUpRight } from 'lucide-react';
import { EVENT_CATEGORIES, EventCategoryItem } from '../../constants/events';

interface EventCategoriesProps {
  onCategorySelect?: (categoryName: string) => void;
}

export const EventCategories: React.FC<EventCategoriesProps> = ({ onCategorySelect }) => {
  const getCategoryIcon = (id: string) => {
    switch (id) {
      case 'cat-competitions':
        return <Trophy className="w-6 h-6 text-[#E50914]" />;
      case 'cat-camps':
        return <Flame className="w-6 h-6 text-[#E50914]" />;
      case 'cat-seminars':
        return <Compass className="w-6 h-6 text-[#E50914]" />;
      case 'cat-gradings':
        return <Award className="w-6 h-6 text-[#E50914]" />;
      case 'cat-community':
        return <Users className="w-6 h-6 text-[#E50914]" />;
      case 'cat-instructors':
        return <BookOpen className="w-6 h-6 text-[#E50914]" />;
      default:
        return <Trophy className="w-6 h-6 text-[#E50914]" />;
    }
  };

  return (
    <Section variant="primary" id="event-categories-section" className="py-20 border-t border-[#2A2A2A]">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          eyebrow="Specialized Pathways"
          title="EVENT CATEGORIES"
          subtitle="Explore the full spectrum of competitive tournaments, technical seminars, black belt tests, and high-altitude training camps."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {EVENT_CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
            >
              <Card
                variant="surface"
                hoverEffect
                className="h-full flex flex-col justify-between overflow-hidden border border-[#2A2A2A] group bg-[#111111] relative p-6"
                onClick={() => onCategorySelect && onCategorySelect(cat.name)}
              >
                {/* Image Background Thumbnail Header */}
                <div className="relative aspect-[16/9] rounded-xl overflow-hidden mb-5 bg-[#050505]">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover filter contrast-125 brightness-75 group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent" />

                  {/* Icon Badge */}
                  <div className="absolute top-3 left-3 p-2.5 rounded-xl bg-[#050505]/90 border border-[#2A2A2A] backdrop-blur-md">
                    {getCategoryIcon(cat.id)}
                  </div>

                  {/* Event Count Badge */}
                  <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#E50914] text-white font-mono font-black text-[10px] uppercase shadow-lg">
                    {cat.count} Events Scheduled
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-3 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-mono text-[#E50914] font-extrabold uppercase tracking-widest block mb-1">
                      {cat.badgeText}
                    </span>
                    <h3 className="text-xl font-display-sports font-black text-white uppercase group-hover:text-[#E50914] transition-colors leading-snug mb-2">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-[#B3B3B3] leading-relaxed mb-4">
                      {cat.description}
                    </p>
                  </div>

                  {/* Bottom Arrow Indicator */}
                  <div className="pt-4 border-t border-[#2A2A2A] flex items-center justify-between text-xs font-mono text-[#B3B3B3] group-hover:text-white transition-colors">
                    <span>Explore Category</span>
                    <ArrowUpRight className="w-4 h-4 text-[#E50914] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
};
