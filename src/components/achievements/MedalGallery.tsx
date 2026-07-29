import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Medal, Award, Trophy, ZoomIn, X, Sparkles } from 'lucide-react';

export interface GalleryItem {
  id: string;
  title: string;
  category: 'MEDAL' | 'CERTIFICATE' | 'TROPHY';
  event: string;
  year: string;
  image: string;
  details: string;
}

export const MedalGallery: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'ALL' | 'MEDAL' | 'CERTIFICATE' | 'TROPHY'>('ALL');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const galleryItems: GalleryItem[] = [
    {
      id: 'm1',
      title: 'WKF Championship Gold Medal',
      category: 'MEDAL',
      event: 'Asian Karate Championship 2024',
      year: '2024',
      image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=1000',
      details: 'Official WKF die-cast gold medal awarded in Senior Male Kumite -75kg category.',
    },
    {
      id: 'm2',
      title: 'Official Dan Black Belt Diploma',
      category: 'CERTIFICATE',
      event: 'FSKAI Dan Grading Registry',
      year: '2023',
      image: 'https://images.unsplash.com/photo-1509563882259-39533f417084?auto=format&fit=crop&q=80&w=1000',
      details: 'Internationally accredited black belt certificate bearing official seals and Founder Sensei signature.',
    },
    {
      id: 'm3',
      title: 'Overall Championship Rolling Trophy',
      category: 'TROPHY',
      event: '30th FSKAI National Games',
      year: '2024',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=1000',
      details: '2.5-foot brass championship trophy awarded to highest scoring state team delegation.',
    },
    {
      id: 'm4',
      title: 'Continental Open Silver Medal',
      category: 'MEDAL',
      event: 'Dubai Karate Open 2023',
      year: '2023',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=1000',
      details: 'Senior Female Kata Silver Medal won after 5 rounds of elimination.',
    },
    {
      id: 'm5',
      title: 'International Master Referee License',
      category: 'CERTIFICATE',
      event: 'WKF Referee Commission',
      year: '2022',
      image: 'https://images.unsplash.com/photo-1509563882259-39533f417084?auto=format&fit=crop&q=80&w=1000',
      details: 'Class-A Kata & Kumite Referee credential permitting officiating at World Championships.',
    },
    {
      id: 'm6',
      title: 'Best Technical Dojo Cup',
      category: 'TROPHY',
      event: 'National Shotokan Cup',
      year: '2023',
      image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=1000',
      details: 'Awarded to FSKAI High Performance Center for highest Kata bunkai scoring precision.',
    },
  ];

  const filteredItems = galleryItems.filter(
    (item) => activeTab === 'ALL' || item.category === activeTab
  );

  return (
    <Section variant="secondary" id="medal-gallery" hasGrid className="py-24">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          eyebrow="Visual Archive"
          title="MEDAL & CERTIFICATE GALLERY"
          subtitle="Explore authentic medals, official Dan diplomas, and championship trophies earned across global meets."
        />

        {/* Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-10 mb-12">
          {(['ALL', 'MEDAL', 'CERTIFICATE', 'TROPHY'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2.5 rounded-full text-xs font-mono font-extrabold uppercase tracking-widest transition-all cursor-pointer border ${
                activeTab === tab
                  ? 'bg-[#E50914] text-white border-[#E50914] shadow-[0_0_20px_rgba(229,9,20,0.5)]'
                  : 'bg-[#111111] text-[#B3B3B3] border-[#2A2A2A] hover:border-[#E50914] hover:text-white'
              }`}
            >
              {tab === 'ALL' ? 'ALL ARCHIVES' : `${tab}S`}
            </button>
          ))}
        </div>

        {/* Masonry / Grid Display */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              onClick={() => setLightboxItem(item)}
              className="cursor-pointer group"
            >
              <Card
                variant="surface"
                redAccentBorder
                hoverEffect
                className="overflow-hidden h-full flex flex-col justify-between border border-[#2A2A2A] relative"
              >
                <div className="relative aspect-square overflow-hidden bg-[#050505]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover filter contrast-125 brightness-90 group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-80" />

                  {/* Top Badges */}
                  <div className="absolute top-4 left-4">
                    <Badge variant="red">{item.year}</Badge>
                  </div>

                  <div className="absolute top-4 right-4">
                    <Badge variant="outline">{item.category}</Badge>
                  </div>

                  {/* Hover Overlay with Zoom Icon */}
                  <div className="absolute inset-0 bg-[#E50914]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-[#111111]/90 border border-white flex items-center justify-center text-white shadow-2xl">
                      <ZoomIn className="w-6 h-6" />
                    </div>
                  </div>
                </div>

                <div className="p-6 space-y-2 border-t border-[#2A2A2A] bg-[#111111]">
                  <h3 className="text-xl font-display-sports font-black text-white uppercase group-hover:text-[#E50914] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#B3B3B3] font-mono font-extrabold uppercase tracking-wide">
                    {item.event}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Preview Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#050505]/95 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-[#111111] border border-[#E50914] rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl relative"
            >
              <button
                onClick={() => setLightboxItem(null)}
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#181818] border border-[#2A2A2A] hover:border-[#E50914] hover:bg-[#E50914] text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close Lightbox"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="p-2 sm:p-4 bg-black flex justify-center items-center">
                <img
                  src={lightboxItem.image}
                  alt={lightboxItem.title}
                  className="max-h-[60vh] w-auto object-contain rounded-lg border border-[#2A2A2A]"
                />
              </div>

              <div className="p-6 sm:p-8 space-y-3 bg-[#111111]">
                <div className="flex items-center gap-2">
                  <Badge variant="red">{lightboxItem.year}</Badge>
                  <Badge variant="outline">{lightboxItem.category}</Badge>
                </div>
                <h3 className="text-3xl font-display-sports font-black text-white uppercase">
                  {lightboxItem.title}
                </h3>
                <p className="text-xs text-[#E50914] font-mono font-extrabold uppercase">
                  {lightboxItem.event}
                </p>
                <p className="text-sm text-[#B3B3B3] leading-relaxed pt-2">
                  {lightboxItem.details}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </Section>
  );
};
