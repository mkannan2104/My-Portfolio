import { Outlet, ScrollRestoration, useLocation } from 'react-router';

import { BackToTop, ScrollProgress } from '@/components/layout';

/** App shell shared by every route. */
export function RootLayout() {
  const { pathname } = useLocation();

  return (
    <>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:text-background"
      >
        Skip to content
      </a>
      <ScrollProgress />
      {/* Re-keying on the path replays a soft fade on every page change. */}
      <div key={pathname} className="animate-fade-in">
        <Outlet />
      </div>
      <BackToTop />
      <ScrollRestoration />
    </>
  );
}
