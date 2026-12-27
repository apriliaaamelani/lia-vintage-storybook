import {
  ArrowDown,
  Database,
  ExternalLink,
  Github,
  ImagePlus,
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

/** Renders **bold** and `code` marks from the project data. */
function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((part, index) => {
        if (part.startsWith("**")) {
          return (
            <strong key={index} className="font-semibold text-rose-deep">
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith("`")) {
          return (
            <code
              key={index}
              className="rounded-sm bg-blush/60 px-1 py-0.5 font-mono text-[0.85em] break-words text-ink"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        return part;
      })}
    </>
  );
}

function Prose({ text }: { text: string | null }) {
  return text ? (
    <p>
      <RichText text={text} />
    </p>
  ) : (
    <ToBeAdded />
  );
}

function DetailBlock({
  number,
  title,
  children,
}: {
  number: number;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="border-t border-rose-deep/25 pt-5">
      <h3 className="flex items-baseline gap-3 font-display text-xl font-semibold text-ink">
        <span className="font-plain text-xs font-medium tracking-[0.2em] text-rose-deep">
          {String(number).padStart(2, "0")}
        </span>
        {title}
      </h3>
      <div className="mt-2.5 text-ink">{children}</div>
    </section>
  );
}

function ProjectDetails({ project }: { project: Project }) {
  const { details } = project;
  return (
    <div className="space-y-6">
      <RepositoryButtons project={project} />

      <DetailBlock number={1} title="Problem Statement">
        <Prose text={details.problem} />
      </DetailBlock>

      <DetailBlock number={2} title="Project Objectives">
        <Prose text={details.objectives} />
      </DetailBlock>

      <DetailBlock number={3} title="Dataset">
        <Prose text={details.dataset} />
      </DetailBlock>

      <DetailBlock number={4} title="Methodology">
        <Prose text={details.methodology} />
      </DetailBlock>

      <DetailBlock number={5} title="Workflow Diagram">
        {details.workflow.length ? (
          <ol className="mt-1 flex flex-col items-center">
            {details.workflow.map((step, index) => (
              <li key={step} className="flex w-full max-w-xl flex-col items-center">
                {index > 0 ? (
                  <span aria-hidden="true" className="flex flex-col items-center text-rose-deep">
                    <span className="h-4 w-px bg-rose-deep/50" />
                    <ArrowDown className="-mt-1 size-4" />
                  </span>
                ) : null}
                <span className="grid w-full grid-cols-[auto_minmax(0,1fr)] items-center gap-3 border border-rose-deep/40 bg-lace px-4 py-3 shadow-paper">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary font-plain text-xs font-medium text-primary-foreground">
                    {index + 1}
                  </span>
                  <span className="min-w-0 text-sm font-semibold text-ink">
                    <RichText text={step} />
                  </span>
                </span>
              </li>
            ))}
          </ol>
        ) : (
          <ToBeAdded />
        )}
      </DetailBlock>

      <DetailBlock number={6} title="Technologies Used">
        {details.technologies.length ? (
          <ul className="flex flex-wrap gap-2">
            {details.technologies.map((tech) => (
              <li key={tech} className={chip}>
                {tech}
              </li>
            ))}
          </ul>
        ) : (
          <ToBeAdded />
        )}
      </DetailBlock>

      <DetailBlock number={7} title="My Contribution">
        <Prose text={details.contribution} />
      </DetailBlock>

      <DetailBlock number={8} title="Evaluation and Results">
        {details.metrics.length ? (
          <dl className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fit,minmax(8.5rem,1fr))]">
            {details.metrics.map((metric) => (
              <div
                key={metric.label}
                className="flex flex-col-reverse border border-rose-deep/40 bg-lace px-3 py-3 text-center shadow-paper"
              >
                <dt className="mt-1 font-plain text-[0.7rem] leading-snug font-medium tracking-[0.12em] text-brown uppercase">
                  {metric.label}
                </dt>
                <dd className="font-display text-2xl font-semibold text-rose-deep">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        ) : null}
        <Prose text={details.results} />
      </DetailBlock>

      <DetailBlock number={9} title="Project Screenshot">
        <figure className="border border-rose-deep/40 bg-lace p-3 shadow-paper">
          {details.screenshot.url ? (
            <img
              src={details.screenshot.url}
              alt={details.screenshot.caption}
              loading="lazy"
              className="w-full border border-blush"
            />
          ) : (
            <div className="flex aspect-video w-full flex-col items-center justify-center gap-2 border border-dashed border-dusty bg-ivory px-4 text-center text-brown">
              <ImagePlus className="size-8 text-rose" aria-hidden="true" />
              <span className="text-sm italic">Screenshot to be added</span>
            </div>
          )}
          <figcaption className="pt-3 text-center text-sm text-brown italic">
            {details.screenshot.caption}
          </figcaption>
        </figure>
      </DetailBlock>

      {project.demoUrl ? (
        <div className="flex flex-wrap gap-3 border-t border-rose-deep/25 pt-5">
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
