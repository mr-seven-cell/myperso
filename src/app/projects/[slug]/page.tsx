import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { projects } from "@/data/projects";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.name}`,
    description: project.tagline,
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const sections = [
    project.problem && { label: "Problem", text: project.problem },
    project.objective && { label: "Objective", text: project.objective },
    project.solution && { label: "Solution", text: project.solution },
    project.role && { label: "Role", text: project.role },
  ].filter(Boolean) as { label: string; text: string }[];

  return (
    <>
      <Navbar />
      <main id="main">
        <header className="border-b border-border pt-24 pb-12 sm:pt-32 sm:pb-16">
          <div className="container-tight max-w-3xl">
            <Reveal>
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
                All projects
              </Link>
              <div className="mt-4 flex items-center gap-2">
                <span className="rounded-md border border-border px-2 py-0.5 text-xs text-muted">
                  {project.status}
                </span>
                <span className="text-xs text-subtle">{project.category}</span>
              </div>
              <h1 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                {project.name}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                {project.tagline}
              </p>
            </Reveal>
          </div>
        </header>

        <section className="py-16 sm:py-20">
          <div className="container-tight max-w-3xl">
            <Reveal>
              <p className="text-base leading-relaxed text-muted sm:text-lg">
                {project.description}
              </p>
            </Reveal>

            {sections.length > 0 ? (
              <div className="mt-12 space-y-10">
                {sections.map((s, i) => (
                  <Reveal key={s.label} delay={0.05 * i}>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                        {s.label}
                      </p>
                      <p className="mt-3 text-base leading-relaxed text-muted">
                        {s.text}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            ) : null}

            <Reveal>
              <div className="mt-12 rounded-xl border border-border bg-surface p-6 sm:p-8">
                <h3 className="font-display text-sm font-bold">Key Features</h3>
                <ul className="mt-4 space-y-2">
                  {project.features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-sm text-muted">
                      <span className="h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal>
              <div className="mt-12 rounded-xl border border-border bg-surface p-6 sm:p-8">
                <h3 className="font-display text-sm font-bold">Technologies Used</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md bg-background px-2.5 py-1 text-xs text-muted border border-border"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <div className="mt-12 flex flex-wrap items-center gap-3">
              {project.liveUrl ? (
                <Button href={project.liveUrl} variant="primary" size="lg">
                  <ExternalLink className="h-4 w-4" aria-hidden />
                  Visit Live Site
                </Button>
              ) : null}
              {project.sourceUrl ? (
                <Button href={project.sourceUrl} variant="secondary" size="lg">
                  View Source
                </Button>
              ) : null}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
