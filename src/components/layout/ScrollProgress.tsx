import { useScrollProgress } from '@/hooks';

/** Thin reading-progress bar pinned to the top of the viewport. */
export function ScrollProgress() {
  const progress = useScrollProgress();

  return (
    <div aria-hidden data-print-hidden className="fixed inset-x-0 top-0 z-50 h-0.5">
      <div
        className="h-full origin-left bg-accent will-change-transform"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}
