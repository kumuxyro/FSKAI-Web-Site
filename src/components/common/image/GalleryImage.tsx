import React from 'react';
import { ResponsiveImage, AspectRatioType } from './ResponsiveImage';
import { Maximize2, Calendar, MapPin, Tag } from 'lucide-react';

export interface GalleryImageProps {
  src: string;
  alt: string;
  title?: string;
  category?: string;
  date?: string;
  location?: string;
  placeholderLabel?: string;
  aspectRatio?: AspectRatioType;
  className?: string;
  onClick?: () => void;
}

export const GalleryImage: React.FC<GalleryImageProps> = ({
  src,
  alt,
  title,
  category,
  date,
  location,
  placeholderLabel = 'Gallery Image Placeholder',
  aspectRatio = '4/3',
  className = '',
  onClick,
}) => {
  return (
    <div
      className={`group relative overflow-hidden rounded-xl border border-[#2A2A2A] hover:border-[#E50914] bg-[#0A0A0C] transition-all duration-300 shadow-xl cursor-pointer ${className}`}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          if (onClick) onClick();
        }
      }}
      aria-label={`View photo: ${title || alt}`}
    >
      <ResponsiveImage
        src={src}
        alt={alt}
        aspectRatio={aspectRatio}
        placeholderLabel={placeholderLabel}
        className="w-full h-full"
        imageClassName="group-hover:scale-110 transition-transform duration-700 ease-out"
      />

      {/* Dark Hover Overlay with Zoom Icon and Info */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex flex-col justify-between">
        {/* Top Category Badge */}
        <div className="flex justify-between items-start">
          {category && (
            <span className="px-2.5 py-1 bg-[#E50914] text-white text-[10px] font-mono font-extrabold uppercase tracking-wider rounded shadow-md">
              {category}
            </span>
          )}
          <div className="w-8 h-8 rounded-full bg-black/80 border border-white/20 flex items-center justify-center text-white group-hover:scale-110 transition-transform">
            <Maximize2 className="w-4 h-4 text-[#E50914]" />
          </div>
        </div>

        {/* Bottom Details */}
        <div className="space-y-1">
          {title && (
            <h4 className="text-sm font-display-sports font-black text-white uppercase tracking-wider line-clamp-1">
              {title}
            </h4>
          )}
          <div className="flex items-center gap-3 text-[10px] text-zinc-300 font-mono">
            {date && (
              <span className="flex items-center gap-1">
                <Calendar className="w-3 h-3 text-[#E50914]" />
                {date}
              </span>
            )}
            {location && (
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#E50914]" />
                {location}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
