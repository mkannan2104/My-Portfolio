import { ArrowUp } from 'lucide-react';

import { useScrollProgress } from '@/hooks';
import { cn } from '@/lib';

/** Floating button that fades in once the visitor is a little way down the page. */
export function BackToTop() {
  const progress = useScrollProgress();
  const visible = progress > 0.15;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      title="Back to top"
      tabIndex={visible ? 0 : -1}
      data-print-hidden
      className={cn(
        'fixed right-6 bottom-6 z-40 inline-flex size-10 items-center justify-center rounded-full border border-border bg-surface/90 text-muted shadow-sm backdrop-blur transition-all duration-300 ease-(--ease-out-soft) hover:border-accent hover:text-accent',
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0',
      )}
    >
      <ArrowUp className="size-4" strokeWidth={1.75} />
    </button>
  );
}
