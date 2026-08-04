import React from 'react';
import { cn } from '../utils/cn';
import { Container } from '../components/common/Container';

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'surface' | 'light';
  containerSize?: 'default' | 'narrow' | 'wide' | 'full';
  hasNoise?: boolean;
  hasGrid?: boolean;
  className?: string;
  id?: string;
}

export const Section: React.FC<SectionProps> = ({
  children,
  variant = 'primary',
  containerSize = 'default',
  hasNoise = false,
  hasGrid = false,
  className,
  id,
  ...props
}) => {
  const variantClasses = {
    primary: 'bg-[#050505] text-[#FFFFFF]',
    secondary: 'bg-[#101010] text-[#FFFFFF] border-y border-[#2A2A2A]',
    surface: 'bg-[#181818] text-[#FFFFFF] border-y border-[#2A2A2A]',
    light: 'bg-[#FAFAFA] text-[#050505]',
  };

  return (
    <section
      id={id}
      className={cn(
        'py-12 sm:py-16 lg:py-20 relative overflow-hidden',
        variantClasses[variant],
        (hasNoise || hasGrid) && 'bg-grid-pattern',
        className
      )}
      {...props}
    >
      <Container size={containerSize}>{children}</Container>
    </section>
  );
};
