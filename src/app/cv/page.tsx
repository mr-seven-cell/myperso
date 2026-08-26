import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Reveal } from "@/components/ui/reveal";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { profile } from "@/data/profile";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { skillGroups } from "@/data/skills";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "CV",
  description: `Professional CV of ${profile.fullName}.`,
};

export default function CVPage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <PageHeader
          eyebrow="CV"
          title={`${profile.fullName}`}
          description={profile.roleLine}
        />

        <section className="py-12 sm:py-16">
          <div className="container-tight">
            <Reveal>
              <Button href="/cv/cv.pdf" variant="primary" size="lg">
                <Download className="h-4 w-4" />
                Download CV
              </Button>
            </Reveal>

            <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:gap-12">
              {/* Education */}
              <Reveal>
                <div className="card">
                  <p className="text-xs font-semibold uppercase tracking-widest text-accent">Education</p>
                  <h3 className="mt-2 font-display text-lg font-bold">{education.degree}</h3>
                  <p className="text-sm text-muted">{education.institution} · {education.status}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{education.description}</p>
                </div>
              </Reveal>

              {/* Experience */}
              <Reveal delay={0.05}>
                <div className="card">
                  <p className="text-xs font-semibold uppercase tracking-widest text-accent">Experience</p>
                  <div className="mt-3 space-y-4">
                    {experience.map((entry, i) => (
                      <div key={i}>
                        <h4 className="font-display text-sm font-bold">{entry.role}</h4>
                        <p className="text-xs text-muted">{entry.organization} · {entry.period}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              {/* Skills */}
              <Reveal delay={0.1}>
                <div className="card">
                  <p className="text-xs font-semibold uppercase tracking-widest text-accent">Skills</p>
                  <div className="mt-3 space-y-3">
                    {skillGroups.map((group) => (
                      <div key={group.id}>
                        <h4 className="text-sm font-bold">{group.title}</h4>
                        <p className="text-xs text-muted">{group.skills.join(" · ")}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              {/* Projects */}
              <Reveal delay={0.15}>
                <div className="card">
                  <p className="text-xs font-semibold uppercase tracking-widest text-accent">Projects</p>
                  <div className="mt-3 space-y-3">
                    {projects.map((p) => (
                      <div key={p.slug}>
                        <h4 className="text-sm font-bold">{p.name}</h4>
                        <p className="text-xs text-muted">{p.tagline}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
