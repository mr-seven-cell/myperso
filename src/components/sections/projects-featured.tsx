import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { projects } from "@/data/projects";

const featured = projects.filter((p) => p.featured);

export function ProjectsFeatured() {
  return (
    <section className="section-divider py-20 sm:py-28">
      <div className="container-tight">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work."
          description="A selection of projects I've built or am currently building."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((project, i) => (
            <Reveal key={project.slug} delay={0.05 * i}>
              <Link
                href={`/projects/${project.slug}`}
                className="card card-interactive group block h-full overflow-hidden !p-0"
              >
                <div className="aspect-[16/10] overflow-hidden bg-surface">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={project.name}
                      width={800}
                      height={500}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <span className="font-display text-4xl font-bold text-border">
                        {project.name.charAt(0)}
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-base font-bold">{project.name}</h3>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                  </div>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{project.tagline}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span key={tech} className="rounded-md bg-surface px-2 py-0.5 text-xs text-subtle transition-colors duration-200 group-hover:bg-surface-hover">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
