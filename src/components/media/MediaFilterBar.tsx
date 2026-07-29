import React from 'react';
import { motion } from 'motion/react';
import { Search, Filter, X } from 'lucide-react';

export type MediaCategory =
  | 'ALL'
  | 'PHOTOS'
  | 'VIDEOS'
  | 'CHAMPIONSHIPS'
  | 'TRAINING'
  | 'SEMINARS'
  | 'EVENTS'
  | 'GRADUATION'
  | 'WORKSHOPS';

interface MediaFilterBarProps {
  activeCategory: MediaCategory;
  onSelectCategory: (cat: MediaCategory) => void;
  searchTerm: string;
  onSearchChange: (term: string) => void;
  resultCount?: number;
}

export const MediaFilterBar: React.FC<MediaFilterBarProps> = ({
  activeCategory,
  onSelectCategory,
  searchTerm,
  onSearchChange,
  resultCount,
}) => {
  const categories: { label: string; value: MediaCategory }[] = [
    { label: 'All', value: 'ALL' },
    { label: 'Photos', value: 'PHOTOS' },
    { label: 'Videos', value: 'VIDEOS' },
    { label: 'Championships', value: 'CHAMPIONSHIPS' },
    { label: 'Training', value: 'TRAINING' },
    { label: 'Seminars', value: 'SEMINARS' },
    { label: 'Events', value: 'EVENTS' },
    { label: 'Graduation', value: 'GRADUATION' },
    { label: 'Workshops', value: 'WORKSHOPS' },
  ];

  return (
    <div
      id="media-filter-bar"
      className="sticky top-16 z-30 bg-[#050505]/95 backdrop-blur-xl border-y border-[#2A2A2A] py-4 transition-all"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
          {/* Scrollable Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto w-full lg:w-auto scrollbar-none pb-2 lg:pb-0">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.value;
              return (
                <button
                  key={cat.value}
                  onClick={() => onSelectCategory(cat.value)}
                  className={`relative px-4 py-2 rounded-xl text-xs font-mono font-extrabold uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer ${
                    isActive
                      ? 'text-white'
                      : 'text-[#B3B3B3] hover:text-white hover:bg-[#181818]'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeFilterTab"
                      className="absolute inset-0 bg-[#E50914] rounded-xl shadow-[0_0_15px_rgba(229,9,20,0.5)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Search Input & Counter */}
          <div className="flex items-center gap-3 w-full lg:w-auto">
            <div className="relative flex-1 lg:w-72">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#B3B3B3]" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search gallery archives..."
                className="w-full bg-[#111111] border border-[#2A2A2A] focus:border-[#E50914] text-white text-xs rounded-xl pl-9 pr-8 py-2.5 outline-none transition-all placeholder-[#B3B3B3]/60"
              />
              {searchTerm && (
                <button
                  onClick={() => onSearchChange('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#B3B3B3] hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {resultCount !== undefined && (
              <div className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#111111] border border-[#2A2A2A] text-[10px] font-mono text-[#E50914] font-extrabold uppercase whitespace-nowrap">
                <span>{resultCount}</span>
                <span className="text-[#B3B3B3]">Items</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
