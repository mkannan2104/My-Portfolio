import { Reveal, Section } from '@/components/ui';
import { achievements } from '@/data';

export function Achievements() {
  return (
    <Section id="achievements" index="05" title="Achievements">
      <ul className="grid gap-4 sm:grid-cols-2">
        {achievements.map(({ title, description, icon: Icon, meta }, index) => (
          <li key={title}>
            <Reveal delay={(index % 2) * 80} className="h-full">
              <article className="flex h-full flex-col rounded-xl border border-border bg-surface p-5 transition-[translate,border-color,box-shadow] duration-300 ease-(--ease-out-soft) hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-[0_8px_24px_-12px_rgb(0_0_0/0.12)]">
                <Icon className="size-5 text-accent" strokeWidth={1.75} aria-hidden />
                <h3 className="mt-4 text-sm font-medium text-foreground">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
                {meta && <p className="mono-label mt-auto pt-4 text-[10px]">{meta}</p>}
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
