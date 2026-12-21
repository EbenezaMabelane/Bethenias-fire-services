import type { ReactNode } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface RevealProps {
  children: ReactNode;
  delayMs?: number;
  direction?: 'up' | 'left' | 'right';
  className?: string;
}

export function Reveal({
  children,
  delayMs = 0,
  direction = 'up',
  className = '',
}: RevealProps) {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  const baseClass =
    direction === 'left'
      ? 'reveal-left'
      : direction === 'right'
        ? 'reveal-right'
        : 'reveal-base';

  return (
    <div
      ref={ref}
      className={`${baseClass} ${isVisible ? 'reveal-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      {children}
    </div>
  );
}
