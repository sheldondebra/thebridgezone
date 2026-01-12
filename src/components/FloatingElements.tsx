import React from 'react';
import { cn } from '@/lib/utils';

interface FloatingElementsProps {
  className?: string;
  variant?: 'dots' | 'circles' | 'lines' | 'mixed';
  density?: 'low' | 'medium' | 'high';
}

const FloatingElements: React.FC<FloatingElementsProps> = ({
  className,
  variant = 'mixed',
}) => {
  return (
    <div className={cn('absolute inset-0 pointer-events-none overflow-hidden', className)}>
      {(variant === 'dots' || variant === 'mixed') && (
        <>
          <div
            className="absolute w-2 h-2 bg-primary/20 rounded-full animate-float"
            style={{ top: '10%', left: '15%', animationDelay: '0s' }}
          />
          <div
            className="absolute w-3 h-3 bg-accent/15 rounded-full animate-float"
            style={{ top: '25%', right: '20%', animationDelay: '1s' }}
          />
          <div
            className="absolute w-2 h-2 bg-primary/25 rounded-full animate-float"
            style={{ bottom: '30%', left: '10%', animationDelay: '2s' }}
          />
          <div
            className="absolute w-4 h-4 bg-ghana-gold/10 rounded-full animate-float"
            style={{ top: '60%', right: '12%', animationDelay: '0.5s' }}
          />
        </>
      )}
      
      {(variant === 'circles' || variant === 'mixed') && (
        <>
          <div
            className="absolute w-24 h-24 border border-primary/10 rounded-full animate-pulse-slow"
            style={{ top: '5%', right: '5%' }}
          />
          <div
            className="absolute w-32 h-32 border border-accent/5 rounded-full animate-pulse-slow"
            style={{ bottom: '10%', left: '5%', animationDelay: '1.5s' }}
          />
          <div
            className="absolute w-16 h-16 border-2 border-primary/5 rounded-full animate-spin-slow"
            style={{ top: '40%', left: '3%' }}
          />
        </>
      )}

      {(variant === 'lines' || variant === 'mixed') && (
        <>
          <div
            className="absolute w-px h-20 bg-gradient-to-b from-transparent via-primary/20 to-transparent animate-slide-up-slow"
            style={{ top: '15%', right: '30%' }}
          />
          <div
            className="absolute w-px h-16 bg-gradient-to-b from-transparent via-accent/15 to-transparent animate-slide-up-slow"
            style={{ bottom: '20%', left: '25%', animationDelay: '2s' }}
          />
        </>
      )}
    </div>
  );
};

export default FloatingElements;
