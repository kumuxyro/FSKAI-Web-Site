import React from 'react';
import { cn } from '../../utils/cn';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: 'surface' | 'slate' | 'outline' | 'glass';
  hoverEffect?: boolean;
  redAccentBorder?: boolean;
  goldAccentBorder?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'surface',
  hoverEffect = true,
  redAccentBorder = false,
  goldAccentBorder = false,
  padding = 'lg',
  className,
  ...props
}) => {
  const variantStyles = {
    surface: 'bg-[#111111] text-[#FFFFFF] border border-[#2A2A2A]',
    slate: 'bg-[#181818] text-[#FFFFFF] border border-[#2A2A2A]',
    outline: 'bg-transparent text-[#FFFFFF] border border-[#E50914]/40',
    glass: 'bg-[#101010]/90 backdrop-blur-md text-[#FFFFFF] border border-[#2A2A2A]',
  };

  const paddingStyles = {
    none: 'p-0',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
    xl: 'p-10 sm:p-12',
  };

  const hoverStyles = hoverEffect
    ? 'transition-all duration-300 hover:-translate-y-1.5 hover:border-[#E50914] hover:shadow-[0_16px_40px_rgba(0,0,0,0.9),0_0_25px_rgba(229,9,20,0.25)]'
    : '';

  const showAccent = redAccentBorder || goldAccentBorder;
  const accentBorderClass = showAccent ? 'border-l-4 border-l-[#E50914]' : '';

  return (
    <div
      className={cn(
        'rounded-lg overflow-hidden relative',
        variantStyles[variant],
        paddingStyles[padding],
        hoverStyles,
        accentBorderClass,
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
