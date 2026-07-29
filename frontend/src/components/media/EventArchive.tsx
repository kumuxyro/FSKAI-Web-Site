import React from 'react';
import { motion } from 'motion/react';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { Calendar, Image as ImageIcon, MapPin, ArrowRight, FolderArchive } from 'lucide-react';

export interface ArchiveEvent {
  id: string;
  year: string;
  event: string;
  location: string;
  description: string;
  image: string;
  photoCount: number;
  videoCount: number;
}

interface EventArchiveProps {
  onSelectArchive: (event: ArchiveEvent) => void;
}

export const EventArchive: React.FC<EventArchiveProps> = ({ onSelectArchive }) => {
  const archives: ArchiveEvent[] = [
    {
      id: 'ea1',
      year: '2024',
      event: '30th FSKAI International Open Karate Championship',
      location: 'Andheri Sports Complex, Mumbai',
      description: 'Over 1,200 participants across 14 nations competing under official WKF rules.',
      image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=800',
      photoCount: 180,
      videoCount: 16,
    },
    {
      id: 'ea2',
      year: '2023',
      event: 'Asian Shotokan Karate Federation Cup',
      location: 'National Arena, Bangkok, Thailand',
      description: 'International delegation representing FSKAI captured 7 Gold Medals.',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800',
      photoCount: 120,
      videoCount: 10,
    },
    {
      id: 'ea3',
      year: '2022',
      event: 'National All-India Sports Karate League',
      location: 'Indira Gandhi Indoor Stadium, New Delhi',
      description: 'Overall National Champions with 24 Gold Medals across Kata and Kumite.',
      image: 'https://images.unsplash.com/photo-1509563882259-39533f417084?auto=format&fit=crop&q=80&w=800',
      photoCount: 210,
      videoCount: 14,
    },
    {
      id: 'ea4',
      year: '2021',
      event: 'West Zone State Karate Championship',
      location: 'Balewadi Sports Complex, Pune',
      description: 'Statewide tournament featuring electronic biometric scoring testing.',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800',
      photoCount: 95,
      videoCount: 6,
    },
    {
      id: 'ea5',
      year: '2019',
      event: 'World Karate Federation (WKF) Youth Cup',
      location: 'Umag Sports Center, Croatia',
      description: 'Historic Bronze Medal in Cadet Male Kumite category.',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800',
      photoCount: 150,
      videoCount: 8,
    },
  ];

  return (
    <Section variant="secondary" id="event-archive" hasGrid className="py-20">
      <div className="max-w-6xl mx-auto">
        <SectionTitle
          eyebrow="Historical Vault"
          title="EVENT ARCHIVE"
          subtitle="Explore documented records of state, national, and international tournaments through decades of FSKAI history."
        />

        {/* Timeline Container */}
        <div className="relative border-l-2 border-[#2A2A2A] ml-4 sm:ml-28 space-y-10 mt-12">
          {archives.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="relative pl-8 sm:pl-12 group"
            >
              {/* Year Marker on Left for Desktop */}
              <div className="hidden sm:block absolute -left-32 top-1 text-right w-24">
                <span className="text-3xl font-display-sports font-black text-[#E50914] block">
                  {item.year}
                </span>
                <span className="text-[10px] font-mono text-[#B3B3B3] uppercase tracking-wider block">
                  ARCHIVE
                </span>
              </div>

              {/* Node Icon */}
              <div className="absolute -left-[17px] top-2 w-8 h-8 rounded-full bg-[#111111] border-2 border-[#E50914] flex items-center justify-center group-hover:scale-125 transition-transform shadow-[0_0_15px_rgba(229,9,20,0.5)]">
                <FolderArchive className="w-3.5 h-3.5 text-[#E50914]" />
              </div>

              {/* Card Body */}
              <Card
                variant="surface"
                redAccentBorder
                hoverEffect
                className="p-6 sm:p-8"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  <div className="md:col-span-7 space-y-3">
                    <div className="sm:hidden flex items-center gap-2 mb-1">
                      <Badge variant="red">{item.year}</Badge>
                    </div>

                    <h3 className="text-2xl font-display-sports font-black text-white uppercase group-hover:text-[#E50914] transition-colors leading-tight">
                      {item.event}
                    </h3>

                    <div className="flex items-center gap-1.5 text-xs font-mono text-[#E50914] font-extrabold uppercase">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{item.location}</span>
                    </div>

                    <p className="text-xs text-[#B3B3B3] leading-relaxed">
                      {item.description}
                    </p>

                    <div className="pt-2 flex items-center gap-4 text-[11px] font-mono text-[#B3B3B3]">
                      <span>{item.photoCount} Photos</span>
                      <span>•</span>
                      <span>{item.videoCount} Videos</span>
                    </div>

                    <div className="pt-2">
                      <Button
                        variant="dark"
                        size="sm"
                        iconRight={<ArrowRight className="w-4 h-4 text-[#E50914]" />}
                        onClick={() => onSelectArchive(item)}
                      >
                        Explore Event Album
                      </Button>
                    </div>
                  </div>

                  <div className="md:col-span-5">
                    <div className="relative rounded-xl overflow-hidden border border-[#2A2A2A] aspect-video">
                      <img
                        src={item.image}
                        alt={item.event}
                        className="w-full h-full object-cover filter contrast-125 group-hover:scale-110 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-60" />
                    </div>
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
