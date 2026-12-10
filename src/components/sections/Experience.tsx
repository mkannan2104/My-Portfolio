import { Reveal, Section, Tag, TagList, BulletList } from '@/components/ui';
import { experience } from '@/data';

export function Experience() {
  return (
    <Section id="experience" index="02" title="Experience">
      <ol className="space-y-3">
        {experience.flatMap((job) =>
          job.roles.map((role, roleIndex) => {
            const promoted = job.roles.length > 1 && roleIndex === 0;
            return (
              <li key={`${job.company}-${role.title}`}>
                <Reveal>
                  <article className="grid gap-3 rounded-xl border border-transparent p-5 transition-colors duration-200 hover:border-border hover:bg-surface sm:grid-cols-[9rem_1fr] sm:gap-6 lg:-mx-5">
                    <p className="mono-label pt-1 text-[11px] normal-case">{role.period}</p>
                    <div>
                      <h3 className="leading-snug font-medium text-foreground">
                        {role.title}
                        <span className="text-subtle"> · </span>
                        <span className="text-accent">{job.company}</span>
                      </h3>
                      <p className="mt-1 flex flex-wrap items-center gap-2 font-mono text-[11px] text-subtle">
                        {job.location}
                        <span aria-hidden>·</span>
                        {job.workMode}
                        {promoted && (
                          <Tag variant="neutral" className="ml-1">
                            Promoted
                          </Tag>
                        )}
                      </p>
                      <BulletList items={role.highlights} className="mt-4" />
                      <TagList items={role.tags} label="Technologies" className="mt-4" />
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          }),
        )}
      </ol>
    </Section>
  );
}
