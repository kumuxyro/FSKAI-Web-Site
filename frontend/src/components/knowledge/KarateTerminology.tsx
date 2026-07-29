import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Volume2, Languages, Filter, X, BookOpen, Check } from 'lucide-react';
import { TERMINOLOGY_ITEMS } from '../../data/knowledgeData';
import { TerminologyItem } from '../../types/knowledge';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';

export const KarateTerminology: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedLetter, setSelectedLetter] = useState<string>('All');
  const [speakingTermId, setSpeakingTermId] = useState<string | null>(null);

  const categories = ['All', 'General', 'Stances', 'Blocks', 'Strikes', 'Kicks', 'Commands', 'Concepts'];
  const alphabet = ['All', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')];

  // Speech synthesis helper for pronunciation
  const handlePronounce = (term: TerminologyItem) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(term.term);
      utterance.lang = 'ja-JP';
      utterance.rate = 0.85;

      setSpeakingTermId(term.id);
      utterance.onend = () => setSpeakingTermId(null);
      utterance.onerror = () => setSpeakingTermId(null);

      window.speechSynthesis.speak(utterance);
    }
  };

  // Filtered terms logic
  const filteredTerms = useMemo(() => {
    return TERMINOLOGY_ITEMS.filter((item) => {
      const matchesSearch =
        searchTerm === '' ||
        item.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.meaning.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.pronunciation.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (item.kanji && item.kanji.includes(searchTerm));

      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;

      const matchesLetter =
        selectedLetter === 'All' ||
        item.term.toUpperCase().startsWith(selectedLetter);

      return matchesSearch && matchesCategory && matchesLetter;
    });
  }, [searchTerm, selectedCategory, selectedLetter]);

  return (
    <Section id="terminology" variant="secondary">
      <SectionTitle
        eyebrow="Universal Language"
        title="Karate Terminology Glossary"
        subtitle="Search and master authentic Shotokan Japanese commands, stances, blocks, strikes, and traditional martial concepts."
        badge="A-Z Dictionary"
      />

      <div className="mt-10 max-w-6xl mx-auto space-y-6">
        {/* Search Bar & Primary Filters */}
        <div className="bg-[#141416] border border-[#2A2A2A] rounded-2xl p-4 sm:p-6 shadow-xl space-y-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#E50914]" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by Japanese term, pronunciation, or English meaning (e.g., 'Kime', 'Zenkutsu', 'Block')..."
              className="w-full pl-12 pr-10 py-3.5 bg-[#0A0A0C] border border-[#2A2A2A] focus:border-[#E50914] rounded-xl text-sm text-[#FFFFFF] placeholder-[#808080] focus:outline-none transition-colors"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#808080] hover:text-[#FFFFFF] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Category Badges */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            <span className="text-xs font-sans font-bold uppercase text-[#808080] shrink-0 mr-1 flex items-center gap-1">
              <Filter className="w-3.5 h-3.5 text-[#E50914]" /> Category:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-sans font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-[#E50914] text-[#FFFFFF] shadow-[0_0_12px_rgba(229,9,20,0.4)]'
                    : 'bg-[#1F1F24] text-[#B3B3B3] hover:text-[#FFFFFF] hover:bg-[#2A2A30]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Alphabet Letter Selector */}
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar pt-2 border-t border-[#2A2A2E]">
            {alphabet.map((letter) => (
              <button
                key={letter}
                onClick={() => setSelectedLetter(letter)}
                className={`w-7 h-7 rounded-md text-[11px] font-sans font-extrabold uppercase shrink-0 transition-all cursor-pointer ${
                  selectedLetter === letter
                    ? 'bg-[#E50914] text-[#FFFFFF]'
                    : 'text-[#808080] hover:text-[#FFFFFF] hover:bg-[#1F1F24]'
                }`}
              >
                {letter}
              </button>
            ))}
          </div>
        </div>

        {/* Results Counter & Reset */}
        <div className="flex items-center justify-between text-xs font-sans text-[#B3B3B3] px-2">
          <div>
            Showing <strong className="text-[#E50914]">{filteredTerms.length}</strong> terminology terms
          </div>
          {(searchTerm !== '' || selectedCategory !== 'All' || selectedLetter !== 'All') && (
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('All');
                setSelectedLetter('All');
              }}
              className="text-[#E50914] hover:underline font-bold uppercase tracking-wider cursor-pointer"
            >
              Reset Filters
            </button>
          )}
        </div>

        {/* Terminology Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence>
            {filteredTerms.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25, delay: idx * 0.03 }}
                className="bg-[#141416] border border-[#2A2A2A] hover:border-[#E50914] rounded-xl p-5 flex flex-col justify-between space-y-3 transition-all duration-300 hover:shadow-[0_5px_20px_rgba(229,9,20,0.2)] group"
              >
                <div className="space-y-2">
                  {/* Category & Pronounce Action */}
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-sans font-extrabold uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-[#1F1F24] text-[#E50914] border border-[#E50914]/20">
                      {item.category}
                    </span>

                    <button
                      onClick={() => handlePronounce(item)}
                      className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                        speakingTermId === item.id
                          ? 'bg-[#E50914] border-[#E50914] text-white animate-pulse'
                          : 'bg-[#1F1F24] border-[#2A2A2A] text-[#B3B3B3] hover:text-[#FFFFFF] hover:border-[#E50914]'
                      }`}
                      title="Audio Pronunciation"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Term Title & Kanji */}
                  <div className="flex items-baseline justify-between gap-2">
                    <h4 className="font-display-sports font-black text-xl text-[#FFFFFF] group-hover:text-[#E50914] transition-colors uppercase tracking-wide">
                      {item.term}
                    </h4>
                    {item.kanji && (
                      <span className="text-sm font-sans font-extrabold text-[#E50914] tracking-widest">
                        {item.kanji}
                      </span>
                    )}
                  </div>

                  {/* Phonetic Pronunciation */}
                  <div className="text-xs font-sans text-[#E50914] font-semibold italic">
                    [{item.pronunciation}]
                  </div>

                  {/* Meaning */}
                  <div className="text-sm font-sans font-bold text-[#E5E5E5]">
                    {item.meaning}
                  </div>

                  {/* Description */}
                  {item.description && (
                    <p className="text-xs text-[#A0A0A0] font-sans leading-relaxed pt-1 border-t border-[#2A2A2E]">
                      {item.description}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredTerms.length === 0 && (
            <div className="col-span-full py-16 text-center bg-[#141416] border border-[#2A2A2A] rounded-2xl p-8 space-y-4">
              <Languages className="w-12 h-12 text-[#E50914] mx-auto opacity-50" />
              <h3 className="font-display-sports font-bold text-xl text-[#FFFFFF] uppercase">
                No matching terms found
              </h3>
              <p className="text-xs text-[#B3B3B3] font-sans max-w-md mx-auto">
                Try searching for a different keyword or reset category and letter filters.
              </p>
            </div>
          )}
        </div>
      </div>
    </Section>
  );
};
