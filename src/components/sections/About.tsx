import { Reveal, Section } from '@/components/ui';
import { siteConfig } from '@/config';

/** Renders a small, syntax-tinted TypeScript object describing the engineer. */
function ProfileSnippet() {
  const key = (k: string) => <span className="text-foreground">{k}</span>;
  const str = (s: string) => <span className="text-accent">&apos;{s}&apos;</span>;
  const p = (s: string) => <span className="text-subtle">{s}</span>;

  return (
    <figure className="overflow-hidden rounded-xl border border-border bg-surface">
      <figcaption className="flex items-center gap-2 border-b border-border px-4 py-2.5">
        <span aria-hidden className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-border" />
          <span className="size-2.5 rounded-full bg-border" />
          <span className="size-2.5 rounded-full bg-border" />
        </span>
        <span className="ml-2 font-mono text-[11px] text-subtle">profile.ts</span>
      </figcaption>
      <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-6 text-muted">
        <code>
          <span className="text-accent">const</span> {key('engineer')} {p('=')} {p('{')}
          {'\n  '}
          {key('role')}
          {p(':')} {str(siteConfig.role)}
          {p(',')}
          {'\n  '}
          {key('stack')}
          {p(': [')}
          {siteConfig.coreStack.map((item, i) => (
            <span key={item}>
              {str(item)}
              {i < siteConfig.coreStack.length - 1 && p(', ')}
            </span>
          ))}
          {p('],')}
          {'\n  '}
          {key('focus')}
          {p(': [')}
          {str('distributed systems')}
          {p(', ')}
          {str('event-driven')}
          {p(', ')}
          {str('IIoT')}
          {p('],')}
          {'\n  '}
          {key('openToWork')}
          {p(':')} <span className="text-accent">true</span>
          {p(',')}
          {'\n'}
          {p('};')}
        </code>
      </pre>
    </figure>
  );
}

export function About() {
  return (
    <Section id="about" index="01" title="About">
      <Reveal className="space-y-4 leading-relaxed text-muted">
        {siteConfig.summary.map((paragraph) => (
          <p key={paragraph.slice(0, 32)}>{paragraph}</p>
        ))}
      </Reveal>

      <Reveal delay={100}>
        <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-4">
          {siteConfig.quickFacts.map((fact) => (
            <div key={fact.label} className="bg-surface px-4 py-4">
              <dt className="mono-label text-[10px]">{fact.label}</dt>
              <dd className="mt-1.5 text-sm font-medium text-foreground">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <Reveal delay={150} className="mt-6">
        <ProfileSnippet />
      </Reveal>
    </Section>
  );
}
