import React, { useEffect, useRef, useState, ReactNode, forwardRef } from 'react';
import { cn } from '@/lib/utils';

type AnimationType = 
  | 'fade-up' 
  | 'fade-down' 
  | 'fade-left' 
  | 'fade-right' 
  | 'zoom-in' 
  | 'zoom-out'
  | 'flip-up'
  | 'flip-down'
  | 'slide-up'
  | 'slide-down';

interface ScrollRevealProps {
  children: ReactNode;
  animation?: AnimationType;
  delay?: number;
  duration?: number;
  threshold?: number;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
}

const animations: Record<AnimationType, { initial: string; visible: string }> = {
  'fade-up': {
    initial: 'opacity-0 translate-y-8',
    visible: 'opacity-100 translate-y-0',
  },
  'fade-down': {
    initial: 'opacity-0 -translate-y-8',
    visible: 'opacity-100 translate-y-0',
  },
  'fade-left': {
    initial: 'opacity-0 translate-x-8',
    visible: 'opacity-100 translate-x-0',
  },
  'fade-right': {
    initial: 'opacity-0 -translate-x-8',
    visible: 'opacity-100 translate-x-0',
  },
  'zoom-in': {
    initial: 'opacity-0 scale-90',
    visible: 'opacity-100 scale-100',
  },
  'zoom-out': {
    initial: 'opacity-0 scale-110',
    visible: 'opacity-100 scale-100',
  },
  'flip-up': {
    initial: 'opacity-0 rotateX-90',
    visible: 'opacity-100 rotateX-0',
  },
  'flip-down': {
    initial: 'opacity-0 -rotateX-90',
    visible: 'opacity-100 rotateX-0',
  },
  'slide-up': {
    initial: 'translate-y-full',
    visible: 'translate-y-0',
  },
  'slide-down': {
    initial: '-translate-y-full',
    visible: 'translate-y-0',
  },
};

const ScrollReveal = forwardRef<HTMLElement, ScrollRevealProps>(({
  children,
  animation = 'fade-up',
  delay = 0,
  duration = 700,
  threshold = 0.1,
  className,
  as: Component = 'div',
}, forwardedRef) => {
  const innerRef = useRef<HTMLElement>(null);
  const ref = (forwardedRef as React.RefObject<HTMLElement>) || innerRef;
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = innerRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(element);
        }
      },
      { threshold, rootMargin: '0px 0px -50px 0px' }
    );

    observer.observe(element);

    return () => {
      observer.unobserve(element);
    };
  }, [threshold]);

  const animConfig = animations[animation];

  return React.createElement(
    Component,
    {
      ref: innerRef,
      className: cn(
        'transition-all ease-out',
        isVisible ? animConfig.visible : animConfig.initial,
        className
      ),
      style: {
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
      },
    },
    children
  );
});

ScrollReveal.displayName = 'ScrollReveal';

export default ScrollReveal;
