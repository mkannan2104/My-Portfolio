import { Download, MapPin } from 'lucide-react';
import { useMemo } from 'react';

import { ButtonLink, Enter, ThemeToggle } from '@/components/ui';
import { siteConfig } from '@/config';
import { useActiveSection } from '@/hooks';
import { cn } from '@/lib';

import { SocialLinks } from './SocialLinks';

/** Left column: identity, primary navigation and contact shortcuts. Sticky on desktop. */
export function Sidebar() {
  const sectionIds = useMemo(() => siteConfig.nav.map((item) => item.id), []);
  const active = useActiveSection(sectionIds);

  return (
    <header className="pt-12 pb-10 lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-[42%] lg:flex-col lg:justify-between lg:py-24">
      <div>
        <Enter className="flex items-center justify-between gap-4">
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 font-mono text-[11px] text-muted">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
            </span>
            {siteConfig.availability}
          </p>
          <ThemeToggle />
        </Enter>

        <Enter delay={80}>
          <h1 className="mt-8 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            <a href="#top">{siteConfig.name}</a>
          </h1>
          <p className="mt-3 text-lg font-medium text-foreground/90 sm:text-xl">
            {siteConfig.role}
            <span
              aria-hidden
              className="ml-1 inline-block h-[1.1em] w-[0.5ch] translate-y-[0.18em] animate-caret bg-accent"
            />
          </p>
        </Enter>
        <Enter delay={160}>
          <p className="mt-4 max-w-sm leading-relaxed text-muted">{siteConfig.tagline}</p>

          <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-subtle">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-3.5" strokeWidth={1.75} aria-hidden />
              {siteConfig.location}
            </span>
            <span aria-hidden>/</span>
            <span className="text-accent">{siteConfig.coreStack.join(' · ')}</span>
          </p>
        </Enter>

        <Enter delay={240}>
          <nav aria-label="Sections" className="mt-14 hidden lg:block" data-print-hidden>
            <ol className="space-y-1">
              {siteConfig.nav.map((item, index) => {
                const isActive = active === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={isActive ? 'location' : undefined}
                      className="group flex w-fit items-center gap-4 py-2"
                    >
                      <span
                        className={cn(
                          'font-mono text-[11px] transition-colors',
                          isActive ? 'text-accent' : 'text-subtle group-hover:text-accent',
                        )}
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span
                        aria-hidden
                        className={cn(
                          'h-px transition-all duration-300',
                          isActive
                            ? 'w-14 bg-accent'
                            : 'w-7 bg-border group-hover:w-14 group-hover:bg-foreground',
                        )}
                      />
                      <span
                        className={cn(
                          'text-xs font-semibold tracking-[0.18em] uppercase transition-colors',
                          isActive ? 'text-foreground' : 'text-subtle group-hover:text-foreground',
                        )}
                      >
                        {item.label}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ol>
          </nav>
        </Enter>
      </div>

      <Enter delay={320} className="mt-10 flex flex-wrap items-center gap-4 lg:mt-0">
        <SocialLinks />
        {siteConfig.resumeUrl && (
          <ButtonLink
            href={siteConfig.resumeUrl}
            variant="secondary"
            download
            icon={<Download className="size-4" strokeWidth={1.75} />}
          >
            Résumé
          </ButtonLink>
        )}
      </Enter>
    </header>
  );
}
