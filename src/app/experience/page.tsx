import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Reveal } from "@/components/ui/reveal";
import { PageHeader } from "@/components/ui/page-header";
import { experience } from "@/data/experience";

export const metadata: Metadata = {
  title: "Experience",
  description: "Professional experience and milestones.",
};

const categoryColors: Record<string, string> = {
  Development: "bg-blue-500",
  Entrepreneurship: "bg-accent",
  Music: "bg-purple-500",
  Other: "bg-gray-400",
};

export default function ExperiencePage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <PageHeader
          eyebrow="Experience"
          title="Professional journey."
          description="Education, experience, and major milestones."
        />

        <section className="py-12 sm:py-16">
          <div className="container-tight">
            <div className="relative space-y-0 border-l border-border">
              {experience.map((entry, i) => (
                <Reveal key={i} delay={0.05 * i}>
                  <div className="relative pl-8 pb-10 last:pb-0">
                    <span
                      className={`absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-background ${categoryColors[entry.category] ?? "bg-gray-400"}`}
                    />
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md border border-border px-2 py-0.5 text-xs text-muted">
                        {entry.category}
                      </span>
                      <span className="text-xs text-subtle">{entry.period}</span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold">{entry.role}</h3>
                    <p className="text-sm text-muted">{entry.organization}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{entry.description}</p>
                    <ul className="mt-3 space-y-1.5">
                      {entry.achievements.map((a) => (
                        <li key={a} className="flex items-start gap-2 text-sm text-muted">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                          {a}
                        </li>
                      ))}
                    </ul>
                    {entry.technologies ? (
                      <ul className="mt-3 flex flex-wrap gap-1.5">
                        {entry.technologies.map((tech) => (
                          <li key={tech} className="rounded-md bg-surface px-2 py-0.5 text-xs text-subtle">
                            {tech}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
