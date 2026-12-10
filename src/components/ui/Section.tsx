import type { ReactNode } from 'react';

import { cn } from '@/lib';

interface SectionProps {
  id: string;
  index: string;
  title: string;
  className?: string;
  children: ReactNode;
}

/**
 * Content section in the main column.
 * On mobile the heading sticks to the top while its section is in view.
 */
export function Section({ id, index, title, className, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn('scroll-mt-16 pb-20 lg:scroll-mt-24 lg:pb-28', className)}
    >
      <div className="sticky top-0 z-20 -mx-6 mb-6 bg-background/85 px-6 py-4 backdrop-blur-md sm:-mx-10 sm:px-10 lg:relative lg:top-auto lg:mx-0 lg:mb-10 lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
        <h2 id={`${id}-heading`} className="flex items-center gap-4">
          <span className="font-mono text-sm text-accent">{index}.</span>
          <span className="text-sm font-semibold tracking-[0.18em] text-foreground uppercase">
            {title}
          </span>
          <span aria-hidden className="h-px flex-1 bg-border" />
        </h2>
      </div>
      {children}
    </section>
  );
}
