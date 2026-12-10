import { ArrowRight, ArrowUpRight, ExternalLink, FolderGit2, type LucideIcon } from 'lucide-react';
import { Link } from 'react-router';

import { BulletList, Reveal, Section, TagList } from '@/components/ui';
import { projects } from '@/data';
import { routes } from '@/routes/paths';
import type { Project, ProjectLinks } from '@/types';

const linkMeta: Record<keyof ProjectLinks, { label: string; icon: LucideIcon }> = {
  github: { label: 'Source code', icon: FolderGit2 },
  demo: { label: 'Live demo', icon: ExternalLink },
};

/** Footer links for a project card; renders nothing when no URLs are set. */
function ProjectLinkList({ project }: { project: Project }) {
  const { title, links } = project;
  const entries = (Object.keys(linkMeta) as (keyof ProjectLinks)[])
    .map((key) => ({ key, href: links?.[key]?.trim(), ...linkMeta[key] }))
    .filter((entry): entry is typeof entry & { href: string } => Boolean(entry.href));

  return (
    <ul className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-4">
      <li className="sm:order-last sm:ml-auto">
        <Link
          to={routes.project(project.slug)}
          aria-label={`Project details: ${title}`}
          className="group/link inline-flex items-center gap-1.5 font-mono text-xs font-medium text-accent"
        >
          Project details
          <ArrowRight
            className="size-3.5 transition-transform group-hover/link:translate-x-0.5"
            strokeWidth={1.75}
            aria-hidden
          />
        </Link>
      </li>
      {entries.map(({ key, href, label, icon: Icon }) => (
        <li key={key}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${label} for ${title} (opens in a new tab)`}
            className="group/link inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-accent"
          >
            <Icon className="size-3.5" strokeWidth={1.75} aria-hidden />
            {label}
            <ArrowUpRight
              className="size-3 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
              strokeWidth={1.75}
              aria-hidden
            />
          </a>
        </li>
      ))}
    </ul>
  );
}

export function Projects() {
  return (
    <Section id="projects" index="03" title="Projects">
      <ul className="space-y-4">
        {projects.map((project, index) => {
          const Icon = project.icon;
          return (
            <li key={project.title}>
              <Reveal delay={index * 60}>
                <article className="group rounded-xl border border-border bg-surface p-6 transition-[translate,border-color,box-shadow] duration-300 ease-(--ease-out-soft) hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-[0_8px_24px_-12px_rgb(0_0_0/0.12)]">
                  <div className="flex items-start gap-4">
                    <span
                      aria-hidden
                      className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-border text-accent transition-colors group-hover:bg-accent-soft"
                    >
                      <Icon className="size-[18px]" strokeWidth={1.75} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="font-medium text-foreground">
                          <Link
                            to={routes.project(project.slug)}
                            className="transition-colors hover:text-accent"
                          >
                            {project.title}
                          </Link>
                        </h3>
                        <span className="font-mono text-[11px] text-subtle">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{project.summary}</p>
                    </div>
                  </div>
                  <BulletList items={project.highlights} className="mt-5" />
                  <TagList items={project.technologies} label="Technologies" className="mt-5" />
                  <ProjectLinkList project={project} />
                </article>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
