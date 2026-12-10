import { Reveal, Section, Tag } from '@/components/ui';
import { education } from '@/data';

export function Education() {
  return (
    <Section id="education" index="06" title="Education">
      <ol className="space-y-3">
        {education.map((item) => (
          <li key={item.degree}>
            <Reveal>
              <article className="grid gap-3 rounded-xl border border-transparent p-5 transition-colors duration-200 hover:border-border hover:bg-surface sm:grid-cols-[9rem_1fr] sm:gap-6 lg:-mx-5">
                <p className="mono-label pt-1 text-[11px] normal-case">{item.period}</p>
                <div>
                  <h3 className="flex flex-wrap items-center gap-2 leading-snug font-medium text-foreground">
                    {item.degree}
                    <span className="text-subtle">—</span>
                    <span className="text-accent">{item.field}</span>
                    {item.status && <Tag variant="neutral">{item.status}</Tag>}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted">{item.institution}</p>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
