import { FolderGit2, Home } from 'lucide-react';
import { useLocation } from 'react-router';

import { PageHeader } from '@/components/layout';
import { ButtonLink } from '@/components/ui';
import { useDocumentTitle } from '@/hooks';

export function NotFoundPage() {
  const { pathname } = useLocation();
  useDocumentTitle('Page not found');

  return (
    <div className="mx-auto flex min-h-screen max-w-3xl flex-col px-6 sm:px-10">
      <PageHeader />

      <main id="content" className="flex flex-1 flex-col justify-center pb-24">
        <p className="font-mono text-sm text-accent">Error 404</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          Page not found
        </h1>
        <p className="mt-4 max-w-md leading-relaxed text-muted">
          The page you are looking for does not exist or may have been moved.
        </p>

        <pre className="mt-8 overflow-x-auto rounded-xl border border-border bg-surface px-5 py-4 font-mono text-[13px] leading-6">
          <code>
            <span className="text-accent">GET</span>{' '}
            <span className="text-foreground">{pathname}</span>
            {'\n'}
            <span className="text-subtle">→ 404 Not Found</span>
          </code>
        </pre>

        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink to="/" icon={<Home className="size-4" strokeWidth={1.75} />}>
            Back to home
          </ButtonLink>
          <ButtonLink
            to="/#projects"
            variant="secondary"
            icon={<FolderGit2 className="size-4" strokeWidth={1.75} />}
          >
            View projects
          </ButtonLink>
        </div>
      </main>
    </div>
  );
}
