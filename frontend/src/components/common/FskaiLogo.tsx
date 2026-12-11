import React from 'react';
import { useSiteMedia } from '../../contexts/SiteMediaContext';

interface FskaiLogoProps {
  className?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'custom';
  customSizeClass?: string;
  showGlow?: boolean;
}

export const FskaiLogo: React.FC<FskaiLogoProps> = ({
  className = '',
  size = 'md',
  customSizeClass,
  showGlow = false,
}) => {
  const { getSlotImage } = useSiteMedia();
  const logoMedia = getSlotImage(
    'site_logo',
    '/fskai-logo.svg',
    'FSKAI Official Shotokan Tiger Emblem'
  );

  // Sizing matrix with exact aspect ratio (1:1 circular logo)
  const sizeClasses = {
    xs: 'w-7 h-7 sm:w-8 sm:h-8',
    sm: 'w-9 h-9 sm:w-10 sm:h-10',
    md: 'w-10 h-10 sm:w-12 sm:h-12 md:w-[52px] md:h-[52px]', // 40-45px mobile, 50-60px desktop
    lg: 'w-14 h-14 sm:w-16 sm:h-16',
    xl: 'w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40', // Loading screen size
    custom: customSizeClass || '',
  };

  const selectedSize = sizeClasses[size];

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 transition-all duration-300 ${selectedSize} ${className}`}
    >
      {/* Optional Soft Red Glow Effect */}
      {showGlow && (
        <div className="absolute inset-0 rounded-full bg-[#E50914]/30 blur-md pointer-events-none animate-pulse" />
      )}

      {/* Official FSKAI Shotokan Tiger Logo Image */}
      <img
        src={logoMedia.url}
        alt={logoMedia.alt}
        className="w-full h-full object-contain rounded-full shadow-md drop-shadow-[0_0_12px_rgba(229,9,20,0.4)] transition-transform duration-300 hover:scale-105"
        referrerPolicy="no-referrer"
        loading="eager"
      />
    </div>
  );
};
