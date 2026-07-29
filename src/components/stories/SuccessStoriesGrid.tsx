import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Search, Filter, Quote, Sparkles, ArrowRight, X, Clock, Award, CheckCircle } from 'lucide-react';
import { SUCCESS_STORIES, SuccessStoryItem } from '../../constants/stories';
import { Badge } from '../common/Badge';

export const SuccessStoriesGrid: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeModalStory, setActiveModalStory] = useState<SuccessStoryItem | null>(null);

  const categories = ['All', 'Youth Cadets', 'Masters', 'Elite Squad', 'Scholars'];

  const filteredStories = SUCCESS_STORIES.filter((story) => {
    const matchesCategory =
      selectedCategory === 'All' ||
      (selectedCategory === 'Youth Cadets' && (story.ageGroup.includes('Youth') || story.ageGroup.includes('Cadet'))) ||
      (selectedCategory === 'Masters' && story.ageGroup.includes('Masters')) ||
      (selectedCategory === 'Elite Squad' && story.badgeTag.includes('MEDALIST') || story.badgeTag.includes('CHAMPION')) ||
      (selectedCategory === 'Scholars' && (story.badgeTag.includes('SCHOLAR') || story.badgeTag.includes('JUDGE')));

    const matchesSearch =
      story.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      story.storyTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      story.achievement.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <section id="stories-grid" className="py-20 bg-[#050505] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <Badge variant="red" className="text-xs uppercase font-bold tracking-widest px-3 py-1 mb-3">
            STUDENT TRANSFORMATION ARCHIVE
          </Badge>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display">
            REAL STORIES. <span className="text-[#E50914]">UNSTOPPABLE LIVES.</span>
          </h2>
          <p className="text-neutral-400 text-base sm:text-lg mt-3">
            Read inspiring testimonials and athletic milestones from students across all age groups and walks of life.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 bg-neutral-900/60 p-4 rounded-2xl border border-neutral-800">
          {/* Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-[#E50914] text-white shadow-lg shadow-red-900/40'
                      : 'bg-neutral-800/80 text-neutral-400 hover:text-white hover:bg-neutral-700'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by name, title, or medal..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-black/80 border border-neutral-700 rounded-xl pl-10 pr-4 py-2 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-red-600 transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Stories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredStories.map((story) => (
            <motion.div
              key={story.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="group flex flex-col justify-between bg-neutral-900/70 rounded-2xl border border-neutral-800 hover:border-red-600/60 overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-red-950/20"
            >
              <div>
                {/* Image & Badge Header */}
                <div className="relative aspect-[16/10] overflow-hidden bg-neutral-950">
                  <img
                    src={story.image}
                    alt={story.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent to-transparent opacity-90" />
                  
                  <div className="absolute top-3 left-3">
                    <Badge variant="red" size="sm" className="font-bold uppercase tracking-wider text-[10px]">
                      {story.badgeTag}
                    </Badge>
                  </div>

                  <div className="absolute bottom-3 right-3 text-xs font-mono text-neutral-300 bg-black/70 backdrop-blur-md px-2.5 py-1 rounded border border-neutral-800">
                    {story.currentBelt}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs text-neutral-400 mb-2">
                    <Clock className="w-3.5 h-3.5 text-[#E50914]" />
                    <span>{story.trainingDuration}</span>
                    <span>•</span>
                    <span className="text-neutral-300">{story.ageGroup}</span>
                  </div>

                  <h3 className="text-xl font-extrabold text-white group-hover:text-red-500 transition-colors font-display mb-2">
                    {story.storyTitle}
                  </h3>

                  <p className="text-neutral-400 text-sm line-clamp-3 leading-relaxed mb-4">
                    {story.shortStory}
                  </p>

                  <div className="p-3 rounded-xl bg-black/40 border border-neutral-800 text-xs italic text-neutral-300 flex items-start gap-2">
                    <Quote className="w-4 h-4 text-[#E50914] shrink-0 mt-0.5" />
                    <span>"{story.quote}"</span>
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="p-6 pt-0 border-t border-neutral-800/60 mt-4 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-white block">{story.name}</span>
                  <span className="text-[11px] text-amber-500 font-mono">{story.stats}</span>
                </div>

                <button
                  onClick={() => setActiveModalStory(story)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E50914] hover:text-red-400 group/btn"
                >
                  Read Story
                  <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredStories.length === 0 && (
          <div className="text-center py-16 bg-neutral-900/40 rounded-2xl border border-neutral-800">
            <p className="text-neutral-400 text-base">No success stories match your search criteria.</p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-4 px-4 py-2 bg-[#E50914] text-white text-xs font-bold uppercase tracking-wider rounded-xl"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Story Detail Pop-up Modal */}
      <AnimatePresence>
        {activeModalStory && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-3xl bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
            >
              {/* Modal Header */}
              <div className="relative aspect-[16/7] overflow-hidden bg-black shrink-0">
                <img
                  src={activeModalStory.image}
                  alt={activeModalStory.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/40 to-transparent" />
                
                <button
                  onClick={() => setActiveModalStory(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-black/70 text-neutral-300 hover:text-white border border-neutral-700 hover:border-red-600 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="absolute bottom-4 left-6 right-6">
                  <Badge variant="red" size="sm" className="mb-2 uppercase font-bold tracking-wider">
                    {activeModalStory.badgeTag}
                  </Badge>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
                    {activeModalStory.storyTitle}
                  </h3>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-black/60 border border-neutral-800">
                  <div>
                    <span className="text-xs text-neutral-400 block uppercase font-mono">Student Name</span>
                    <span className="text-base font-extrabold text-white">{activeModalStory.name}</span>
                  </div>

                  <div>
                    <span className="text-xs text-neutral-400 block uppercase font-mono">Current Belt</span>
                    <span className="text-sm font-bold text-red-500">{activeModalStory.currentBelt}</span>
                  </div>

                  <div>
                    <span className="text-xs text-neutral-400 block uppercase font-mono">Experience</span>
                    <span className="text-sm font-bold text-white">{activeModalStory.trainingDuration}</span>
                  </div>

                  <div>
                    <span className="text-xs text-neutral-400 block uppercase font-mono">Key Tally</span>
                    <span className="text-sm font-bold text-amber-500">{activeModalStory.stats}</span>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono mb-2">
                    Official FSKAI Achievement Highlight
                  </h4>
                  <p className="text-neutral-300 text-sm bg-red-950/20 border border-red-900/40 p-3 rounded-xl text-red-300">
                    {activeModalStory.achievement}
                  </p>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono mb-2">
                    Full Story & Transformation
                  </h4>
                  <p className="text-neutral-300 text-base leading-relaxed whitespace-pre-line">
                    {activeModalStory.fullStory}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 italic text-neutral-300 text-sm flex items-start gap-3">
                  <Quote className="w-5 h-5 text-[#E50914] shrink-0 mt-0.5" />
                  <div>
                    <p>"{activeModalStory.quote}"</p>
                    <span className="text-xs font-bold text-neutral-500 mt-1 block font-mono">
                      — {activeModalStory.name} ({activeModalStory.currentBelt})
                    </span>
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-4 bg-black border-t border-neutral-800 flex justify-end">
                <button
                  onClick={() => setActiveModalStory(null)}
                  className="px-6 py-2.5 bg-neutral-800 hover:bg-neutral-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-colors"
                >
                  Close Window
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default SuccessStoriesGrid;
