import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, FileText, Download, Play, ExternalLink, Sparkles } from 'lucide-react';
import { RESOURCE_ITEMS } from '../../data/knowledgeData';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';
import { Button } from '../common/Button';

export const RecommendedReading: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const filters = ['All', 'Book', 'Article', 'Guide', 'Video'];

  const filteredResources = RESOURCE_ITEMS.filter((item) =>
    activeFilter === 'All' ? true : item.type === activeFilter
  );

  const getIcon = (type: string) => {
    switch (type) {
      case 'Book': return <BookOpen className="w-4 h-4 text-[#E50914]" />;
      case 'Article': return <FileText className="w-4 h-4 text-[#E50914]" />;
      case 'Guide': return <Download className="w-4 h-4 text-[#E50914]" />;
      case 'Video': return <Play className="w-4 h-4 text-[#E50914]" />;
      default: return <BookOpen className="w-4 h-4 text-[#E50914]" />;
    }
  };

  return (
    <Section id="resources" variant="secondary">
      <SectionTitle
        eyebrow="Academic Resources"
        title="Recommended Reading & Literature"
        subtitle="Curated texts, research papers, official syllabus manuals, and video masterclasses for serious Shotokan practitioners."
        badge="Library & Media"
      />

      <div className="mt-10 max-w-6xl mx-auto space-y-8">
        {/* Filter Tabs */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto no-scrollbar">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-xl text-xs font-sans font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                activeFilter === filter
                  ? 'bg-[#E50914] text-[#FFFFFF] shadow-[0_0_15px_rgba(229,9,20,0.4)]'
                  : 'bg-[#141416] text-[#B3B3B3] hover:text-[#FFFFFF] border border-[#2A2A2A]'
              }`}
            >
              {filter === 'All' ? 'All Resources' : `${filter}s`}
            </button>
          ))}
        </div>

        {/* Resources Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredResources.map((res, idx) => (
            <motion.div
              key={res.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="bg-[#141416] border border-[#2A2A2A] hover:border-[#E50914] rounded-2xl overflow-hidden flex flex-col sm:flex-row group transition-all duration-300 hover:shadow-[0_10px_30px_rgba(229,9,20,0.2)]"
            >
              {/* Media Image Thumbnail */}
              <div className="sm:w-2/5 relative min-h-[200px] overflow-hidden">
                <img
                  src={res.image}
                  alt={res.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141416] via-transparent to-transparent sm:bg-gradient-to-r" />

                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#050505]/80 backdrop-blur-md border border-[#2A2A2A] text-[10px] font-sans font-extrabold uppercase text-[#E50914]">
                  {res.type}
                </span>
              </div>

              {/* Content Box */}
              <div className="sm:w-3/5 p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-sans text-[#E50914] font-semibold">
                    {getIcon(res.type)}
                    <span>{res.badgeText}</span>
                  </div>

                  <h3 className="font-display-sports font-bold text-lg text-[#FFFFFF] group-hover:text-[#E50914] transition-colors uppercase leading-snug">
                    {res.title}
                  </h3>

                  <div className="text-xs font-sans text-[#B3B3B3] font-medium">
                    By <strong className="text-[#E5E5E5]">{res.author}</strong>
                  </div>

                  <p className="text-xs text-[#A0A0A0] font-sans leading-relaxed line-clamp-3">
                    {res.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#2A2A2E] flex items-center justify-between">
                  <span className="text-[11px] font-sans text-[#808080] font-semibold">
                    {res.readTimeOrPages}
                  </span>

                  <button className="flex items-center gap-1.5 text-xs font-sans font-extrabold uppercase text-[#E50914] group-hover:text-[#FFFFFF] transition-colors cursor-pointer">
                    <span>{res.linkText}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
};
