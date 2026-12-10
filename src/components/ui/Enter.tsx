import type { CSSProperties, ElementType, ReactNode } from 'react';

import { cn } from '@/lib';

interface EnterProps {
  as?: ElementType;
  /** Delay in milliseconds — stagger siblings by ~80ms. */
  delay?: number;
  className?: string;
  children: ReactNode;
}

/** Plays a one-time fade-up when the element first mounts (above-the-fold content). */
export function Enter({ as: Tag = 'div', delay = 0, className, children }: EnterProps) {
  const style: CSSProperties = { animationDelay: `${delay}ms` };
  return (
    <Tag style={style} className={cn('animate-fade-up', className)}>
      {children}
    </Tag>
  );
}
