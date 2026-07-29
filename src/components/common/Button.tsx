import React from 'react';
import { cn } from '../../utils/cn';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'dark';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  isLoading?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  fullWidth?: boolean;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  iconLeft,
  iconRight,
  fullWidth = false,
  children,
  className,
  disabled,
  ...props
}) => {
  const baseStyles =
    'inline-flex items-center justify-center font-sans font-bold tracking-wider uppercase transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer select-none rounded-md relative overflow-hidden';

  const variants = {
    primary:
      'bg-[#E50914] text-white hover:bg-[#FF2D3B] shadow-[0_0_20px_rgba(229,9,20,0.35)] hover:shadow-[0_0_30px_rgba(229,9,20,0.55)] active:scale-[0.98]',
    secondary:
      'border-2 border-[#E50914] text-white bg-transparent hover:bg-[#E50914] hover:text-white active:scale-[0.98]',
    ghost:
      'bg-transparent text-[#FFFFFF] hover:text-[#FF2D3B] p-0 shadow-none uppercase font-semibold tracking-widest relative after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#E50914] hover:after:w-full after:transition-all after:duration-300',
    danger:
      'bg-[#E50914] text-white hover:bg-[#FF2D3B] shadow-md active:scale-[0.98]',
    dark:
      'bg-[#181818] text-[#FFFFFF] border border-[#2A2A2A] hover:border-[#E50914] hover:bg-[#202020] active:scale-[0.98]',
  };

  const sizes = {
    sm: 'text-xs px-4 py-2 gap-1.5',
    md: 'text-xs sm:text-sm px-6 py-3 gap-2',
    lg: 'text-sm sm:text-base px-8 py-3.5 gap-2.5',
    xl: 'text-base sm:text-lg px-10 py-4.5 gap-3 font-extrabold tracking-widest',
  };

  return (
    <button
      className={cn(
        baseStyles,
        variants[variant],
        sizes[size],
        fullWidth && 'w-full',
        className
      )}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin text-current" />
      ) : (
        <>
          {iconLeft && <span className="inline-flex shrink-0">{iconLeft}</span>}
          <span>{children}</span>
          {iconRight && <span className="inline-flex shrink-0">{iconRight}</span>}
        </>
      )}
    </button>
  );
};
