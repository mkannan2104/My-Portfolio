import { ArrowLeft, ArrowRight, ExternalLink, FolderGit2 } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link, useParams } from 'react-router';

import { Footer, PageHeader } from '@/components/layout';
import { BulletList, ButtonLink, Reveal, TagList } from '@/components/ui';
import { getProjectBySlug, projects } from '@/data';
import { useDocumentTitle } from '@/hooks';
import { routes } from '@/routes/paths';

import { NotFoundPage } from './NotFoundPage';

function DetailBlock({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-border py-10 sm:grid-cols-[10rem_1fr] sm:gap-8">
      <h2 className="mono-label pt-0.5">{title}</h2>
      <div>{children}</div>
    </section>
  );
}

export function ProjectPage() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  useDocumentTitle(project?.title);

  if (!project) return <NotFoundPage />;

  const index = projects.indexOf(project);
  const previous = projects[index - 1];
  const next = projects[index + 1];
  const Icon = project.icon;

  return (
    <div className="mx-auto min-h-screen max-w-3xl px-6 sm:px-10">
      <PageHeader backTo="/#projects" backLabel="All projects" />

      <main id="content" className="pt-8 pb-20">
        <Reveal>
          <p className="font-mono text-xs text-subtle">
            ~/projects/<span className="text-accent">{project.slug}</span>
          </p>

          <div className="mt-8 flex items-start gap-5">
            <span
              aria-hidden
              className="hidden size-12 shrink-0 items-center justify-center rounded-xl border border-border bg-surface text-accent sm:inline-flex"
            >
              <Icon className="size-5" strokeWidth={1.75} />
            </span>
            <div>
              <p className="mono-label text-accent">{project.category}</p>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                {project.title}
              </h1>
              <p className="mt-4 text-lg leading-relaxed text-muted">{project.summary}</p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {project.links?.github && (
              <ButtonLink
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                icon={<FolderGit2 className="size-4" strokeWidth={1.75} />}
              >
                View source on GitHub
              </ButtonLink>
            )}
            {project.links?.demo && (
              <ButtonLink
                href={project.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                icon={<ExternalLink className="size-4" strokeWidth={1.75} />}
              >
                Live demo
              </ButtonLink>
            )}
          </div>
        </Reveal>

        <Reveal delay={100} className="mt-14">
          <DetailBlock title="Overview">
            <div className="space-y-4 leading-relaxed text-muted">
              {project.overview.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>
          </DetailBlock>

          <DetailBlock title="What I worked on">
            <BulletList items={project.highlights} />
          </DetailBlock>

          <DetailBlock title="Tech stack">
            <TagList items={project.technologies} label="Technologies" />
          </DetailBlock>
        </Reveal>

        <nav
          aria-label="More projects"
          className="mt-6 grid gap-3 border-t border-border pt-10 sm:grid-cols-2"
        >
          {previous ? (
            <Link
              to={routes.project(previous.slug)}
              className="group rounded-xl border border-border bg-surface p-5 transition-colors hover:border-accent/50"
            >
              <span className="mono-label inline-flex items-center gap-1.5 text-[10px]">
                <ArrowLeft className="size-3" strokeWidth={1.75} aria-hidden />
                Previous
              </span>
              <span className="mt-2 block text-sm font-medium text-foreground transition-colors group-hover:text-accent">
                {previous.title}
              </span>
            </Link>
          ) : (
            <span aria-hidden className="hidden sm:block" />
          )}
          {next && (
            <Link
              to={routes.project(next.slug)}
              className="group rounded-xl border border-border bg-surface p-5 text-right transition-colors hover:border-accent/50"
            >
              <span className="mono-label inline-flex items-center gap-1.5 text-[10px]">
                Next
                <ArrowRight className="size-3" strokeWidth={1.75} aria-hidden />
              </span>
              <span className="mt-2 block text-sm font-medium text-foreground transition-colors group-hover:text-accent">
                {next.title}
              </span>
            </Link>
          )}
        </nav>
      </main>

      <Footer />
    </div>
  );
}
