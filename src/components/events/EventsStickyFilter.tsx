import React from 'react';
import { Search, Filter, Calendar, MapPin, SlidersHorizontal, RefreshCw, Sparkles } from 'lucide-react';

interface EventsStickyFilterProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedYear: string;
  setSelectedYear: (year: string) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  selectedLocation: string;
  setSelectedLocation: (location: string) => void;
  sortBy: string;
  setSortBy: (sort: string) => void;
  isLoadingSkeleton: boolean;
  setIsLoadingSkeleton: (loading: boolean) => void;
  onResetFilters: () => void;
}

export const EventsStickyFilter: React.FC<EventsStickyFilterProps> = ({
  searchQuery,
  setSearchQuery,
  selectedYear,
  setSelectedYear,
  selectedCategory,
  setSelectedCategory,
  selectedLocation,
  setSelectedLocation,
  sortBy,
  setSortBy,
  isLoadingSkeleton,
  setIsLoadingSkeleton,
  onResetFilters,
}) => {
  return (
    <div
      id="sticky-event-filter"
      className="sticky top-[72px] z-30 bg-[#0A0A0A]/95 backdrop-blur-xl border-y border-[#2A2A2A] shadow-2xl py-4 transition-all duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          {/* Search Bar Input */}
          <div className="relative flex-1 min-w-[240px]">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#B3B3B3]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tournaments, seminars, gradings..."
              className="w-full bg-[#111111] border border-[#2A2A2A] focus:border-[#E50914] text-white text-xs rounded-xl pl-10 pr-4 py-2.5 outline-none transition-all placeholder-[#B3B3B3]/50"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#B3B3B3] hover:text-white"
              >
                Clear
              </button>
            )}
          </div>

          {/* Filter Select Controls Group */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {/* Category Filter */}
            <div className="relative">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="bg-[#111111] border border-[#2A2A2A] focus:border-[#E50914] text-white text-xs rounded-xl px-3 py-2.5 outline-none transition-all cursor-pointer font-mono font-bold"
              >
                <option value="ALL">All Categories</option>
                <option value="Competitions">Competitions</option>
                <option value="Seminars">Seminars</option>
                <option value="Training Camps">Training Camps</option>
                <option value="Black Belt Gradings">Black Belt Gradings</option>
                <option value="Community Events">Community Events</option>
                <option value="Instructor Programs">Instructor Programs</option>
              </select>
            </div>

            {/* Year Filter */}
            <div className="relative">
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="bg-[#111111] border border-[#2A2A2A] focus:border-[#E50914] text-white text-xs rounded-xl px-3 py-2.5 outline-none transition-all cursor-pointer font-mono font-bold"
              >
                <option value="ALL">All Years</option>
                <option value="2026">2026</option>
                <option value="2025">2025</option>
                <option value="2024">2024</option>
                <option value="2023">2023</option>
              </select>
            </div>

            {/* Location Filter */}
            <div className="relative">
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="bg-[#111111] border border-[#2A2A2A] focus:border-[#E50914] text-white text-xs rounded-xl px-3 py-2.5 outline-none transition-all cursor-pointer font-mono font-bold"
              >
                <option value="ALL">All Locations</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Pune">Pune / Lonavala</option>
                <option value="Delhi">New Delhi</option>
                <option value="Goa">Goa</option>
              </select>
            </div>

            {/* Sort By Filter */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-[#111111] border border-[#2A2A2A] focus:border-[#E50914] text-[#E50914] text-xs rounded-xl px-3 py-2.5 outline-none transition-all cursor-pointer font-mono font-extrabold uppercase"
              >
                <option value="DATE_ASC">Date: Soonest First</option>
                <option value="DATE_DESC">Date: Latest First</option>
                <option value="POPULAR">Spots: High Demand</option>
              </select>
            </div>

            {/* Toggle Skeleton Preview Button */}
            <button
              type="button"
              onClick={() => setIsLoadingSkeleton(!isLoadingSkeleton)}
              className={`p-2.5 rounded-xl border text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                isLoadingSkeleton
                  ? 'bg-[#E50914] border-[#E50914] text-white shadow-[0_0_15px_rgba(229,9,20,0.5)]'
                  : 'bg-[#111111] border-[#2A2A2A] text-[#B3B3B3] hover:text-white hover:border-[#E50914]'
              }`}
              title="Toggle Skeleton Loading State Animation"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoadingSkeleton ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Skeleton</span>
            </button>

            {/* Reset Filters */}
            <button
              type="button"
              onClick={onResetFilters}
              className="p-2.5 rounded-xl bg-[#111111] border border-[#2A2A2A] text-[#B3B3B3] hover:text-[#E50914] hover:border-[#E50914] text-xs font-mono font-bold transition-all cursor-pointer"
              title="Reset all filters"
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
