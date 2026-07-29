import React from 'react';
import { cn } from '../../utils/cn';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'red' | 'gold' | 'crimson' | 'slate' | 'outline';
  size?: 'sm' | 'md';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'red',
  size = 'sm',
  className,
}) => {
  const variantStyles = {
    red: 'bg-[#E50914] text-white border border-[#FF2D3B] font-extrabold shadow-[0_0_12px_rgba(229,9,20,0.3)]',
    gold: 'bg-[#E50914]/20 text-[#FF2D3B] border border-[#E50914]/40 font-bold',
    crimson: 'bg-[#E50914] text-white border border-[#E50914] font-bold',
    slate: 'bg-[#181818] text-[#B3B3B3] border border-[#2A2A2A] font-semibold',
    outline: 'bg-transparent text-[#E50914] border border-[#E50914] font-bold',
  };

  const sizeStyles = {
    sm: 'text-[10px] sm:text-xs px-2.5 py-0.5 tracking-widest uppercase rounded-sm',
    md: 'text-xs sm:text-sm px-3.5 py-1 tracking-widest uppercase rounded-sm',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center justify-center font-sans whitespace-nowrap',
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
    >
      {children}
    </span>
  );
};
