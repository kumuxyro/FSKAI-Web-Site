import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Quote, Play, X, User, MapPin, Heart, Video } from 'lucide-react';
import { TESTIMONIALS, TestimonialItem } from '../../constants/stories';
import { Badge } from '../common/Badge';

export const TestimonialsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'All' | 'Student' | 'Parent' | 'Alumni' | 'Video'>('All');
  const [activeVideoModal, setActiveVideoModal] = useState<TestimonialItem | null>(null);

  const tabs: Array<'All' | 'Student' | 'Parent' | 'Alumni' | 'Video'> = ['All', 'Student', 'Parent', 'Alumni', 'Video'];

  const filteredTestimonials = TESTIMONIALS.filter((t) => {
    if (activeTab === 'All') return true;
    return t.category === activeTab;
  });

  return (
    <section className="py-20 bg-[#0A0A0A] relative border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <Badge variant="red" className="text-xs uppercase font-bold tracking-widest px-3 py-1 mb-3">
              COMMUNITY VOICE & REVIEWS
            </Badge>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display">
              WHAT PARENTS & ATHLETES <span className="text-[#E50914]">SAY</span>
            </h2>
            <p className="text-neutral-400 max-w-2xl text-base sm:text-lg mt-2">
              Unfiltered feedback from the families, students, and alumni who call FSKAI their martial home.
            </p>
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-2 mt-6 md:mt-0 overflow-x-auto pb-2 scrollbar-none">
            {tabs.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 whitespace-nowrap ${
                    isActive
                      ? 'bg-[#E50914] text-white shadow-lg shadow-red-900/40'
                      : 'bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800'
                  }`}
                >
                  {tab === 'Video' && <Video className="w-3.5 h-3.5" />}
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTestimonials.map((t) => {
            const isVideo = t.category === 'Video';

            return (
              <motion.div
                key={t.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className={`relative flex flex-col justify-between rounded-2xl border p-6 transition-all duration-300 ${
                  isVideo
                    ? 'bg-gradient-to-b from-neutral-900 via-neutral-900/90 to-black border-red-800/80 hover:border-red-600 shadow-xl'
                    : 'bg-neutral-900/50 border-neutral-800/90 hover:border-neutral-700'
                }`}
              >
                <div>
                  {/* Top Bar with Rating & Category */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1">
                      {[...Array(t.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>

                    <Badge
                      variant={isVideo ? 'red' : 'outline'}
                      className="text-[10px] font-bold uppercase tracking-wider"
                    >
                      {t.category}
                    </Badge>
                  </div>

                  {/* Video Poster or Title */}
                  {isVideo ? (
                    <div className="relative aspect-video rounded-xl overflow-hidden mb-4 group cursor-pointer border border-neutral-700" onClick={() => setActiveVideoModal(t)}>
                      <img src={t.videoPoster} alt={t.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                        <div className="w-12 h-12 rounded-full bg-[#E50914] text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                          <Play className="w-6 h-6 fill-white ml-1" />
                        </div>
                      </div>
                      <span className="absolute bottom-2 right-2 text-[10px] font-mono text-white bg-black/80 px-2 py-0.5 rounded">
                        {t.videoDuration}
                      </span>
                    </div>
                  ) : null}

                  <h3 className="text-lg font-bold text-white mb-3 font-display">
                    {t.title}
                  </h3>

                  <p className="text-neutral-300 text-sm leading-relaxed mb-6 italic">
                    "{t.quote}"
                  </p>
                </div>

                {/* Author Info */}
                <div className="pt-4 border-t border-neutral-800/80 flex items-center gap-3">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-10 h-10 rounded-full object-cover border border-neutral-700"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-white">{t.name}</h4>
                    <p className="text-xs text-[#E50914] font-medium">{t.role}</p>
                    <p className="text-[11px] text-neutral-500 flex items-center gap-1 font-mono mt-0.5">
                      <MapPin className="w-3 h-3" />
                      {t.dojoLocation}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {activeVideoModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative w-full max-w-4xl bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between p-4 bg-black border-b border-neutral-800">
                <div className="flex items-center gap-2">
                  <Badge variant="red" size="sm">
                    FSKAI Video Interview
                  </Badge>
                  <h4 className="text-sm font-bold text-white font-display truncate max-w-md">
                    {activeVideoModal.title}
                  </h4>
                </div>
                <button
                  onClick={() => setActiveVideoModal(null)}
                  className="p-1.5 rounded-full bg-neutral-800 text-neutral-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Simulated Video Player */}
              <div className="relative aspect-video bg-black flex items-center justify-center group">
                <img
                  src={activeVideoModal.videoPoster}
                  alt={activeVideoModal.title}
                  className="w-full h-full object-cover filter brightness-50"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                  <div className="w-16 h-16 rounded-full bg-[#E50914] text-white flex items-center justify-center shadow-2xl mb-4 animate-pulse">
                    <Play className="w-8 h-8 fill-white ml-1" />
                  </div>
                  <p className="text-white font-bold text-lg max-w-md">
                    {activeVideoModal.title}
                  </p>
                  <p className="text-neutral-400 text-xs mt-2 font-mono">
                    FSKAI Official Media Production • {activeVideoModal.videoDuration}
                  </p>
                </div>
              </div>

              <div className="p-4 bg-neutral-950 text-neutral-300 text-xs flex justify-between items-center">
                <span>Featured Interview: {activeVideoModal.name} ({activeVideoModal.role})</span>
                <button
                  onClick={() => setActiveVideoModal(null)}
                  className="px-4 py-1.5 bg-[#E50914] text-white font-bold rounded-lg uppercase tracking-wider text-[11px]"
                >
                  Close Video
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default TestimonialsSection;
