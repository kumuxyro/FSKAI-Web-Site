import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, Calendar, MapPin, Sparkles, Download, Share2 } from 'lucide-react';
import { Badge } from '../common/Badge';
import { PhotoMediaItem } from './PhotoGallery';

interface MediaLightboxProps {
  isOpen: boolean;
  photoList: PhotoMediaItem[];
  currentIndex: number;
  onClose: () => void;
  onNavigate: (newIndex: number) => void;
}

export const MediaLightbox: React.FC<MediaLightboxProps> = ({
  isOpen,
  photoList,
  currentIndex,
  onClose,
  onNavigate,
}) => {
  const [isZoomed, setIsZoomed] = useState(false);

  const currentPhoto = photoList[currentIndex];

  const handlePrev = useCallback(() => {
    setIsZoomed(false);
    if (currentIndex > 0) {
      onNavigate(currentIndex - 1);
    } else {
      onNavigate(photoList.length - 1);
    }
  }, [currentIndex, photoList.length, onNavigate]);

  const handleNext = useCallback(() => {
    setIsZoomed(false);
    if (currentIndex < photoList.length - 1) {
      onNavigate(currentIndex + 1);
    } else {
      onNavigate(0);
    }
  }, [currentIndex, photoList.length, onNavigate]);

  // Keyboard navigation support
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handlePrev, handleNext, onClose]);

  if (!isOpen || !currentPhoto) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-[#050505]/95 backdrop-blur-xl select-none">
        {/* Top Floating Header */}
        <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between text-white">
          <div className="flex items-center gap-3">
            <Badge variant="red">{currentPhoto.category}</Badge>
            <span className="text-xs font-mono text-[#B3B3B3] hidden sm:inline">
              {currentIndex + 1} / {photoList.length}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsZoomed((prev) => !prev)}
              className="w-10 h-10 rounded-full bg-[#111111]/80 border border-[#2A2A2A] hover:border-[#E50914] hover:bg-[#181818] text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label={isZoomed ? 'Zoom out' : 'Zoom in'}
              title={isZoomed ? 'Zoom out' : 'Zoom in'}
            >
              {isZoomed ? <ZoomOut className="w-5 h-5 text-[#E50914]" /> : <ZoomIn className="w-5 h-5" />}
            </button>

            <button
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-[#111111]/80 border border-[#2A2A2A] hover:border-[#E50914] hover:bg-[#E50914] text-white flex items-center justify-center transition-colors cursor-pointer shadow-xl"
              aria-label="Close Lightbox"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Previous Navigation Button */}
        <button
          onClick={handlePrev}
          className="absolute left-2 sm:left-6 z-20 w-12 h-12 rounded-full bg-[#111111]/80 border border-[#2A2A2A] hover:border-[#E50914] hover:bg-[#E50914] text-white flex items-center justify-center transition-colors cursor-pointer shadow-2xl group"
          aria-label="Previous photo"
        >
          <ChevronLeft className="w-6 h-6 group-hover:scale-110 transition-transform" />
        </button>

        {/* Next Navigation Button */}
        <button
          onClick={handleNext}
          className="absolute right-2 sm:right-6 z-20 w-12 h-12 rounded-full bg-[#111111]/80 border border-[#2A2A2A] hover:border-[#E50914] hover:bg-[#E50914] text-white flex items-center justify-center transition-colors cursor-pointer shadow-2xl group"
          aria-label="Next photo"
        >
          <ChevronRight className="w-6 h-6 group-hover:scale-110 transition-transform" />
        </button>

        {/* Main Image Stage */}
        <motion.div
          key={currentPhoto.id}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.3 }}
          className="max-w-5xl w-full max-h-[85vh] flex flex-col items-center justify-center relative overflow-hidden rounded-2xl border border-[#2A2A2A] bg-[#050505] shadow-2xl"
        >
          <div className="w-full flex justify-center items-center overflow-auto max-h-[68vh] p-2 bg-black">
            <img
              src={currentPhoto.image}
              alt={currentPhoto.title}
              className={`max-h-[65vh] w-auto object-contain transition-transform duration-300 ${
                isZoomed ? 'scale-150 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
              }`}
              onClick={() => setIsZoomed((prev) => !prev)}
            />
          </div>

          {/* Bottom Info Bar */}
          <div className="w-full p-6 bg-[#111111] border-t border-[#2A2A2A] text-left space-y-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-[10px] font-mono text-[#E50914] font-extrabold uppercase tracking-widest block">
                  {currentPhoto.event}
                </span>
                <h3 className="text-2xl font-display-sports font-black text-white uppercase leading-tight">
                  {currentPhoto.title}
                </h3>
              </div>

              <div className="flex items-center gap-4 text-xs font-mono text-[#B3B3B3]">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-[#E50914]" />
                  {currentPhoto.date}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#E50914]" />
                  {currentPhoto.location}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
