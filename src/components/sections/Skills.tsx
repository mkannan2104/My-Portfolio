import { Reveal, Section, TagList } from '@/components/ui';
import { skills } from '@/data';

export function Skills() {
  return (
    <Section id="skills" index="04" title="Technical Skills">
      <Reveal>
        <dl className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-surface">
          {skills.map(({ category, icon: Icon, items }) => (
            <div
              key={category}
              className="grid gap-3 px-5 py-4 sm:grid-cols-[13rem_1fr] sm:items-center sm:gap-6"
            >
              <dt className="flex items-center gap-2.5 text-sm font-medium text-foreground">
                <Icon className="size-4 text-accent" strokeWidth={1.75} aria-hidden />
                {category}
              </dt>
              <dd>
                <TagList items={items} label={category} variant="neutral" />
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </Section>
  );
}
