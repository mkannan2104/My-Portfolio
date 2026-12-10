import { ArrowUpRight } from 'lucide-react';

import { Reveal, Section, TagList } from '@/components/ui';
import { siteConfig } from '@/config';

export function Contact() {
  const email = siteConfig.contact.find((link) => link.label === 'Email');

  return (
    <Section id="contact" index="07" title="Contact">
      <Reveal>
        <p className="max-w-lg leading-relaxed text-muted">
          I am open to backend engineering roles at SaaS and technology product companies. If you
          are hiring or want to talk systems, my inbox is open.
        </p>
        {email && (
          <a
            href={email.href}
            className="group mt-6 inline-flex items-center gap-2 text-xl font-semibold tracking-tight text-foreground transition-colors hover:text-accent sm:text-2xl"
          >
            {email.display}
            <ArrowUpRight
              className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.75}
              aria-hidden
            />
          </a>
        )}
      </Reveal>

      <Reveal delay={100}>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2">
          {siteConfig.contact.map(({ label, href, display, icon: Icon }) => {
            const external = href.startsWith('http');
            return (
              <li key={label}>
                <a
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  className="group flex items-center gap-4 rounded-xl border border-border bg-surface px-4 py-3.5 transition-[translate,border-color,box-shadow] duration-300 ease-(--ease-out-soft) hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-[0_8px_24px_-12px_rgb(0_0_0/0.12)]"
                >
                  <Icon
                    className="size-[18px] shrink-0 text-accent"
                    strokeWidth={1.75}
                    aria-hidden
                  />
                  <span className="min-w-0">
                    <span className="mono-label block text-[10px]">{label}</span>
                    <span className="block truncate text-sm text-foreground">{display}</span>
                  </span>
                  <ArrowUpRight
                    className="ml-auto size-4 shrink-0 text-subtle transition-colors group-hover:text-accent"
                    strokeWidth={1.75}
                    aria-hidden
                  />
                </a>
              </li>
            );
          })}
        </ul>
      </Reveal>

      <Reveal delay={150} className="mt-10">
        <p className="mono-label text-[10px]">Roles I am targeting</p>
        <TagList items={siteConfig.targetRoles} label="Target roles" className="mt-3" />
      </Reveal>
    </Section>
  );
}
