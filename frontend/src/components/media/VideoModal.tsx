import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Play, Pause, Volume2, VolumeX, Maximize, Clock, Calendar, Eye, Sparkles } from 'lucide-react';
import { Badge } from '../common/Badge';
import { VideoMediaItem } from './VideoGallery';

interface VideoModalProps {
  isOpen: boolean;
  video: VideoMediaItem | null;
  onClose: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({ isOpen, video, onClose }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);

  if (!isOpen || !video) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#050505]/95 backdrop-blur-xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ duration: 0.3 }}
          className="bg-[#111111] border border-[#E50914] rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl relative flex flex-col"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#181818]/90 border border-[#2A2A2A] hover:border-[#E50914] hover:bg-[#E50914] text-white flex items-center justify-center transition-colors cursor-pointer shadow-xl"
            aria-label="Close Video Player"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Video Player Display */}
          <div className="relative aspect-video bg-black overflow-hidden group">
            <img
              src={video.thumbnail}
              alt={video.title}
              className={`w-full h-full object-cover filter contrast-125 transition-opacity duration-300 ${
                isPlaying ? 'brightness-90' : 'brightness-50'
              }`}
            />

            {/* Simulation Video Play Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-80" />

            {!isPlaying && (
              <div className="absolute inset-0 flex items-center justify-center">
                <button
                  onClick={() => setIsPlaying(true)}
                  className="w-20 h-20 rounded-full bg-[#E50914] text-white flex items-center justify-center shadow-[0_0_40px_rgba(229,9,20,0.8)] hover:scale-110 transition-transform cursor-pointer"
                >
                  <Play className="w-8 h-8 fill-white text-white ml-1" />
                </button>
              </div>
            )}

            {/* Video Controls Bar */}
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black via-black/80 to-transparent flex items-center justify-between text-white text-xs font-mono">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setIsPlaying((prev) => !prev)}
                  className="p-2 hover:text-[#E50914] transition-colors cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                </button>

                <button
                  onClick={() => setIsMuted((prev) => !prev)}
                  className="p-2 hover:text-[#E50914] transition-colors cursor-pointer"
                >
                  {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                </button>

                <span className="text-[#B3B3B3]">01:24 / {video.duration}</span>
              </div>

              {/* Progress Line */}
              <div className="flex-1 mx-6 h-1.5 bg-[#2A2A2A] rounded-full overflow-hidden relative cursor-pointer">
                <div className="h-full bg-[#E50914] w-2/5 rounded-full" />
              </div>

              <div className="flex items-center gap-2">
                <Badge variant="red">{video.category}</Badge>
              </div>
            </div>
          </div>

          {/* Video Metadata Footer */}
          <div className="p-6 sm:p-8 space-y-4 bg-[#111111]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-[10px] font-mono text-[#E50914] font-extrabold uppercase tracking-widest block">
                  {video.event}
                </span>
                <h3 className="text-2xl font-display-sports font-black text-white uppercase leading-tight">
                  {video.title}
                </h3>
              </div>

              <div className="flex items-center gap-4 text-xs font-mono text-[#B3B3B3]">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-[#E50914]" />
                  {video.date}
                </span>
                <span className="flex items-center gap-1 text-white font-extrabold">
                  <Eye className="w-3.5 h-3.5 text-[#E50914]" />
                  {video.views} Views
                </span>
              </div>
            </div>

            <p className="text-sm text-[#B3B3B3] leading-relaxed border-t border-[#2A2A2A] pt-4">
              {video.description}
            </p>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
