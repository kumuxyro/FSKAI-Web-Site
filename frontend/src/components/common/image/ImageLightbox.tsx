import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, Calendar, MapPin, Share2, Tag } from 'lucide-react';
import { Badge } from '../Badge';

export interface LightboxImageItem {
  id: string;
  src: string;
  alt: string;
  title?: string;
  category?: string;
  date?: string;
  location?: string;
  caption?: string;
}

export interface ImageLightboxProps {
  isOpen: boolean;
  images: LightboxImageItem[];
  currentIndex: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export const ImageLightbox: React.FC<ImageLightboxProps> = ({
  isOpen,
  images,
  currentIndex,
  onClose,
  onNavigate,
}) => {
  const [zoomLevel, setZoomLevel] = useState<number>(1);

  const currentImage = images[currentIndex];

  const handlePrev = useCallback(() => {
    setZoomLevel(1);
    if (currentIndex > 0) {
      onNavigate(currentIndex - 1);
    } else {
      onNavigate(images.length - 1);
    }
  }, [currentIndex, images.length, onNavigate]);

  const handleNext = useCallback(() => {
    setZoomLevel(1);
    if (currentIndex < images.length - 1) {
      onNavigate(currentIndex + 1);
    } else {
      onNavigate(0);
    }
  }, [currentIndex, images.length, onNavigate]);

  const toggleZoom = () => {
    setZoomLevel((prev) => (prev === 1 ? 1.5 : prev === 1.5 ? 2 : 1));
  };

  // Keyboard navigation listeners
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'Escape':
          onClose();
          break;
        case 'ArrowLeft':
          handlePrev();
          break;
        case 'ArrowRight':
          handleNext();
          break;
        case '+':
        case '=':
          setZoomLevel((prev) => Math.min(prev + 0.25, 2.5));
          break;
        case '-':
        case '_':
          setZoomLevel((prev) => Math.max(prev - 0.25, 1));
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handlePrev, handleNext, onClose]);

  // Lock background scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen || !currentImage) return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-[#050505]/95 backdrop-blur-2xl select-none"
        role="dialog"
        aria-modal="true"
        aria-label={`Image viewer: ${currentImage.title || currentImage.alt}`}
      >
        {/* Top Header Controls */}
        <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between text-white">
          <div className="flex items-center gap-3">
            {currentImage.category && <Badge variant="red">{currentImage.category}</Badge>}
            <span className="text-xs font-mono text-zinc-400 font-bold hidden sm:inline">
              {currentIndex + 1} / {images.length}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleZoom}
              className="w-10 h-10 rounded-full bg-[#141418]/90 border border-[#2A2A2A] hover:border-[#E50914] hover:bg-[#1A1A20] text-white flex items-center justify-center transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914]"
              aria-label={zoomLevel > 1 ? 'Zoom out' : 'Zoom in'}
              title={zoomLevel > 1 ? 'Zoom out' : 'Zoom in'}
            >
              {zoomLevel > 1 ? <ZoomOut className="w-5 h-5 text-[#E50914]" /> : <ZoomIn className="w-5 h-5" />}
            </button>

            <button
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-[#E50914] border border-[#E50914] hover:bg-[#FF2D3B] text-white flex items-center justify-center transition-all cursor-pointer shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              aria-label="Close image lightbox"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Prev Arrow */}
        <button
          onClick={handlePrev}
          className="absolute left-2 sm:left-6 z-20 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-[#111114]/90 border border-[#2A2A2A] hover:border-[#E50914] hover:bg-[#E50914] text-white flex items-center justify-center transition-all cursor-pointer shadow-2xl group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914]"
          aria-label="Previous image"
        >
          <ChevronLeft className="w-6 h-6 group-hover:scale-110 transition-transform" />
        </button>

        {/* Next Arrow */}
        <button
          onClick={handleNext}
          className="absolute right-2 sm:right-6 z-20 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-[#111114]/90 border border-[#2A2A2A] hover:border-[#E50914] hover:bg-[#E50914] text-white flex items-center justify-center transition-all cursor-pointer shadow-2xl group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914]"
          aria-label="Next image"
        >
          <ChevronRight className="w-6 h-6 group-hover:scale-110 transition-transform" />
        </button>

        {/* Main Display Stage */}
        <motion.div
          key={currentImage.id || currentIndex}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.25 }}
          className="max-w-5xl w-full max-h-[85vh] flex flex-col items-center justify-center relative overflow-hidden rounded-2xl border border-[#2A2A2A] bg-[#0A0A0C] shadow-2xl"
        >
          <div className="w-full flex justify-center items-center overflow-auto max-h-[68vh] p-2 bg-black/90">
            <img
              src={currentImage.src}
              alt={currentImage.alt}
              style={{ transform: `scale(${zoomLevel})` }}
              className="max-h-[65vh] w-auto object-contain transition-transform duration-300 cursor-pointer"
              onClick={toggleZoom}
            />
          </div>

          {/* Info Footer */}
          <div className="w-full p-5 sm:p-6 bg-[#111114] border-t border-[#2A2A2A] text-left space-y-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                {currentImage.title && (
                  <h3 className="text-xl sm:text-2xl font-display-sports font-black text-white uppercase leading-tight">
                    {currentImage.title}
                  </h3>
                )}
                {currentImage.caption && (
                  <p className="text-xs text-zinc-300 font-sans mt-0.5">
                    {currentImage.caption}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-zinc-400">
                {currentImage.date && (
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#E50914]" />
                    {currentImage.date}
                  </span>
                )}
                {currentImage.location && (
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#E50914]" />
                    {currentImage.location}
                  </span>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
