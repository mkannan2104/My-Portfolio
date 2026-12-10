import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router';

import { cn } from '@/lib';

type ButtonVariant = 'primary' | 'secondary';

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-foreground text-background hover:opacity-85',
  secondary:
    'border border-border bg-surface text-foreground hover:border-accent hover:text-accent',
};

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant;
  icon?: ReactNode;
  /** In-app route (e.g. "/" or "/#projects"). When set, renders a router <Link>. */
  to?: string;
}

/** Link styled as a button — external/anchor via `href`, in-app route via `to`. */
export function ButtonLink({
  variant = 'primary',
  icon,
  to,
  className,
  children,
  ...props
}: ButtonLinkProps) {
  const classes = cn(
    'group inline-flex h-10 items-center justify-center gap-2 rounded-lg px-4 text-sm font-medium transition-all duration-200',
    variants[variant],
    className,
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {icon}
        {children}
      </Link>
    );
  }

  return (
    <a className={classes} {...props}>
      {icon}
      {children}
    </a>
  );
}
