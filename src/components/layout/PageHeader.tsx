import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router';

import { ThemeToggle } from '@/components/ui';
import { siteConfig } from '@/config';

interface PageHeaderProps {
  backTo?: string;
  backLabel?: string;
}

/** Slim top bar for inner pages: back link, name and theme toggle. */
export function PageHeader({ backTo = '/', backLabel = 'Back to portfolio' }: PageHeaderProps) {
  return (
    <header className="flex items-center justify-between gap-4 py-8">
      <Link
        to={backTo}
        className="group inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-accent"
      >
        <ArrowLeft
          className="size-4 transition-transform group-hover:-translate-x-0.5"
          strokeWidth={1.75}
          aria-hidden
        />
        {backLabel}
      </Link>
      <div className="flex items-center gap-4">
        <Link
          to="/"
          className="hidden text-sm font-semibold tracking-tight text-foreground sm:block"
        >
          {siteConfig.name}
        </Link>
        <ThemeToggle />
      </div>
    </header>
  );
}
