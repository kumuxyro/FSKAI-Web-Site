import React from 'react';
import { ResponsiveImage } from './ResponsiveImage';
import { ShieldCheck, Award, Crown } from 'lucide-react';
import { IMAGE_CATALOG } from '../../../constants/images';

export interface ProfileImageProps {
  src?: string;
  alt?: string;
  placeholderLabel?: string;
  name?: string;
  rank?: string;
  title?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  showBadge?: boolean;
}

export const ProfileImage: React.FC<ProfileImageProps> = ({
  src = IMAGE_CATALOG.SENSEI.portrait.url,
  alt = IMAGE_CATALOG.SENSEI.portrait.alt,
  placeholderLabel = 'Sensei Photo Placeholder',
  name = 'Sensei Sunil Gavaskar',
  rank = 'President & Chief Instructor',
  title,
  size = 'lg',
  className = '',
  showBadge = true,
}) => {
  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'w-16 h-20 sm:w-20 sm:h-24';
      case 'md':
        return 'w-28 h-36 sm:w-32 sm:h-40';
      case 'xl':
        return 'w-64 h-80 sm:w-80 sm:h-96';
      case 'lg':
      default:
        return 'w-44 h-56 sm:w-52 sm:h-64';
    }
  };

  return (
    <div className={`relative inline-block group ${className}`}>
      {/* Outer Glowing Frame */}
      <div className="absolute -inset-1 rounded-xl bg-gradient-to-r from-[#E50914] via-[#800000] to-[#E50914] opacity-50 group-hover:opacity-100 blur-sm transition-opacity duration-500" />

      <div className={`relative rounded-lg overflow-hidden border-2 border-[#2A2A2A] group-hover:border-[#E50914] bg-[#0A0A0C] transition-colors ${getSizeClasses()}`}>
        <ResponsiveImage
          src={src}
          alt={alt || name}
          placeholderLabel={placeholderLabel}
          aspectRatio="3/4"
          className="w-full h-full"
          imageClassName="object-cover object-top"
        />

        {/* Bottom Title Gradient */}
        <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black via-black/80 to-transparent flex flex-col justify-end">
          <span className="text-xs font-display-sports font-black text-white uppercase tracking-wider line-clamp-1">
            {name}
          </span>
          <span className="text-[10px] font-mono font-bold text-[#E50914] uppercase tracking-widest line-clamp-1">
            {rank}
          </span>
          {title && (
            <span className="text-[9px] text-zinc-400 font-sans tracking-wide line-clamp-1">
              {title}
            </span>
          )}
        </div>
      </div>

      {/* Belt / Honor Badge */}
      {showBadge && (
        <div className="absolute -top-2 -right-2 z-10 w-8 h-8 rounded-full bg-[#E50914] border-2 border-black flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform">
          <Crown className="w-4 h-4 fill-current" />
        </div>
      )}
    </div>
  );
};
