import React, { useRef } from 'react';
import { motion } from 'motion/react';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';
import { Badge } from '../common/Badge';
import { ChevronLeft, ChevronRight, Play, Sparkles, Trophy, Award, Eye } from 'lucide-react';
import { EVENT_HIGHLIGHTS, EventHighlightItem } from '../../constants/events';

export const EventHighlights: React.FC<{
  onSelectHighlight?: (highlight: EventHighlightItem) => void;
}> = ({ onSelectHighlight }) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -420 : 420;
      scrollContainerRef.current.scrollBy({
        left: scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <Section variant="dark" id="event-highlights-section" className="py-20 border-t border-[#2A2A2A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <SectionTitle
              eyebrow="Netflix Sports Spotlight"
              title="EVENT HIGHLIGHTS & REELS"
              subtitle="Watch key moments, gold medal kumite bouts, master bunkai demonstrations, and black belt conferments."
              alignment="left"
            />
          </div>

          {/* Slider Controls */}
          <div className="flex items-center gap-3 self-end">
            <button
              onClick={() => scroll('left')}
              className="p-3 rounded-2xl bg-[#111111] border border-[#2A2A2A] text-white hover:bg-[#E50914] hover:border-[#E50914] transition-all cursor-pointer shadow-lg"
              aria-label="Scroll highlights left"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="p-3 rounded-2xl bg-[#111111] border border-[#2A2A2A] text-white hover:bg-[#E50914] hover:border-[#E50914] transition-all cursor-pointer shadow-lg"
              aria-label="Scroll highlights right"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Carousel Container */}
      <div
        ref={scrollContainerRef}
        className="flex gap-6 overflow-x-auto scrollbar-none px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-6 pt-2 scroll-smooth"
      >
        {EVENT_HIGHLIGHTS.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            onClick={() => onSelectHighlight && onSelectHighlight(item)}
            className="min-w-[320px] sm:min-w-[380px] md:min-w-[420px] bg-[#111111] border border-[#2A2A2A] rounded-2xl overflow-hidden group cursor-pointer hover:border-[#E50914] transition-all duration-300 relative shadow-2xl shrink-0"
          >
            {/* Thumbnail Image Container */}
            <div className="relative aspect-[16/10] overflow-hidden bg-[#050505]">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover filter contrast-125 brightness-85 group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/30 to-transparent" />

              {/* Play Button Overlay on Hover */}
              <div className="absolute inset-0 flex items-center justify-center opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300">
                <div className="w-14 h-14 rounded-full bg-[#E50914] text-white flex items-center justify-center shadow-[0_0_30px_rgba(229,9,20,0.8)]">
                  <Play className="w-6 h-6 fill-current translate-x-0.5" />
                </div>
              </div>

              {/* Top Badge */}
              <div className="absolute top-3 left-3">
                <Badge variant="red" size="sm">
                  {item.badge}
                </Badge>
              </div>

              {/* Year Badge */}
              <div className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-[#050505]/80 backdrop-blur-md border border-[#2A2A2A] text-white font-mono font-bold text-[10px]">
                {item.year}
              </div>
            </div>

            {/* Description & Stats */}
            <div className="p-5 space-y-2">
              <span className="text-[10px] font-mono text-[#E50914] font-extrabold uppercase tracking-widest block">
                {item.category} • {item.event}
              </span>
              <h4 className="text-lg font-display-sports font-black text-white uppercase group-hover:text-[#E50914] transition-colors leading-tight">
                {item.title}
              </h4>
              <p className="text-xs text-[#B3B3B3] line-clamp-2 leading-relaxed">
                {item.description}
              </p>

              <div className="pt-3 border-t border-[#2A2A2A] flex items-center justify-between text-[11px] font-mono text-[#B3B3B3]">
                <div className="flex items-center gap-1.5 text-white font-bold">
                  <Trophy className="w-3.5 h-3.5 text-[#E50914]" />
                  <span>{item.stats}</span>
                </div>
                <span className="text-[#E50914] font-bold group-hover:underline flex items-center gap-1">
                  Watch Highlight <Eye className="w-3 h-3" />
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};
