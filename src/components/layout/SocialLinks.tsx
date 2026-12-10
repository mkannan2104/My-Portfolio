import { siteConfig } from '@/config';
import { cn } from '@/lib';

/** Icon-only contact shortcuts. */
export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul aria-label="Contact links" className={cn('flex items-center gap-2', className)}>
      {siteConfig.contact.map(({ label, href, icon: Icon }) => {
        const external = href.startsWith('http');
        return (
          <li key={label}>
            <a
              href={href}
              aria-label={label}
              title={label}
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
              className="inline-flex size-9 items-center justify-center rounded-lg text-subtle transition-colors hover:bg-surface hover:text-accent"
            >
              <Icon className="size-[18px]" strokeWidth={1.75} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
