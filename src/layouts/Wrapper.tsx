import React from 'react';
import { cn } from '../utils/cn';

interface WrapperProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

export const Wrapper: React.FC<WrapperProps> = ({ children, className, ...props }) => {
  return (
    <div className={cn('min-h-screen flex flex-col bg-[#0A0A0B] text-[#FAFAFA]', className)} {...props}>
      {children}
    </div>
  );
};
