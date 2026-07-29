import React from 'react';
import { cn } from '../../utils/cn';

interface DividerProps {
  variant?: 'simple' | 'accent' | 'gold';
  symbol?: string;
  className?: string;
}

export const Divider: React.FC<DividerProps> = ({
  variant = 'accent',
  symbol = '◆',
  className,
}) => {
  if (variant === 'simple') {
    return <hr className={cn('border-t border-white/10 my-8 w-full', className)} />;
  }

  return (
    <div className={cn('relative flex items-center justify-center my-12 w-full', className)}>
      <div className="absolute inset-0 flex items-center" aria-hidden="true">
        <div className="w-full border-t border-white/10" />
      </div>
      <div className="relative flex justify-center bg-[#0A0A0B] px-4 text-[#C5A059] text-xs">
        <span>{symbol}</span>
      </div>
    </div>
  );
};
