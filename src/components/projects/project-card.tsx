import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/cn";

type ProjectCoverProps = {
  project: Project;
  priority?: boolean;
  className?: string;
};

export function ProjectCover({ project, priority, className }: ProjectCoverProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border border-border bg-surface",
        className
      )}
    >
      {project.image ? (
        <Image
          src={project.image}
          alt={`${project.name} — ${project.category}`}
          width={1200}
          height={750}
          priority={priority}
          sizes="(max-width: 1024px) 100vw, 560px"
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="relative flex aspect-[16/10] h-full w-full items-center justify-center bg-surface">
          <span className="font-display text-6xl font-bold text-border">
            {project.name.charAt(0)}
          </span>
          <span className="absolute bottom-4 left-5 text-xs uppercase tracking-wider text-subtle">
            {project.category}
          </span>
        </div>
      )}
    </div>
  );
}

export function ProjectLinks({ project }: { project: Project }) {
  const links = [
    project.liveUrl ? { label: "View Project", href: project.liveUrl } : null,
    project.sourceUrl ? { label: "View Source", href: project.sourceUrl } : null,
  ].filter(Boolean) as { label: string; href: string }[];

  if (links.length === 0) {
    return (
      <p className="text-xs text-subtle">Links coming soon</p>
    );
  }

  return (
    <div className="flex flex-wrap gap-3">
      {links.map((link) => {
        const external = link.href.startsWith("http");
        const content = (
          <>
            {link.label}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          </>
        );
        return external ? (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-accent-text transition-colors hover:bg-accent-hover"
          >
            {content}
          </a>
        ) : (
          <Link
            key={link.label}
            href={link.href}
            className="group inline-flex items-center gap-1.5 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-accent-text transition-colors hover:bg-accent-hover"
          >
            {content}
          </Link>
        );
      })}
    </div>
  );
}

export function ProjectCard({
  project,
  flip = false,
  priority,
}: {
  project: Project;
  flip?: boolean;
  priority?: boolean;
}) {
  return (
    <article className="group grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
      <Reveal delay={flip ? 0.1 : 0} className={cn(flip && "lg:order-2")}>
        <ProjectCover project={project} priority={priority} />
      </Reveal>

      <Reveal delay={flip ? 0 : 0.1} className={cn(flip && "lg:order-1")}>
        <div className="flex items-center gap-3">
          <span className="rounded-md border border-border px-2 py-0.5 text-xs text-muted">
            {project.status}
          </span>
          <span className="text-xs text-subtle">{project.category}</span>
        </div>

        <h3 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">
          {project.name}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>

        <ul className="mt-5 space-y-2">
          {project.features.slice(0, 4).map((feature) => (
            <li key={feature} className="flex items-start gap-2.5 text-sm text-muted">
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
              {feature}
            </li>
          ))}
        </ul>

        <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${project.name} technologies`}>
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="rounded-md bg-surface px-2.5 py-1 text-xs text-muted border border-border"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-6">
          <ProjectLinks project={project} />
        </div>
      </Reveal>
    </article>
  );
}
