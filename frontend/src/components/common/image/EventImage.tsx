import React from 'react';
import { ResponsiveImage, AspectRatioType } from './ResponsiveImage';
import { Calendar, MapPin, Award } from 'lucide-react';

export interface EventImageProps {
  src: string;
  alt: string;
  title: string;
  date?: string;
  location?: string;
  category?: string;
  placeholderLabel?: string;
  aspectRatio?: AspectRatioType;
  className?: string;
}

export const EventImage: React.FC<EventImageProps> = ({
  src,
  alt,
  title,
  date,
  location,
  category = 'FSKAI Event',
  placeholderLabel = 'Event Banner Placeholder',
  aspectRatio = '16/9',
  className = '',
}) => {
  return (
    <div className={`relative rounded-xl overflow-hidden border border-[#2A2A2A] hover:border-[#E50914] bg-[#0A0A0C] transition-colors group ${className}`}>
      <ResponsiveImage
        src={src}
        alt={alt}
        aspectRatio={aspectRatio}
        placeholderLabel={placeholderLabel}
        className="w-full h-full"
        imageClassName="brightness-90 group-hover:brightness-100 group-hover:scale-105 transition-all duration-500"
      />

      {/* Category Overlay Tag */}
      <div className="absolute top-3 left-3 z-10 flex items-center gap-2">
        <span className="px-2.5 py-1 bg-[#E50914] text-white text-[10px] font-mono font-bold uppercase tracking-wider rounded shadow-md">
          {category}
        </span>
      </div>

      {/* Bottom Title & Details Panel */}
      <div className="absolute inset-x-0 bottom-0 z-10 p-4 bg-gradient-to-t from-black via-black/80 to-transparent">
        <h4 className="text-base font-display-sports font-black text-white uppercase tracking-wider line-clamp-1 group-hover:text-[#E50914] transition-colors">
          {title}
        </h4>
        <div className="flex flex-wrap items-center gap-4 mt-1 text-[11px] font-mono text-zinc-300">
          {date && (
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-[#E50914]" />
              {date}
            </span>
          )}
          {location && (
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#E50914]" />
              {location}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
