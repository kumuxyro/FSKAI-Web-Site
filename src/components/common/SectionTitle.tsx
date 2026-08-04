import React from 'react';
import { cn } from '../../utils/cn';

interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center' | 'right';
  badge?: string;
  className?: string;
  titleClassName?: string;
  lightTheme?: boolean;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  badge,
  className,
  titleClassName,
  lightTheme = false,
}) => {
  const alignClasses = {
    left: 'text-left items-start',
    center: 'text-center items-center mx-auto',
    right: 'text-right items-end ml-auto',
  };

  return (
    <div
      className={cn(
        'flex flex-col max-w-4xl mb-8 sm:mb-10 lg:mb-12 relative z-10',
        alignClasses[align],
        className
      )}
    >
      {badge && (
        <span className="inline-block px-3 py-1 bg-[#E50914] text-white text-xs font-black tracking-widest uppercase rounded-sm mb-3">
          {badge}
        </span>
      )}

      {eyebrow && (
        <div className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-sans font-extrabold tracking-[0.25em] text-[#E50914] uppercase mb-2">
          <span className="w-8 h-[2px] bg-[#E50914] inline-block"></span>
          <span>{eyebrow}</span>
          <span className="w-8 h-[2px] bg-[#E50914] inline-block"></span>
        </div>
      )}

      <h2
        className={cn(
          'text-3xl sm:text-5xl md:text-6xl font-display-sports font-extrabold uppercase tracking-tight leading-none',
          lightTheme ? 'text-[#050505]' : 'text-[#FFFFFF]',
          titleClassName
        )}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={cn(
            'mt-4 text-base sm:text-lg font-sans leading-relaxed max-w-2xl font-normal',
            lightTheme ? 'text-[#333333]' : 'text-[#B3B3B3]'
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
