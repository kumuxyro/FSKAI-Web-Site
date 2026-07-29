import React from 'react';
import { motion } from 'framer-motion';
import {
  Scroll,
  BookOpen,
  Shield,
  Languages,
  Zap,
  Compass,
  Swords,
  Target,
  ArrowRight
} from 'lucide-react';
import { KNOWLEDGE_CATEGORIES } from '../../data/knowledgeData';
import { KnowledgeCategory } from '../../types/knowledge';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';

interface KnowledgeCategoriesProps {
  onSelectCategory: (category: KnowledgeCategory) => void;
}

export const KnowledgeCategories: React.FC<KnowledgeCategoriesProps> = ({
  onSelectCategory
}) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Scroll': return <Scroll className="w-6 h-6 text-[#E50914]" />;
      case 'BookOpen': return <BookOpen className="w-6 h-6 text-[#E50914]" />;
      case 'Shield': return <Shield className="w-6 h-6 text-[#E50914]" />;
      case 'Languages': return <Languages className="w-6 h-6 text-[#E50914]" />;
      case 'Zap': return <Zap className="w-6 h-6 text-[#E50914]" />;
      case 'Compass': return <Compass className="w-6 h-6 text-[#E50914]" />;
      case 'Swords': return <Swords className="w-6 h-6 text-[#E50914]" />;
      case 'Target': return <Target className="w-6 h-6 text-[#E50914]" />;
      default: return <BookOpen className="w-6 h-6 text-[#E50914]" />;
    }
  };

  return (
    <Section id="categories" variant="primary">
      <SectionTitle
        eyebrow="Curriculum Pillars"
        title="Knowledge Categories"
        subtitle="Explore the fundamental pillars of Shotokan Karate—from ancient history and mental philosophy to tactical sparring and martial terminology."
        badge="8 Core Pillars"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
        {KNOWLEDGE_CATEGORIES.map((category, index) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            onClick={() => onSelectCategory(category)}
            className="group relative bg-[#141416] border border-[#2A2A2A] hover:border-[#E50914] rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-[0_10px_30px_rgba(229,9,20,0.25)] cursor-pointer"
          >
            {/* Background Subtle Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#E50914]/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

            <div className="relative z-10 space-y-4">
              {/* Card Header: Icon & Badge */}
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-[#1F1F24] border border-[#2A2A2A] group-hover:border-[#E50914] flex items-center justify-center transition-colors shadow-inner">
                  {getIcon(category.iconName)}
                </div>
                <span className="text-[10px] font-sans font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#1F1F24] text-[#B3B3B3] group-hover:text-[#E50914] group-hover:bg-[#E50914]/10 transition-colors">
                  {category.badge}
                </span>
              </div>

              {/* Title & Subtitle */}
              <div>
                <h3 className="font-display-sports font-extrabold text-xl text-[#FFFFFF] group-hover:text-[#E50914] transition-colors uppercase tracking-wide">
                  {category.title}
                </h3>
                <p className="text-xs font-sans text-[#E50914] font-medium mt-0.5">
                  {category.subtitle}
                </p>
              </div>

              {/* Short Description */}
              <p className="text-xs text-[#B3B3B3] font-sans leading-relaxed line-clamp-3">
                {category.description}
              </p>
            </div>

            {/* Action Footer */}
            <div className="relative z-10 pt-4 mt-4 border-t border-[#2A2A2A]/80 flex items-center justify-between text-xs font-sans font-bold uppercase tracking-wider text-[#B3B3B3] group-hover:text-[#FFFFFF]">
              <span>Explore Pillar</span>
              <div className="w-7 h-7 rounded-full bg-[#1F1F24] group-hover:bg-[#E50914] text-[#FFFFFF] flex items-center justify-center transition-colors">
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};
