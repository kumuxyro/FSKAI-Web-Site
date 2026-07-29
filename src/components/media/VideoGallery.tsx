import React from 'react';
import { motion } from 'motion/react';
import { Section } from '../../layouts/Section';
import { SectionTitle } from '../common/SectionTitle';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Play, Clock, Video, Calendar, Eye } from 'lucide-react';

export interface VideoMediaItem {
  id: string;
  title: string;
  event: string;
  duration: string;
  category: string;
  thumbnail: string;
  videoUrl: string;
  views: string;
  date: string;
  description: string;
}

interface VideoGalleryProps {
  videos: VideoMediaItem[];
  onSelectVideo: (video: VideoMediaItem) => void;
}

export const VideoGallery: React.FC<VideoGalleryProps> = ({ videos, onSelectVideo }) => {
  return (
    <Section variant="secondary" id="video-gallery" hasGrid className="py-20">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <SectionTitle
            eyebrow="Cinematic Video Footage"
            title="VIDEO GALLERY"
            subtitle="Watch championship bouts, high-grade kata demonstrations, and technical seminars in high definition."
            className="mb-0 text-left"
          />

          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#111111] border border-[#2A2A2A] text-xs font-mono text-[#E50914] font-extrabold uppercase shrink-0">
            <Video className="w-4 h-4" />
            <span>{videos.length} Videos Available</span>
          </div>
        </div>

        {videos.length === 0 ? (
          <div className="p-12 text-center bg-[#111111] border border-[#2A2A2A] rounded-2xl text-[#B3B3B3] text-sm">
            No videos match your current search query or filter. Try switching to &quot;ALL&quot; or searching for keywords like &quot;Kumite&quot; or &quot;Kata&quot;.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {videos.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (index % 6) * 0.08 }}
                onClick={() => onSelectVideo(item)}
                className="cursor-pointer group"
              >
                <Card
                  variant="surface"
                  redAccentBorder
                  hoverEffect
                  className="overflow-hidden border border-[#2A2A2A] h-full flex flex-col justify-between"
                >
                  {/* Thumbnail Container */}
                  <div className="relative aspect-video overflow-hidden bg-[#050505]">
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="w-full h-full object-cover filter contrast-125 brightness-85 group-hover:scale-105 group-hover:brightness-100 transition-all duration-700"
                      loading="lazy"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-80" />

                    {/* Top Category Badge */}
                    <div className="absolute top-3 left-3">
                      <Badge variant="red">{item.category}</Badge>
                    </div>

                    {/* Duration Badge */}
                    <div className="absolute bottom-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#050505]/90 border border-[#2A2A2A] text-[10px] font-mono text-white font-extrabold">
                      <Clock className="w-3 h-3 text-[#E50914]" />
                      <span>{item.duration}</span>
                    </div>

                    {/* Centered Play Button */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-14 h-14 rounded-full bg-[#E50914] text-white flex items-center justify-center shadow-[0_0_30px_rgba(229,9,20,0.7)] group-hover:scale-110 transition-transform duration-300">
                        <Play className="w-6 h-6 fill-white text-white ml-1" />
                      </div>
                    </div>
                  </div>

                  {/* Text Description Box */}
                  <div className="p-6 bg-[#111111] space-y-3 flex-1 flex flex-col justify-between border-t border-[#2A2A2A]">
                    <div>
                      <p className="text-[10px] font-mono font-extrabold text-[#E50914] uppercase tracking-wider mb-1">
                        {item.event}
                      </p>
                      <h3 className="text-xl font-display-sports font-black text-white uppercase group-hover:text-[#E50914] transition-colors leading-tight">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#B3B3B3] line-clamp-2 mt-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#2A2A2A] flex items-center justify-between text-[11px] font-mono text-[#B3B3B3]">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-[#E50914]" />
                        {item.date}
                      </span>
                      <span className="flex items-center gap-1 text-[#E50914] font-extrabold">
                        <Eye className="w-3.5 h-3.5" />
                        {item.views} Views
                      </span>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </Section>
  );
};
