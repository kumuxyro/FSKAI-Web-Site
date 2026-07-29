import React from 'react';
import { ResponsiveImage, AspectRatioType } from './ResponsiveImage';
import { IMAGE_CATALOG } from '../../../constants/images';

export interface HeroImageProps {
  src?: string;
  alt?: string;
  placeholderLabel?: string;
  aspectRatio?: AspectRatioType;
  className?: string;
  overlayGradient?: boolean;
  children?: React.ReactNode;
}

export const HeroImage: React.FC<HeroImageProps> = ({
  src = IMAGE_CATALOG.HERO.main.url,
  alt = IMAGE_CATALOG.HERO.main.alt,
  placeholderLabel = IMAGE_CATALOG.HERO.main.placeholderLabel,
  aspectRatio = '16/9',
  className = '',
  overlayGradient = true,
  children,
}) => {
  return (
    <div className={`relative w-full overflow-hidden ${className}`}>
      <ResponsiveImage
        src={src}
        alt={alt}
        aspectRatio={aspectRatio}
        priority={true}
        placeholderLabel={placeholderLabel}
        className="w-full h-full min-h-[300px] sm:min-h-[450px]"
        imageClassName="brightness-90 contrast-105"
      />

      {/* Dark Vignette Overlay for Text Legibility */}
      {overlayGradient && (
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-transparent pointer-events-none" />
      )}

      {/* Content overlay */}
      {children && (
        <div className="absolute inset-0 z-10 flex flex-col justify-end p-6 sm:p-12">
          {children}
        </div>
      )}
    </div>
  );
};
