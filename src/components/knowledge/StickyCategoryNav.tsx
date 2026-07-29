import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Scroll, Compass, Clock, Shield, Languages, HelpCircle, BookOpen, Quote, Search } from 'lucide-react';

interface NavSection {
  id: string;
  label: string;
  icon: React.ReactNode;
}

interface StickyCategoryNavProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenSearch: () => void;
}

export const StickyCategoryNav: React.FC<StickyCategoryNavProps> = ({
  activeSection,
  onNavigate,
  onOpenSearch
}) => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const currentProgress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(currentProgress);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const sections: NavSection[] = [
    { id: 'categories', label: 'Categories', icon: <Compass className="w-3.5 h-3.5" /> },
    { id: 'history', label: 'History', icon: <Clock className="w-3.5 h-3.5" /> },
    { id: 'etiquette', label: 'Etiquette', icon: <Shield className="w-3.5 h-3.5" /> },
    { id: 'terminology', label: 'Terminology', icon: <Languages className="w-3.5 h-3.5" /> },
    { id: 'faq', label: 'FAQ', icon: <HelpCircle className="w-3.5 h-3.5" /> },
    { id: 'resources', label: 'Resources', icon: <BookOpen className="w-3.5 h-3.5" /> },
    { id: 'quote', label: 'Philosophy', icon: <Quote className="w-3.5 h-3.5" /> },
  ];

  return (
    <div className="sticky top-[64px] z-30 bg-[#0A0A0C]/95 backdrop-blur-xl border-b border-[#2A2A2A] shadow-2xl transition-all duration-300">
      {/* Top Reading Progress Indicator Line */}
      <div className="w-full bg-[#1A1A1E] h-[3px]">
        <div
          className="bg-gradient-to-r from-[#E50914] via-[#FF3B47] to-[#E50914] h-full transition-all duration-150 ease-out shadow-[0_0_10px_#E50914]"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex items-center justify-between h-14 overflow-x-auto no-scrollbar gap-2 sm:gap-4">
        {/* Navigation Items */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          {sections.map((section) => {
            const isActive = activeSection === section.id;
            return (
              <button
                key={section.id}
                onClick={() => onNavigate(section.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-sans font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#E50914] text-[#FFFFFF] shadow-[0_0_15px_rgba(229,9,20,0.4)]'
                    : 'text-[#B3B3B3] hover:text-[#FFFFFF] hover:bg-[#141416]'
                }`}
              >
                {section.icon}
                <span className="whitespace-nowrap">{section.label}</span>
              </button>
            );
          })}
        </div>

        {/* Search Quick Jump Button */}
        <div className="shrink-0 pl-2 border-l border-[#2A2A2A]">
          <button
            onClick={onOpenSearch}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#141416] hover:bg-[#1F1F24] border border-[#2A2A2A] hover:border-[#E50914]/50 text-xs text-[#B3B3B3] hover:text-[#FFFFFF] transition-all cursor-pointer"
            title="Search Japanese Karate Terminology"
          >
            <Search className="w-3.5 h-3.5 text-[#E50914]" />
            <span className="hidden md:inline font-sans font-semibold">Search Glossary</span>
          </button>
        </div>
      </div>
    </div>
  );
};
