import type { HTMLAttributes } from 'react';

import { cn } from '@/lib';

type TagVariant = 'accent' | 'neutral';

const variants: Record<TagVariant, string> = {
  accent: 'bg-accent-soft text-accent',
  neutral: 'border border-border text-muted',
};

interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: TagVariant;
}

/** Compact technology / status chip. */
export function Tag({ variant = 'accent', className, ...props }: TagProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md px-2.5 py-1 font-mono text-[11px] leading-none font-medium',
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}

/** Wrapping list of tags with an accessible label. */
export function TagList({
  items,
  label,
  variant,
  className,
}: {
  items: string[];
  label: string;
  variant?: TagVariant;
  className?: string;
}) {
  return (
    <ul aria-label={label} className={cn('flex flex-wrap gap-1.5', className)}>
      {items.map((item) => (
        <li key={item}>
          <Tag variant={variant}>{item}</Tag>
        </li>
      ))}
    </ul>
  );
}
