import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ImageOff, Sparkles, RefreshCw } from 'lucide-react';
import { DEFAULT_FALLBACK_IMAGE } from '../../../constants/images';

export type AspectRatioType = 'square' | 'video' | 'portrait' | 'landscape' | '4/3' | '3/4' | '16/9' | 'auto';

export interface ResponsiveImageProps {
  src: string;
  alt: string;
  aspectRatio?: AspectRatioType;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
  placeholderLabel?: string;
  showPlaceholderBadge?: boolean;
  fallbackSrc?: string;
  objectFit?: 'cover' | 'contain' | 'fill' | 'none';
  onLoad?: () => void;
  onError?: () => void;
  onClick?: () => void;
  width?: number;
  height?: number;
}

export const ResponsiveImage: React.FC<ResponsiveImageProps> = ({
  src,
  alt,
  aspectRatio = 'auto',
  className = '',
  imageClassName = '',
  priority = false,
  placeholderLabel,
  showPlaceholderBadge = true,
  fallbackSrc = DEFAULT_FALLBACK_IMAGE,
  objectFit = 'cover',
  onLoad,
  onError,
  onClick,
  width,
  height,
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [currentSrc, setCurrentSrc] = useState(src || fallbackSrc);

  const handleImageLoad = () => {
    setIsLoading(false);
    if (onLoad) onLoad();
  };

  const handleImageError = () => {
    setIsLoading(false);
    setHasError(true);
    if (currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc);
    }
    if (onError) onError();
  };

  const getAspectRatioClass = () => {
    switch (aspectRatio) {
      case 'square':
        return 'aspect-square';
      case 'video':
      case '16/9':
        return 'aspect-video';
      case 'portrait':
      case '3/4':
        return 'aspect-[3/4]';
      case 'landscape':
      case '4/3':
        return 'aspect-[4/3]';
      default:
        return '';
    }
  };

  const getObjectFitClass = () => {
    switch (objectFit) {
      case 'contain':
        return 'object-contain';
      case 'fill':
        return 'object-fill';
      case 'none':
        return 'object-none';
      default:
        return 'object-cover';
    }
  };

  return (
    <div
      className={`relative overflow-hidden bg-[#111114] border border-[#2A2A2A]/60 group ${getAspectRatioClass()} ${className}`}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
    >
      {/* Skeleton / Shimmer Loader */}
      {isLoading && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-[#141418] animate-pulse">
          <div className="flex flex-col items-center gap-2 text-zinc-600">
            <Sparkles className="w-5 h-5 animate-spin text-[#E50914]/40" />
            <span className="text-[10px] font-mono font-bold tracking-widest text-zinc-500 uppercase">
              Loading Asset...
            </span>
          </div>
          {/* Shimmer line */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-[shimmer_1.8s_infinite]" />
        </div>
      )}

      {/* Error Fallback Display */}
      {hasError && currentSrc === fallbackSrc && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center p-4 bg-[#141418] text-center space-y-2">
          <ImageOff className="w-8 h-8 text-[#E50914]" />
          <span className="text-xs font-mono font-bold text-zinc-300 uppercase tracking-wider">
            {placeholderLabel || 'Placeholder Image'}
          </span>
          <span className="text-[10px] text-zinc-500 font-mono">
            Ready for Academy Upload
          </span>
        </div>
      )}

      {/* Main Image */}
      <motion.img
        src={currentSrc}
        alt={alt || placeholderLabel || 'FSKAI Academy Asset'}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        onLoad={handleImageLoad}
        onError={handleImageError}
        initial={{ opacity: 0, scale: 1.02 }}
        animate={{ opacity: isLoading ? 0 : 1, scale: 1 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className={`w-full h-full ${getObjectFitClass()} transition-transform duration-500 group-hover:scale-105 ${imageClassName}`}
      />

      {/* Placeholder Category Overlay Badge */}
      {showPlaceholderBadge && placeholderLabel && (
        <div className="absolute bottom-2 left-2 z-20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="px-2 py-0.5 bg-black/85 backdrop-blur-md text-zinc-300 border border-white/10 rounded text-[9px] font-mono tracking-widest uppercase flex items-center gap-1 shadow-lg">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E50914] animate-ping" />
            {placeholderLabel}
          </span>
        </div>
      )}
    </div>
  );
};
