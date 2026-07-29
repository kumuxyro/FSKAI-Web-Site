import React from 'react';
import { ResponsiveImage, AspectRatioType } from './ResponsiveImage';
import { Award, Trophy, Medal, Sparkles } from 'lucide-react';

export interface AchievementImageProps {
  src: string;
  alt: string;
  title: string;
  year?: string;
  athleteOrTeam?: string;
  placeholderLabel?: string;
  aspectRatio?: AspectRatioType;
  className?: string;
}

export const AchievementImage: React.FC<AchievementImageProps> = ({
  src,
  alt,
  title,
  year,
  athleteOrTeam,
  placeholderLabel = 'Championship Photo Placeholder',
  aspectRatio = '4/3',
  className = '',
}) => {
  return (
    <div className={`relative rounded-xl overflow-hidden border border-[#2A2A2A] hover:border-[#E50914] bg-[#0A0A0C] transition-all duration-300 group shadow-2xl ${className}`}>
      <ResponsiveImage
        src={src}
        alt={alt}
        aspectRatio={aspectRatio}
        placeholderLabel={placeholderLabel}
        className="w-full h-full"
        imageClassName="group-hover:scale-105 transition-transform duration-500"
      />

      {/* Trophy Badge Badge Top Right */}
      <div className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 text-black font-extrabold flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
        <Trophy className="w-5 h-5 fill-current" />
      </div>

      {/* Bottom Info Gradient */}
      <div className="absolute inset-x-0 bottom-0 z-10 p-4 bg-gradient-to-t from-black via-black/85 to-transparent space-y-1">
        {year && (
          <span className="text-[10px] font-mono font-extrabold text-[#E50914] tracking-widest uppercase">
            {year} Honors
          </span>
        )}
        <h4 className="text-sm font-display-sports font-black text-white uppercase tracking-wider line-clamp-1">
          {title}
        </h4>
        {athleteOrTeam && (
          <p className="text-[11px] text-zinc-300 font-sans tracking-wide line-clamp-1 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-amber-400" />
            {athleteOrTeam}
          </p>
        )}
      </div>
    </div>
  );
};
