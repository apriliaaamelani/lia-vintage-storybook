import {
  ArrowRight,
  Database,
  ExternalLink,
  Github,
  Leaf,
  Sparkles,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  filterProjects,
  isProjectCategory,
  projectCategories,
  projects,
  type Project,
  type ProjectCategory,
} from "@/data/projects";
import { cn } from "@/lib/utils";

import { Reveal, SectionHeading, ToBeAdded, btnOutline, btnPrimary, chip } from "./decor";

const categoryIcon: Record<ProjectCategory, LucideIcon> = {
  MLOps: Workflow,
  ETL: Database,
  "Image Classification": Leaf,
  "Recommendation System": Sparkles,
};

function Thumbnail({ project, className }: { project: Project; className?: string }) {
  const Icon = categoryIcon[project.category];
  if (project.thumbnailUrl) {
    return (
      <img
        src={project.thumbnailUrl}
        alt={`${project.title} preview`}
        loading="lazy"
        className={cn("aspect-[16/10] w-full object-cover", className)}
      />
    );
  }
  return (
    <div
      aria-hidden="true"
      className={cn(
        "bg-blush-paper flex aspect-[16/10] w-full flex-col items-center justify-center gap-2 border border-blush",
        className,
      )}
    >
      <span className="flex size-16 items-center justify-center rounded-full border border-dusty bg-lace text-rose shadow-paper">
        <Icon className="size-7" />
      </span>
      <span className="font-script text-2xl text-rose-deep">{project.category}</span>
    </div>
  );
}

function ProjectLinks({ project, github = true }: { project: Project; github?: boolean }) {
  return (
    <>
      {github && project.githubUrl ? (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(btnOutline, "px-4 py-2")}
          aria-label={`GitHub repository: ${project.title}`}
        >
          <Github className="size-4" aria-hidden="true" />
          GitHub
        </a>
      ) : null}
      {project.demoUrl ? (
        <a
          href={project.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(btnOutline, "px-4 py-2")}
        >
          <ExternalLink className="size-4" aria-hidden="true" />
          Live Demo
        </a>
      ) : null}
    </>
  );
}

function RepositoryButtons({ project }: { project: Project }) {
  const repos = project.repositories;
  if (!repos.length) return null;
  const several = repos.length > 1;
  return (
    <div className="border border-rose-deep/40 bg-lace p-4">
      {several ? (
        <p className="mb-3 font-plain text-xs font-medium tracking-[0.2em] text-rose-deep uppercase">
          View Source Code on GitHub
        </p>
      ) : null}
      <ul className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        {repos.map((repo) => (
          <li key={repo.url} className="min-w-0">
            <a
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(btnPrimary, "w-full text-center sm:w-auto")}
              aria-label={several ? `${repo.label}: view source code on GitHub` : undefined}
            >
              <Github className="size-4 shrink-0" aria-hidden="true" />
              {repo.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function DetailBlock({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-dashed border-dusty pt-4">
      <h3 className="font-display text-lg font-semibold text-rose-deep">{title}</h3>
      <div className="mt-2 text-ink">{children}</div>
    </section>
  );
}

function ProjectDetails({ project }: { project: Project }) {
  const { details } = project;
  return (
    <div className="space-y-5">
      <Thumbnail project={project} className="aspect-[16/7]" />

      <RepositoryButtons project={project} />

      <DetailBlock title="Project overview">
        <p>{details.overview}</p>
      </DetailBlock>

      <DetailBlock title="Problem statement">
        {details.problem ? <p>{details.problem}</p> : <ToBeAdded />}
      </DetailBlock>

      <DetailBlock title="Project objectives">
        {details.objectives.length ? (
          <ul className="list-disc space-y-1 pl-5">
            {details.objectives.map((objective) => (
              <li key={objective}>{objective}</li>
            ))}
          </ul>
        ) : (
          <ToBeAdded />
        )}
      </DetailBlock>

      <DetailBlock title="Dataset">
        {details.dataset ? <p>{details.dataset}</p> : <ToBeAdded />}
      </DetailBlock>

      <DetailBlock title="Methodology">
        {details.methodology ? <p>{details.methodology}</p> : <ToBeAdded />}
      </DetailBlock>

      <DetailBlock title="Workflow diagram">
        {details.workflow.length ? (
          <ol className="flex flex-col items-stretch gap-2 sm:flex-row sm:flex-wrap sm:items-center">
            {details.workflow.map((step, index) => (
              <li key={step} className="flex flex-col items-center gap-2 sm:flex-row">
                {index > 0 ? (
                  <ArrowRight className="size-4 shrink-0 rotate-90 text-rose sm:rotate-0" aria-hidden="true" />
                ) : null}
                <span className="w-full rounded-sm border border-dusty bg-lace px-3 py-2 text-center text-sm font-semibold text-ink shadow-paper sm:w-auto">
                  <span className="mr-1.5 text-rose">{index + 1}.</span>
                  {step}
                </span>
              </li>
            ))}
          </ol>
        ) : (
          <ToBeAdded />
        )}
      </DetailBlock>

      <DetailBlock title="Technologies used">
        {project.technologies.length ? (
          <ul className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <li key={tech} className={chip}>
                {tech}
              </li>
            ))}
          </ul>
        ) : (
          <ToBeAdded />
        )}
      </DetailBlock>

      <DetailBlock title="My contribution">
        {project.contribution ? <p>{project.contribution}</p> : <ToBeAdded />}
      </DetailBlock>

      <DetailBlock title="Evaluation and results">
        {details.results ? <p>{details.results}</p> : <ToBeAdded />}
      </DetailBlock>

      <DetailBlock title="Project screenshots">
        {details.screenshots.length ? (
          <ul className="grid gap-4 sm:grid-cols-2">
            {details.screenshots.map((shot) => (
              <li key={shot.url}>
                <figure className="bg-lace p-2 shadow-paper">
                  <img src={shot.url} alt={shot.caption} loading="lazy" className="w-full" />
                  <figcaption className="pt-2 text-center text-sm text-brown italic">
                    {shot.caption}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        ) : (
          <ToBeAdded />
        )}
      </DetailBlock>

      {project.demoUrl ? (
        <div className="flex flex-wrap gap-3 border-t border-dashed border-dusty pt-5">
          <ProjectLinks project={project} github={false} />
        </div>
      ) : null}
    </div>
  );
}

export function Projects({
  category,
  openSlug,
  onCategoryChange,
  onOpenChange,
}: {
  category: string | undefined;
  openSlug: string | undefined;
  onCategoryChange: (category: ProjectCategory | undefined) => void;
  onOpenChange: (slug: string | undefined) => void;
}) {
  const active = isProjectCategory(category) ? category : undefined;
  const visible = filterProjects(projects, active);
  const openProject = projects.find((project) => project.slug === openSlug);
  const filters: { label: string; value: ProjectCategory | undefined }[] = [
    { label: "All Projects", value: undefined },
    ...projectCategories.map((value) => ({ label: value, value })),
  ];

  return (
    <section id="projects" className="relative bg-paper px-4 py-24 sm:px-6">
      <div aria-hidden="true" className="lace-h absolute inset-x-0 top-0" />
      <SectionHeading
        title="My Projects"
        subtitle="A collection of my projects in data, machine learning, and intelligent systems."
        eyebrow="Selected Work"
      />

      <div
        role="group"
        aria-label="Filter projects by category"
        className="mx-auto mb-12 flex max-w-4xl flex-wrap justify-center gap-2.5"
      >
        {filters.map((filter) => {
          const selected = filter.value === active;
          return (
            <button
              key={filter.label}
              type="button"
              aria-pressed={selected}
              onClick={() => onCategoryChange(filter.value)}
              className={cn(
                "cursor-pointer rounded-full border px-4 py-2 text-sm font-semibold transition duration-300",
                selected
                  ? "border-rose bg-primary text-primary-foreground shadow-paper"
                  : "border-dusty bg-lace text-ink hover:bg-blush",
              )}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      <ul className="mx-auto grid max-w-6xl gap-x-8 gap-y-12 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((project, index) => (
          <li key={project.slug} className="rise-in" style={{ animationDelay: `${index * 70}ms` }}>
            <article
              className="paper-card relative flex h-full flex-col border-rose-deep! p-4 transition duration-300 focus-within:shadow-lift hover:-translate-y-1 hover:shadow-lift"
            >
              <Thumbnail project={project} />
              <p className="mt-4 text-xs font-semibold tracking-[0.16em] text-rose-deep uppercase">
                {project.category}
              </p>
              <h3 className="mt-1 font-display text-2xl leading-snug font-semibold text-ink">
                {project.title}
              </h3>
              <p className="mt-2 text-ink">{project.description}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {project.technologies.length ? (
                  project.technologies.map((tech) => (
                    <li key={tech} className={cn(chip, "px-2.5 py-0.5 text-[0.8rem]")}>
                      {tech}
                    </li>
                  ))
                ) : (
                  <li>
                    <ToBeAdded label="Technologies to be added" />
                  </li>
                )}
              </ul>
              <div className="mt-auto flex flex-wrap gap-2.5 pt-6">
                <button
                  type="button"
                  onClick={() => onOpenChange(project.slug)}
                  className={cn(btnPrimary, "px-4 py-2")}
                  aria-label={`View project details: ${project.title}`}
                >
                  View Project Details
                </button>
                <ProjectLinks project={project} />
              </div>
            </article>
          </li>
        ))}
      </ul>

      <Dialog
        open={Boolean(openProject)}
        onOpenChange={(open) => {
          if (!open) onOpenChange(undefined);
        }}
      >
        <DialogContent className="bg-paper max-h-[88vh] w-[calc(100%-1.5rem)] max-w-3xl overflow-y-auto rounded-sm border-dusty p-6 sm:p-9">
          {openProject ? (
            <>
              <DialogHeader>
                <p className="text-xs font-semibold tracking-[0.16em] text-rose-deep uppercase">
                  {openProject.category}
                </p>
                <DialogTitle className="font-display text-3xl leading-tight font-semibold text-ink">
                  {openProject.title}
                </DialogTitle>
                <DialogDescription className="font-script text-2xl text-rose-deep">
                  a page from my project diary
                </DialogDescription>
              </DialogHeader>
              <ProjectDetails project={openProject} />
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}
