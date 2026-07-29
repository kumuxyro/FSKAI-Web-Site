import React from 'react';
import { motion } from 'motion/react';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { Calendar, Sparkles, Eye, Trophy, MapPin, Play } from 'lucide-react';

export interface FeaturedItem {
  id: string;
  type: 'Featured Event' | 'Featured Championship' | 'Featured Seminar' | 'Featured Training Camp';
  title: string;
  description: string;
  date: string;
  venue: string;
  image: string;
  photoCount: number;
  videoCount: number;
}

interface FeaturedHighlightsProps {
  onSelectFeatured: (item: FeaturedItem) => void;
}

export const FeaturedHighlights: React.FC<FeaturedHighlightsProps> = ({ onSelectFeatured }) => {
  const featuredList: FeaturedItem[] = [
    {
      id: 'fh1',
      type: 'Featured Championship',
      title: '30th All-India FSKAI National Championship',
      description:
        'Over 1,200 elite athletes competed across 48 Kumite and Kata divisions using electronic scoring under official WKF guidelines.',
      date: 'December 15-18, 2024',
      venue: 'Andheri Sports Complex, Mumbai',
      image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=1200',
      photoCount: 140,
      videoCount: 12,
    },
    {
      id: 'fh2',
      type: 'Featured Event',
      title: 'Asian Karate Federation Open Bouts',
      description: 'International delegation representing FSKAI captured 7 Gold Medals in senior kumite and team kata categories.',
      date: 'October 22-25, 2024',
      venue: 'National Arena, Bangkok, Thailand',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=1200',
      photoCount: 95,
      videoCount: 8,
    },
    {
      id: 'fh3',
      type: 'Featured Seminar',
      title: 'Grandmaster Kata Bunkai & Biomechanics Masterclass',
      description:
        'Sensei Sunil Gavaskar conducted a 3-day technical immersion analyzing stance mechanics, power output, and fight strategy.',
      date: 'August 10-12, 2024',
      venue: 'FSKAI Central Dojo, Bandra',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=1200',
      photoCount: 65,
      videoCount: 4,
    },
    {
      id: 'fh4',
      type: 'Featured Training Camp',
      title: 'High-Performance Athletic & Conditioning Camp',
      description:
        'Intensive 7-day summer conditioning camp focusing on plyometric power, reaction time metrics, and tournament mental fortitude.',
      date: 'June 01-07, 2024',
      venue: 'Lonavala High-Altitude Sports Center',
      image: 'https://images.unsplash.com/photo-1509563882259-39533f417084?auto=format&fit=crop&q=80&w=1200',
      photoCount: 110,
      videoCount: 6,
    },
  ];

  return (
    <Section variant="secondary" id="featured-highlights" hasGrid className="py-20">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          eyebrow="Curated Spotlights"
          title="FEATURED HIGHLIGHTS"
          subtitle="Explore our flagship international events, championship meets, and master technical seminars captured in full fidelity."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12">
          {featuredList.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <Card
                variant="surface"
                redAccentBorder
                hoverEffect
                className="h-full flex flex-col justify-between overflow-hidden group border border-[#2A2A2A] relative"
              >
                {/* Image Section */}
                <div className="relative aspect-[16/9] overflow-hidden border-b border-[#2A2A2A]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover filter contrast-125 brightness-85 group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent" />

                  <div className="absolute top-4 left-4 flex gap-2">
                    <Badge variant="red">{item.type}</Badge>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-mono text-white/90">
                    <span className="flex items-center gap-1.5 bg-[#111111]/80 backdrop-blur-md px-3 py-1 rounded-lg border border-[#2A2A2A]">
                      <Calendar className="w-3.5 h-3.5 text-[#E50914]" />
                      {item.date}
                    </span>
                    <div className="flex items-center gap-3 text-[10px] uppercase font-bold bg-[#111111]/80 backdrop-blur-md px-3 py-1 rounded-lg border border-[#2A2A2A]">
                      <span>{item.photoCount} Photos</span>
                      <span className="text-[#E50914]">•</span>
                      <span>{item.videoCount} Videos</span>
                    </div>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-8 flex flex-col justify-between flex-1 space-y-6">
                  <div>
                    <h3 className="text-2xl font-display-sports font-black text-white uppercase group-hover:text-[#E50914] transition-colors leading-tight mb-2">
                      {item.title}
                    </h3>

                    <div className="flex items-center gap-2 text-xs font-mono text-[#E50914] font-extrabold uppercase mb-3">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{item.venue}</span>
                    </div>

                    <p className="text-sm text-[#B3B3B3] leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#2A2A2A] flex items-center justify-between">
                    <Button
                      variant="primary"
                      size="sm"
                      iconLeft={<Eye className="w-4 h-4" />}
                      onClick={() => onSelectFeatured(item)}
                    >
                      View Event Gallery
                    </Button>
                    <span className="text-[10px] font-mono text-[#B3B3B3] uppercase font-extrabold">
                      FSKAI ARCHIVE RECORD
                    </span>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
};
