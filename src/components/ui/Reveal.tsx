import type { ElementType, ReactNode } from 'react';

import { useInView } from '@/hooks';
import { cn } from '@/lib';

interface RevealProps {
  as?: ElementType;
  /** Delay in milliseconds, useful for staggering lists. */
  delay?: number;
  className?: string;
  children: ReactNode;
}

/** Subtle fade-up the first time content scrolls into view. */
export function Reveal({ as: Tag = 'div', delay = 0, className, children }: RevealProps) {
  const { ref, inView } = useInView<HTMLElement>();

  return (
    <Tag
      ref={ref}
      data-reveal
      style={{ transitionDelay: `${delay}ms` }}
      className={cn(
        'transition-[opacity,translate] duration-700 ease-(--ease-out-soft)',
        inView
          ? 'translate-y-0 opacity-100'
          : 'translate-y-3 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100',
        className,
      )}
    >
      {children}
    </Tag>
  );
}
