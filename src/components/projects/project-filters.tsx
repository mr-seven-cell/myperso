"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { projects } from "@/data/projects";
import { cn } from "@/lib/cn";

type CategoryFilter = "all" | "marketplace" | "personal" | "information";

const categories: { label: string; value: CategoryFilter }[] = [
  { label: "All", value: "all" },
  { label: "Marketplace", value: "marketplace" },
  { label: "Personal Brand", value: "personal" },
  { label: "Information", value: "information" },
];

function filterCategory(slug: string): CategoryFilter {
  if (slug === "kamva") return "marketplace";
  if (slug === "myperso") return "personal";
  if (slug === "greenleafx") return "information";
  return "all";
}

export function ProjectFilters() {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>("all");

  const filtered = activeFilter === "all"
    ? projects
    : projects.filter((p) => filterCategory(p.slug) === activeFilter);

  return (
    <>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
        {categories.map((cat) => (
          <button
            key={cat.value}
            type="button"
            role="tab"
            aria-selected={activeFilter === cat.value}
            onClick={() => setActiveFilter(cat.value)}
            className={cn(
              "rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200",
              activeFilter === cat.value
                ? "bg-accent text-accent-text shadow-sm"
                : "border border-border text-muted hover:border-border-hover hover:text-foreground hover:shadow-sm"
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {filtered.map((project, i) => (
          <Reveal key={project.slug} delay={0.05 * i}>
            <Link
              href={`/projects/${project.slug}`}
              className="card card-interactive group block h-full"
            >
              <div className="flex items-center gap-2">
                <span className="rounded-md border border-border px-2 py-0.5 text-xs text-muted">
                  {project.status}
                </span>
                <span className="text-xs text-subtle">{project.category}</span>
              </div>
              <h3 className="mt-3 font-display text-lg font-bold transition-colors duration-200 group-hover:text-accent">
                {project.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {project.tagline}
              </p>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md bg-surface px-2 py-0.5 text-xs text-subtle transition-colors duration-200 group-hover:bg-surface-hover"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent opacity-0 transition-opacity group-hover:opacity-100">
                View project <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          </Reveal>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="mt-12 text-center text-sm text-muted">
          No projects in this category yet.
        </div>
      )}
    </>
  );
}
